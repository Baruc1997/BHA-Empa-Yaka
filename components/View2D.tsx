
import React, { useRef, useState, useCallback, useEffect } from 'react';
import { BIMState, ElementType, BuildingElement, Point, BHA_MATERIAL_SPECS } from '../types';

interface Props {
  state: BIMState;
  setState: React.Dispatch<React.SetStateAction<BIMState>>;
  selectedTool: ElementType;
  onMouseMove: (coords: { x: number; y: number }) => void;
}

interface Transform {
  x: number;
  y: number;
  k: number;
}

function distToSegment(p: Point, v: Point, w: Point) {
  const l2 = Math.pow(v.x - w.x, 2) + Math.pow(v.y - w.y, 2);
  if (l2 === 0) return Math.sqrt(Math.pow(p.x - v.x, 2) + Math.pow(p.y - v.y, 2));
  let t = ((p.x - v.x) * (w.x - v.x) + (p.y - v.y) * (w.y - v.y)) / l2;
  t = Math.max(0, Math.min(1, t));
  return Math.sqrt(Math.pow(p.x - (v.x + t * (w.x - v.x)), 2) + Math.pow(p.y - (v.y + t * (w.y - v.y)), 2));
}

const View2D: React.FC<Props> = ({ state, setState, selectedTool, onMouseMove }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [transform, setTransform] = useState<Transform>({ x: 100, y: 100, k: 0.8 });
  const [drawingStart, setDrawingStart] = useState<Point | null>(null);
  const [currentMouse, setCurrentMouse] = useState<Point | null>(null);

  const screenToWorld = useCallback((clientX: number, clientY: number): Point => {
    if (!svgRef.current) return { x: 0, y: 0 };
    const rect = svgRef.current.getBoundingClientRect();
    const x = (clientX - rect.left - transform.x) / transform.k;
    const y = (clientY - rect.top - transform.y) / transform.k;
    return { x, y };
  }, [transform]);

  const handleMouseDown = (e: React.MouseEvent) => {
    const worldPos = screenToWorld(e.clientX, e.clientY);
    
    if (selectedTool === ElementType.SETA) {
      let foundId = "";
      for (const el of state.elements) {
        if (el.points.length >= 2) {
          const dist = distToSegment(worldPos, el.points[0], el.points[1]);
          if (dist < 10) {
            foundId = el.id;
            break;
          }
        } else if (el.points.length === 1) {
          const dist = Math.sqrt(Math.pow(worldPos.x - el.points[0].x, 2) + Math.pow(worldPos.y - el.points[0].y, 2));
          if (dist < 15) {
            foundId = el.id;
            break;
          }
        }
      }
      
      setState(prev => ({
        ...prev,
        selectedIds: e.shiftKey ? [...prev.selectedIds, foundId] : (foundId ? [foundId] : [])
      }));
    } else {
      setDrawingStart(worldPos);
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const worldPos = screenToWorld(e.clientX, e.clientY);
    setCurrentMouse(worldPos);
    onMouseMove(worldPos);
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (!drawingStart) return;
    const endPos = screenToWorld(e.clientX, e.clientY);

    if (selectedTool !== ElementType.SETA && selectedTool !== ElementType.MARQUEE) {
      const newElement: BuildingElement = {
        id: `${selectedTool.substring(0,3)}-${Date.now()}`,
        type: selectedTool,
        points: selectedTool === ElementType.TEXT ? [drawingStart] : [drawingStart, endPos],
        height: selectedTool === ElementType.TEXT || selectedTool === ElementType.DIMENSION ? 0 : state.toolSettings.height,
        thickness: selectedTool === ElementType.DIMENSION ? 1 : state.toolSettings.thickness,
        layer: selectedTool === ElementType.TEXT || selectedTool === ElementType.DIMENSION ? 'Drawing.LAYOUT' : state.toolSettings.layer,
        material: state.toolSettings.material,
        elevation: state.toolSettings.elevation,
        text: selectedTool === ElementType.TEXT ? "TEXTO TÉCNICO BHA" : undefined
      };

      setState(prev => ({
        ...prev,
        elements: [...prev.elements, newElement],
        currentCommand: `DRAWING: ${selectedTool} adicionado ao plano.`
      }));
    }

    setDrawingStart(null);
  };

  return (
    <svg 
      ref={svgRef}
      className="w-full h-full cursor-crosshair bg-slate-50"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
    >
      <defs>
        <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
          <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
        </pattern>
        <marker id="tick" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <line x1="1" y1="9" x2="9" y2="1" stroke="currentColor" strokeWidth="2" />
        </marker>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
      
      <g transform={`translate(${transform.x}, ${transform.y}) scale(${transform.k})`}>
        {state.elements.map(el => {
          const isSelected = state.selectedIds.includes(el.id);
          const matSpec = BHA_MATERIAL_SPECS[el.material];
          const color = isSelected ? "#3b82f6" : (matSpec?.color || "#94a3b8");

          if (el.type === ElementType.TEXT) {
            const p = el.points[0];
            return (
              <text 
                key={el.id}
                x={p.x} y={p.y}
                fill={isSelected ? "#3b82f6" : "#334155"}
                fontSize="12"
                fontWeight="bold"
                className="select-none uppercase pointer-events-none"
                style={{ filter: isSelected ? 'drop-shadow(0 0 2px rgba(59,130,246,0.5))' : 'none' }}
              >
                {el.text || "TEXTO"}
              </text>
            );
          }

          if (el.type === ElementType.DIMENSION) {
            const p1 = el.points[0];
            const p2 = el.points[1];
            const dist = Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2)) / 50;
            const midX = (p1.x + p2.x) / 2;
            const midY = (p1.y + p2.y) / 2;
            const angle = Math.atan2(p2.y - p1.y, p2.x - p1.x);

            return (
              <g key={el.id} style={{ color: isSelected ? "#3b82f6" : "#22d3ee" }}>
                <line 
                  x1={p1.x} y1={p1.y}
                  x2={p2.x} y2={p2.y}
                  stroke="currentColor"
                  strokeWidth="1.5"
                  markerStart="url(#tick)"
                  markerEnd="url(#tick)"
                />
                <g transform={`translate(${midX}, ${midY}) rotate(${angle * 180 / Math.PI})`}>
                  <rect x="-15" y="-12" width="30" height="10" fill="white" fillOpacity="0.8" />
                  <text 
                    y="-4" textAnchor="middle" 
                    fontSize="9" fontWeight="black" fill="currentColor"
                  >
                    {dist.toFixed(2)}m
                  </text>
                </g>
              </g>
            );
          }

          if (el.type === ElementType.SECTION) {
            const p1 = el.points[0];
            const p2 = el.points[1];
            return (
              <g key={el.id}>
                <line 
                  x1={p1.x} y1={p1.y}
                  x2={p2.x} y2={p2.y}
                  stroke={isSelected ? "#7e22ce" : "#581c87"}
                  strokeWidth="2"
                  strokeDasharray="10,5"
                />
                <circle cx={p1.x} cy={p1.y} r="10" fill="white" stroke={isSelected ? "#7e22ce" : "#581c87"} strokeWidth="1" />
                <text x={p1.x} y={p1.y} textAnchor="middle" alignmentBaseline="middle" fontSize="10" fontWeight="bold" fill="#581c87">{el.sectionLabel}</text>
                
                <circle cx={p2.x} cy={p2.y} r="10" fill="white" stroke={isSelected ? "#7e22ce" : "#581c87"} strokeWidth="1" />
                <text x={p2.x} y={p2.y} textAnchor="middle" alignmentBaseline="middle" fontSize="10" fontWeight="bold" fill="#581c87">{el.sectionLabel}</text>
              </g>
            );
          }

          if (el.points.length >= 2) {
            return (
              <line 
                key={el.id}
                x1={el.points[0].x} y1={el.points[0].y}
                x2={el.points[1].x} y2={el.points[1].y}
                stroke={color}
                strokeWidth={el.thickness * 50 || 2}
                strokeLinecap="round"
                opacity={el.type === ElementType.ZONE ? 0.3 : 1}
              />
            );
          }
          return null;
        })}

        {drawingStart && currentMouse && (
          <line 
            x1={drawingStart.x} y1={drawingStart.y}
            x2={currentMouse.x} y2={currentMouse.y}
            stroke={selectedTool === ElementType.SECTION ? "#7e22ce" : (selectedTool === ElementType.DIMENSION ? "#22d3ee" : "#3b82f6")}
            strokeWidth={selectedTool === ElementType.SECTION || selectedTool === ElementType.DIMENSION ? 1.5 : state.toolSettings.thickness * 50 || 2}
            strokeDasharray={selectedTool === ElementType.SECTION ? "10,5" : "5,5"}
          />
        )}
      </g>
    </svg>
  );
};

export default View2D;
