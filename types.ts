
export enum BudgetCategory {
  DEMOLITION = 'I. DEMOLICIÓN',
  MASONRY = 'II. ALBAÑILERÍA Y CONSTRUCCIÓN',
  WOODWORK = 'III. CARPINTERÍA DE MADERA',
  PAINTING = 'IV. PINTURA',
  PLUMBING = 'V. FONTANERÍA',
  ELECTRICITY = 'VI. ELECTRICIDAD',
  METAL_PVC_JOINERY = 'VII. CARPINTERÍA METÁLICA Y PVC',
  HVAC = 'VIII. CALEFACCIÓN Y CLIMATIZACIÓN',
  ILLUMINATION = 'IX. ILUMINACIÓN',
  GLAZING = 'X. CRISTALERÍA',
  KITCHEN_APPLIANCES = 'XI. COCINA Y ELECTRODOMÉSTICOS',
  FIXTURES_FINISHES = 'XII. EQUIPAMIENTO Y ACABADOS',
  VENTILATION = 'XIII. VENTILACIÓN',
  GENERAL_SERVICES = 'XIV. SERVICIOS GENERALES',
}

export interface CatalogItem {
  category: BudgetCategory;
  code: string;
  description: string;
  unit: string;
  logic: string; // The inclusion logic from the catalog
}

export interface GeneratedBudgetItem {
  category: BudgetCategory;
  code: string;
  description: string;
  unit: string;
  quantity: number;
  priceUnit: string; // Left blank for providers to fill
  priceTotal: string; // Left blank for providers to fill
}

export interface GeminiAnalysisResponse {
  hasMajorDemolition: boolean;
  hasDoorOrWardrobeRemoval: boolean;
  hasDoorChanges: boolean;
  hasPainting: boolean;
  hasPlumbingInstallation: boolean;
  hasElectricalInstallation: boolean;
  hasFullElectricalInstallOrPanelChange: boolean;
  hasDemolitionPlumbing: boolean;
  hasDemolitionElectrical: boolean;
  hasDemolitionShowerBath: boolean;
  hasDemolitionTiling: boolean;
  hasDemolitionFlooring: boolean;
  hasDemolitionFalseCeilings: boolean;
  hasNewPartitions: boolean;
  hasNewFlooring: boolean;
  hasNewTiling: boolean;
  hasExteriorDoorChanges: boolean;
  hasWindowChanges: boolean;
  hasRadiantFloorSystem: boolean;
  hasAerothermalSystem: boolean;
  hasNewLightFixtures: boolean;
  hasShowerScreen: boolean;
  hasNewKitchen: boolean;
  hasNewKitchenCountertop: boolean;
  hasNewAppliances: boolean;
  hasShowerTray: boolean;
  hasNewFloorMaterialSupply: boolean;
  hasNewWallTileSupply: boolean;
  hasShowerFaucetSet: boolean;
  hasSuspendedToilet: boolean;
  hasBasinFaucet: boolean;
  hasBathroomMirror: boolean;
  hasBathroomVanity: boolean;
  hasBathroomExtractor: boolean;
  hasGeneralCleaning: boolean;
  
  // New flags based on detailed user requirements
  hasKitchenFixedFurnitureRemoval: boolean;
  hasBaseboardRemoval: boolean;
  hasExteriorJoineryRemoval: boolean;
  hasWallDemolition: boolean;
  hasWallPlasterboardCovering: boolean;
  hasConcealedCisternWall: boolean;
  hasBathroomNiche: boolean;
  hasNewFalseCeiling: boolean;
  hasSlidingDoors: boolean;
  hasSlidingDoorCasing: boolean;
  hasNewWardrobes: boolean;
  hasDoorLacquering: boolean;
  hasTapedBaseboardsLacquering: boolean;
  hasRailPainting: boolean;
  hasThermostatPoints: boolean;
  hasAerothermalPowerPoint: boolean;
  hasDataPoint: boolean;
  hasNewLayout: boolean; // For "Nueva distribución"
  
  doorCount: number | null;
  paintingArea: number | null;
  plumbingPoints: number | null;
  electricalPoints: number | null;
  windowCount: number | null;
  radiantFloorArea: number | null; // For H-01
  kitchenCountertopLength: number | null; // For K-02
  floorMaterialArea: number | null; // For EQ-02
  wallTileArea: number | null; // For EQ-03
  baseboardLength: number | null; // For A-06 or D-10
  wardrobeLinearMeters: number | null; // For C-03, C-04
  wallPlasterboardArea: number | null; // For A-01, A-12
  falseCeilingArea: number | null; // For A-09
  partitionWallArea: number | null; // For A-03, D-12
}
