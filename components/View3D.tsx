
import React, { Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { 
  OrbitControls, 
  Grid, 
  Environment, 
  ContactShadows, 
  PerspectiveCamera,
  SoftShadows,
  BakeShadows
} from '@react-three/drei';
import * as THREE from 'three';
/* BHA_MATERIAL_SPECS is now correctly exported from ../types */
import { BIMState, ElementType, BHA_MATERIAL_SPECS } from '../types';

const Group = 'group' as any;
const Mesh = 'mesh' as any;
const BoxGeometry = 'boxGeometry' as any;
const MeshStandardMaterial = 'meshStandardMaterial' as any;
const AmbientLight = 'ambientLight' as any;
const DirectionalLight = 'directionalLight' as any;

interface Props {
  state: BIMState;
}

const BuildingModel: React.FC<{ state: BIMState }> = ({ state }) => {
  const customMaterialParams = useMemo(() => ({
    onBeforeCompile: (shader: THREE.Shader) => {
      shader.fragmentShader = `#include <packing>\n` + shader.fragmentShader;
      const unpackLogic = `
      #ifndef unpackRGBAToDepth
        float unpackRGBAToDepth( const in vec4 rgba ) {
          const vec4 bitShift = vec4( 1.0 / ( 256.0 * 256.0 * 256.0 ), 1.0 / ( 256.0 * 256.0 ), 1.0 / 256.0, 1.0 );
          return dot( rgba, bitShift );
        }
      #endif
      `;
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <shadowmap_pars_fragment>',
        `
        #include <shadowmap_pars_fragment>
        ${unpackLogic}
        float getVogelShadow( sampler2D shadowMap, vec2 uv, float compare, float bias ) {
            float shadow = 0.0;
            float blockerDepthSum = 0.0;
            int blockers = 0;
            const int SAMPLES = 16;
            for ( int i = 0; i < SAMPLES; i ++ ) {
                float r = sqrt( float( i ) + 0.5 ) / sqrt( float( SAMPLES ) );
                float theta = float( i ) * 2.399963229728653;
                vec2 offset = vec2( cos( theta ), sin( theta ) ) * r * 0.0025;
                float depth = unpackRGBAToDepth( texture2D( shadowMap, uv + offset ) );
                if (compare > depth + bias) {
                   blockerDepthSum += depth;
                   blockers++;
                }
            }
            if (blockers > 0) return blockerDepthSum / float(blockers);
            return 1.0; 
        }
        `
      );
    }
  }), []);

  return (
    <Group>
      {state.elements.map((el) => {
        const [p1, p2] = el.points;
        if (!p1) return null;

        const isSelected = state.selectedIds.includes(el.id);
        const matSpec = BHA_MATERIAL_SPECS[el.material];
        const baseColor = isSelected ? '#3b82f6' : (el.isError ? '#ef4444' : (matSpec?.color || '#ffffff'));

        if (el.type === ElementType.WALL) {
          const length = Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2)) / 50;
          const centerX = (p1.x + p2.x) / 100 - 5;
          const centerZ = (p1.y + p2.y) / 100 - 3;
          const angle = -Math.atan2(p2.y - p1.y, p2.x - p1.x);

          return (
            <Mesh key={el.id} position={[centerX, el.height / 2, centerZ]} rotation={[0, angle, 0]} castShadow receiveShadow>
              <BoxGeometry args={[length, el.height, el.thickness]} />
              <MeshStandardMaterial 
                color={baseColor} 
                roughness={isSelected ? 0.3 : 0.7} 
                metalness={isSelected ? 0.5 : 0.1} 
                emissive={isSelected ? '#1d4ed8' : '#000000'}
                emissiveIntensity={isSelected ? 0.2 : 0}
                {...customMaterialParams} 
              />
            </Mesh>
          );
        }

        if (el.type === ElementType.SLAB || el.type === ElementType.ZONE) {
          const width = Math.abs(p2.x - p1.x) / 100;
          const depth = Math.abs(p2.y - p1.y) / 100;
          const centerX = (p1.x + p2.x) / 100 - 5;
          const centerZ = (p1.y + p2.y) / 100 - 3;
          return (
            <Mesh key={el.id} position={[centerX, el.type === ElementType.ZONE ? 0.01 : -0.1, centerZ]} receiveShadow>
              <BoxGeometry args={[width, el.type === ElementType.ZONE ? 0.02 : 0.2, depth]} />
              <MeshStandardMaterial 
                color={isSelected ? '#60a5fa' : (el.type === ElementType.ZONE ? '#3b82f6' : baseColor)} 
                transparent={el.type === ElementType.ZONE || isSelected} 
                opacity={el.type === ElementType.ZONE ? 0.15 : (isSelected ? 0.8 : 1)} 
                {...customMaterialParams} 
              />
            </Mesh>
          );
        }

        if (el.type === ElementType.COLUMN) {
          return (
            <Mesh key={el.id} position={[p1.x / 100 - 5, el.height / 2, p1.y / 100 - 3]} castShadow receiveShadow>
              <BoxGeometry args={[0.3, el.height, 0.3]} />
              <MeshStandardMaterial color={baseColor} {...customMaterialParams} />
            </Mesh>
          );
        }

        if (el.type === ElementType.DOOR) {
          const width = el.width || 0.9;
          const angleSetting = state.mvoOpenDoors ? 90 : (el.openingAngle || 0);
          const openingRad = angleSetting * (Math.PI / 180);
          const flipX = el.isFlippedX ? -1 : 1;
          
          return (
            <Group key={el.id} position={[p1.x / 100 - 5, (el.elevation || 0) + el.height / 2, p1.y / 100 - 3]} scale={[flipX, 1, 1]}>
              <Mesh position={[0, 0, 0]}>
                 <BoxGeometry args={[0.1, el.height, 0.1]} />
                 <MeshStandardMaterial color={isSelected ? '#2563eb' : '#2c1e1e'} />
              </Mesh>
              <Group position={[0, 0, 0]} rotation={[0, openingRad, 0]}>
                 <Mesh position={[width / 2, 0, 0]} castShadow receiveShadow>
                    <BoxGeometry args={[width, el.height, 0.04]} />
                    <MeshStandardMaterial color={isSelected ? '#3b82f6' : (matSpec?.color || '#5d4037')} {...customMaterialParams} />
                 </Mesh>
              </Group>
            </Group>
          );
        }

        if (el.type === ElementType.WINDOW) {
          const width = el.width || 1.2;
          return (
            <Mesh key={el.id} position={[p1.x / 100 - 5, (el.elevation || 0) + el.height / 2, p1.y / 100 - 3]} castShadow receiveShadow>
               <BoxGeometry args={[width, el.height, 0.05]} />
               <MeshStandardMaterial 
                color={isSelected ? '#60a5fa' : '#0ea5e9'} 
                transparent 
                opacity={isSelected ? 0.8 : 0.6} 
                metalness={0.9} 
                roughness={0.1} 
              />
            </Mesh>
          );
        }
        return null;
      })}
    </Group>
  );
};

const View3D: React.FC<Props> = ({ state }) => {
  return (
    <div className="w-full h-full bg-[#f1f5f9] relative">
      <Canvas shadows dpr={[1, 2]} camera={{ position: [15, 15, 15], fov: 40 }}>
        <Suspense fallback={null}>
          <SoftShadows size={15} samples={16} focus={0.5} />
          <PerspectiveCamera makeDefault position={[15, 12, 15]} />
          <OrbitControls makeDefault minPolarAngle={0} maxPolarAngle={Math.PI / 2.2} enableDamping />
          <AmbientLight intensity={0.4} />
          <DirectionalLight position={[20, 30, 10]} intensity={2.0} castShadow shadow-mapSize={[2048, 2048]} />
          <BuildingModel state={state} />
          <Grid infiniteGrid fadeDistance={60} cellColor="#cbd5e1" sectionColor="#3b82f6" cellSize={1} sectionSize={5} position={[0, -0.01, 0]} />
          <Environment preset="city" />
          <ContactShadows position={[0, -0.02, 0]} opacity={0.3} scale={40} blur={2.5} far={15} />
          <BakeShadows />
        </Suspense>
      </Canvas>
      <div className="absolute top-6 left-6 p-5 bg-white/90 backdrop-blur-md border border-gray-300 rounded-xl shadow-2xl pointer-events-none border-l-4 border-l-blue-600">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 bg-blue-600 rounded-full animate-pulse shadow-[0_0_10px_#2563eb]" />
          <span className="text-[11px] font-black uppercase tracking-[0.2em] text-blue-900">BHA-RENDER PLATINUM</span>
        </div>
        <div className="text-[9px] font-bold text-gray-500 uppercase mt-2">Material Physics & Real-time Selection Active</div>
      </div>
    </div>
  );
};

export default View3D;
