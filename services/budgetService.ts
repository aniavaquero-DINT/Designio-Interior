
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { BUDGET_CATALOG, MOCK_GEMINI_RESPONSE } from "../constants"; // Import MOCK_GEMINI_RESPONSE
import { CatalogItem, GeneratedBudgetItem, GeminiAnalysisResponse, BudgetCategory } from "../types";

/**
 * Retries an asynchronous function with exponential backoff if specific errors occur.
 *
 * @template T The expected return type of the function.
 * @param {Function} fn The asynchronous function to retry.
 * @param {any[]} args The arguments to pass to the function.
 * @param {number} [maxRetries=3] The maximum number of retry attempts.
 * @param {number} [initialDelayMs=1000] The initial delay in milliseconds before the first retry.
 * @param {number} [backoffFactor=2] The factor by which the delay increases with each retry.
 * @returns {Promise<T>} A promise that resolves with the function's result or rejects after all retries fail.
 */
export async function retryWithExponentialBackoff<T>(
  fn: (...args: any[]) => Promise<T>,
  args: any[],
  maxRetries: number = 3,
  initialDelayMs: number = 1000, // 1 second
  backoffFactor: number = 2,
): Promise<T> {
  let attempt = 0;
  while (attempt < maxRetries) {
    try {
      return await fn(...args);
    } catch (e: any) {
      console.error(`Attempt ${attempt + 1}/${maxRetries} failed:`, e);
      // Check if it's a 503 UNAVAILABLE error from GoogleGenAI SDK or an overload message
      if (e.error?.code === 503 || e.message?.includes("overloaded") || e.message?.includes("UNAVAILABLE")) {
        attempt++;
        if (attempt < maxRetries) {
          const delay = initialDelayMs * Math.pow(backoffFactor, attempt - 1);
          console.log(`Retrying in ${delay / 1000} seconds...`);
          await new Promise((resolve) => setTimeout(resolve, delay));
        } else {
          // Changed error message to be more specific for the fallback logic in App.tsx
          throw new Error("API_OVERLOADED_FALLBACK_TO_MOCK");
        }
      } else {
        // Re-throw if it's not a recoverable error
        throw e;
      }
    }
  }
  // This line should theoretically not be reached if maxRetries logic is correct,
  // but included as a failsafe.
  throw new Error("Unknown error occurred during retries.");
}


export async function generateBudget(
  workDescription: string,
  keyMeasurements: string,
): Promise<GeneratedBudgetItem[]> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const model = "gemini-2.5-flash"; // Suitable for text analysis tasks

  const prompt = `
  Como un Especialista Senior en Presupuestos de Construcción y Reformas ('Designio Interior'), analiza la siguiente "Descripción del Trabajo" y "Mediciones Clave".
  Tu objetivo es identificar las principales áreas de trabajo, extraer cantidades explícitas y, crucialmente, identificar los CÓDIGOS de las partidas del catálogo que son directamente aplicables o fuertemente implicadas por la descripción del trabajo.
  
  **Descripción del Trabajo:** "${workDescription}"
  **Mediciones Clave:** "${keyMeasurements}"

  Devuelve tus hallazgos como un objeto JSON con la estructura definida.
  `;

  let geminiOutput: GeminiAnalysisResponse;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: model,
      contents: [{ text: prompt }], // Use contents array with text object
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            hasMajorDemolition: { type: Type.BOOLEAN },
            hasPainting: { type: Type.BOOLEAN },
            hasPlumbingInstallation: { type: Type.BOOLEAN },
            hasElectricalInstallation: { type: Type.BOOLEAN },
            hasNewKitchen: { type: Type.BOOLEAN },
            hasRadiantFloorSystem: { type: Type.BOOLEAN },
            hasAerothermalSystem: { type: Type.BOOLEAN },
            hasAirConditioning: { type: Type.BOOLEAN },
            hasNewLayout: { type: Type.BOOLEAN },
            hasNewWardrobes: { type: Type.BOOLEAN },
            hasGeneralCleaning: { type: Type.BOOLEAN },
            hasDoorChanges: { type: Type.BOOLEAN },
            hasWindowChanges: { type: Type.BOOLEAN },
            hasDoorLacquering: { type: Type.BOOLEAN },
            hasBaseboardRemoval: { type: Type.BOOLEAN },
            hasExteriorJoineryRemoval: { type: Type.BOOLEAN },
            hasWallDemolition: { type: Type.BOOLEAN },
            hasNewFalseCeiling: { type: Type.BOOLEAN },
            hasShowerScreen: { type: Type.BOOLEAN },
            hasGlassPanelOnWall: { type: Type.BOOLEAN },
            hasArmoireMirrors: { type: Type.BOOLEAN },
            hasKitchenCountertop: { type: Type.BOOLEAN },
            hasAppliancesIncluded: { type: Type.BOOLEAN },
            hasFinishingMaterials: { type: Type.BOOLEAN },
            identifiedItemCodes: { type: Type.ARRAY, items: { type: Type.STRING } },
            doorCount: { type: Type.NUMBER, nullable: true },
            paintingArea: { type: Type.NUMBER, nullable: true },
            plumbingPoints: { type: Type.NUMBER, nullable: true },
            electricalPoints: { type: Type.NUMBER, nullable: true },
            windowCount: { type: Type.NUMBER, nullable: true },
            radiantFloorArea: { type: Type.NUMBER, nullable: true },
            kitchenCountertopLength: { type: Type.NUMBER, nullable: true },
            floorMaterialArea: { type: Type.NUMBER, nullable: true },
            wallTileArea: { type: Type.NUMBER, nullable: true },
            baseboardLength: { type: Type.NUMBER, nullable: true },
            wardrobeLinearMeters: { type: Type.NUMBER, nullable: true },
            wallPlasterboardArea: { type: Type.NUMBER, nullable: true },
            falseCeilingArea: { type: Type.NUMBER, nullable: true },
            partitionWallArea: { type: Type.NUMBER, nullable: true },
            splitUnitCount: { type: Type.NUMBER, nullable: true },
            doorFrameTapedLength: { type: Type.NUMBER, nullable: true },
            wardrobeModuleCount: { type: Type.NUMBER, nullable: true },
            glassPanelOnWallArea: { type: Type.NUMBER, nullable: true },
            mirrorCount: { type: Type.NUMBER, nullable: true },
            showerScreenCount: { type: Type.NUMBER, nullable: true },
            stairFlooringFinishLength: { type: Type.NUMBER, nullable: true },
            stairFlooringMaterialArea: { type: Type.NUMBER, nullable: true },
            kitchenBacksplashArea: { type: Type.NUMBER, nullable: true },
          },
          required: [
            'hasMajorDemolition', 'hasPainting', 'hasPlumbingInstallation',
            'hasElectricalInstallation', 'hasNewKitchen', 'hasRadiantFloorSystem',
            'hasAerothermalSystem', 'hasAirConditioning', 'hasNewLayout',
            'hasNewWardrobes', 'hasGeneralCleaning', 'hasDoorChanges',
            'hasWindowChanges', 'hasDoorLacquering', 'hasBaseboardRemoval',
            'hasExteriorJoineryRemoval', 'hasWallDemolition', 'hasNewFalseCeiling',
            'hasShowerScreen', 'hasGlassPanelOnWall', 'hasArmoireMirrors',
            'hasKitchenCountertop', 'hasAppliancesIncluded', 'hasFinishingMaterials',
            'identifiedItemCodes'
          ],
        },
        temperature: 0.2, // Keep it precise
      },
    });
    geminiOutput = JSON.parse(response.text.trim());
  } catch (apiError: any) {
    if (apiError.message === "API_OVERLOADED_FALLBACK_TO_MOCK") {
      console.warn("Gemini API overloaded. Falling back to mock response.");
      geminiOutput = MOCK_GEMINI_RESPONSE;
      // Adjust mock quantities/flags based on current user input if desired,
      // but for now, use fixed mock.
      geminiOutput.paintingArea = keyMeasurements.includes("Superficie de pintura") ? parseFloat(keyMeasurements.split("Superficie de pintura:")[1].split("m²")[0].trim()) : MOCK_GEMINI_RESPONSE.paintingArea;
      geminiOutput.doorCount = keyMeasurements.includes("Unidades de puertas a cambiar") ? parseFloat(keyMeasurements.split("Unidades de puertas a cambiar:")[1].split("uds.")[0].trim()) : MOCK_GEMINI_RESPONSE.doorCount;
      geminiOutput.electricalPoints = keyMeasurements.includes("Puntos de electricidad nuevos") ? parseFloat(keyMeasurements.split("Puntos de electricidad nuevos")[1].split("uds.")[0].trim()) : MOCK_GEMINI_RESPONSE.electricalPoints;
      geminiOutput.plumbingPoints = keyMeasurements.includes("Puntos de fontanería nuevos") ? parseFloat(keyMeasurements.split("Puntos de fontanería nuevos")[1].split("uds.")[0].trim()) : MOCK_GEMINI_RESPONSE.plumbingPoints;
      geminiOutput.windowCount = keyMeasurements.includes("Ventanas nuevas") ? parseFloat(keyMeasurements.split("Ventanas nuevas:")[1].split("uds.")[0].trim()) : MOCK_GEMINI_RESPONSE.windowCount;
      geminiOutput.radiantFloorArea = keyMeasurements.includes("Superficie de suelo radiante") ? parseFloat(keyMeasurements.split("Superficie de suelo radiante:")[1].split("m²")[0].trim()) : MOCK_GEMINI_RESPONSE.radiantFloorArea;
      geminiOutput.wallTileArea = keyMeasurements.includes("Superficie de alicatado en baño") ? parseFloat(keyMeasurements.split("Superficie de alicatado en baño:")[1].split("m²")[0].trim()) : MOCK_GEMINI_RESPONSE.wallTileArea;
      geminiOutput.floorMaterialArea = keyMeasurements.includes("Superficie de solado en baño") ? parseFloat(keyMeasurements.split("Superficie de solado en baño:")[1].split("m²")[0].trim()) : MOCK_GEMINI_RESPONSE.floorMaterialArea;
      geminiOutput.wardrobeLinearMeters = keyMeasurements.includes("Metros lineales de frentes de armario") ? parseFloat(keyMeasurements.split("Metros lineales de frentes de armario:")[1].split("ml")[0].trim()) : MOCK_GEMINI_RESPONSE.wardrobeLinearMeters;
      geminiOutput.partitionWallArea = keyMeasurements.includes("Metros cuadrados de tabique de pladur") ? parseFloat(keyMeasurements.split("Metros cuadrados de tabique de pladur:")[1].split("m²")[0].trim()) : MOCK_GEMINI_RESPONSE.partitionWallArea;
      geminiOutput.falseCeilingArea = keyMeasurements.includes("Metros cuadrados de falso techo en baño") ? parseFloat(keyMeasurements.split("Metros cuadrados de falso techo en baño:")[1].split("m²")[0].trim()) : MOCK_GEMINI_RESPONSE.falseCeilingArea;
      geminiOutput.glassPanelOnWallArea = keyMeasurements.includes("Superficie de cristal sobre muro") ? parseFloat(keyMeasurements.split("Superficie de cristal sobre muro:")[1].split("m²")[0].trim()) : MOCK_GEMINI_RESPONSE.glassPanelOnWallArea;
      geminiOutput.mirrorCount = keyMeasurements.includes("Cantidad de espejos en armarios") ? parseFloat(keyMeasurements.split("Cantidad de espejos en armarios:")[1].split("uds.")[0].trim()) : MOCK_GEMINI_RESPONSE.mirrorCount;
      geminiOutput.showerScreenCount = keyMeasurements.includes("mampara de ducha nueva") ? 1 : MOCK_GEMINI_RESPONSE.showerScreenCount; // Simple detection for shower screen
      // For general flags like hasNewKitchen, hasRadiantFloorSystem, etc., the mock should ideally reflect if the current input implies them.
      // For simplicity, sticking to the hardcoded mock for flags and basic extraction for numeric for now.
    } else {
      throw apiError; // Re-throw other types of errors
    }
  }


  const includedCodes = new Set<string>();

  // Step 1: Add codes directly identified by Gemini or from mock
  if (geminiOutput.identifiedItemCodes) {
    geminiOutput.identifiedItemCodes.forEach(code => includedCodes.add(code));
  }

  // Step 2: Add codes based on high-level semantic flags from Gemini
  // Handle "Reforma integral" first to ensure a baseline of comprehensive items
  if (geminiOutput.hasMajorDemolition) {
    includedCodes.add("D-01"); // General Demolition
    includedCodes.add("SG-01"); // General Cleaning
    if (!includedCodes.has("P-07")) includedCodes.add("P-07"); // General painting
    if (!includedCodes.has("P-08")) includedCodes.add("P-08"); // General painting
    if (!includedCodes.has("E-01") && geminiOutput.electricalPoints && geminiOutput.electricalPoints > 0) includedCodes.add("E-01"); // General electricity
    if (!includedCodes.has("E-05")) includedCodes.add("E-05"); // New protection panel if integral
  }

  // Handle Plumbing Installation (often implies a bathroom or kitchen context)
  if (geminiOutput.hasPlumbingInstallation) {
    // If general plumbing, ensure some demolition and masonry aid is considered
    includedCodes.add("D-02");
    // If a bathroom or kitchen, more specific items will be added later.
  }

  // Handle Electrical Installation (often implies a room context)
  if (geminiOutput.hasElectricalInstallation) {
    // If general electrical, ensure some demolition and masonry aid is considered
    includedCodes.add("D-03");
  }


  // Handle Bathroom Work (implied by plumbing or specific items)
  const isBathroomWorkImplied = geminiOutput.hasPlumbingInstallation || includedCodes.has("F-03") || includedCodes.has("F-04") || includedCodes.has("F-05") || includedCodes.has("F-06") || includedCodes.has("CR-01") || geminiOutput.showerScreenCount;

  if (isBathroomWorkImplied) {
    // Demolitions related to bathroom
    if (!includedCodes.has("D-06")) includedCodes.add("D-06"); // Shower/Bath Demolition
    if (!includedCodes.has("D-07")) includedCodes.add("D-07"); // Tiling Demolition
    if (!includedCodes.has("D-08")) includedCodes.add("D-08"); // Flooring Demolition

    // Masonry related to bathroom
    if (!includedCodes.has("A-05")) includedCodes.add("A-05"); // Tiling installation
    if (!includedCodes.has("A-04")) includedCodes.add("A-04"); // Flooring installation
    if (workDescription.toLowerCase().includes("cisterna empotrada") || workDescription.toLowerCase().includes("inodoro suspendido")) includedCodes.add("A-07"); // Concealed cistern
    if (workDescription.toLowerCase().includes("hornacina")) includedCodes.add("A-08"); // Niche
    if (workDescription.toLowerCase().includes("falso techo")) includedCodes.add("A-09"); // False Ceiling
    if (workDescription.toLowerCase().includes("tabique bajo duchas")) includedCodes.add("A-23"); // Shower partition

    // Plumbing specific to bathrooms (if not explicitly added by Gemini)
    if (!includedCodes.has("F-03") && !includedCodes.has("F-04") && !includedCodes.has("F-05") && !includedCodes.has("F-06")) {
      if (geminiOutput.plumbingPoints && geminiOutput.plumbingPoints > 0) {
        if (geminiOutput.plumbingPoints === 3) includedCodes.add("F-05"); // Typical 3 points for a single bath
        else includedCodes.add("F-03"); // Assume aseo otherwise
      }
    }
    // Ensure fixture assembly is added if plumbing is there
    if (!includedCodes.has("F-08")) includedCodes.add("F-08"); // Toilet assembly
    if (!includedCodes.has("F-09") && workDescription.toLowerCase().includes("mueble baño")) includedCodes.add("F-09"); // Vanity assembly

    // Electrical specific to bathrooms (extractor, light)
    if (!includedCodes.has("V-01")) includedCodes.add("V-01"); // Extractor
    if (!includedCodes.has("V-03")) includedCodes.add("V-03"); // Forced extraction
    if (geminiOutput.electricalPoints && geminiOutput.electricalPoints > 0 && !includedCodes.has("E-01")) includedCodes.add("E-01"); // Light/Socket points

    // Fixtures/Finishes for bathroom
    if (!includedCodes.has("EQ-01")) includedCodes.add("EQ-01"); // Shower tray
    if (!includedCodes.has("EQ-04")) includedCodes.add("EQ-04"); // Shower faucet
    if (!includedCodes.has("EQ-05")) includedCodes.add("EQ-05"); // Toilet
    if (!includedCodes.has("EQ-06")) includedCodes.add("EQ-06"); // Basin faucet
    if (!includedCodes.has("EQ-07")) includedCodes.add("EQ-07"); // Mirror
    if (!includedCodes.has("EQ-08") && workDescription.toLowerCase().includes("mueble baño")) includedCodes.add("EQ-08"); // Vanity unit
    if (!includedCodes.has("EQ-09")) includedCodes.add("EQ-09"); // Drain valve
    if (!includedCodes.has("EQ-10") && (workDescription.toLowerCase().includes("columna ducha") || workDescription.toLowerCase().includes("ducha nueva"))) includedCodes.add("EQ-10"); // Shower column
    if (!includedCodes.has("CR-01") && geminiOutput.hasShowerScreen) includedCodes.add("CR-01"); // Shower screen
  }


  // Handle Kitchen
  if (geminiOutput.hasNewKitchen) {
    includedCodes.add("K-01"); // Kitchen furniture
    includedCodes.add("K-02"); // Kitchen countertop
    includedCodes.add("D-04"); // Demolition of fixed furniture (old kitchen)
    includedCodes.add("D-02"); // Plumbing demolition (for kitchen)
    includedCodes.add("D-03"); // Electrical demolition (for kitchen)
    includedCodes.add("D-07"); // Tiling demolition (for kitchen)
    includedCodes.add("D-08"); // Flooring demolition (for kitchen)
    includedCodes.add("A-04"); // New flooring (for kitchen)
    includedCodes.add("A-05"); // New tiling (for kitchen)
    includedCodes.add("F-01"); // Kitchen plumbing
    if (!includedCodes.has("E-01")) includedCodes.add("E-01"); // Electrical points (for kitchen)
    includedCodes.add("V-02"); // Kitchen exhaust
    includedCodes.add("EQ-02"); // Flooring material supply
    includedCodes.add("EQ-03"); // Tiling material supply
    includedCodes.add("K-12"); // Kitchen sink
    includedCodes.add("K-13"); // Kitchen faucet

    // Default common appliances if not specified
    if (!includedCodes.has("K-03")) includedCodes.add("K-03"); // Cooktop
    if (!includedCodes.has("K-05")) includedCodes.add("K-05"); // Dishwasher
    if (!includedCodes.has("K-06")) includedCodes.add("K-06"); // Range hood
    if (!includedCodes.has("K-07")) includedCodes.add("K-07"); // Microwave
    if (!includedCodes.has("K-08")) includedCodes.add("K-08"); // Oven
    includedCodes.add("K-11"); // Appliance transport if any appliance
  }


  // Handle Radiant Floor / Aerothermal
  if (geminiOutput.hasRadiantFloorSystem || geminiOutput.hasAerothermalSystem) {
    includedCodes.add("D-08"); // Flooring demolition (entire house if radiant floor)
    includedCodes.add("D-10"); // Baseboard removal
    includedCodes.add("A-04"); // New flooring
    includedCodes.add("A-06"); // Baseboard installation
    includedCodes.add("E-02"); // Thermostat points (electrical)
    includedCodes.add("EQ-02"); // Floor material supply

    if (geminiOutput.hasRadiantFloorSystem) {
      includedCodes.add("H-01"); // Radiant Floor Panel
      includedCodes.add("H-03"); // Piping
      includedCodes.add("H-04"); // Additive
      includedCodes.add("H-05"); // Manifold
      includedCodes.add("H-06"); // Thermostats
      includedCodes.add("H-07"); // Actuators
      includedCodes.add("H-08"); // General items
      includedCodes.add("A-13"); // Plaston
      includedCodes.add("A-14"); // Recrecido
    }
    if (geminiOutput.hasAerothermalSystem) {
      includedCodes.add("H-02"); // Aerothermal Unit
      includedCodes.add("H-09"); // Refrigeration line
      includedCodes.add("E-03"); // Aerothermal power point
      includedCodes.add("F-13"); // Aerothermal plumbing point
      includedCodes.add("A-24"); // Bancada exterior
    }
  }


  // Handle Air Conditioning (Splits)
  if (geminiOutput.hasAirConditioning) {
    includedCodes.add("H-10"); // AC Split unit
    if (!includedCodes.has("E-01")) includedCodes.add("E-01"); // Electrical points for AC
  }


  // Handle New Layout (Nueva distribución)
  if (geminiOutput.hasNewLayout) {
    includedCodes.add("D-12"); // Demolition of partitions
    includedCodes.add("A-03"); // New partitions (pladur)
    if (!includedCodes.has("D-08")) includedCodes.add("D-08"); // Flooring demolition (in new areas)
    if (!includedCodes.has("A-04")) includedCodes.add("A-04"); // New flooring (in new areas)
    if (workDescription.toLowerCase().includes("puertas correderas")) includedCodes.add("C-05"); // Sliding doors
    if (includedCodes.has("C-05")) includedCodes.add("A-11"); // Sliding door casing
    if (workDescription.toLowerCase().includes("falso techo")) { // If new layout implies false ceiling
      if (!includedCodes.has("A-09")) includedCodes.add("A-09");
      if (!includedCodes.has("D-09")) includedCodes.add("D-09");
    }
  }


  // Handle Wardrobes (Armarios nuevos)
  if (geminiOutput.hasNewWardrobes) {
    includedCodes.add("D-04"); // Demolition of old wardrobes
    if (geminiOutput.wardrobeModuleCount && geminiOutput.wardrobeModuleCount > 0) {
      includedCodes.add("C-07"); // Module if count provided
    } else {
      includedCodes.add("C-03"); // Fronts
      includedCodes.add("C-04"); // Interiors
    }
  }


  // Handle Door Changes (Cambiar todas las puertas)
  if (geminiOutput.hasDoorChanges) {
    includedCodes.add("D-05"); // Interior carpentry removal
    includedCodes.add("C-01"); // New interior doors (default type)
    includedCodes.add("C-02"); // Manivelas
    includedCodes.add("C-08"); // Premarcos y tapetas (as they are usually changed with doors)
    includedCodes.add("A-02"); // Premarcos finishing
  }


  // Handle Window Changes (Cambio de ventanas)
  if (geminiOutput.hasWindowChanges) {
    includedCodes.add("D-11"); // Exterior carpentry removal
    includedCodes.add("M-02"); // New window (default type)
    includedCodes.add("A-02"); // Premarcos finishing
  }


  // Handle Painting
  if (geminiOutput.hasPainting) {
    // If general painting, assume vertical and horizontal painting unless smoothing is explicit
    if (!includedCodes.has("P-07") && !workDescription.toLowerCase().includes("alisado vertical")) includedCodes.add("P-07");
    if (!includedCodes.has("P-08") && !workDescription.toLowerCase().includes("alisado horizontal")) includedCodes.add("P-08");

    // If any painting of walls/ceilings or smoothing, assume baseboard removal/installation
    if (includedCodes.has("P-05") || includedCodes.has("P-06") || includedCodes.has("P-07") || includedCodes.has("P-08")) {
      if (!includedCodes.has("D-10")) includedCodes.add("D-10"); // Baseboard removal
      if (!includedCodes.has("A-06")) includedCodes.add("A-06"); // Baseboard installation
    }
  }


  // Handle Door Lacquering (Pintura de puertas)
  if (geminiOutput.hasDoorLacquering) {
    includedCodes.add("P-01"); // Door lacquering
    includedCodes.add("P-03"); // Taped lacquering
    includedCodes.add("D-05"); // Removal of doors for lacquering
    if (!includedCodes.has("C-02")) includedCodes.add("C-02"); // Manivelas (if not explicitly added for new doors)
  }


  // Handle Specific Material/Fixture additions (from text)
  if (geminiOutput.hasShowerScreen) {
    if (!includedCodes.has("CR-01")) includedCodes.add("CR-01"); // Shower screen supply
    if (!includedCodes.has("CR-02")) includedCodes.add("CR-02"); // Shower screen installation
  }
  if (geminiOutput.hasGlassPanelOnWall) {
    if (!includedCodes.has("CR-03")) includedCodes.add("CR-03"); // Glass panel supply
    if (!includedCodes.has("CR-04")) includedCodes.add("CR-04"); // Glass panel installation
  }
  if (geminiOutput.hasArmoireMirrors) {
    if (!includedCodes.has("CR-05")) includedCodes.add("CR-05"); // Armoire mirrors supply/installation
  }
  if (geminiOutput.hasFinishingMaterials) {
    if (!includedCodes.has("EQ-16")) includedCodes.add("EQ-16"); // Finishing materials
  }
  if (geminiOutput.hasGeneralCleaning) {
    if (!includedCodes.has("SG-01")) includedCodes.add("SG-01"); // General cleaning
  }
  // Check for specific cerrajería mentions not covered by high-level flags
  if (workDescription.toLowerCase().includes("puertas correderas de hierro") && !includedCodes.has("M-04")) includedCodes.add("M-04");
  if (workDescription.toLowerCase().includes("puerta de garaje") && !includedCodes.has("M-05")) includedCodes.add("M-05");
  if (workDescription.toLowerCase().includes("cristal industrial") && !includedCodes.has("M-06")) includedCodes.add("M-06");


  // Step 3: Apply strict cross-dependencies regardless of initial Gemini identification or high-level flags
  // These are rules that MUST always be followed if a prerequisite item is present.

  // D. DEMOLITION
  if (includedCodes.has("D-08") && !includedCodes.has("D-10")) includedCodes.add("D-10"); // If removing floor, remove baseboard
  if (includedCodes.has("D-12") && !includedCodes.has("D-08") && geminiOutput.hasNewLayout) includedCodes.add("D-08"); // New partition implies some floor work

  // A. MASONRY
  // A-02: Premarcos finishing. Dependent on new doors/windows/frames.
  if (
    includedCodes.has("C-01") || includedCodes.has("C-05") || includedCodes.has("C-08") || // New doors/premarcos
    includedCodes.has("M-02") || includedCodes.has("M-03") || // New windows/glass doors
    includedCodes.has("M-04") // Iron sliding doors also need finishing
  ) {
    includedCodes.add("A-02");
  }
  // A-06: Rodapié. If new floor, install new baseboard
  if (includedCodes.has("A-04")) includedCodes.add("A-06");
  // A-10: Ayuda de albañilería a instalaciones (very broad dependency)
  if (
    Array.from(includedCodes).some(code => code.startsWith('F-')) ||
    Array.from(includedCodes).some(code => code.startsWith('E-')) ||
    Array.from(includedCodes).some(code => code.startsWith('H-')) ||
    Array.from(includedCodes).some(code => code.startsWith('V-')) ||
    Array.from(includedCodes).some(code => code.startsWith('M-')) || // Metal joinery installations often need masonry aid
    includedCodes.has("CR-02") || includedCodes.has("CR-04") || // Glazing installations are services
    includedCodes.has("A-26") || // Cassette Chimney installation
    geminiOutput.hasMajorDemolition
  ) {
    includedCodes.add("A-10");
  }
  // A-11: Casoneto if C-05
  if (includedCodes.has("C-05")) includedCodes.add("A-11");
  // A-13, A-14 (Plastón, Recrecido) if H-01
  if (includedCodes.has("H-01")) {
    includedCodes.add("A-13");
    includedCodes.add("A-14");
  }
  // A-24 (Bancada for aerotermia) if H-02
  if (includedCodes.has("H-02")) includedCodes.add("A-24");
  // A-25 (Acabado escalones) if A-15
  if (includedCodes.has("A-15")) includedCodes.add("A-25");

  // C. WOODWORK
  // C-02: Manivelas. If new doors or lacquering
  if (includedCodes.has("C-01") || includedCodes.has("C-05") || includedCodes.has("P-01")) includedCodes.add("C-02");
  // C-04: Interiores de armario. If C-03 or C-07
  if (includedCodes.has("C-03") && !includedCodes.has("C-07")) includedCodes.add("C-04");
  // C-08: Premarcos y tapetas. If new doors (C-01 or C-05)
  if (includedCodes.has("C-01") || includedCodes.has("C-05")) includedCodes.add("C-08");

  // P. PAINTING
  // P-03: Lacado de tapetas. If P-01 or C-08
  if (includedCodes.has("P-01") || (includedCodes.has("C-08") && geminiOutput.hasDoorLacquering)) includedCodes.add("P-03");

  // E. ELECTRICITY
  // E-02: Punto para termostato. If H-01
  if (includedCodes.has("H-01")) includedCodes.add("E-02");
  // E-03: Punto de fuerza para aerotermia. If H-02
  if (includedCodes.has("H-02")) includedCodes.add("E-03");

  // H. HVAC
  // H-03 to H-08 (Radiant Floor System parts) if H-01
  if (includedCodes.has("H-01")) {
    includedCodes.add("H-03"); includedCodes.add("H-04"); includedCodes.add("H-05");
    includedCodes.add("H-06"); includedCodes.add("H-07"); includedCodes.add("H-08");
  }
  // H-09 (Refrigeration line) if H-02
  if (includedCodes.has("H-02")) includedCodes.add("H-09");
  // F-13 (Aerothermal plumbing point) if H-02
  if (includedCodes.has("H-02")) includedCodes.add("F-13");


  // CR. GLAZING
  // CR-02 (Instalación de mamparas) if CR-01
  if (includedCodes.has("CR-01")) includedCodes.add("CR-02");
  // CR-04 (Instalación de cristal sobre muro) if CR-03
  if (includedCodes.has("CR-03")) includedCodes.add("CR-04");


  // K. KITCHEN_APPLIANCES
  // K-11 (Transporte) if any appliance K-03 to K-10
  const hasAnyAppliance = Array.from({ length: 8 }, (_, i) => `K-${i + 3}`).some(code => includedCodes.has(code));
  if (hasAnyAppliance) includedCodes.add("K-11");


  // EQ. FIXTURES_FINISHES
  // EQ-02 (Solado material) if A-04
  if (includedCodes.has("A-04")) includedCodes.add("EQ-02");
  // EQ-03 (Alicatado material) if A-05
  if (includedCodes.has("A-05")) includedCodes.add("EQ-03");
  // EQ-13 (Cercos de nudillo) if C-01 or C-05
  if (includedCodes.has("C-01") || includedCodes.has("C-05")) includedCodes.add("EQ-13");
  // EQ-14 (Solado escalones material) if A-15
  if (includedCodes.has("A-15")) includedCodes.add("EQ-14");

  // V. VENTILATION
  // V-02 (Salida humos cocina) if K-06 or K-01 (kitchen implies range hood)
  if (includedCodes.has("K-06") || includedCodes.has("K-01")) includedCodes.add("V-02");
  // V-03 (Conductos extracción forzada baños) if V-01 (bathroom extractor implies forced extraction)
  if (includedCodes.has("V-01")) includedCodes.add("V-03");


  // INS. INSULATION (General inclusion if major work or mentioned)
  if (geminiOutput.hasMajorDemolition || workDescription.toLowerCase().includes("aislamiento") || workDescription.toLowerCase().includes("eficiencia energética")) {
    includedCodes.add("INS-01");
  }


  // SG. GENERAL SERVICES (General inclusion if major work)
  if (geminiOutput.hasMajorDemolition) includedCodes.add("SG-01");


  const generatedBudget: GeneratedBudgetItem[] = [];

  for (const item of BUDGET_CATALOG) {
    if (includedCodes.has(item.code)) {
      let quantity: number = 1; // Default for 'pa' (lump sum) and units where quantity isn't specified

      switch (item.unit) {
        case 'ud':
        case 'pa':
          quantity = 1; // Default for unit/lump sum items
          break;
        case 'm²':
        case 'ml':
          quantity = 10; // Default for area/linear items (will be overwritten if specific measurement)
          break;
      }

      // Overwrite default quantities with Gemini-extracted values or specific logic
      switch (item.code) {
        // --- DEMOLITION ---
        case 'D-01': quantity = 1; break; // Lump sum
        case 'D-02': quantity = geminiOutput.plumbingPoints ? Math.max(1, Math.ceil(geminiOutput.plumbingPoints / 3)) : 1; break; // Assume 1 unit per bathroom or general
        case 'D-03': quantity = geminiOutput.electricalPoints ? Math.max(1, Math.ceil(geminiOutput.electricalPoints / 5)) : 1; break; // Assume 1 unit per room with electrical work
        case 'D-04': quantity = 1; break; // Lump sum for furniture
        case 'D-05': quantity = geminiOutput.doorCount !== null && geminiOutput.doorCount > 0 ? geminiOutput.doorCount : 3; break;
        case 'D-06': quantity = geminiOutput.showerScreenCount !== null && geminiOutput.showerScreenCount > 0 ? geminiOutput.showerScreenCount : 1; break;
        case 'D-07': quantity = geminiOutput.wallTileArea !== null && geminiOutput.wallTileArea > 0 ? geminiOutput.wallTileArea : 15; break;
        case 'D-08': quantity = geminiOutput.floorMaterialArea !== null && geminiOutput.floorMaterialArea > 0 ? geminiOutput.floorMaterialArea : 10; break;
        case 'D-09': quantity = geminiOutput.falseCeilingArea !== null && geminiOutput.falseCeilingArea > 0 ? geminiOutput.falseCeilingArea : 10; break;
        case 'D-10': quantity = geminiOutput.baseboardLength !== null && geminiOutput.baseboardLength > 0 ? geminiOutput.baseboardLength : 20; break;
        case 'D-11': quantity = geminiOutput.windowCount !== null && geminiOutput.windowCount > 0 ? geminiOutput.windowCount : 1; break;
        case 'D-12': quantity = geminiOutput.partitionWallArea !== null && geminiOutput.partitionWallArea > 0 ? geminiOutput.partitionWallArea : 10; break;
        case 'D-13': case 'D-15': case 'D-16': case 'D-17': case 'D-18': case 'D-19': case 'D-20': case 'D-21': quantity = 1; break; // Other demolition items (ud/pa)
        case 'D-14': quantity = geminiOutput.floorMaterialArea !== null && geminiOutput.floorMaterialArea > 0 ? geminiOutput.floorMaterialArea : 10; break; // Same as D-08

        // --- MASONRY ---
        case 'A-01': quantity = geminiOutput.wallPlasterboardArea !== null && geminiOutput.wallPlasterboardArea > 0 ? geminiOutput.wallPlasterboardArea : 10; break;
        case 'A-02': quantity = (geminiOutput.doorCount !== null && geminiOutput.doorCount > 0 ? geminiOutput.doorCount * 2 : 0) + (geminiOutput.windowCount !== null && geminiOutput.windowCount > 0 ? geminiOutput.windowCount * 2 : 0); if (quantity === 0) quantity = 6; break; // 2ml per frame
        case 'A-03': quantity = geminiOutput.partitionWallArea !== null && geminiOutput.partitionWallArea > 0 ? geminiOutput.partitionWallArea : 10; break;
        case 'A-04': quantity = geminiOutput.floorMaterialArea !== null && geminiOutput.floorMaterialArea > 0 ? geminiOutput.floorMaterialArea : 10; break;
        case 'A-05': quantity = geminiOutput.wallTileArea !== null && geminiOutput.wallTileArea > 0 ? geminiOutput.wallTileArea : 15; break;
        case 'A-06': quantity = geminiOutput.baseboardLength !== null && geminiOutput.baseboardLength > 0 ? geminiOutput.baseboardLength : 20; break;
        case 'A-07': quantity = 1; break;
        case 'A-08': quantity = 1; break;
        case 'A-09': quantity = geminiOutput.falseCeilingArea !== null && geminiOutput.falseCeilingArea > 0 ? geminiOutput.falseCeilingArea : 10; break;
        case 'A-10': quantity = 1; break; // Lump sum
        case 'A-11': quantity = geminiOutput.doorCount !== null && geminiOutput.doorCount > 0 ? geminiOutput.doorCount : 1; break; // 1 casoneto per sliding door
        case 'A-12': quantity = geminiOutput.wallPlasterboardArea !== null && geminiOutput.wallPlasterboardArea > 0 ? geminiOutput.wallPlasterboardArea : 10; break;
        case 'A-13': case 'A-14': quantity = geminiOutput.radiantFloorArea !== null && geminiOutput.radiantFloorArea > 0 ? geminiOutput.radiantFloorArea : 10; break;
        case 'A-15': quantity = 10; break; // Default 10 ml for stairs
        case 'A-16': case 'A-18': case 'A-19': case 'A-20': case 'A-21': case 'A-22': case 'A-23': case 'A-24': quantity = 1; break; // ud/pa items
        case 'A-17': quantity = geminiOutput.wallTileArea !== null && geminiOutput.wallTileArea > 0 ? geminiOutput.wallTileArea : 15; break;
        case 'A-25': quantity = geminiOutput.stairFlooringFinishLength !== null && geminiOutput.stairFlooringFinishLength > 0 ? geminiOutput.stairFlooringFinishLength : 10; break; // ml
        case 'A-26': quantity = 1; break; // pa

        // --- WOODWORK ---
        case 'C-01': quantity = geminiOutput.doorCount !== null && geminiOutput.doorCount > 0 ? geminiOutput.doorCount : 3; break;
        case 'C-02': quantity = geminiOutput.doorCount !== null && geminiOutput.doorCount > 0 ? geminiOutput.doorCount : 3; break;
        case 'C-03': quantity = geminiOutput.wardrobeLinearMeters !== null && geminiOutput.wardrobeLinearMeters > 0 ? geminiOutput.wardrobeLinearMeters : 3; break;
        case 'C-04': quantity = geminiOutput.wardrobeLinearMeters !== null && geminiOutput.wardrobeLinearMeters > 0 ? geminiOutput.wardrobeLinearMeters : 3; break;
        case 'C-05': quantity = geminiOutput.doorCount !== null && geminiOutput.doorCount > 0 ? geminiOutput.doorCount : 1; break;
        case 'C-06': quantity = 1; break;
        case 'C-07': quantity = geminiOutput.wardrobeModuleCount !== null && geminiOutput.wardrobeModuleCount > 0 ? geminiOutput.wardrobeModuleCount : 1; break;
        case 'C-08': quantity = geminiOutput.doorFrameTapedLength !== null && geminiOutput.doorFrameTapedLength > 0 ? geminiOutput.doorFrameTapedLength : (geminiOutput.doorCount !== null && geminiOutput.doorCount > 0 ? geminiOutput.doorCount * 2 : 6); break;

        // --- PAINTING ---
        case 'P-01': quantity = geminiOutput.doorCount !== null && geminiOutput.doorCount > 0 ? geminiOutput.doorCount : 3; break;
        case 'P-03': quantity = geminiOutput.doorCount !== null && geminiOutput.doorCount > 0 ? geminiOutput.doorCount * 2 : 6; break; // 2ml per door
        case 'P-04': quantity = geminiOutput.baseboardLength !== null && geminiOutput.baseboardLength > 0 ? Math.ceil(geminiOutput.baseboardLength / 2) : 10; break;
        case 'P-05': quantity = geminiOutput.paintingArea !== null && geminiOutput.paintingArea > 0 ? geminiOutput.paintingArea * 0.7 : 50; break; // 70% vertical
        case 'P-06': quantity = geminiOutput.paintingArea !== null && geminiOutput.paintingArea > 0 ? geminiOutput.paintingArea * 0.3 : 20; break; // 30% horizontal
        case 'P-07': quantity = geminiOutput.paintingArea !== null && geminiOutput.paintingArea > 0 ? geminiOutput.paintingArea * 0.7 : 50; break;
        case 'P-08': quantity = geminiOutput.paintingArea !== null && geminiOutput.paintingArea > 0 ? geminiOutput.paintingArea * 0.3 : 20; break;
        case 'P-09': case 'P-10': quantity = 1; break; // ud items

        // --- PLUMBING ---
        case 'F-01': case 'F-02': case 'F-03': case 'F-04': case 'F-05': case 'F-06': case 'F-07':
        case 'F-08': case 'F-09': case 'F-10': case 'F-11': case 'F-12': case 'F-13': quantity = 1; break;

        // --- ELECTRICITY ---
        case 'E-01': quantity = geminiOutput.electricalPoints !== null && geminiOutput.electricalPoints > 0 ? geminiOutput.electricalPoints : 5; break;
        case 'E-02': quantity = geminiOutput.radiantFloorArea !== null && geminiOutput.radiantFloorArea > 0 ? Math.max(1, Math.ceil(geminiOutput.radiantFloorArea / 20)) : 1; break;
        case 'E-03': quantity = 1; break;
        case 'E-04': quantity = 1; break;
        case 'E-05': quantity = 1; break;

        // --- METAL & PVC JOINERY ---
        case 'M-01': quantity = 1; break;
        case 'M-02': quantity = geminiOutput.windowCount !== null && geminiOutput.windowCount > 0 ? geminiOutput.windowCount : 1; break;
        case 'M-03': quantity = 1; break; // Default 1 for glass door
        case 'M-04': case 'M-05': quantity = 1; break;
        case 'M-06': quantity = geminiOutput.glassPanelOnWallArea !== null && geminiOutput.glassPanelOnWallArea > 0 ? geminiOutput.glassPanelOnWallArea : 1; break;

        // --- HVAC ---
        case 'H-01': case 'H-03': quantity = geminiOutput.radiantFloorArea !== null && geminiOutput.radiantFloorArea > 0 ? geminiOutput.radiantFloorArea : 10; break;
        case 'H-02': case 'H-04': case 'H-05': case 'H-08': case 'H-09': quantity = 1; break;
        case 'H-06': case 'H-07': quantity = geminiOutput.radiantFloorArea !== null && geminiOutput.radiantFloorArea > 0 ? Math.max(1, Math.ceil(geminiOutput.radiantFloorArea / 20)) : 3; break;
        case 'H-10': quantity = geminiOutput.splitUnitCount !== null && geminiOutput.splitUnitCount > 0 ? geminiOutput.splitUnitCount : 2; break;

        // --- ILLUMINATION ---
        case 'L-01': case 'L-02': quantity = 1; break;
        case 'L-03': quantity = geminiOutput.electricalPoints !== null && geminiOutput.electricalPoints > 0 ? Math.ceil(geminiOutput.electricalPoints / 2) : 3; break;

        // --- GLAZING ---
        case 'CR-01': case 'CR-02': quantity = geminiOutput.showerScreenCount !== null && geminiOutput.showerScreenCount > 0 ? geminiOutput.showerScreenCount : 1; break;
        case 'CR-03': quantity = geminiOutput.glassPanelOnWallArea !== null && geminiOutput.glassPanelOnWallArea > 0 ? geminiOutput.glassPanelOnWallArea : 1; break;
        case 'CR-04': quantity = 1; break; // pa
        case 'CR-05': quantity = geminiOutput.mirrorCount !== null && geminiOutput.mirrorCount > 0 ? geminiOutput.mirrorCount : 1; break; // pa

        // --- KITCHEN_APPLIANCES ---
        case 'K-01': quantity = 1; break;
        case 'K-02': quantity = geminiOutput.kitchenCountertopLength !== null && geminiOutput.kitchenCountertopLength > 0 ? geminiOutput.kitchenCountertopLength : 3; break;
        case 'K-03': case 'K-04': case 'K-05': case 'K-06': case 'K-07': case 'K-08': case 'K-09': case 'K-10': case 'K-11': case 'K-12': case 'K-13': quantity = 1; break;

        // --- FIXTURES_FINISHES ---
        case 'EQ-01': case 'EQ-04': case 'EQ-05': case 'EQ-06': case 'EQ-07': case 'EQ-08': case 'EQ-09': case 'EQ-10': case 'EQ-11': case 'EQ-12': case 'EQ-13': case 'EQ-16': quantity = 1; break; // ud/pa items
        case 'EQ-02': quantity = geminiOutput.floorMaterialArea !== null && geminiOutput.floorMaterialArea > 0 ? geminiOutput.floorMaterialArea : 10; break;
        case 'EQ-03': quantity = geminiOutput.wallTileArea !== null && geminiOutput.wallTileArea > 0 ? geminiOutput.wallTileArea : 15; break;
        case 'EQ-14': quantity = geminiOutput.stairFlooringMaterialArea !== null && geminiOutput.stairFlooringMaterialArea > 0 ? geminiOutput.stairFlooringMaterialArea : 5; break;
        case 'EQ-15': quantity = geminiOutput.kitchenBacksplashArea !== null && geminiOutput.kitchenBacksplashArea > 0 ? geminiOutput.kitchenBacksplashArea : 3; break;

        // --- VENTILATION ---
        case 'V-01': case 'V-02': case 'V-03': quantity = 1; break;

        // --- GENERAL SERVICES ---
        case 'SG-01': quantity = 1; break;

        // --- INSULATION ---
        case 'INS-01': quantity = 1; break; // ud
      }

      generatedBudget.push({
        category: item.category,
        code: item.code,
        description: item.description,
        unit: item.unit,
        quantity: quantity,
        priceUnit: '', // Blank
        priceTotal: '', // Blank
      });
    }
  }

  // Sort by category order for consistent grouping
  const categoryOrder = Object.values(BudgetCategory);
  generatedBudget.sort((a, b) => categoryOrder.indexOf(a.category) - categoryOrder.indexOf(b.category));

  return generatedBudget;
}