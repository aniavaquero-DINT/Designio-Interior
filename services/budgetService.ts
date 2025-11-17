
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { BUDGET_CATALOG } from "../constants";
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
          throw new Error("El servicio de IA está temporalmente sobrecargado o no disponible después de varios intentos. Por favor, inténtalo de nuevo más tarde.");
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
  Como un Especialista Senior en Presupuestos de Construcción y Reformas ('Designio IA'), analiza la siguiente "Descripción del Trabajo" y "Mediciones Clave". Tu objetivo es identificar qué condiciones de inclusión del catálogo se cumplen y extraer cantidades específicas, aplicando la lógica de un experto en reformas.

  **Descripción del Trabajo:** "${workDescription}"
  **Mediciones Clave:** "${keyMeasurements}"

  **Criterios de Inclusión (evalúa si la condición se cumple):**
  - **D-01 (Demolición general):** Incluir si: Hay derribos grandes, reforma integral, o se menciona "demolición de toda la casa".
  - **D-02 (Desmontajes previos de fontanería):** Incluir si: Se menciona 'reforma de baño', 'reforma de cocina', 'cambio de sanitarios', 'baño completo' o 'cocina completa'.
  - **D-03 (Desmontajes previos de electricidad):** Incluir si: Hay 'desmontaje eléctrico', 'reforma eléctrica', 'cambio de puntos de luz/enchufes', 'baño completo' o 'cocina completa'.
  - **D-04 (Desmontaje de mobiliario fijo existente):** Incluir si: Se menciona 'desmontaje de cocina', 'retirada de armarios fijos', 'reforma de cocina', 'armarios nuevos' o 'cocina completa'.
  - **D-05 (Retirada de carpinterías interiores):** Incluir si: Se mencionan 'cambio de puertas interiores', 'frentes de armario', 'retirada de puertas para pintar' o 'pintura de puertas'.
  - **D-06 (Demolición de plato de ducha/bañera):** Incluir si: Se menciona 'cambio de ducha', 'cambio de bañera', 'reforma de baño' o 'baño completo'.
  - **D-07 (Picado de alicatado):** Incluir si: Se menciona 'cambio de alicatado', 'reforma de baño', 'reforma de cocina', 'baño completo' o 'cocina completa'.
  - **D-08 (Picado de solado/recrecido):** Incluir si: Se menciona 'cambio de suelo', 'reforma integral', 'suelo radiante', 'instalación de aerotermia', 'baño completo', 'cocina completa' o 'retirada de solado'.
  - **D-09 (Demolición falsos techos):** Incluir si: Se menciona 'demolición de falso techo', 'cambio de iluminación empotrada', 'baño completo' o 'falso techo nuevo'.
  - **D-10 (Retirada de rodapié):** Incluir si: Se menciona 'retirada de rodapié', 'cambio de rodapié', 'pintura general de vivienda' o 'aerotermia'.
  - **D-11 (Desmontaje y retirada de carpinterías exteriores):** Incluir si: Se menciona 'cambio de ventanas', 'retirada de ventanas' o 'ventanas nuevas'.
  - **D-12 (Demolición de tabiquería):** Incluir si: Se menciona 'demolición de tabiques', 'nueva distribución' o 'derribo de paredes'.

  - **A-01 (Trasdosado de pladur para alicatado):** Incluir si: Se menciona 'trasdosado de pared para alicatado', 'cocina nueva', 'baño nuevo' o 'cocina completa'.
  - **A-03 (Construcción de tabique de pladur):** Incluir si: Se menciona 'nueva distribución', 'división de espacios', 'construcción de tabiques' o 'paredes nuevas'.
  - **A-04 (Colocación de solados):** Incluir si: Se menciona 'instalación de nuevo suelo', 'cambio de pavimento', 'solado porcelánico', 'suelo radiante', 'instalación de aerotermia', 'baño completo' o 'cocina completa'.
  - **A-05 (Colocación de alicatados):** Incluir si: Se menciona 'instalación de nuevo alicatado', 'cambio de azulejos', 'reforma de baño', 'reforma de cocina' o 'baño completo'.
  - **A-06 (Instalación de rodapié):** Incluir si: Se menciona 'instalación de rodapié', 'cambio de suelo', 'pintar paredes', 'pintura general de vivienda' o 'aerotermia'.
  - **A-07 (Tabique bajo cisterna empotrada):** Incluir si: Se menciona 'cisterna empotrada', 'inodoro suspendido' o 'baño completo'.
  - **A-08 (Hornacina de baño):** Incluir si: Se menciona 'hornacina de baño', 'nicho en ducha' o 'baño completo'.
  - **A-09 (Realización de falso techo de pladur):** Incluir si: Se menciona 'falso techo nuevo', 'techo de pladur', 'nueva iluminación de techo' o 'baño completo'.
  - **A-12 (Trasdosado de pladur simple):** Incluir si: Se menciona 'trasdosado de pared', 'nuevas paredes de pladur' o 'nueva distribución'.

  - **C-01 (Suministro e instalación de puerta de interior):** Incluir si: Se menciona 'cambio de puertas', 'nuevas puertas', 'puertas interiores' o 'cambiar todas las puertas'.
  - **C-03 (Frentes de armario):** Incluir si: Se menciona 'frentes de armario nuevos', 'armarios empotrados nuevos' o 'hacer armarios nuevos'.
  - **C-04 (Interiores de armario):** Incluir si: Se menciona 'interiores de armario nuevos' o 'armarios empotrados nuevos'.
  - **C-05 (Puerta corredera para casoneto):** Incluir si: Se menciona 'puerta corredera', 'casoneto' o 'nueva distribución'.

  - **P-01 (Lacado de puertas de interior):** Incluir si: Se menciona 'lacado de puertas', 'pintar puertas lacadas' o 'pintura de puertas'.
  - **P-02 (Pintura plástica lisa):** Incluir si: Se menciona 'pintar paredes y techos', 'pintar paredes', 'pintar techos', 'pintura de la vivienda' o 'pintura general de vivienda'.
  - **P-04 (Pintura de barandillas):** Incluir si: Se menciona 'pintar barandillas', 'barandilla nueva' o 'pintura general de vivienda'.

  - **F-01 (Instalación de fontanería):** Incluir si: Se menciona 'baño nuevo', 'cocina nueva', 'puntos de agua nuevos', 'baño completo' o 'cocina completa'.

  - **E-01 (Punto de luz o enchufe):** Incluir si: Se menciona 'nuevos puntos de luz', 'nueva instalación eléctrica', 'baño completo' o 'cocina completa'.
  - **E-04 (Toma de datos):** Incluir si: Se menciona 'toma de datos', 'punto de red', 'cocina abierta' o 'nueva distribución'.
  - **E-05 (Cuadro general de protecciones):** Incluir si: Se menciona 'instalación eléctrica completa', 'cambio de cuadro eléctrico' o 'reforma integral'.

  - **M-01 (Puerta de entrada):** Incluir si: Se menciona 'cambio de puerta de entrada' o 'puerta exterior nueva'.
  - **M-02 (Ventana practicable):** Incluir si: Se menciona 'cambio de ventanas', 'ventanas nuevas' o 'cambio de ventanas'.

  - **H-01 (Suelo radiante - Panel):** Incluir si: Se menciona 'suelo radiante', 'calefacción por aerotermia' o 'sistema de climatización por suelo'.
  - **H-02 (Equipo de aerotermia):** Incluir si: Se menciona 'aerotermia', 'bomba de calor' o 'sistema de climatización por aerotermia'.

  - **L-01 (Lámpara decorativa):** Incluir si: Se menciona 'nuevas luces', 'iluminación decorativa', 'instalación de lámparas' o 'cambio de iluminación'.
  - **L-02 (Plafón de techo):** Incluir si: Se menciona 'instalación de plafones', 'iluminación de techo' o 'luces de techo nuevas'.
  - **L-03 (Focos LED):** Incluir si: Se menciona 'focos empotrados', 'luces LED' o 'iluminación direccional'.

  - **CR-01 (Mampara de ducha):** Incluir si: Se menciona 'mampara de ducha', 'mampara de baño' o 'reforma de baño'.

  - **K-01 (Mobiliario de cocina):** Incluir si: Se menciona 'cocina nueva', 'reforma de cocina', 'mobiliario de cocina' o 'cocina completa'.
  - **K-02 (Encimera de cocina):** Incluir si: Se menciona 'encimera de cocina nueva', 'instalación de encimera' o 'cocina completa'.
  - **K-03 (Electrodoméstico):** Incluir si: Se menciona 'electrodomésticos nuevos', 'microondas', 'lavavajillas', 'equipamiento de cocina' o 'cocina completa'.

  - **EQ-01 (Plato de ducha suministro):** Incluir si: Se menciona 'plato de ducha', 'ducha nueva', 'reforma de baño' o 'baño completo'.
  - **EQ-02 (Solado material suministro):** Incluir si: Se menciona 'suministro de suelo', 'pavimento nuevo', 'cambio de solado', 'suelo radiante', 'instalación de aerotermia' o 'baño completo'.
  - **EQ-03 (Alicatado material suministro):** Incluir si: Se menciona 'suministro de azulejos', 'alicatado nuevo', 'reforma de baño/cocina' o 'baño completo'.
  - **EQ-04 (Monomando ducha suministro):** Incluir si: Se menciona 'grifería de ducha', 'ducha nueva', 'reforma de baño' o 'baño completo'.
  - **EQ-05 (Inodoro suspendido suministro):** Incluir si: Se menciona 'inodoro suspendido', 'sanitarios nuevos', 'reforma de baño' o 'baño completo'.
  - **EQ-06 (Grifería de lavabo suministro):** Incluir si: Se menciona 'grifería de lavabo', 'lavabo nuevo', 'reforma de baño' o 'baño completo'.
  - **EQ-07 (Espejo retroiluminado suministro):** Incluir si: Se menciona 'espejo de baño retroiluminado', 'espejo de baño con luz' o 'reforma de baño'.
  - **EQ-08 (Mueble de baño suministro):** Incluir si: Se menciona 'mueble de baño', 'lavabo doble' o 'reforma de baño'.

  - **V-01 (Extractor de baño):** Incluir si: Se menciona 'extractor de baño', 'ventilación de baño', 'reforma de baño' o 'baño completo'.

  - **SG-01 (Limpieza fin de obra):** Incluir SIEMPRE si: Hay reforma integral o grandes trabajos.

  **Extracción de Cantidades (si son explícitamente mencionadas):**
  - \`doorCount\`: Número total de puertas (para instalación o desmontaje, incluyendo exteriores).
  - \`paintingArea\`: Superficie total de pintura en m².
  - \`plumbingPoints\`: Número total de puntos de agua (fría y caliente).
  - \`electricalPoints\`: Número total de puntos de luz o enchufes nuevos.
  - \`windowCount\`: Número de ventanas a cambiar o nuevas.
  - \`radiantFloorArea\`: Superficie en m² para suelo radiante.
  - \`kitchenCountertopLength\`: Longitud en ml de encimera de cocina.
  - \`floorMaterialArea\`: Área en m² de material de suelo a suministrar.
  - \`wallTileArea\`: Área en m² de material de alicatado a suministrar.
  - \`baseboardLength\`: Longitud en ml de rodapié (para instalación o retirada).
  - \`wardrobeLinearMeters\`: Metros lineales de frentes o interiores de armario.
  - \`wallPlasterboardArea\`: Área en m² de trasdosado de pladur o tabique de pladur.
  - \`falseCeilingArea\`: Área en m² de falso techo.
  - \`partitionWallArea\`: Área en m² de tabique de pladur (nueva distribución).


  Devuelve tus hallazgos como un objeto JSON con las siguientes propiedades:
  \`\`\`json
  {
    "hasMajorDemolition": boolean,
    "hasDoorOrWardrobeRemoval": boolean,
    "hasDoorChanges": boolean,
    "hasPainting": boolean,
    "hasPlumbingInstallation": boolean,
    "hasElectricalInstallation": boolean,
    "hasFullElectricalInstallOrPanelChange": boolean,
    "hasDemolitionPlumbing": boolean,
    "hasDemolitionElectrical": boolean,
    "hasDemolitionShowerBath": boolean,
    "hasDemolitionTiling": boolean,
    "hasDemolitionFlooring": boolean,
    "hasDemolitionFalseCeilings": boolean,
    "hasNewPartitions": boolean,
    "hasNewFlooring": boolean,
    "hasNewTiling": boolean,
    "hasExteriorDoorChanges": boolean,
    "hasWindowChanges": boolean,
    "hasRadiantFloorSystem": boolean,
    "hasAerothermalSystem": boolean,
    "hasNewLightFixtures": boolean,
    "hasShowerScreen": boolean,
    "hasNewKitchen": boolean,
    "hasNewKitchenCountertop": boolean,
    "hasNewAppliances": boolean,
    "hasShowerTray": boolean,
    "hasNewFloorMaterialSupply": boolean,
    "hasNewWallTileSupply": boolean,
    "hasShowerFaucetSet": boolean,
    "hasSuspendedToilet": boolean,
    "hasBasinFaucet": boolean,
    "hasBathroomMirror": boolean,
    "hasBathroomVanity": boolean,
    "hasBathroomExtractor": boolean,
    "hasGeneralCleaning": boolean,
    "hasKitchenFixedFurnitureRemoval": boolean,
    "hasBaseboardRemoval": boolean,
    "hasExteriorJoineryRemoval": boolean,
    "hasWallDemolition": boolean,
    "hasWallPlasterboardCovering": boolean,
    "hasConcealedCisternWall": boolean,
    "hasBathroomNiche": boolean,
    "hasNewFalseCeiling": boolean,
    "hasSlidingDoors": boolean,
    "hasSlidingDoorCasing": boolean,
    "hasNewWardrobes": boolean,
    "hasDoorLacquering": boolean,
    "hasTapedBaseboardsLacquering": boolean,
    "hasRailPainting": boolean,
    "hasThermostatPoints": boolean,
    "hasAerothermalPowerPoint": boolean,
    "hasDataPoint": boolean,
    "hasNewLayout": boolean,
    "doorCount": number | null,
    "paintingArea": number | null,
    "plumbingPoints": number | null,
    "electricalPoints": number | null,
    "windowCount": number | null,
    "radiantFloorArea": number | null,
    "kitchenCountertopLength": number | null,
    "floorMaterialArea": number | null,
    "wallTileArea": number | null,
    "baseboardLength": number | null,
    "wardrobeLinearMeters": number | null,
    "wallPlasterboardArea": number | null,
    "falseCeilingArea": number | null,
    "partitionWallArea": number | null
  }
  \`\`\`
  `;

  const response: GenerateContentResponse = await ai.models.generateContent({
    model: model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          hasMajorDemolition: { type: Type.BOOLEAN },
          hasDoorOrWardrobeRemoval: { type: Type.BOOLEAN },
          hasDoorChanges: { type: Type.BOOLEAN },
          hasPainting: { type: Type.BOOLEAN },
          hasPlumbingInstallation: { type: Type.BOOLEAN },
          hasElectricalInstallation: { type: Type.BOOLEAN },
          hasFullElectricalInstallOrPanelChange: { type: Type.BOOLEAN },
          hasDemolitionPlumbing: { type: Type.BOOLEAN },
          hasDemolitionElectrical: { type: Type.BOOLEAN },
          hasDemolitionShowerBath: { type: Type.BOOLEAN },
          hasDemolitionTiling: { type: Type.BOOLEAN },
          hasDemolitionFlooring: { type: Type.BOOLEAN },
          hasDemolitionFalseCeilings: { type: Type.BOOLEAN },
          hasNewPartitions: { type: Type.BOOLEAN },
          hasNewFlooring: { type: Type.BOOLEAN },
          hasNewTiling: { type: Type.BOOLEAN },
          hasExteriorDoorChanges: { type: Type.BOOLEAN },
          hasWindowChanges: { type: Type.BOOLEAN },
          hasRadiantFloorSystem: { type: Type.BOOLEAN },
          hasAerothermalSystem: { type: Type.BOOLEAN },
          hasNewLightFixtures: { type: Type.BOOLEAN },
          hasShowerScreen: { type: Type.BOOLEAN },
          hasNewKitchen: { type: Type.BOOLEAN },
          hasNewKitchenCountertop: { type: Type.BOOLEAN },
          hasNewAppliances: { type: Type.BOOLEAN },
          hasShowerTray: { type: Type.BOOLEAN },
          hasNewFloorMaterialSupply: { type: Type.BOOLEAN },
          hasNewWallTileSupply: { type: Type.BOOLEAN },
          hasShowerFaucetSet: { type: Type.BOOLEAN },
          hasSuspendedToilet: { type: Type.BOOLEAN },
          hasBasinFaucet: { type: Type.BOOLEAN },
          hasBathroomMirror: { type: Type.BOOLEAN },
          hasBathroomVanity: { type: Type.BOOLEAN },
          hasBathroomExtractor: { type: Type.BOOLEAN },
          hasGeneralCleaning: { type: Type.BOOLEAN },
          hasKitchenFixedFurnitureRemoval: { type: Type.BOOLEAN },
          hasBaseboardRemoval: { type: Type.BOOLEAN },
          hasExteriorJoineryRemoval: { type: Type.BOOLEAN },
          hasWallDemolition: { type: Type.BOOLEAN },
          hasWallPlasterboardCovering: { type: Type.BOOLEAN },
          hasConcealedCisternWall: { type: Type.BOOLEAN },
          hasBathroomNiche: { type: Type.BOOLEAN },
          hasNewFalseCeiling: { type: Type.BOOLEAN },
          hasSlidingDoors: { type: Type.BOOLEAN },
          hasSlidingDoorCasing: { type: Type.BOOLEAN },
          hasNewWardrobes: { type: Type.BOOLEAN },
          hasDoorLacquering: { type: Type.BOOLEAN },
          hasTapedBaseboardsLacquering: { type: Type.BOOLEAN },
          hasRailPainting: { type: Type.BOOLEAN },
          hasThermostatPoints: { type: Type.BOOLEAN },
          hasAerothermalPowerPoint: { type: Type.BOOLEAN },
          hasDataPoint: { type: Type.BOOLEAN },
          hasNewLayout: { type: Type.BOOLEAN },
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
        },
        required: [
          'hasMajorDemolition', 'hasDoorOrWardrobeRemoval', 'hasDoorChanges',
          'hasPainting', 'hasPlumbingInstallation', 'hasElectricalInstallation',
          'hasFullElectricalInstallOrPanelChange', 'hasDemolitionPlumbing',
          'hasDemolitionElectrical', 'hasDemolitionShowerBath', 'hasDemolitionTiling',
          'hasDemolitionFlooring', 'hasDemolitionFalseCeilings', 'hasNewPartitions',
          'hasNewFlooring', 'hasNewTiling', 'hasExteriorDoorChanges', 'hasWindowChanges',
          'hasRadiantFloorSystem', 'hasAerothermalSystem', 'hasNewLightFixtures',
          'hasShowerScreen', 'hasNewKitchen', 'hasNewKitchenCountertop', 'hasNewAppliances',
          'hasShowerTray', 'hasNewFloorMaterialSupply', 'hasNewWallTileSupply',
          'hasShowerFaucetSet', 'hasSuspendedToilet', 'hasBasinFaucet',
          'hasBathroomMirror', 'hasBathroomVanity', 'hasBathroomExtractor', 'hasGeneralCleaning',
          'hasKitchenFixedFurnitureRemoval', 'hasBaseboardRemoval', 'hasExteriorJoineryRemoval',
          'hasWallDemolition', 'hasWallPlasterboardCovering', 'hasConcealedCisternWall',
          'hasBathroomNiche', 'hasNewFalseCeiling', 'hasSlidingDoors', 'hasSlidingDoorCasing',
          'hasNewWardrobes', 'hasDoorLacquering', 'hasTapedBaseboardsLacquering',
          'hasRailPainting', 'hasThermostatPoints', 'hasAerothermalPowerPoint', 'hasDataPoint',
          'hasNewLayout'
        ],
      },
      temperature: 0.2, // Keep it precise
    },
  });

  const geminiOutput: GeminiAnalysisResponse = JSON.parse(response.text.trim());

  const includedCodes = new Set<string>();

  // 1. Apply primary inclusion logic based on Gemini's analysis
  // D. DEMOLITION
  if (geminiOutput.hasMajorDemolition) includedCodes.add("D-01");
  if (geminiOutput.hasDemolitionPlumbing) includedCodes.add("D-02");
  if (geminiOutput.hasDemolitionElectrical) includedCodes.add("D-03");
  if (geminiOutput.hasKitchenFixedFurnitureRemoval || geminiOutput.hasNewKitchen || geminiOutput.hasNewWardrobes) includedCodes.add("D-04"); // New: kitchen/wardrobe fixed furniture
  if (geminiOutput.hasDoorOrWardrobeRemoval || geminiOutput.hasDoorLacquering) includedCodes.add("D-05"); // New: also for door lacquering
  if (geminiOutput.hasDemolitionShowerBath) includedCodes.add("D-06");
  if (geminiOutput.hasDemolitionTiling) includedCodes.add("D-07");
  if (geminiOutput.hasDemolitionFlooring || geminiOutput.hasRadiantFloorSystem || geminiOutput.hasAerothermalSystem) includedCodes.add("D-08");
  if (geminiOutput.hasDemolitionFalseCeilings || geminiOutput.hasNewFalseCeiling) includedCodes.add("D-09"); // New: also if new false ceiling implies old one removed
  if (geminiOutput.hasBaseboardRemoval || geminiOutput.hasRadiantFloorSystem || geminiOutput.hasAerothermalSystem || geminiOutput.hasNewFlooring || geminiOutput.hasPainting) includedCodes.add("D-10"); // New: baseboard removal, linked to painting/flooring/aerotermia
  if (geminiOutput.hasExteriorJoineryRemoval || geminiOutput.hasWindowChanges) includedCodes.add("D-11"); // New: exterior joinery removal
  if (geminiOutput.hasWallDemolition || geminiOutput.hasNewLayout) includedCodes.add("D-12"); // New: wall demolition

  // A. MASONRY
  if (geminiOutput.hasWallPlasterboardCovering || geminiOutput.hasNewKitchen || geminiOutput.hasNewTiling) includedCodes.add("A-01"); // New: plasterboard for tiling
  if (geminiOutput.hasNewPartitions || geminiOutput.hasNewLayout) includedCodes.add("A-03");
  if (geminiOutput.hasNewFlooring || geminiOutput.hasRadiantFloorSystem || geminiOutput.hasAerothermalSystem) includedCodes.add("A-04");
  if (geminiOutput.hasNewTiling) includedCodes.add("A-05");
  if (geminiOutput.hasNewFlooring || geminiOutput.hasPainting || geminiOutput.hasRadiantFloorSystem || geminiOutput.hasAerothermalSystem) includedCodes.add("A-06");
  if (geminiOutput.hasConcealedCisternWall || geminiOutput.hasSuspendedToilet) includedCodes.add("A-07"); // New: concealed cistern wall
  if (geminiOutput.hasBathroomNiche) includedCodes.add("A-08"); // New: bathroom niche
  if (geminiOutput.hasNewFalseCeiling || geminiOutput.hasDemolitionFalseCeilings) includedCodes.add("A-09"); // New: new false ceiling (construction)
  if (geminiOutput.hasSlidingDoorCasing || geminiOutput.hasSlidingDoors || geminiOutput.hasNewLayout) includedCodes.add("A-11"); // New: sliding door casing
  if (geminiOutput.hasWallPlasterboardCovering && !includedCodes.has("A-01")) includedCodes.add("A-12"); // New: simple plasterboard covering (if not specifically for tiling)

  // C. WOODWORK
  if (geminiOutput.hasDoorChanges) includedCodes.add("C-01");
  if (geminiOutput.hasNewWardrobes) {
    includedCodes.add("C-03"); // New: wardrobe fronts
    includedCodes.add("C-04"); // New: wardrobe interiors
  }
  if (geminiOutput.hasSlidingDoors || geminiOutput.hasNewLayout) includedCodes.add("C-05"); // New: sliding doors

  // P. PAINTING
  if (geminiOutput.hasDoorLacquering) includedCodes.add("P-01"); // New: door lacquering
  if (geminiOutput.hasPainting) includedCodes.add("P-02");
  if (geminiOutput.hasRailPainting) includedCodes.add("P-04"); // New: rail painting

  // F. PLUMBING
  if (geminiOutput.hasPlumbingInstallation) includedCodes.add("F-01");

  // E. ELECTRICITY
  if (geminiOutput.hasElectricalInstallation) includedCodes.add("E-01");
  if (geminiOutput.hasThermostatPoints || geminiOutput.hasRadiantFloorSystem) includedCodes.add("E-02"); // New: thermostat points
  if (geminiOutput.hasAerothermalPowerPoint || geminiOutput.hasAerothermalSystem) includedCodes.add("E-03"); // New: aerothermal power point
  if (geminiOutput.hasDataPoint || geminiOutput.hasNewKitchen || geminiOutput.hasNewLayout) includedCodes.add("E-04"); // New: data point
  if (geminiOutput.hasFullElectricalInstallOrPanelChange || geminiOutput.hasMajorDemolition) includedCodes.add("E-05");

  // M. METAL_PVC_JOINERY
  if (geminiOutput.hasExteriorDoorChanges) includedCodes.add("M-01");
  if (geminiOutput.hasWindowChanges) includedCodes.add("M-02");

  // H. HVAC
  if (geminiOutput.hasRadiantFloorSystem) {
    includedCodes.add("H-01");
    // Dependencies for H-01
    includedCodes.add("H-03"); // Tubería
    includedCodes.add("H-04"); // Aditivo
    includedCodes.add("H-05"); // Colector
    includedCodes.add("H-06"); // Termostatos
    includedCodes.add("H-07"); // Actuadores
    includedCodes.add("H-08"); // Generales
  }
  if (geminiOutput.hasAerothermalSystem) {
    includedCodes.add("H-02");
    // Dependency for H-02
    includedCodes.add("H-09"); // Línea frigorífica
  }

  // L. ILLUMINATION
  if (geminiOutput.hasNewLightFixtures) {
    includedCodes.add("L-01");
    includedCodes.add("L-02");
    includedCodes.add("L-03");
  } else if (geminiOutput.electricalPoints && geminiOutput.electricalPoints > 0) {
    // If electrical points are mentioned, assume some basic lighting fixtures
    includedCodes.add("L-01"); // Add a default light item
  }
  if (geminiOutput.hasNewFalseCeiling) includedCodes.add("L-03"); // Often focos with new false ceiling

  // CR. GLAZING
  if (geminiOutput.hasShowerScreen) includedCodes.add("CR-01");

  // K. KITCHEN_APPLIANCES
  if (geminiOutput.hasNewKitchen) includedCodes.add("K-01");
  if (geminiOutput.hasNewKitchenCountertop) includedCodes.add("K-02");
  if (geminiOutput.hasNewAppliances) includedCodes.add("K-03");

  // EQ. FIXTURES_FINISHES
  if (geminiOutput.hasShowerTray) includedCodes.add("EQ-01");
  if (geminiOutput.hasNewFloorMaterialSupply || geminiOutput.hasRadiantFloorSystem || geminiOutput.hasAerothermalSystem) includedCodes.add("EQ-02");
  if (geminiOutput.hasNewWallTileSupply) includedCodes.add("EQ-03");
  if (geminiOutput.hasShowerFaucetSet) includedCodes.add("EQ-04");
  if (geminiOutput.hasSuspendedToilet) includedCodes.add("EQ-05");
  if (geminiOutput.hasBasinFaucet) includedCodes.add("EQ-06");
  if (geminiOutput.hasBathroomMirror) includedCodes.add("EQ-07");
  if (geminiOutput.hasBathroomVanity) includedCodes.add("EQ-08");

  // V. VENTILATION
  if (geminiOutput.hasBathroomExtractor) includedCodes.add("V-01");

  // SG. GENERAL_SERVICES
  if (geminiOutput.hasGeneralCleaning || geminiOutput.hasMajorDemolition) includedCodes.add("SG-01");


  // 2. Apply strict dependency logic from the catalog (re-evaluate due to new items)
  // A-02: Enlucido y reparación de huecos de premarcos y jambas
  if (includedCodes.has("C-01") || includedCodes.has("C-05") || includedCodes.has("M-02") || geminiOutput.hasNewLayout) {
    includedCodes.add("A-02");
  }

  // A-10: Ayuda de albañilería a instalaciones
  if (includedCodes.has("F-01") || includedCodes.has("E-01") || includedCodes.has("E-05") || includedCodes.has("H-01") || includedCodes.has("H-02") || includedCodes.has("E-02") || includedCodes.has("E-03") || includedCodes.has("E-04")) {
    includedCodes.add("A-10");
  }

  // C-02: Manivelas de puertas interiores
  if (includedCodes.has("C-01") || includedCodes.has("C-05") || geminiOutput.hasDoorChanges || geminiOutput.hasSlidingDoors || geminiOutput.hasDoorLacquering) { // If doors are replaced or lacquered, handles are likely touched
    includedCodes.add("C-02");
  } else if (workDescription.toLowerCase().includes("manivelas nuevas") || workDescription.toLowerCase().includes("cambio de manivelas")) {
    includedCodes.add("C-02"); // Explicit mention of new handles
  }

  // P-03: Lacado de tapetas de puertas
  if (includedCodes.has("P-01")) {
    includedCodes.add("P-03");
  }

  // Remove dependent items if their parents are not included (backward logic)
  if (!includedCodes.has("H-01")) { // H-01 related items
    includedCodes.delete("H-03"); includedCodes.delete("H-04"); includedCodes.delete("H-05");
    includedCodes.delete("H-06"); includedCodes.delete("H-07"); includedCodes.delete("H-08");
    includedCodes.delete("E-02"); // Thermostat points
  }
  if (!includedCodes.has("H-02")) { // H-02 related items
    includedCodes.delete("H-09");
    includedCodes.delete("E-03"); // Aerothermal power point
  }
  if (!includedCodes.has("C-03")) { // C-03 related items
    includedCodes.delete("C-04");
  }
  if (!includedCodes.has("C-05") && includedCodes.has("A-11")) { // A-11 related items
    includedCodes.delete("A-11");
  }
  if (!includedCodes.has("K-01")) { // K-01 related items
    includedCodes.delete("K-02"); includedCodes.delete("K-03");
  }

  // EQ items often depend on F-01 or A-04/A-05. Re-evaluate to match granular flags.
  if (!includedCodes.has("F-01") && (includedCodes.has("EQ-01") || includedCodes.has("EQ-04") || includedCodes.has("EQ-05") || includedCodes.has("EQ-06") || includedCodes.has("EQ-07") || includedCodes.has("EQ-08") || includedCodes.has("CR-01") || includedCodes.has("V-01") || includedCodes.has("A-07") || includedCodes.has("A-08"))) {
    // If no plumbing installation, remove related fixtures and bath masonry
    includedCodes.delete("EQ-01"); includedCodes.delete("EQ-04"); includedCodes.delete("EQ-05");
    includedCodes.delete("EQ-06"); includedCodes.delete("EQ-07"); includedCodes.delete("EQ-08");
    includedCodes.delete("CR-01"); includedCodes.delete("V-01");
    includedCodes.delete("A-07"); includedCodes.delete("A-08");
  }
  if (!includedCodes.has("A-04") && includedCodes.has("EQ-02")) {
    includedCodes.delete("EQ-02");
  }
  if (!includedCodes.has("A-05") && includedCodes.has("EQ-03")) {
    includedCodes.delete("EQ-03");
  }


  const generatedBudget: GeneratedBudgetItem[] = [];

  for (const item of BUDGET_CATALOG) {
    if (includedCodes.has(item.code)) {
      let quantity: number = 1; // Default for 'pa' (lump sum) and units where quantity isn't specified

      switch (item.code) {
        case 'D-01': // Demolición general
        case 'A-10': // Ayuda de albañilería
        case 'H-04': // Aditivo suelo radiante
        case 'H-08': // Generales suelo radiante
        case 'K-01': // Mobiliario de cocina
        case 'SG-01': // Limpieza general
          quantity = 1; // Lump sum items
          break;
        case 'D-02': // Desmontajes fontanería
        case 'D-03': // Desmontajes electricidad
        case 'D-04': // Desmontaje mobiliario fijo (ud, assume 1 kitchen or 1 set of wardrobes)
        case 'D-06': // Demolición ducha/bañera
        case 'D-11': // Desmontaje carpinterías exteriores
        case 'A-07': // Tabique cisterna empotrada
        case 'A-08': // Hornacina de baño
        case 'A-11': // Casoneto puerta corredera
        case 'M-01': // Puerta de entrada
        case 'H-02': // Equipo Aerotermia
        case 'H-05': // Colector SL
        case 'H-09': // Línea frigorífica
        case 'L-01': // Lámpara decorativa
        case 'L-02': // Plafón
        case 'CR-01': // Mampara
        case 'K-03': // Electrodoméstico
        case 'EQ-01': // Plato de ducha suministro
        case 'EQ-04': // Monomando ducha suministro
        case 'EQ-05': // Inodoro suministro
        case 'EQ-06': // Grifería lavabo suministro
        case 'EQ-07': // Espejo baño suministro
        case 'EQ-08': // Mueble de baño suministro
        case 'V-01': // Extractor baño
        case 'E-02': // Punto para termostato
        case 'E-03': // Punto fuerza aerotermia
        case 'E-04': // Toma de datos
        case 'E-05': // Cuadro general protecciones
          quantity = 1; // Default 1 ud if not specified by Gemini, or fixed unit
          // If related to counts, use those
          if (item.code === 'D-02' && geminiOutput.plumbingPoints) quantity = Math.max(1, Math.ceil(geminiOutput.plumbingPoints / 3)); // Assume 1 set per bathroom, 3 points per bathroom
          if (item.code === 'D-03' && geminiOutput.electricalPoints) quantity = Math.max(1, Math.ceil(geminiOutput.electricalPoints / 5)); // Assume 1 set per room with electrical work
          if (item.code === 'D-06' && geminiOutput.hasDemolitionShowerBath) quantity = 1;
          if (item.code === 'D-11' && geminiOutput.windowCount) quantity = geminiOutput.windowCount;
          if (item.code === 'A-07' && geminiOutput.hasConcealedCisternWall) quantity = 1;
          if (item.code === 'A-08' && geminiOutput.hasBathroomNiche) quantity = 1;
          if (item.code === 'A-11' && geminiOutput.hasSlidingDoorCasing) quantity = 1;
          if (item.code === 'E-02' && geminiOutput.radiantFloorArea) quantity = Math.max(1, Math.ceil(geminiOutput.radiantFloorArea / 20)); // Estimate 1 thermostat per 20m2
          if (item.code === 'EQ-01' && geminiOutput.hasShowerTray) quantity = 1;
          if (item.code === 'EQ-04' && geminiOutput.hasShowerFaucetSet) quantity = 1;
          if (item.code === 'EQ-05' && geminiOutput.hasSuspendedToilet) quantity = 1;
          if (item.code === 'EQ-06' && geminiOutput.hasBasinFaucet) quantity = 1;
          if (item.code === 'EQ-07' && geminiOutput.hasBathroomMirror) quantity = 1;
          if (item.code === 'EQ-08' && geminiOutput.hasBathroomVanity) quantity = 1;
          if (item.code === 'CR-01' && geminiOutput.hasShowerScreen) quantity = 1;
          if (item.code === 'V-01' && geminiOutput.hasBathroomExtractor) quantity = 1;
          if (item.code === 'K-03' && geminiOutput.hasNewAppliances) quantity = 1; // Default 1 if just "new appliances"
          break;
        case 'D-05': // Desmontaje y retirada de carpinterías interiores
        case 'C-01': // Suministro e instalación de puerta de interior
        case 'P-01': // Lacado de puertas de interior
          quantity = geminiOutput.doorCount !== null && geminiOutput.doorCount > 0 ? geminiOutput.doorCount : 3;
          break;
        case 'C-02': // Manivelas de puertas (count derived from C-01)
          quantity = geminiOutput.doorCount !== null && geminiOutput.doorCount > 0 ? geminiOutput.doorCount : 3;
          break;
        case 'C-03': // Frentes de armario
        case 'C-04': // Interiores de armario
          quantity = geminiOutput.wardrobeLinearMeters !== null && geminiOutput.wardrobeLinearMeters > 0 ? geminiOutput.wardrobeLinearMeters : 3; // Default 3ml
          break;
        case 'C-05': // Puerta corredera para casoneto
          quantity = geminiOutput.hasSlidingDoors ? (geminiOutput.doorCount !== null && geminiOutput.doorCount > 0 ? geminiOutput.doorCount : 1) : 1;
          break;
        case 'A-02': // Enlucido y reparación de huecos de premarcos
          // Assumed 2 ml per door/window frame.
          quantity = (geminiOutput.doorCount !== null && geminiOutput.doorCount > 0 ? geminiOutput.doorCount * 2 : 0) +
                     (geminiOutput.windowCount !== null && geminiOutput.windowCount > 0 ? geminiOutput.windowCount * 2 : 0);
          if (quantity === 0 && geminiOutput.hasNewLayout) quantity = 10; // Default 10ml if new layout but no explicit doors/windows
          if (quantity === 0) quantity = 6; // Default 6ml for general touch-ups
          break;
        case 'D-07': // Picado de alicatado
        case 'A-01': // Trasdosado pladur alicatado
        case 'A-05': // Colocación de alicatados
        case 'EQ-03': // Alicatado material suministro
          quantity = geminiOutput.wallTileArea !== null && geminiOutput.wallTileArea > 0 ? geminiOutput.wallTileArea : 15; // Default 15 m²
          break;
        case 'D-08': // Picado de solado
        case 'A-04': // Colocación de solados
        case 'EQ-02': // Solado material suministro
          quantity = geminiOutput.floorMaterialArea !== null && geminiOutput.floorMaterialArea > 0 ? geminiOutput.floorMaterialArea : 10; // Default 10 m2
          break;
        case 'D-09': // Demolición falsos techos
        case 'A-09': // Realización falso techo
          quantity = geminiOutput.falseCeilingArea !== null && geminiOutput.falseCeilingArea > 0 ? geminiOutput.falseCeilingArea : 10; // Default 10 m2 for false ceilings
          break;
        case 'D-10': // Retirada de rodapié
        case 'A-06': // Instalación de rodapié
        case 'P-03': // Lacado de tapetas de puertas
          quantity = geminiOutput.baseboardLength !== null && geminiOutput.baseboardLength > 0 ? geminiOutput.baseboardLength : (geminiOutput.paintingArea !== null ? Math.round(Math.sqrt(geminiOutput.paintingArea) * 4) : 20); // Estimate perimeter from area, default 20ml
          if (item.code === 'P-03') quantity = (geminiOutput.doorCount !== null && geminiOutput.doorCount > 0 ? geminiOutput.doorCount * 2 : 6); // 2 tapetas per door, default 6ml
          break;
        case 'D-12': // Demolición de tabiquería
        case 'A-03': // Construcción de tabique de pladur
        case 'A-12': // Trasdosado de pladur simple
          quantity = geminiOutput.partitionWallArea !== null && geminiOutput.partitionWallArea > 0 ? geminiOutput.partitionWallArea : 10; // Default 10 m2
          break;
        case 'P-02': // Pintura plástica lisa
          quantity = geminiOutput.paintingArea !== null && geminiOutput.paintingArea > 0 ? geminiOutput.paintingArea : 50; // Default 50 m2
          break;
        case 'P-04': // Pintura de barandillas
          quantity = geminiOutput.baseboardLength !== null && geminiOutput.baseboardLength > 0 ? Math.ceil(geminiOutput.baseboardLength / 2) : 10; // Half baseboard length or 10ml
          break;
        case 'F-01': // Instalación de fontanería por puntos de agua
          quantity = geminiOutput.plumbingPoints !== null && geminiOutput.plumbingPoints > 0 ? geminiOutput.plumbingPoints : 3;
          break;
        case 'E-01': // Punto de luz o enchufe
          quantity = geminiOutput.electricalPoints !== null && geminiOutput.electricalPoints > 0 ? geminiOutput.electricalPoints : 5;
          break;
        case 'M-02': // Ventana practicable
          quantity = geminiOutput.windowCount !== null && geminiOutput.windowCount > 0 ? geminiOutput.windowCount : 1;
          break;
        case 'H-01': // Suelo radiante - Panel
        case 'H-03': // Tubería suelo radiante
          quantity = geminiOutput.radiantFloorArea !== null && geminiOutput.radiantFloorArea > 0 ? geminiOutput.radiantFloorArea : 10; // Default small area
          break;
        case 'H-06': // Termostatos por cable
        case 'H-07': // Actuadores térmicos
          quantity = geminiOutput.radiantFloorArea !== null && geminiOutput.radiantFloorArea > 0 ? Math.max(1, Math.ceil(geminiOutput.radiantFloorArea / 20)) : 3; // Estimate 1 per 20m2, default 3
          break;
        case 'L-03': // Focos LED (assume a few for new points)
          quantity = geminiOutput.electricalPoints !== null && geminiOutput.electricalPoints > 0 ? Math.ceil(geminiOutput.electricalPoints / 2) : 3; // Half electrical points or 3
          break;
        case 'K-02': // Encimera de cocina
          quantity = geminiOutput.kitchenCountertopLength !== null && geminiOutput.kitchenCountertopLength > 0 ? geminiOutput.kitchenCountertopLength : 3; // Default 3ml
          break;
        default:
          quantity = 1;
          break;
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
