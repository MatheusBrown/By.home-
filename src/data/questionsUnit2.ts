import { Question } from '../types/immunology';

export const QUESTIONS_UNIT_2: Question[] = [
  // Tema 8: Inmunidad frente a Bacterias (Abbas Cap. 16)
  {
    id: 'u2-t8-q1',
    topicId: 8,
    unitId: 'unidad-2',
    focus: 'Caso clínico',
    prompt:
      'Un paciente esplenectomizado tras un traumatismo abdominal presenta sepsis fulminante por Streptococcus pneumoniae (bacteria encapsulada extracelular). Según Abbas Cap. 16, ¿cuál es el mecanismo principal por el cual la ausencia del bazo compromete la defensa frente a bacterias encapsuladas?',
    options: [
      'Pérdida de los macrófagos esplénicos de la zona marginal y de los linfocitos B esplénicos productores de IgM/IgG opsonizantes frente a polisacáridos capsulares',
      'Incapacidad de los linfocitos T CD8+ citotóxicos para lisar bacterias extracelulares mediante perforina y granzima B',
      'Ausencia total de producción de IgE en la mucosa respiratoria para activar mastocitos alveolares',
      'Bloqueo completo de la vía de procesamiento del proteasoma en los neutrófilos circulantes',
    ],
    correctIndex: 0,
    mechanismSummary:
      'La inmunidad frente a bacterias extracelulares encapsuladas depende críticamente de la opsonización por anticuerpos (especialmente IgM e IgG2 frente a polisacáridos) y complemento (C3b) para facilitar su fagocitosis. El bazo alberga linfocitos B de la zona marginal especializados en respuestas T-independientes contra polisacáridos y es el principal filtro fagocítico intravascular.',
    optionRationales: [
      'Correcta: el bazo es esencial para generar anticuerpos anti-polisacárido (linfocitos B de zona marginal) y depurar bacterias opsonizadas de la sangre.',
      'Incorrecta: los linfocitos T CD8+ actúan frente a patógenos intracelulares que presentan péptidos en CMH-I, no frente a bacterias extracelulares.',
      'Incorrecta: la IgE y los mastocitos participan en respuestas frente a helmintos y alergias, no en el aclaramiento de neumococos encapsulados.',
      'Incorrecta: los neutrófilos no dependen del proteasoma para fagocitar y destruir bacterias extracelulares mediante estallido respiratorio y enzimas lisosomales.',
    ],
  },
  {
    id: 'u2-t8-q2',
    topicId: 8,
    unitId: 'unidad-2',
    focus: 'Caso clínico',
    prompt:
      'Un paciente con sospecha de tuberculosis pulmonar activa muestra granulomas caseificantes en la biopsia y una prueba cutánea de tuberculina (PPD) positiva a las 48 horas. Según Abbas Cap. 16, ¿qué eje celular y de citocinas es indispensable para activar al macrófago y contener a Mycobacterium tuberculosis (bacteria intracelular)?',
    options: [
      'Eje IL-12 / Th1 / IFN-γ, que activa la vía clásica del macrófago (M1) induciendo óxido nítrico (iNOS) y fusión fagolisosomal',
      'Eje IL-4 / Th2 / IgE, que promueve la activación alternativa de macrófagos (M2) y formación de fibra colágena laxa',
      'Activación exclusiva de la vía lítica terminal del complemento (C5b-9) sobre el fagosoma intracelular',
      'Neutralización sérica exclusiva por IgA secretora dentro del citoplasma de las células epiteliales alveolares',
    ],
    correctIndex: 0,
    mechanismSummary:
      'Mycobacterium tuberculosis sobrevive dentro de los fagosomas al inhibir la fusión con lisosomas. Para erradicarlo o contenerlo en granulomas, las células dendríticas y macrófagos secretan IL-12 que polariza linfocitos T CD4+ hacia Th1; estos producen IFN-γ y expresan CD40L, activando al macrófago (M1) para generar óxido nítrico (NO), especies reactivas de oxígeno y autofagia.',
    optionRationales: [
      'Correcta: la IL-12 dirige la respuesta Th1 y el IFN-γ activa la capacidad microbicida intracelular del macrófago (vía clásica M1).',
      'Incorrecta: la respuesta Th2 (IL-4/IL-13) induce macrófagos M2 reparadores, lo cual inhibe la respuesta microbicida y empeora la infección por micobacterias.',
      'Incorrecta: el complejo C5b-9 no puede acceder ni ensamblarse dentro del compartimento intracelular del macrófago infectado.',
      'Incorrecta: los anticuerpos extracelulares no acceden al interior del fagosoma donde reside la bacteria intracelular.',
    ],
  },
  {
    id: 'u2-t8-q3',
    topicId: 8,
    unitId: 'unidad-2',
    focus: 'Caso clínico',
    prompt:
      'Una mujer joven acude con fiebre alta, hipotensión, eritrodermia difusa y fallo multiorgánico tras el uso prolongado de un tampón vaginal colonizado por Staphylococcus aureus productor de TSST-1. Según Abbas Cap. 16, ¿por qué los superantígenos bacterianos desencadenan un choque tóxico tan rápido y devastador?',
    options: [
      'Entrecruzan la región externa Vβ del TCR con moléculas CMH clase II fuera de la hendidura peptídica, activando policlonalmente hasta 20 % de los linfocitos T con tormenta de citocinas',
      'Inducen degranulación inmediata de basófilos circulantes exclusivamente mediante entrecruzamiento de IgE específica preformada',
      'Bloquean de manera irreversible las bombas de sodio-potasio de las células endoteliales mediante endotoxina lipídica',
      'Destruyen selectivamente los linfocitos T reguladores en el timo en cuestión de minutos tras la infección',
    ],
    correctIndex: 0,
    mechanismSummary:
      'Las exotoxinas estafilocócicas y estreptocócicas tipo superantígeno (como TSST-1) se unen sin procesamiento previo a dominios conservados fuera del surco peptídico del CMH-II y a la región variable Vβ de múltiples TCR. Esto activa de forma masiva y policlonal entre 2 % y 20 % de todos los linfocitos T, liberando cantidades tóxicas de TNF, IL-1, IL-2 e IFN-γ.',
    optionRationales: [
      'Correcta: los superantígenos puentean el exterior del CMH-II y la cadena Vβ del TCR, provocando activación policlonal masiva y liberación sistémica de citocinas.',
      'Incorrecta: el choque tóxico estafilocócico es mediado por tormenta de citocinas T y macrofágicas (TNF/IL-1), no es una anafilaxia mediada por IgE.',
      'Incorrecta: TSST-1 es una exotoxina proteica de bacteria grampositiva, no es lipopolisacárido (endotoxina de gramnegativas).',
      'Incorrecta: su mecanismo es la sobreestimulación policlonal de linfocitos T periféricos maduros, no la depleción tímica de Treg.',
    ],
  },

  // Tema 9: Inmunidad frente a Virus (Abbas Cap. 16)
  {
    id: 'u2-t9-q1',
    topicId: 9,
    unitId: 'unidad-2',
    focus: 'Mecanismo inmunológico',
    prompt:
      'En las primeras 24 a 48 horas tras una infección respiratoria aguda por virus Influenza, antes de que exista expansión clonal de linfocitos T o B, las células epiteliales vecinas no infectadas adquieren resistencia a la replicación viral. Según Abbas Cap. 16, ¿qué mediadores solubles establecen este "estado antiviral" paracrino?',
    options: [
      'Interferones de tipo I (IFN-α e IFN-β), que inducen expresión de proteínas como PKR, OAS y Mx bloqueando la síntesis proteica y degradando ARN viral',
      'Interleucina-4 e interleucina-5 secretadas por eosinófilos residentes en la submucosa bronquial',
      'Anticuerpos IgG de alta afinidad producidos de novo por células plasmáticas de memoria en 12 horas',
      'Factor de crecimiento transformante beta (TGF-β) liberado por plaquetas activadas',
    ],
    correctIndex: 0,
    mechanismSummary:
      'Tras detectar ácidos nucleicos virales vía TLR3/7/8/9 o sensores citosólicos RIG-I/MDA5, las células infectadas y las células dendríticas plasmocitoides secretan IFN-α e IFN-β. Al unirse al receptor IFNAR en células vecinas (vía JAK1/TYK2-STAT1/2), inducen genes estimulados por interferón como PKR (inhibe eIF2α), 2\',5\'-oligoadenilato sintetasa/RNasa L y proteínas Mx.',
    optionRationales: [
      'Correcta: los interferones tipo I inducen el estado antiviral paracrino mediante genes como PKR, OAS/RNasa L y aumento de expresión de CMH-I.',
      'Incorrecta: IL-4 e IL-5 coordinan la respuesta Th2 frente a helmintos y alergias, no el estado antiviral temprano.',
      'Incorrecta: la respuesta adaptativa humoral primaria de IgG de alta afinidad requiere días a semanas, no ocurre en las primeras 24–48 horas.',
      'Incorrecta: TGF-β es una citocina inmunosupresora y profibrótica, no un inductor del estado antiviral innato.',
    ],
  },
  {
    id: 'u2-t9-q2',
    topicId: 9,
    unitId: 'unidad-2',
    focus: 'Caso clínico',
    prompt:
      'El citomegalovirus humano (CMV) codifica las proteínas US2 y US11, las cuales redirigen las cadenas pesadas recién sintetizadas del CMH clase I desde el retículo endoplásmico hacia el citosol para su degradación proteasomal. Según Abbas Cap. 16, ¿qué efecto tiene esta estrategia viral sobre los linfocitos T CD8+ y qué mecanismo inmunitario compensatorio mantiene la defensa del hospedador?',
    options: [
      'Evade a los linfocitos T CD8+ citotóxicos al reducir el CMH-I en superficie, pero sensibiliza a la célula infectada a la lisis por células NK por pérdida de señal inhibidora',
      'Potencia el reconocimiento por linfocitos T CD8+ al aumentar la carga de péptidos virales en el aparato de Golgi',
      'Activa directamente la vía clásica del complemento sobre las proteínas US2/US11 dentro del retículo endoplásmico',
      'Redirige los péptidos virales hacia el CMH clase II en eritrocitos maduros circulantes',
    ],
    correctIndex: 0,
    mechanismSummary:
      'Muchos virus (CMV, adenovirus, VHS) bloquean la vía de presentación del CMH clase I para volverse invisibles ante los CTL CD8+. Sin embargo, la disminución de CMH-I en la membrana plasmática suprime la señal inhibidora recibida por los receptores KIR de las células NK, permitiendo que las NK destruyan la célula infectada.',
    optionRationales: [
      'Correcta: la evasión del CMH-I protege al virus del CTL CD8+, pero expone a la célula infectada al ataque de las células NK ("missing self").',
      'Incorrecta: la degradación de cadenas pesadas del CMH-I reduce drásticamente la presentación de antígenos a los CTL CD8+.',
      'Incorrecta: el sistema del complemento actúa en el espacio extracelular, no dentro del retículo endoplásmico.',
      'Incorrecta: los eritrocitos humanos maduros carecen de núcleo y no expresan CMH clase II.',
    ],
  },
  {
    id: 'u2-t9-q3',
    topicId: 9,
    unitId: 'unidad-2',
    focus: 'Laboratorio diagnóstico',
    prompt:
      'En el seguimiento de un paciente vacunado frente al virus de la hepatitis B (antígeno de superficie HBsAg), el laboratorio informa títulos elevados de anticuerpos anti-HBs protectores. Según Abbas Cap. 16, ¿cuál es el papel funcional preciso de estos anticuerpos neutralizantes en la inmunidad antiviral?',
    options: [
      'Bloquean la unión de proteínas de la envoltura/cápside viral a sus receptores en las células hospedadoras antes de la infección intracelular',
      'Penetran libremente la membrana plasmática de los hepatocitos ya infectados para destruir el ADN viral nuclear',
      'Sustituyen la función de las perforinas y granzimas dentro de la sinapsis citotóxica de los linfocitos T CD8+',
      'Transforman a los virus con envoltura en bacterias atenuadas susceptibles a la lisozima salival',
    ],
    correctIndex: 0,
    mechanismSummary:
      'Los anticuerpos antivirales (IgG en sangre y tejidos, IgA secretora en mucosas) actúan principalmente durante la fase extracelular del ciclo viral, neutralizando la infectividad al impedir estéricamente la adhesión o fusión del virión con el receptor de la célula blanco (y promoviendo opsonización). Una vez el virus entra a la célula, los CTL CD8+ son esenciales.',
    optionRationales: [
      'Correcta: los anticuerpos neutralizantes bloquean la entrada del virus libre en las células susceptibles durante la fase extracelular.',
      'Incorrecta: los anticuerpos no atraviesan la membrana plasmática intacta de células vivas para destruir genomas virales nucleares.',
      'Incorrecta: los anticuerpos pueden mediar ADCC mediante células NK (vía FcγRIIIa/CD16), pero no reemplazan la función TCR/perforina de los CTL CD8+.',
      'Incorrecta: la lisozima hidroliza enlaces del peptidoglucano bacteriano, no actúa sobre partículas virales.',
    ],
  },

  // Tema 10: Inmunidad frente a Helmintos (Abbas Cap. 16)
  {
    id: 'u2-t10-q1',
    topicId: 10,
    unitId: 'unidad-2',
    focus: 'Caso clínico',
    prompt:
      'Un paciente procedente de zona endémica consulta por diarrea crónica y eosinofilia periférica marcada (2.400 eosinófilos/mm³), identificándose larvas de Strongyloides stercoralis en heces. Según Abbas Cap. 16, ¿qué citocinas producidas por linfocitos Th2 e ILC2 coordinan el cambio de isotipo a IgE y el reclutamiento/activación de eosinófilos respectivamente?',
    options: [
      'IL-4 induce el cambio de isotipo a IgE en linfocitos B; IL-5 promueve la maduración, supervivencia y activación de los eosinófilos',
      'IFN-γ induce el cambio a IgE; IL-17 recluta masivamente eosinófilos desde la médula ósea',
      'IL-12 estimula a las células plasmáticas a secretar IgE; TNF-α bloquea la degranulación de eosinófilos',
      'IL-10 induce IgG4 citotóxica; TGF-β activa la vía clásica del complemento sobre la cutícula del helminto',
    ],
    correctIndex: 0,
    mechanismSummary:
      'Los helmintos son demasiado grandes para ser fagocitados, por lo que inducen una respuesta tipo 2 (ILC2 y linfocitos T CD4+ Th2). La IL-4 (e IL-13) promueve el cambio de clase hacia IgE en los linfocitos B, mientras la IL-5 es el factor clave de diferenciación, movilización y activación de eosinófilos.',
    optionRationales: [
      'Correcta: IL-4 dirige la síntesis de IgE y la IL-5 activa y sostiene la eosinofilia característica de las helmintiasis.',
      'Incorrecta: IFN-γ inhibe la respuesta Th2 (favorece IgG opsonizante) e IL-17 recluta principalmente neutrófilos.',
      'Incorrecta: IL-12 induce diferenciación Th1, no síntesis de IgE.',
      'Incorrecta: IL-10 y TGF-β son citocinas reguladoras que atenúan las respuestas efectoras inflamatorias.',
    ],
  },
  {
    id: 'u2-t10-q2',
    topicId: 10,
    unitId: 'unidad-2',
    focus: 'Mecanismo inmunológico',
    prompt:
      'En una infección tisular por esquistosomas (Schistosoma mansoni), los anticuerpos IgE recubren la superficie del parásito. ¿Cómo destruyen los eosinófilos al helminto mediante citotoxicidad celular dependiente de anticuerpos (ADCC)?',
    options: [
      'Se unen a la porción Fc de la IgE (o IgG) fijada al parásito y liberan el contenido de sus gránulos específicos, incluida la proteína básica mayor (MBP) y peroxidasa eosinofílica',
      'Fagocitan por completo al gusano adulto dentro de un fagolisosoma gigante rico en mieloperoxidasa',
      'Inyectan perforina y granzima A exclusivamente tras reconocer péptidos del helminto en moléculas CMH clase I',
      'Secretan grandes cantidades de IgM pentamérica para lisar el tegumento mediante la vía de las lectinas',
    ],
    correctIndex: 0,
    mechanismSummary:
      'Según Abbas Cap. 16, los eosinófilos reconocen anticuerpos IgE e IgG unidos al tegumento del helminto mediante receptores Fc y liberan gránulos citotóxicos que contienen proteína básica mayor (MBP), proteína catiónica del eosinófilo y peroxidasa, dañando directamente la cutícula parasitaria.',
    optionRationales: [
      'Correcta: los eosinófilos realizan ADCC liberando proteína básica mayor (MBP) y otros mediadores granulares tóxicos sobre el tegumento del helminto.',
      'Incorrecta: el tamaño macroscópico de los helmintos hace imposible su fagocitosis por células inmunitarias individuales.',
      'Incorrecta: los eosinófilos no dependen del reconocimiento TCR/CMH-I ni de perforina/granzima para matar helmintos.',
      'Incorrecta: los eosinófilos son granulocitos mieloides y no sintetizan ni secretan inmunoglobulinas.',
    ],
  },
  {
    id: 'u2-t10-q3',
    topicId: 10,
    unitId: 'unidad-2',
    focus: 'Mecanismo inmunológico',
    prompt:
      'Además de la eosinofilia y la IgE, los pacientes con helmintiasis intestinal presentan aumento de moco luminal e hipermotilidad intestinal que facilitan la expulsión física de los gusanos ("weep and sweep"). Según Abbas Cap. 16, ¿qué citocinas Th2/ILC2 estimulan directamente la hiperplasia de células caliciformes, la secreción de moco y la contractilidad del músculo liso intestinal?',
    options: [
      'IL-4 e IL-13',
      'IL-2 e IFN-γ',
      'IL-1β y TNF-α',
      'IL-22 y GM-CSF exclusivamente',
    ],
    correctIndex: 0,
    mechanismSummary:
      'La IL-13 (junto con IL-4) actúa sobre el epitelio intestinal y el músculo liso promoviendo la proliferación de células caliciformes, la hipersecreción de mucinas y el aumento del peristaltismo, mecanismo coordinado conocido como expulsión mucosa ("weep and sweep") complementado por la degranulación de mastocitos mucosos.',
    optionRationales: [
      'Correcta: IL-4 e IL-13 median la hiperplasia de células caliciformes, producción de moco y aumento del peristaltismo intestinal para expulsar helmintos.',
      'Incorrecta: IL-2 e IFN-γ corresponden a respuestas Th1 frente a patógenos intracelulares.',
      'Incorrecta: IL-1β y TNF-α son mediadores inflamatorios agudos asociados a inflamación neutrofílica y respuesta sistémica.',
      'Incorrecta: IL-22 favorece la integridad epitelial y péptidos antimicrobianos en respuestas Th17/ILC3 frente a bacterias extracelulares y hongos.',
    ],
  },
];
