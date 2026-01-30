
export enum AppTab {
  VIEW_2D = '2D',
  VIEW_3D = '3D',
  SECTIONS = 'Cortes',
  STATS = 'Estatísticas',
  LAYOUTS = 'Documentação',
  ADMIN = 'Admin',
  BUSINESS = 'Negócio',
  SYNC = 'Colaboração'
}

export enum DisplayMode {
  ESTALEIRO = 'Estaleiro',
  DESIGN = 'Design',
  APRESENTACAO = 'Apresentação'
}

export type Point = { x: number; y: number };

export enum ElementType {
  SETA = 'SETA',
  MARQUEE = 'MARQUEE',
  PAN = 'PAN',
  ERASER = 'ERASER',
  WALL = 'WALL',
  SLAB = 'SLAB',
  COLUMN = 'COLUMN',
  BEAM = 'BEAM',
  ROOF = 'ROOF',
  STAIR = 'STAIR',
  DOOR = 'DOOR',
  WINDOW = 'WINDOW',
  OBJECT = 'OBJECT',
  ZONE = 'ZONE',
  MESH = 'MESH',
  ROAD = 'ROAD',
  BRIDGE_DECK = 'BRIDGE_DECK',
  ABUTMENT = 'ABUTMENT',
  DIMENSION = 'DIMENSION',
  TEXT = 'TEXT',
  FILL = 'FILL',
  LINE = 'LINE',
  CIRCLE = 'CIRCLE',
  POLYLINE = 'POLYLINE',
  AXIS = 'AXIS',
  SECTION = 'SECTION'
}

export type ReferenceLine = 'Face Externa' | 'Centro' | 'Face Interna';
export type ConstructionMethod = 'Simples' | 'Encadeado' | 'Retangular' | 'Retangular Rodado';
export type StructureType = 'Simples' | 'Composta' | 'Perfil Complexo';

// Alterado para string para permitir que o utilizador crie novos materiais no Admin
export type MaterialKey = string;

export type MaterialSpecs = {
  resistencia: string;
  densidade: number; // kg/m3
  condutividade: string;
  custo_base: number; // Preço unitário
  fogo: string;
  color: string;
};

export const BHA_MATERIAL_SPECS: Record<MaterialKey, MaterialSpecs> = {
  "Betão Armado C25/30": {
    resistencia: "25 MPa",
    densidade: 2500,
    condutividade: "1.65 W/mK",
    custo_base: 95.00,
    fogo: "REI 120",
    color: "#94a3b8" 
  },
  "Betão Aparente": {
    resistencia: "30 MPa",
    densidade: 2450,
    condutividade: "1.70 W/mK",
    custo_base: 115.00,
    fogo: "REI 120",
    color: "#64748b" 
  },
  "Tijolo Térmico 20x20": {
    resistencia: "5 MPa",
    densidade: 800,
    condutividade: "0.45 W/mK",
    custo_base: 0.85,
    fogo: "REI 90",
    color: "#b45309"
  },
  "Vidro Duplo (6+12+6)": {
    resistencia: "N/A",
    densidade: 2500,
    condutividade: "2.8 W/m2K",
    custo_base: 120.00,
    fogo: "E 30",
    color: "#38bdf8"
  },
  "Estrutura Metálica": {
    resistencia: "S275",
    densidade: 7850,
    condutividade: "50 W/mK",
    custo_base: 150.00,
    fogo: "R 30",
    color: "#475569"
  },
  "Madeira Estrutural": {
    resistencia: "C24",
    densidade: 500,
    condutividade: "0.13 W/mK",
    custo_base: 45.00,
    fogo: "R 30",
    color: "#78350f"
  },
  "Asfalto Rodoviário": {
    resistencia: "AC 20",
    densidade: 2400,
    condutividade: "0.75 W/mK",
    custo_base: 65.00,
    fogo: "N/A",
    color: "#1e293b"
  }
};

export type BuildingElement = {
  id: string;
  type: ElementType;
  points: Point[]; 
  height: number;
  thickness: number;
  material: MaterialKey;
  layer: string;
  elevation?: number;
  hostId?: string;
  text?: string;
  objectType?: string;
  isError?: boolean; 
  zoneName?: string;
  area?: number;
  width?: number;
  openingAngle?: number;
  isFlippedX?: boolean;
  isFlippedY?: boolean;
  axisLabel?: string;
  sectionDepth?: number;
  sectionLabel?: string;
  markerStyle?: 'Archi' | 'Triangle' | 'Simple';
};

export type BIMState = {
  elements: BuildingElement[];
  roofSlope: number; 
  selectedIds: string[];
  renderMode: 'technical' | 'realistic';
  displayMode: DisplayMode;
  currency: string;
  materialSettings: Record<MaterialKey, MaterialSpecs>;
  isKillSwitchActive: boolean;
  activeFloor: string;
  activeView: string;
  toolSettings: ToolSettings;
  currentCommand: string;
  scale: string;
  zoom: number;
  angle: number;
  penSet: string;
  modelViewOptions: string;
  graphicOverrides: string;
  mvoOpenDoors: boolean; 
};

export type ToolSettings = {
  height: number;
  thickness: number;
  elevation: number;
  layer: string;
  material: MaterialKey;
  referenceLine: ReferenceLine;
  constructionMethod: ConstructionMethod;
  structureType: StructureType;
  idPrefix: string;
  linkedFloorTop: string;
  linkedFloorBase: string;
  zoneName?: string;
  width?: number;
  openingAngle?: number;
};
