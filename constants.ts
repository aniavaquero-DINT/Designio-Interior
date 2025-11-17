
import { BudgetCategory, CatalogItem } from './types';

export const BUDGET_CATALOG: CatalogItem[] = [
  // I. DEMOLICIÓN
  { category: BudgetCategory.DEMOLITION, code: 'D-01', description: 'Demolición de tabiquería, solado de toda la casa, cerámico o de madera, alicatado de baños y cocina. Retirada carpintería metálica, sanitarios, radiadores y mobiliario cocina, carpintería de madera interiores y frentes de armarios. Incluso instalaciones eléctricas y de fontanería. Alquiler de contenedores necesarios, transporte a vertedero o planta de reciclaje y con p.p. de medios auxiliares.', unit: 'pa', logic: 'Incluir SIEMPRE si: Hay derribos grandes o reforma integral.' },
  { category: BudgetCategory.DEMOLITION, code: 'D-02', description: 'Desmontajes previos de fontanería y saneamiento. Incluye sanitarios y griferías.', unit: 'ud', logic: 'Incluir si: Se menciona "reforma de baño", "reforma de cocina", "cambio de sanitarios" o "baño completo".' },
  { category: BudgetCategory.DEMOLITION, code: 'D-03', description: 'Desmontajes previos en instalación de electricidad y telecomunicaciones.', unit: 'ud', logic: 'Incluir si: Hay instalación de fontanería (F-01) o electricidad (E-01/E-05).' },
  { category: BudgetCategory.DEMOLITION, code: 'D-04', description: 'Desmontaje de mobiliario fijo existente (cocina/armarios/frentes).', unit: 'ud', logic: 'Incluir si: Se menciona "desmontaje de cocina", "retirada de armarios fijos", "reforma de cocina", "armarios nuevos" o "cocina completa".' },
  { category: BudgetCategory.DEMOLITION, code: 'D-05', description: 'Desmontaje y retirada de carpinterías interiores de madera (puertas, frentes de armario).', unit: 'ud', logic: 'Incluir si: Se mencionan "cambio de puertas interiores", "frentes de armario", "retirada de puertas para pintar" o "pintura de puertas".' },
  { category: BudgetCategory.DEMOLITION, code: 'D-06', description: 'Demolición de plato de ducha o bañera.', unit: 'ud', logic: 'Incluir si: Se menciona "cambio de ducha", "cambio de bañera", "reforma de baño" o "baño completo".' },
  { category: BudgetCategory.DEMOLITION, code: 'D-07', description: 'Picado de alicatado de azulejo.', unit: 'm²', logic: 'Incluir si: Se menciona "cambio de alicatado", "reforma de baño", "reforma de cocina" o "baño completo".' },
  { category: BudgetCategory.DEMOLITION, code: 'D-08', description: 'Picado de solado de baldosa o recrecido.', unit: 'm²', logic: 'Incluir si: Se menciona "cambio de suelo", "reforma integral", "suelo radiante", "instalación de aerotermia", "baño completo" o "retirada de solado".' },
  { category: BudgetCategory.DEMOLITION, code: 'D-09', description: 'Demolición falsos techos.', unit: 'm²', logic: 'Incluir si: Se menciona "demolición de falso techo", "cambio de iluminación empotrada", "baño completo" o "falso techo nuevo".' },
  { category: BudgetCategory.DEMOLITION, code: 'D-10', description: 'Retirada de rodapié.', unit: 'ml', logic: 'Incluir si: Se menciona "retirada de rodapié", "cambio de rodapié", "pintura general de vivienda" o "aerotermia".' },
  { category: BudgetCategory.DEMOLITION, code: 'D-11', description: 'Desmontaje y retirada de carpinterías exteriores.', unit: 'ud', logic: 'Incluir si: Se menciona "cambio de ventanas", "retirada de ventanas" o "ventanas nuevas".' },
  { category: BudgetCategory.DEMOLITION, code: 'D-12', description: 'Demolición de tabiquería (no estructural).', unit: 'm²', logic: 'Incluir si: Se menciona "demolición de tabiques", "nueva distribución" o "derribo de paredes".' },

  // II. ALBAÑILERÍA Y CONSTRUCCIÓN
  { category: BudgetCategory.MASONRY, code: 'A-01', description: 'Trasdosado de pladur para igualar con alicatado.', unit: 'm²', logic: 'Incluir si: Se menciona "trasdosado de pared para alicatado", "cocina nueva", "baño nuevo" o "cocina completa".' },
  { category: BudgetCategory.MASONRY, code: 'A-02', description: 'Enlucido y reparación de huecos de premarcos y jambas tras retirada de carpintería.', unit: 'ml', logic: 'Incluir SIEMPRE si: Hay partidas de cambio de puertas (C-01/C-05), ventanas (M-02) o nueva distribución.' },
  { category: BudgetCategory.MASONRY, code: 'A-03', description: 'Construcción de tabique de pladur hidrófugo en nueva distribución, acabado dos caras.', unit: 'm²', logic: 'Incluir si: Se menciona "nueva distribución", "división de espacios", "construcción de tabiques" o "paredes nuevas".' },
  { category: BudgetCategory.MASONRY, code: 'A-04', description: 'Colocación de solados recibido con mortero porcelánico.', unit: 'm²', logic: 'Incluir si: Se menciona "instalación de nuevo suelo", "cambio de pavimento", "solado porcelánico", "suelo radiante", "instalación de aerotermia", "baño completo" o "cocina completa".' },
  { category: BudgetCategory.MASONRY, code: 'A-05', description: 'Colocación de alicatados recibido con mortero porcelánico.', unit: 'm²', logic: 'Incluir si: Se menciona "instalación de nuevo alicatado", "cambio de azulejos", "reforma de baño", "reforma de cocina" o "baño completo".' },
  { category: BudgetCategory.MASONRY, code: 'A-06', description: 'Instalación de rodapié lacado blanco.', unit: 'ml', logic: 'Incluir si: Se menciona "instalación de rodapié", "cambio de suelo", "pintar paredes", "pintura general de vivienda" o "aerotermia".' },
  { category: BudgetCategory.MASONRY, code: 'A-07', description: 'Tabique bajo para cisterna empotrada.', unit: 'ud', logic: 'Incluir si: Se menciona "cisterna empotrada", "inodoro suspendido" o "baño completo".' },
  { category: BudgetCategory.MASONRY, code: 'A-08', description: 'Hornacina de baño.', unit: 'ud', logic: 'Incluir si: Se menciona "hornacina de baño", "nicho en ducha" o "baño completo".' },
  { category: BudgetCategory.MASONRY, code: 'A-09', description: 'Realización de falso techo de pladur.', unit: 'm²', logic: 'Incluir si: Se menciona "falso techo nuevo", "techo de pladur", "nueva iluminación de techo" o "baño completo".' },
  { category: BudgetCategory.MASONRY, code: 'A-10', description: 'Ayuda de albañilería a instalaciones de electricidad, fontanería, carpintería, aerotermia, por vivienda incluyendo mano de obra en carga y descarga, materiales, apertura y tapado de rozas, recibidos, remates y medios auxiliares.', unit: 'pa', logic: 'Incluir SIEMPRE si: Hay instalación de Fontanería (F-01), Electricidad (E-01/E-05), Aerotermia (H-01/H-02) o reforma integral.' },
  { category: BudgetCategory.MASONRY, code: 'A-11', description: 'Creación de casoneto para puerta corredera.', unit: 'ud', logic: 'Incluir SIEMPRE si: Hay partidas de puertas correderas (C-05) o nueva distribución.' },
  { category: BudgetCategory.MASONRY, code: 'A-12', description: 'Trasdosado de pladur simple.', unit: 'm²', logic: 'Incluir si: Se menciona "trasdosado de pared", "nuevas paredes de pladur" o "nueva distribución".' },

  // III. CARPINTERÍA DE MADERA
  { category: BudgetCategory.WOODWORK, code: 'C-01', description: 'Suministro e instalación de puerta de interior abatible lacada en blanco.', unit: 'ud', logic: 'Incluir si: Se menciona "cambio de puertas", "nuevas puertas", "puertas interiores" o "cambiar todas las puertas".' },
  { category: BudgetCategory.WOODWORK, code: 'C-02', description: 'Suministro e instalación de manivelas de puertas interiores.', unit: 'ud', logic: 'Incluir SIEMPRE si: Hay partidas de cambio de puertas (C-01/C-05) o si se mencionan manivelas nuevas.' },
  { category: BudgetCategory.WOODWORK, code: 'C-03', description: 'Suministro e instalación de frentes de armario abatibles/correderos.', unit: 'ml', logic: 'Incluir si: Se menciona "frentes de armario nuevos", "armarios empotrados nuevos" o "hacer armarios nuevos".' },
  { category: BudgetCategory.WOODWORK, code: 'C-04', description: 'Suministro e instalación de interiores de armario (cajoneras, baldas, zapateros).', unit: 'ml', logic: 'Incluir SIEMPRE si: Hay frentes de armario nuevos (C-03) o se menciona "interiores de armario nuevos".' },
  { category: BudgetCategory.WOODWORK, code: 'C-05', description: 'Suministro e instalación de puerta corredera para casoneto.', unit: 'ud', logic: 'Incluir si: Se menciona "puerta corredera", "casoneto" o "nueva distribución".' },

  // IV. PINTURA
  { category: BudgetCategory.PAINTING, code: 'P-01', description: 'Lacado de puertas de interior.', unit: 'ud', logic: 'Incluir si: Se menciona "lacado de puertas", "pintar puertas lacadas" o "pintura de puertas".' },
  { category: BudgetCategory.PAINTING, code: 'P-02', description: 'Pintura plástica lisa de alta calidad en paramentos verticales y techos, con emplastecido en zonas necesarias.', unit: 'm²', logic: 'Incluir si: Se menciona "pintar paredes y techos", "pintar paredes", "pintar techos", "pintura de la vivienda" o "pintura general de vivienda".' },
  { category: BudgetCategory.PAINTING, code: 'P-03', description: 'Lacado de tapetas de puertas.', unit: 'ml', logic: 'Incluir SIEMPRE si: Hay partidas de lacado de puertas (P-01).' },
  { category: BudgetCategory.PAINTING, code: 'P-04', description: 'Pintura de barandillas.', unit: 'ml', logic: 'Incluir si: Se menciona "pintar barandillas" o "barandilla nueva" o "pintura general de vivienda".' },

  // V. FONTANERÍA
  { category: BudgetCategory.PLUMBING, code: 'F-01', description: 'Instalación de fontanería por puntos de agua (agua fría y caliente). Incluye instalación de sanitarios y grifería.', unit: 'ud', logic: 'Incluir si: Se menciona "baño nuevo", "cocina nueva", "puntos de agua nuevos", "baño completo" o "cocina completa".' },

  // VI. ELECTRICIDAD
  { category: BudgetCategory.ELECTRICITY, code: 'E-01', description: 'Punto de luz o enchufe con instalación, cableado, caja de mecanismos y mecanismos Simon.', unit: 'ud', logic: 'Incluir si: Se menciona "nuevos puntos de luz", "nueva instalación eléctrica", "baño completo" o "cocina completa".' },
  { category: BudgetCategory.ELECTRICITY, code: 'E-02', description: 'Punto para termostato (para suelo radiante).', unit: 'ud', logic: 'Incluir SIEMPRE si: Hay instalación de suelo radiante (H-01).' },
  { category: BudgetCategory.ELECTRICITY, code: 'E-03', description: 'Punto de fuerza para aerotermia.', unit: 'ud', logic: 'Incluir SIEMPRE si: Hay instalación de equipo de aerotermia (H-02).' },
  { category: BudgetCategory.ELECTRICITY, code: 'E-04', description: 'Toma de datos (punto de red).', unit: 'ud', logic: 'Incluir si: Se menciona "toma de datos", "punto de red", "cocina abierta" o "nueva distribución".' },
  { category: BudgetCategory.ELECTRICITY, code: 'E-05', description: 'Cuadro general de protecciones nuevo, con caja y elementos según normativa.', unit: 'ud', logic: 'Incluir si: Se menciona "instalación eléctrica completa", "cambio de cuadro eléctrico" o "reforma integral".' },

  // VII. CARPINTERÍA METÁLICA Y PVC
  { category: BudgetCategory.METAL_PVC_JOINERY, code: 'M-01', description: 'Suministro e instalación de puerta de entrada de seguridad.', unit: 'ud', logic: 'Incluir si: Se menciona "cambio de puerta de entrada" o "puerta exterior nueva".' },
  { category: BudgetCategory.METAL_PVC_JOINERY, code: 'M-02', description: 'Suministro e instalación de ventana de dos hojas practicable, oscilobatiente, con cajón de persiana motorizado.', unit: 'ud', logic: 'Incluir si: Se menciona "cambio de ventanas", "ventanas nuevas" o "cambio de ventanas".' },

  // VIII. CALEFACCIÓN Y CLIMATIZACIÓN
  { category: BudgetCategory.HVAC, code: 'H-01', description: 'Suministro e instalación de panel con aislamiento térmico para suelo radiante.', unit: 'm²', logic: 'Incluir si: Se menciona "suelo radiante", "calefacción por aerotermia" o "sistema de climatización por suelo".' },
  { category: BudgetCategory.HVAC, code: 'H-02', description: 'Suministro e instalación de equipo de aerotermia para suelo radiante/refrescante con producción de ACS integrado.', unit: 'ud', logic: 'Incluir si: Se menciona "aerotermia", "bomba de calor" o "sistema de climatización por aerotermia".' },
  { category: BudgetCategory.HVAC, code: 'H-03', description: 'Tubería de polietileno para suelo radiante.', unit: 'm²', logic: 'Incluir SIEMPRE si: Hay instalación de suelo radiante (H-01).' },
  { category: BudgetCategory.HVAC, code: 'H-04', description: 'Suministro de aditivo Europlast para suelo radiante.', unit: 'pa', logic: 'Incluir SIEMPRE si: Hay instalación de suelo radiante (H-01).' },
  { category: BudgetCategory.HVAC, code: 'H-05', description: 'Colector SL para suelo radiante.', unit: 'ud', logic: 'Incluir SIEMPRE si: Hay instalación de suelo radiante (H-01).' },
  { category: BudgetCategory.HVAC, code: 'H-06', description: 'Termostatos por cable (frío/calor) para suelo radiante.', unit: 'ud', logic: 'Incluir SIEMPRE si: Hay instalación de suelo radiante (H-01).' },
  { category: BudgetCategory.HVAC, code: 'H-07', description: 'Actuadores térmicos para suelo radiante.', unit: 'ud', logic: 'Incluir SIEMPRE si: Hay instalación de suelo radiante (H-01).' },
  { category: BudgetCategory.HVAC, code: 'H-08', description: 'Generales de suelo radiante (multicapa desde aerotermia hasta colectores).', unit: 'ud', logic: 'Incluir SIEMPRE si: Hay instalación de suelo radiante (H-01).' },
  { category: BudgetCategory.HVAC, code: 'H-09', description: 'Línea frigorífica para aerotermia.', unit: 'ud', logic: 'Incluir SIEMPRE si: Hay instalación de equipo de aerotermia (H-02).' },

  // IX. ILUMINACIÓN
  { category: BudgetCategory.ILLUMINATION, code: 'L-01', description: 'Suministro e instalación de lámpara decorativa.', unit: 'ud', logic: 'Incluir si: Se menciona "nuevas luces", "iluminación decorativa", "instalación de lámparas" o "cambio de iluminación".' },
  { category: BudgetCategory.ILLUMINATION, code: 'L-02', description: 'Suministro e instalación de plafón de techo.', unit: 'ud', logic: 'Incluir si: Se menciona "instalación de plafones", "iluminación de techo" o "luces de techo nuevas".' },
  { category: BudgetCategory.ILLUMINATION, code: 'L-03', description: 'Suministro e instalación de focos orientables LED.', unit: 'ud', logic: 'Incluir si: Se menciona "focos empotrados", "luces LED" o "iluminación direccional".' },

  // X. CRISTALERÍA
  { category: BudgetCategory.GLAZING, code: 'CR-01', description: 'Suministro e instalación de mampara de ducha abatible, cristal templado.', unit: 'ud', logic: 'Incluir si: Se menciona "mampara de ducha", "mampara de baño" o "reforma de baño".' },

  // XI. COCINA Y ELECTRODOMÉSTICOS
  { category: BudgetCategory.KITCHEN_APPLIANCES, code: 'K-01', description: 'Suministro y montaje de mobiliario de cocina según diseño.', unit: 'pa', logic: 'Incluir si: Se menciona "cocina nueva", "reforma de cocina", "mobiliario de cocina" o "cocina completa".' },
  { category: BudgetCategory.KITCHEN_APPLIANCES, code: 'K-02', description: 'Suministro e instalación de encimera de cocina.', unit: 'ml', logic: 'Incluir si: Se menciona "encimera de cocina nueva", "instalación de encimera" o "cocina completa".' },
  { category: BudgetCategory.KITCHEN_APPLIANCES, code: 'K-03', description: 'Suministro e instalación de electrodoméstico (Microondas, Lavavajillas, etc.).', unit: 'ud', logic: 'Incluir si: Se menciona "electrodomésticos nuevos", "microondas", "lavavajillas", "equipamiento de cocina" o "cocina completa".' },

  // XII. EQUIPAMIENTO Y ACABADOS
  { category: BudgetCategory.FIXTURES_FINISHES, code: 'EQ-01', description: 'Suministro de plato de ducha.', unit: 'ud', logic: 'Incluir si: Se menciona "plato de ducha", "ducha nueva", "reforma de baño" o "baño completo".' },
  { category: BudgetCategory.FIXTURES_FINISHES, code: 'EQ-02', description: 'Suministro de solado general (material).', unit: 'm²', logic: 'Incluir si: Se menciona "suministro de suelo", "pavimento nuevo", "cambio de solado", "suelo radiante", "instalación de aerotermia" o "baño completo".' },
  { category: BudgetCategory.FIXTURES_FINISHES, code: 'EQ-03', description: 'Suministro de alicatado (material).', unit: 'm²', logic: 'Incluir si: Se menciona "suministro de azulejos", "alicatado nuevo", "reforma de baño/cocina" o "baño completo".' },
  { category: BudgetCategory.FIXTURES_FINISHES, code: 'EQ-04', description: 'Suministro de conjunto monomando ducha.', unit: 'ud', logic: 'Incluir si: Se menciona "grifería de ducha", "ducha nueva", "reforma de baño" o "baño completo".' },
  { category: BudgetCategory.FIXTURES_FINISHES, code: 'EQ-05', description: 'Suministro de taza de inodoro suspendida con sistema de descarga.', unit: 'ud', logic: 'Incluir si: Se menciona "inodoro suspendido", "sanitarios nuevos", "reforma de baño" o "baño completo".' },
  { category: BudgetCategory.FIXTURES_FINISHES, code: 'EQ-06', description: 'Suministro de grifería de lavabo.', unit: 'ud', logic: 'Incluir si: Se menciona "grifería de lavabo", "lavabo nuevo", "reforma de baño" o "baño completo".' },
  { category: BudgetCategory.FIXTURES_FINISHES, code: 'EQ-07', description: 'Suministro de espejo de baño retroiluminado.', unit: 'ud', logic: 'Incluir si: Se menciona "espejo de baño retroiluminado", "espejo de baño con luz", "reforma de baño" o "baño completo".' },
  { category: BudgetCategory.FIXTURES_FINISHES, code: 'EQ-08', description: 'Suministro de mueble de baño.', unit: 'ud', logic: 'Incluir si: Se menciona "mueble de baño", "lavabo doble", "reforma de baño" o "baño completo".' },

  // XIII. VENTILACIÓN
  { category: BudgetCategory.VENTILATION, code: 'V-01', description: 'Suministro e instalación de extractor de baño.', unit: 'ud', logic: 'Incluir si: Se menciona "extractor de baño", "ventilación de baño", "reforma de baño" o "baño completo".' },

  // XIV. SERVICIOS GENERALES
  { category: BudgetCategory.GENERAL_SERVICES, code: 'SG-01', description: 'Limpieza primera gruesa fin de obra y protección de obra y zonas comunes durante toda la ejecución.', unit: 'pa', logic: 'Incluir SIEMPRE si: Hay reforma integral o grandes trabajos.' },
];

export const DEFAULT_WORK_DESCRIPTION = `Reforma que incluye el cambio de 3 puertas interiores y se añaden 5 puntos de luz nuevos en el salón. Se reforma un baño completo, incluyendo sanitarios y grifería. El cliente también quiere pintar toda la vivienda. Se instalan ventanas nuevas en 2 estancias. Se quiere hacer una nueva distribución con un tabique de pladur para dividir el salón y un falso techo en el baño. Se va a instalar aerotermia con suelo radiante en toda la casa. También se van a reformar los armarios empotrados del dormitorio principal.`;

export const DEFAULT_KEY_MEASUREMENTS = `
Superficie de pintura (paredes y techos): 200 m²
Unidades de puertas a cambiar: 3 uds.
Puntos de fontanería nuevos (Baño): 3 uds. (Lavabo, inodoro y ducha)
Puntos de electricidad nuevos (Salón): 5 uds.
Ventanas nuevas: 2 uds.
Superficie de alicatado en baño: 15 m²
Superficie de solado en baño: 5 m²
Superficie de suelo radiante: 80 m²
Metros lineales de frentes de armario: 4 ml
Metros cuadrados de tabique de pladur: 10 m²
Metros cuadrados de falso techo en baño: 5 m²
`;
