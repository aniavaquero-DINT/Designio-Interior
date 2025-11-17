
import { BudgetCategory, CatalogItem, GeminiAnalysisResponse } from './types';

export const BUDGET_CATALOG: CatalogItem[] = [
  // I. DEMOLICIÓN
  { category: BudgetCategory.DEMOLITION, code: 'D-01', description: 'Demolición general de tabiquería, solado de toda la casa, cerámico o de madera, alicatado de baños y cocina. Retirada carpintería metálica, sanitarios, radiadores y mobiliario cocina, carpintería de madera interiores y frentes de armarios. Incluye alquiler de contenedores necesarios, transporte a vertedero o planta de reciclaje y con p.p. de medios auxiliares.', unit: 'pa', logic: 'Incluir SIEMPRE si: Hay derribos grandes, reforma integral, o se menciona "demolición de toda la casa".' },
  { category: BudgetCategory.DEMOLITION, code: 'D-02', description: 'Desmontajes previos de fontanería y saneamiento. Incluye sanitarios y griferías.', unit: 'ud', logic: 'Incluir si: Se menciona "reforma de baño", "reforma de cocina", "cambio de sanitarios" o "baño completo".' },
  { category: BudgetCategory.DEMOLITION, code: 'D-03', description: 'Desmontajes previos en instalación de electricidad y telecomunicaciones.', unit: 'ud', logic: 'Incluir si: Hay "desmontaje eléctrico", "reforma eléctrica", "cambio de puntos de luz/enchufes", "baño completo" o "cocina completa".' },
  { category: BudgetCategory.DEMOLITION, code: 'D-04', description: 'Desmontaje de mobiliario fijo existente (cocina/armarios/frentes).', unit: 'ud', logic: 'Incluir si: Se menciona "desmontaje de cocina", "retirada de armarios fijos", "reforma de cocina", "armarios nuevos", "cocina completa" o "hacer armarios nuevos".' },
  { category: BudgetCategory.DEMOLITION, code: 'D-05', description: 'Desmontaje y retirada de carpinterías interiores de madera (puertas, frentes de armario).', unit: 'ud', logic: 'Incluir si: Se mencionan "cambio de puertas interiores", "frentes de armario", "retirada de puertas para pintar", "pintura de puertas" o "cambiar todas las puertas".' },
  { category: BudgetCategory.DEMOLITION, code: 'D-06', description: 'Demolición de plato de ducha o bañera.', unit: 'ud', logic: 'Incluir si: Se menciona "cambio de ducha", "cambio de bañera", "reforma de baño" o "baño completo".' },
  { category: BudgetCategory.DEMOLITION, code: 'D-07', description: 'Picado de alicatado de azulejo.', unit: 'm²', logic: 'Incluir si: Se menciona "cambio de alicatado", "reforma de baño", "reforma de cocina", "baño completo" o "cocina completa".' },
  { category: BudgetCategory.DEMOLITION, code: 'D-08', description: 'Picado de solado de baldosa o recrecido.', unit: 'm²', logic: 'Incluir si: Se menciona "cambio de suelo", "reforma integral", "suelo radiante", "instalación de aerotermia", "baño completo", "cocina completa" o "retirada de solado".' },
  { category: BudgetCategory.DEMOLITION, code: 'D-09', description: 'Demolición falsos techos.', unit: 'm²', logic: 'Incluir si: Se menciona "demolición de falso techo", "cambio de iluminación empotrada", "baño completo" o "falso techo nuevo" o "nueva distribución".' },
  { category: BudgetCategory.DEMOLITION, code: 'D-10', description: 'Retirada de rodapié.', unit: 'ml', logic: 'Incluir si: Se menciona "retirada de rodapié", "cambio de rodapié", "pintura general de vivienda" o "aerotermia".' },
  { category: BudgetCategory.DEMOLITION, code: 'D-11', description: 'Desmontaje y retirada de carpinterías exteriores.', unit: 'ud', logic: 'Incluir si: Se menciona "cambio de ventanas", "retirada de ventanas", "ventanas nuevas" o "cambio de carpintería exterior".' },
  { category: BudgetCategory.DEMOLITION, code: 'D-12', description: 'Demolición de tabiquería (no estructural).', unit: 'm²', logic: 'Incluir si: Se menciona "demolición de tabiques", "nueva distribución" o "derribo de paredes".' },
  { category: BudgetCategory.DEMOLITION, code: 'D-13', description: 'Desmontajes previos de calefacción. Incluye radiadores y tuberías antiguas.', unit: 'ud', logic: 'Incluir si: Se menciona "desmontaje de calefacción", "retirada de radiadores" o "cambio de sistema de calefacción".' },
  { category: BudgetCategory.DEMOLITION, code: 'D-14', description: 'Retirada de pavimento de madera o suelo laminado.', unit: 'm²', logic: 'Incluir si: Se menciona "retirada de tarima", "retirada de parquet", "cambio de suelo de madera" o "suelo radiante".' },
  { category: BudgetCategory.DEMOLITION, code: 'D-15', description: 'Demolición de muro (no estructural).', unit: 'm²', logic: 'Incluir si: Se menciona "demolición de muro", "apertura de espacio" o "derribo de muro".' },
  { category: BudgetCategory.DEMOLITION, code: 'D-16', description: 'Demolición de forjado (apertura de hueco en techo/suelo).', unit: 'm²', logic: 'Incluir si: Se menciona "demolición de forjado", "apertura de hueco en techo/suelo" o "reforma estructural".' },
  { category: BudgetCategory.DEMOLITION, code: 'D-17', description: 'Apertura de hueco con dintel de puerta.', unit: 'ud', logic: 'Incluir si: Se menciona "apertura de nueva puerta", "modificación de hueco de puerta" o "instalación de dintel".' },
  { category: BudgetCategory.DEMOLITION, code: 'D-18', description: 'Apertura de hueco con dintel de ventana.', unit: 'ud', logic: 'Incluir si: Se menciona "apertura de nueva ventana", "modificación de hueco de ventana" o "instalación de dintel de ventana".' },
  { category: BudgetCategory.DEMOLITION, code: 'D-19', description: 'Apertura de muro estructural (requiere cálculo de ingeniería).', unit: 'ud', logic: 'Incluir si: Se menciona "apertura de muro estructural", "refuerzo estructural" o "gran demolición de muro".' },
  { category: BudgetCategory.DEMOLITION, code: 'D-20', description: 'Modificación de hueco de ventana (ampliar/reducir).', unit: 'ud', logic: 'Incluir si: Se menciona "modificación de hueco de ventana", "ampliar ventana" o "reducción de ventana".' },
  { category: BudgetCategory.DEMOLITION, code: 'D-21', description: 'Desmontaje y demolición de cortavientos de entrada.', unit: 'ud', logic: 'Incluir si: Se menciona "desmontaje cortavientos", "retirada de cortavientos" o "reforma de entrada".' },

  // II. ALBAÑILERÍA Y CONSTRUCCIÓN
  { category: BudgetCategory.MASONRY, code: 'A-01', description: 'Trasdosado de pladur para igualar con alicatado.', unit: 'm²', logic: 'Incluir si: Se menciona "trasdosado de pared para alicatado", "cocina nueva", "baño nuevo" o "cocina completa".' },
  { category: BudgetCategory.MASONRY, code: 'A-02', description: 'Enlucido y reparación de huecos de premarcos y jambas tras retirada de carpintería.', unit: 'ml', logic: 'Incluir SIEMPRE si: Hay partidas de cambio de puertas (C-01/C-05/C-08), ventanas (M-02/M-03) o nueva distribución.' },
  { category: BudgetCategory.MASONRY, code: 'A-03', description: 'Construcción de tabique de pladur hidrófugo en nueva distribución, acabado dos caras.', unit: 'm²', logic: 'Incluir si: Se menciona "nueva distribución", "división de espacios", "construcción de tabiques" o "paredes nuevas".' },
  { category: BudgetCategory.MASONRY, code: 'A-04', description: 'Colocación de solados recibido con mortero porcelánico.', unit: 'm²', logic: 'Incluir si: Se menciona "instalación de nuevo suelo", "cambio de pavimento", "solado porcelánico", "suelo radiante", "instalación de aerotermia", "baño completo" o "cocina completa".' },
  { category: BudgetCategory.MASONRY, code: 'A-05', description: 'Colocación de alicatados recibido con mortero porcelánico.', unit: 'm²', logic: 'Incluir si: Se menciona "instalación de nuevo alicatado", "cambio de azulejos", "reforma de baño", "reforma de cocina" o "baño completo".' },
  { category: BudgetCategory.MASONRY, code: 'A-06', description: 'Instalación de rodapié lacado blanco.', unit: 'ml', logic: 'Incluir si: Se menciona "instalación de rodapié", "cambio de suelo", "pintar paredes", "pintura general de vivienda" o "aerotermia".' },
  { category: BudgetCategory.MASONRY, code: 'A-07', description: 'Tabique bajo para cisterna empotrada.', unit: 'ud', logic: 'Incluir si: Se menciona "cisterna empotrada", "inodoro suspendido" o "baño completo".' },
  { category: BudgetCategory.MASONRY, code: 'A-08', description: 'Hornacina de baño.', unit: 'ud', logic: 'Incluir si: Se menciona "hornacina de baño", "nicho en ducha" o "baño completo".' },
  { category: BudgetCategory.MASONRY, code: 'A-09', description: 'Realización de falso techo de pladur.', unit: 'm²', logic: 'Incluir si: Se menciona "falso techo nuevo", "techo de pladur", "nueva iluminación de techo", "baño completo" o "nueva distribución".' },
  { category: BudgetCategory.MASONRY, code: 'A-10', description: 'Ayuda de albañilería a instalaciones de electricidad, fontanería, carpintería, aerotermia, por vivienda incluyendo mano de obra en carga y descarga, materiales, apertura y tapado de rozas, recibidos, remates y medios auxiliares.', unit: 'pa', logic: 'Incluir SIEMPRE si: Hay instalación de Fontanería (F-XX), Electricidad (E-XX), Aerotermia/AC (H-XX), Ventilación (V-XX), o Cristalería de instalación (CR-02/CR-04), o reforma integral.' },
  { category: BudgetCategory.MASONRY, code: 'A-11', description: 'Creación de casoneto para puerta corredera.', unit: 'ud', logic: 'Incluir SIEMPRE si: Hay partidas de puertas correderas (C-05) o nueva distribución.' },
  { category: BudgetCategory.MASONRY, code: 'A-12', description: 'Trasdosado de pladur simple.', unit: 'm²', logic: 'Incluir si: Se menciona "trasdosado de pared", "nuevas paredes de pladur" o "nueva distribución".' },
  { category: BudgetCategory.MASONRY, code: 'A-13', description: 'Plastón para suelo radiante.', unit: 'm²', logic: 'Incluir SIEMPRE si: Hay instalación de suelo radiante (H-01).' },
  { category: BudgetCategory.MASONRY, code: 'A-14', description: 'Recrecido y nivelación para suelo radiante.', unit: 'm²', logic: 'Incluir SIEMPRE si: Hay instalación de suelo radiante (H-01).' },
  { category: BudgetCategory.MASONRY, code: 'A-15', description: 'Colocación de escalones con material porcelánico o similar.', unit: 'ml', logic: 'Incluir si: Se menciona "colocación de escalones", "reforma de escalera" o "solado en escaleras".' },
  { category: BudgetCategory.MASONRY, code: 'A-16', description: 'Reparación de tejado o cubierta (pequeñas intervenciones).', unit: 'ud', logic: 'Incluir si: Se menciona "reparación de tejado", "impermeabilización de cubierta" o "problemas de goteras en tejado".' },
  { category: BudgetCategory.MASONRY, code: 'A-17', description: 'Enfoscado en zonas húmedas (baños, cocinas) para alicatado.', unit: 'm²', logic: 'Incluir si: Se menciona "enfoscado baño", "enfoscado cocina" o "preparar paredes para alicatado".' },
  { category: BudgetCategory.MASONRY, code: 'A-18', description: 'Moldura para candileja en salón o chimenea.', unit: 'ud', logic: 'Incluir si: Se menciona "moldura para candileja", "moldura en salón" o "decoración de chimenea".' },
  { category: BudgetCategory.MASONRY, code: 'A-19', description: 'Construcción de chimenea de obra.', unit: 'ud', logic: 'Incluir si: Se menciona "construcción de chimenea nueva", "reforma de chimenea" o "chimenea de obra".' },
  { category: BudgetCategory.MASONRY, code: 'A-20', description: 'Remates de yeso en encuentros y paramentos.', unit: 'pa', logic: 'Incluir si: Hay "reforma general", "derribos" o "nuevas instalaciones que requieren remates".' },
  { category: BudgetCategory.MASONRY, code: 'A-21', description: 'Tabicado con pladur para capialzados de ventanas o radiadores.', unit: 'm²', logic: 'Incluir si: Se menciona "tabicado pladur radiadores", "capialzados ventanas" o "tabicado para persianas".' },
  { category: BudgetCategory.MASONRY, code: 'A-22', description: 'Suministro y colocación de cercos de nudillo para puertas.', unit: 'ml', logic: 'Incluir si: Se menciona "cercos de nudillo", "instalación de puertas" o "preparación para carpintería".' },
  { category: BudgetCategory.MASONRY, code: 'A-23', description: 'Tabique bajo duchas (para separación o apoyo de mampara).', unit: 'ud', logic: 'Incluir si: Se menciona "tabique bajo duchas", "división de ducha" o "separación de ducha".' },
  { category: BudgetCategory.MASONRY, code: 'A-24', description: 'Construcción de bancada de hormigón para aerotermia exterior.', unit: 'ud', logic: 'Incluir SIEMPRE si: Hay instalación de equipo de aerotermia (H-02).' },
  { category: BudgetCategory.MASONRY, code: 'A-25', description: 'Acabado de solado para escalones (mano de obra).', unit: 'ml', logic: 'Incluir SIEMPRE si: Hay colocación de escalones (A-15) o se menciona "acabado de solado en escalones".' },
  { category: BudgetCategory.MASONRY, code: 'A-26', description: 'Preparación de superficies para enfoscado exterior o revestimiento.', unit: 'pa', logic: 'Incluir si: Se menciona "preparación de fachadas", "enfoscado exterior" o "revestimiento exterior".' },

  // III. CARPINTERÍA DE MADERA
  { category: BudgetCategory.WOODWORK, code: 'C-01', description: 'Suministro e instalación de puerta de interior abatible lacada en blanco.', unit: 'ud', logic: 'Incluir si: Se menciona "cambio de puertas", "nuevas puertas", "puertas interiores" o "cambiar todas las puertas".' },
  { category: BudgetCategory.WOODWORK, code: 'C-02', description: 'Suministro e instalación de manivelas de puertas interiores.', unit: 'ud', logic: 'Incluir SIEMPRE si: Hay partidas de cambio de puertas (C-01/C-05/C-08), lacado de puertas (P-01) o si se mencionan manivelas nuevas.' },
  { category: BudgetCategory.WOODWORK, code: 'C-03', description: 'Suministro e instalación de frentes de armario abatibles/correderos.', unit: 'ml', logic: 'Incluir si: Se menciona "frentes de armario nuevos", "armarios empotrados nuevos", "hacer armarios nuevos" o "reforma de armarios".' },
  { category: BudgetCategory.WOODWORK, code: 'C-04', description: 'Suministro e instalación de interiores de armario (cajoneras, baldas, zapateros).', unit: 'ml', logic: 'Incluir SIEMPRE si: Hay frentes de armario nuevos (C-03) o se menciona "interiores de armario nuevos" o "hacer armarios nuevos".' },
  { category: BudgetCategory.WOODWORK, code: 'C-05', description: 'Suministro e instalación de puerta corredera para casoneto.', unit: 'ud', logic: 'Incluir si: Se menciona "puerta corredera", "casoneto", "nueva distribución" o "puertas nuevas".' },
  { category: BudgetCategory.WOODWORK, code: 'C-06', description: 'Condena de puerta abatible.', unit: 'ud', logic: 'Incluir si: Se menciona "condena de puerta", "cerrar hueco de puerta" o "anular puerta".' },
  { category: BudgetCategory.WOODWORK, code: 'C-07', description: 'Suministro e instalación de módulo de armario a medida (frentes e interior).', unit: 'ud', logic: 'Incluir si: Se menciona "módulo de armario", "armario completo nuevo" o "hacer armarios nuevos" como unidad.' },
  { category: BudgetCategory.WOODWORK, code: 'C-08', description: 'Suministro e instalación de premarcos y tapetas lacadas en blanco.', unit: 'ml', logic: 'Incluir SIEMPRE si: Hay partidas de cambio de puertas (C-01/C-05) o si se mencionan "premarcos nuevos", "tapetas nuevas" o "marcos de puerta".' },

  // IV. PINTURA
  { category: BudgetCategory.PAINTING, code: 'P-01', description: 'Lacado de puertas de interior.', unit: 'ud', logic: 'Incluir si: Se menciona "lacado de puertas", "pintar puertas lacadas", "pintura de puertas" o "pintura de puertas interiores".' },
  { category: BudgetCategory.PAINTING, code: 'P-03', description: 'Lacado de tapetas de puertas.', unit: 'ml', logic: 'Incluir SIEMPRE si: Hay partidas de lacado de puertas (P-01) o si hay premarcos y tapetas nuevas (C-08) y se menciona lacado.' },
  { category: BudgetCategory.PAINTING, code: 'P-04', description: 'Pintura de barandillas.', unit: 'ml', logic: 'Incluir si: Se menciona "pintar barandillas", "barandilla nueva" o "pintura general de vivienda".' },
  { category: BudgetCategory.PAINTING, code: 'P-05', description: 'Alisado en paramentos verticales.', unit: 'm²', logic: 'Incluir si: Se menciona "alisado vertical", "alisar paredes" o "pintura general de vivienda" y se especifica alisado.' },
  { category: BudgetCategory.PAINTING, code: 'P-06', description: 'Alisado en paramentos horizontales.', unit: 'm²', logic: 'Incluir si: Se menciona "alisado horizontal", "alisar techos" o "pintura general de vivienda" y se especifica alisado.' },
  { category: BudgetCategory.PAINTING, code: 'P-07', description: 'Pintura plástica lisa paramentos verticales.', unit: 'm²', logic: 'Incluir si: Se menciona "pintar paredes", "pintura vertical" o "pintura general de vivienda".' },
  { category: BudgetCategory.PAINTING, code: 'P-08', description: 'Pintura plástica lisa paramentos horizontales.', unit: 'm²', logic: 'Incluir si: Se menciona "pintar techos", "pintura horizontal" o "pintura general de vivienda".' },
  { category: BudgetCategory.PAINTING, code: 'P-09', description: 'Pintura puerta trastero.', unit: 'ud', logic: 'Incluir si: Se menciona "pintar puerta trastero" o "puerta de trastero".' },
  { category: BudgetCategory.PAINTING, code: 'P-10', description: 'Pintura frentes puertas armarios.', unit: 'ud', logic: 'Incluir si: Se menciona "pintar frentes de armario" o "frentes de armario".".' },

  // V. FONTANERÍA
  { category: BudgetCategory.PLUMBING, code: 'F-01', description: 'Instalación de fontanería Cocina - Fregadero y lavavajillas.', unit: 'ud', logic: 'Incluir si: Se menciona "fontanería cocina", "puntos de agua fregadero/lavavajillas", "cocina nueva" o "cocina completa".' },
  { category: BudgetCategory.PLUMBING, code: 'F-02', description: 'Instalación de fontanería Lavadero - Lavadora.', unit: 'ud', logic: 'Incluir si: Se menciona "fontanería lavadero", "puntos de agua lavadora" o "lavadero nuevo".' },
  { category: BudgetCategory.PLUMBING, code: 'F-03', description: 'Instalación de fontanería Aseo - Lavabo e inodoro.', unit: 'ud', logic: 'Incluir si: Se menciona "fontanería aseo", "puntos de agua aseo", "aseo nuevo" o "baño completo".' },
  { category: BudgetCategory.PLUMBING, code: 'F-04', description: 'Instalación de fontanería Baño P.Ppal - Lavabo doble, inodoro y ducha.', unit: 'ud', logic: 'Incluir si: Se menciona "fontanería baño principal", "puntos de agua baño principal", "baño principal nuevo" o "baño completo".' },
  { category: BudgetCategory.PLUMBING, code: 'F-05', description: 'Instalación de fontanería Baño 1 - Lavabo, ducha, inodoro.', unit: 'ud', logic: 'Incluir si: Se menciona "fontanería baño 1", "puntos de agua baño 1", "baño 1 nuevo" o "baño completo".' },
  { category: BudgetCategory.PLUMBING, code: 'F-06', description: 'Instalación de fontanería Baño 2 - Lavabo, ducha, inodoro.', unit: 'ud', logic: 'Incluir si: Se menciona "fontanería baño 2", "puntos de agua baño 2", "baño 2 nuevo" o "baño completo".' },
  { category: BudgetCategory.PLUMBING, code: 'F-07', description: 'Instalación de fontanería Garaje - Puntos nuevos.', unit: 'ud', logic: 'Incluir si: Se menciona "fontanería garaje", "puntos de agua garaje" o "garaje nuevo".' },
  { category: BudgetCategory.PLUMBING, code: 'F-08', description: 'Montaje de inodoros.', unit: 'ud', logic: 'Incluir si: Se menciona "montaje inodoros", "instalación de inodoros", "inodoro nuevo" o "baño completo".' },
  { category: BudgetCategory.PLUMBING, code: 'F-09', description: 'Montaje mueble de baño.', unit: 'ud', logic: 'Incluir si: Se menciona "montaje mueble baño", "instalación de mueble baño", "mueble de baño nuevo" o "baño completo".' },
  { category: BudgetCategory.PLUMBING, code: 'F-10', description: 'Punto de agua llave de corte baños P1.', unit: 'ud', logic: 'Incluir si: Se menciona "llave de corte baño principal", "corte de agua baño P1" o "baño completo".' },
  { category: BudgetCategory.PLUMBING, code: 'F-11', description: 'Punto de agua llave de corte cocina P1.', unit: 'ud', logic: 'Incluir si: Se menciona "llave de corte cocina", "corte de agua cocina" o "cocina completa".' },
  { category: BudgetCategory.PLUMBING, code: 'F-12', description: 'Punto de agua llave de corte lavadero y baños P0.', unit: 'ud', logic: 'Incluir si: Se menciona "llave de corte lavadero", "llave de corte baños P0" o "reforma general".' },
  { category: BudgetCategory.PLUMBING, code: 'F-13', description: 'Punto de agua para máquina de aerotermia.', unit: 'ud', logic: 'Incluir SIEMPRE si: Hay instalación de equipo de aerotermia (H-02) o "aerotermia".' },

  // VI. ELECTRICIDAD
  { category: BudgetCategory.ELECTRICITY, code: 'E-01', description: 'Punto de luz o enchufe con instalación, cableado, caja de mecanismos y mecanismos Simon.', unit: 'ud', logic: 'Incluir si: Se menciona "nuevos puntos de luz", "nueva instalación eléctrica", "baño completo" o "cocina completa".' },
  { category: BudgetCategory.ELECTRICITY, code: 'E-02', description: 'Punto para termostato (para suelo radiante).', unit: 'ud', logic: 'Incluir SIEMPRE si: Hay instalación de suelo radiante (H-01).' },
  { category: BudgetCategory.ELECTRICITY, code: 'E-03', description: 'Punto de fuerza para aerotermia.', unit: 'ud', logic: 'Incluir SIEMPRE si: Hay instalación de equipo de aerotermia (H-02) o "aerotermia".' },
  { category: BudgetCategory.ELECTRICITY, code: 'E-04', description: 'Toma de datos (punto de red).', unit: 'ud', logic: 'Incluir si: Se menciona "toma de datos", "punto de red", "cocina abierta" o "nueva distribución".' },
  { category: BudgetCategory.ELECTRICITY, code: 'E-05', description: 'Cuadro general de protecciones nuevo, con caja y elementos según normativa.', unit: 'ud', logic: 'Incluir si: Se menciona "instalación eléctrica completa", "cambio de cuadro eléctrico" o "reforma integral".' },

  // VII. CARPINTERÍA METÁLICA Y PVC
  { category: BudgetCategory.METAL_PVC_JOINERY, code: 'M-01', description: 'Suministro e instalación de puerta de entrada de seguridad.', unit: 'ud', logic: 'Incluir si: Se menciona "cambio de puerta de entrada" o "puerta exterior nueva".' },
  { category: BudgetCategory.METAL_PVC_JOINERY, code: 'M-02', description: 'Suministro e instalación de ventana de dos hojas practicable, oscilobatiente, con cajón de persiana motorizado.', unit: 'ud', logic: 'Incluir si: Se menciona "cambio de ventanas", "ventanas nuevas" o "cambio de carpintería exterior".' },
  { category: BudgetCategory.METAL_PVC_JOINERY, code: 'M-03', description: 'Suministro e instalación de puerta exterior de cristal/vidrio (metálica o PVC).', unit: 'ud', logic: 'Incluir si: Se menciona "puerta de cristal", "puerta de vidrio", "puerta exterior de cristal", "puerta acristalada exterior" o "puertas de cristal para carpintería metálica".' },
  { category: BudgetCategory.METAL_PVC_JOINERY, code: 'M-04', description: 'Suministro e instalación de puerta corredera de hierro para garaje o exterior.', unit: 'ud', logic: 'Incluir si: Se menciona "puertas correderas de hierro", "puerta metálica corredera" o "cerrajería puerta corredera".' },
  { category: BudgetCategory.METAL_PVC_JOINERY, code: 'M-05', description: 'Suministro e instalación de puerta de garaje automática.', unit: 'ud', logic: 'Incluir si: Se menciona "puerta de garaje", "cambio puerta garaje" o "instalación puerta garaje".' },
  { category: BudgetCategory.METAL_PVC_JOINERY, code: 'M-06', description: 'Suministro e instalación de cristal industrial para cerrajería o divisiones.', unit: 'm²', logic: 'Incluir si: Se menciona "cristal industrial", "cristal para cerrajería" o "panel de cristal industrial".' },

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
  { category: BudgetCategory.HVAC, code: 'H-10', description: 'Suministro e instalación de split de aire acondicionado (unidad interior y exterior).', unit: 'ud', logic: 'Incluir si: Se menciona "aire acondicionado", "splits", "climatización con splits", "instalación de aire acondicionado" o "unidades de aire".' },

  // IX. ILUMINACIÓN
  { category: BudgetCategory.ILLUMINATION, code: 'L-01', description: 'Suministro e instalación de lámpara decorativa.', unit: 'ud', logic: 'Incluir si: Se menciona "nuevas luces", "iluminación decorativa", "instalación de lámparas" o "cambio de iluminación".' },
  { category: BudgetCategory.ILLUMINATION, code: 'L-02', description: 'Suministro e instalación de plafón de techo.', unit: 'ud', logic: 'Incluir si: Se menciona "instalación de plafones", "iluminación de techo" o "luces de techo nuevas".' },
  { category: BudgetCategory.ILLUMINATION, code: 'L-03', description: 'Suministro e instalación de focos orientables LED.', unit: 'ud', logic: 'Incluir si: Se menciona "focos empotrados", "luces LED", "iluminación direccional" o "falso techo nuevo".' },

  // X. CRISTALERÍA
  { category: BudgetCategory.GLAZING, code: 'CR-01', description: 'Suministro e instalación de mampara de ducha abatible, cristal templado.', unit: 'ud', logic: 'Incluir si: Se menciona "mampara de ducha", "mampara de baño", "reforma de baño" o "baño completo".' },
  { category: BudgetCategory.GLAZING, code: 'CR-02', description: 'Instalación de mamparas (servicio).', unit: 'ud', logic: 'Incluir si: Se menciona "instalación de mamparas", "montaje de mamparas" o "cristalería de baño".' },
  { category: BudgetCategory.GLAZING, code: 'CR-03', description: 'Suministro e instalación de cristal laminado 5+5 incoloro con perfil sobre tabique/muro.', unit: 'm²', logic: 'Incluir si: Se menciona "cristal sobre tabique", "panel de cristal en muro", "cristal divisorio" o "cristales para el cristalero".' },
  { category: BudgetCategory.GLAZING, code: 'CR-04', description: 'Instalación de cristal sobre muro (servicio).', unit: 'pa', logic: 'Incluir SIEMPRE si: Hay suministro de cristal laminado sobre tabique/muro (CR-03).' },
  { category: BudgetCategory.GLAZING, code: 'CR-05', description: 'Suministro e instalación de espejos para armarios/baños.', unit: 'pa', logic: 'Incluir si: Se menciona "espejos armarios", "espejos para baño", "espejo en armario" o "cristalería de espejos".' },

  // XI. COCINA Y ELECTRODOMÉSTICOS
  { category: BudgetCategory.KITCHEN_APPLIANCES, code: 'K-01', description: 'Suministro y montaje de mobiliario de cocina según diseño.', unit: 'pa', logic: 'Incluir si: Se menciona "cocina nueva", "reforma de cocina", "mobiliario de cocina" o "cocina completa".' },
  { category: BudgetCategory.KITCHEN_APPLIANCES, code: 'K-02', description: 'Suministro e instalación de encimera de cocina.', unit: 'ml', logic: 'Incluir si: Se menciona "encimera de cocina nueva", "instalación de encimera", "encimera", "cocina completa" o "reforma de cocina".' },
  { category: BudgetCategory.KITCHEN_APPLIANCES, code: 'K-03', description: 'Suministro e instalación de Vitrocerámica.', unit: 'ud', logic: 'Incluir si: Se menciona "vitrocerámica", "placa de cocina", "cocina nueva" o "cocina completa".' },
  { category: BudgetCategory.KITCHEN_APPLIANCES, code: 'K-04', description: 'Suministro e instalación de Nevera.', unit: 'ud', logic: 'Incluir si: Se menciona "nevera", "frigorífico", "cocina nueva" o "cocina completa".' },
  { category: BudgetCategory.KITCHEN_APPLIANCES, code: 'K-05', description: 'Suministro e instalación de Lavavajillas.', unit: 'ud', logic: 'Incluir si: Se menciona "lavavajillas", "cocina nueva" o "cocina completa".' },
  { category: BudgetCategory.KITCHEN_APPLIANCES, code: 'K-06', description: 'Suministro e instalación de Campana extractora.', unit: 'ud', logic: 'Incluir si: Se menciona "campana extractora", "campana de cocina", "cocina nueva" o "cocina completa".' },
  { category: BudgetCategory.KITCHEN_APPLIANCES, code: 'K-07', description: 'Suministro e instalación de Microondas.', unit: 'ud', logic: 'Incluir si: Se menciona "microondas", "cocina nueva" o "cocina completa".' },
  { category: BudgetCategory.KITCHEN_APPLIANCES, code: 'K-08', description: 'Suministro e instalación de Horno.', unit: 'ud', logic: 'Incluir si: Se menciona "horno", "cocina nueva" o "cocina completa".' },
  { category: BudgetCategory.KITCHEN_APPLIANCES, code: 'K-09', description: 'Suministro e instalación de Lavadora.', unit: 'ud', logic: 'Incluir si: Se menciona "lavadora", "lavadero nuevo", "cocina nueva" o "reforma integral".' },
  { category: BudgetCategory.KITCHEN_APPLIANCES, code: 'K-10', description: 'Suministro e instalación de Secadora.', unit: 'ud', logic: 'Incluir if: Se menciona "secadora", "lavadero nuevo" o "reforma integral".' },
  { category: BudgetCategory.KITCHEN_APPLIANCES, code: 'K-11', description: 'Transporte y gestión de electrodomésticos.', unit: 'ud', logic: 'Incluir si: Se menciona "transporte de electrodomésticos" o si se incluye cualquier electrodoméstico (K-03 a K-10).' },
  { category: BudgetCategory.KITCHEN_APPLIANCES, code: 'K-12', description: 'Suministro e instalación de fregadero de cocina.', unit: 'ud', logic: 'Incluir si: Se menciona "fregadero de cocina", "fregadero nuevo" o "cocina completa".' },
  { category: BudgetCategory.KITCHEN_APPLIANCES, code: 'K-13', description: 'Suministro e instalación de grifería de cocina.', unit: 'ud', logic: 'Incluir si: Se menciona "grifería de cocina", "grifo de cocina nuevo" o "cocina completa".' },

  // XII. EQUIPAMIENTO Y ACABADOS
  { category: BudgetCategory.FIXTURES_FINISHES, code: 'EQ-01', description: 'Suministro de plato de ducha.', unit: 'ud', logic: 'Incluir si: Se menciona "plato de ducha", "ducha nueva", "reforma de baño" o "baño completo".' },
  { category: BudgetCategory.FIXTURES_FINISHES, code: 'EQ-02', description: 'Suministro de solado general (material).', unit: 'm²', logic: 'Incluir si: Se menciona "suministro de suelo", "pavimento nuevo", "cambio de solado", "suelo radiante", "instalación de aerotermia", "baño completo" o "cocina completa".' },
  { category: BudgetCategory.FIXTURES_FINISHES, code: 'EQ-03', description: 'Suministro de alicatado (material).', unit: 'm²', logic: 'Incluir si: Se menciona "suministro de azulejos", "alicatado nuevo", "reforma de baño/cocina", "baño completo" o "cocina completa".' },
  { category: BudgetCategory.FIXTURES_FINISHES, code: 'EQ-04', description: 'Suministro de conjunto monomando ducha.', unit: 'ud', logic: 'Incluir si: Se menciona "grifería de ducha", "ducha nueva", "reforma de baño" o "baño completo".' },
  { category: BudgetCategory.FIXTURES_FINISHES, code: 'EQ-05', description: 'Suministro de taza de inodoro suspendida con sistema de descarga.', unit: 'ud', logic: 'Incluir si: Se menciona "inodoro suspendido", "sanitarios nuevos", "reforma de baño" o "baño completo".' },
  { category: BudgetCategory.FIXTURES_FINISHES, code: 'EQ-06', description: 'Suministro de grifería de lavabo.', unit: 'ud', logic: 'Incluir si: Se menciona "grifería de lavabo", "lavabo nuevo", "reforma de baño" o "baño completo".' },
  { category: BudgetCategory.FIXTURES_FINISHES, code: 'EQ-07', description: 'Suministro de espejo de baño retroiluminado.', unit: 'ud', logic: 'Incluir si: Se menciona "espejo de baño retroiluminado", "espejo de baño con luz", "reforma de baño" o "baño completo".' },
  { category: BudgetCategory.FIXTURES_FINISHES, code: 'EQ-08', description: 'Suministro de mueble de baño.', unit: 'ud', logic: 'Incluir si: Se menciona "mueble de baño", "lavabo doble", "reforma de baño" o "baño completo".' },
  { category: BudgetCategory.FIXTURES_FINISHES, code: 'EQ-09', description: 'Suministro de válvula desagüe universal para lavabos/duchas.', unit: 'ud', logic: 'Incluir si: Hay instalación de fontanería de baño (F-03/F-04/F-05/F-06) o se menciona "válvula desagüe".' },
  { category: BudgetCategory.FIXTURES_FINISHES, code: 'EQ-10', description: 'Suministro de columna de ducha termostática o monomando.', unit: 'ud', logic: 'Incluir si: Hay instalación de fontanería de baño (F-04/F-05/F-06) o se menciona "columna de ducha".' },
  { category: BudgetCategory.FIXTURES_FINISHES, code: 'EQ-11', description: 'Suministro de perfil de acabado para alicatados o solados.', unit: 'ml', logic: 'Incluir si: Hay instalación de alicatados (A-05) o se menciona "perfil de acabado".' },
  { category: BudgetCategory.FIXTURES_FINISHES, code: 'EQ-12', description: 'Suministro de moldura para Tira LED en falso techo.', unit: 'ml', logic: 'Incluir si: Hay falso techo nuevo (A-09) o se menciona "moldura LED".' },
  { category: BudgetCategory.FIXTURES_FINISHES, code: 'EQ-13', description: 'Suministro de cercos de nudillo para preparación de carpintería.', unit: 'ml', logic: 'Incluir SIEMPRE si: Hay partidas de puertas (C-01/C-05) o se menciona "cercos de nudillo".' },
  { category: BudgetCategory.FIXTURES_FINISHES, code: 'EQ-14', description: 'Suministro de solado para escalones (material).', unit: 'm²', logic: 'Incluir si: Hay colocación de escalones (A-15) o se menciona "solado para escalones".' },
  { category: BudgetCategory.FIXTURES_FINISHES, code: 'EQ-15', description: 'Suministro de trasera de cocina (material para salpicadero).', unit: 'm²', logic: 'Incluir si: Hay cocina nueva (K-01) o se menciona "trasera de cocina".' },
  { category: BudgetCategory.FIXTURES_FINISHES, code: 'EQ-16', description: 'Material de remates y puesta en marcha (bombillas, siliconas, etc.).', unit: 'pa', logic: 'Incluir si: Se mencionan "material de remates", "puesta en marcha", "bombillas", "acabados finales", "reforma integral" o si se detectan múltiples trabajos que implican acabados.' },

  // XIII. VENTILACIÓN
  { category: BudgetCategory.VENTILATION, code: 'V-01', description: 'Suministro e instalación de extractor de baño.', unit: 'ud', logic: 'Incluir si: Se menciona "extractor de baño", "ventilación de baño", "reforma de baño" o "baño completo".' },
  { category: BudgetCategory.VENTILATION, code: 'V-02', description: 'Salida de humos para extracción de cocina.', unit: 'ud', logic: 'Incluir si: Se menciona "salida de humos cocina", "campana extractora" o "cocina completa".' },
  { category: BudgetCategory.VENTILATION, code: 'V-03', description: 'Conductos para extracción forzada en baños.', unit: 'ud', logic: 'Incluir si: Se menciona "extracción forzada baños", "conductos de ventilación baño" o "baño completo".' },

  // XIV. SERVICIOS GENERALES
  { category: BudgetCategory.GENERAL_SERVICES, code: 'SG-01', description: 'Limpieza primera gruesa fin de obra y protección de obra y zonas comunes durante toda la ejecución.', unit: 'pa', logic: 'Incluir SIEMPRE si: Hay reforma integral o grandes trabajos.' },

  // XV. AISLAMIENTO
  { category: BudgetCategory.INSULATION, code: 'INS-01', description: 'Aislamiento insuflado con Celulosa Ecológica en cámaras de aire en muros.', unit: 'ud', logic: 'Incluir si: Se menciona "aislamiento de muros", "aislamiento térmico", "aislamiento insuflado" o "mejora eficiencia energética".' },
];

export const DEFAULT_WORK_DESCRIPTION = `Reforma que incluye el cambio de 3 puertas interiores y se añaden 5 puntos de luz nuevos en el salón. Se reforma un baño completo, incluyendo sanitarios y grifería. El cliente también quiere pintar toda la vivienda. Se instalan ventanas nuevas en 2 estancias. Se quiere hacer una nueva distribución con un tabique de pladur para dividir el salón y un falso techo en el baño. Se va a instalar aerotermia con suelo radiante en toda la casa. También se van a reformar los armarios empotrados del dormitorio principal. Se quiere instalar una mampara de ducha nueva y un espejo grande en el baño. Hay que instalar unos espejos en los frentes de armarios del pasillo. También un panel de cristal fijo sobre un murete del salón.`;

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
Superficie de cristal sobre muro: 2 m²
Cantidad de espejos en armarios: 2 uds.
`;

export const MOCK_GEMINI_RESPONSE: GeminiAnalysisResponse = {
  hasMajorDemolition: true,
  hasPainting: true,
  hasPlumbingInstallation: true,
  hasElectricalInstallation: true,
  hasNewKitchen: false, // Default description doesn't include kitchen
  hasRadiantFloorSystem: true,
  hasAerothermalSystem: true,
  hasAirConditioning: false,
  hasNewLayout: true,
  hasNewWardrobes: true,
  hasGeneralCleaning: true,
  hasDoorChanges: true,
  hasWindowChanges: true,
  hasDoorLacquering: false,
  hasBaseboardRemoval: true,
  hasExteriorJoineryRemoval: true,
  hasWallDemolition: true,
  hasNewFalseCeiling: true,
  hasShowerScreen: true,
  hasGlassPanelOnWall: true,
  hasArmoireMirrors: true,
  hasKitchenCountertop: false,
  hasAppliancesIncluded: false,
  hasFinishingMaterials: true,
  identifiedItemCodes: [
    // Based on DEFAULT_WORK_DESCRIPTION
    'D-01', 'D-05', 'D-02', 'D-03', 'D-06', 'D-07', 'D-08', 'D-09', 'D-10', 'D-11', 'D-12',
    'A-02', 'A-03', 'A-04', 'A-05', 'A-06', 'A-07', 'A-08', 'A-09', 'A-10', 'A-11', 'A-12', 'A-13', 'A-14', 'A-24',
    'C-01', 'C-02', 'C-03', 'C-04', 'C-05', 'C-07', 'C-08',
    'P-07', 'P-08',
    'F-05', 'F-08', 'F-09', 'F-13',
    'E-01', 'E-02', 'E-03', 'E-05',
    'M-02',
    'H-01', 'H-02', 'H-03', 'H-04', 'H-05', 'H-06', 'H-07', 'H-08', 'H-09',
    'L-03',
    'CR-01', 'CR-03', 'CR-05',
    'EQ-01', 'EQ-02', 'EQ-03', 'EQ-04', 'EQ-05', 'EQ-06', 'EQ-07', 'EQ-08', 'EQ-09', 'EQ-10', 'EQ-11', 'EQ-12', 'EQ-13', 'EQ-16',
    'V-01', 'V-03',
    'SG-01',
    'INS-01'
  ],
  doorCount: 3,
  paintingArea: 200,
  plumbingPoints: 3,
  electricalPoints: 5,
  windowCount: 2,
  radiantFloorArea: 80,
  kitchenCountertopLength: null,
  floorMaterialArea: 85, // 80 (radiant floor) + 5 (bathroom)
  wallTileArea: 15,
  baseboardLength: 100, // Estimate based on typical house for 80m² floor
  wardrobeLinearMeters: 4,
  wallPlasterboardArea: 10,
  falseCeilingArea: 5,
  partitionWallArea: 10,
  splitUnitCount: null,
  doorFrameTapedLength: null, // Will be inferred
  wardrobeModuleCount: null, // Will be inferred or calculated as linear
  glassPanelOnWallArea: 2,
  mirrorCount: 2,
  showerScreenCount: 1,
  stairFlooringFinishLength: null,
  stairFlooringMaterialArea: null,
  kitchenBacksplashArea: null,
};