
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
  INSULATION = 'XV. AISLAMIENTO',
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
  // High-level flags for general project scope (fewer, broader flags)
  hasMajorDemolition: boolean;
  hasPainting: boolean;
  hasPlumbingInstallation: boolean; // General trigger for any plumbing work
  hasElectricalInstallation: boolean; // General trigger for any electrical work
  hasNewKitchen: boolean;
  hasRadiantFloorSystem: boolean;
  hasAerothermalSystem: boolean;
  hasAirConditioning: boolean; // For H-10 splits
  hasNewLayout: boolean; // For "Nueva distribución"
  hasNewWardrobes: boolean; // For C-03/C-04 or C-07
  hasGeneralCleaning: boolean; // For SG-01
  hasDoorChanges: boolean; // For C-01, C-05, C-06, C-08
  hasWindowChanges: boolean; // For M-02, M-03
  hasDoorLacquering: boolean; // For P-01
  hasBaseboardRemoval: boolean; // For D-10
  hasExteriorJoineryRemoval: boolean; // For D-11
  hasWallDemolition: boolean; // For D-12
  hasNewFalseCeiling: boolean; // For D-09, A-09
  hasShowerScreen: boolean; // For CR-01
  hasGlassPanelOnWall: boolean; // For CR-03
  hasArmoireMirrors: boolean; // For CR-05
  hasKitchenCountertop: boolean; // For K-02
  hasAppliancesIncluded: boolean; // If any appliance is mentioned
  hasFinishingMaterials: boolean; // For EQ-16

  // Directly identified item codes by Gemini based on detailed analysis
  identifiedItemCodes: string[];

  // Quantities (retained as they are directly extracted)
  doorCount: number | null;
  paintingArea: number | null;
  plumbingPoints: number | null;
  electricalPoints: number | null;
  windowCount: number | null;
  radiantFloorArea: number | null;
  kitchenCountertopLength: number | null;
  floorMaterialArea: number | null;
  wallTileArea: number | null;
  baseboardLength: number | null;
  wardrobeLinearMeters: number | null; // For C-03, C-04
  wallPlasterboardArea: number | null; // For A-01, A-12, A-03
  falseCeilingArea: number | null; // For A-09, D-09
  partitionWallArea: number | null; // For A-03, D-12
  splitUnitCount: number | null; // For H-10
  doorFrameTapedLength: number | null; // For C-08
  wardrobeModuleCount: number | null; // For C-07
  glassPanelOnWallArea: number | null; // For CR-03
  mirrorCount: number | null; // For CR-05
  showerScreenCount: number | null;
  stairFlooringFinishLength: number | null; // For A-25
  stairFlooringMaterialArea: number | null; // For EQ-14
  kitchenBacksplashArea: number | null; // For EQ-15
}
