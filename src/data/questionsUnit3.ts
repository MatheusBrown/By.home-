import { Question } from '../types/immunology';

export const QUESTIONS_UNIT_3: Question[] = [
  // Tema 11: Hipersensibilidades I, II, III y IV (Abbas Cap. 19)
  {
    id: 'u3-t11-q1',
    topicId: 11,
    unitId: 'unidad-3',
    focus: 'Caso clínico',
    prompt:
      'Cinco minutos después de una picadura de avispa, un hombre de 28 años desarrolla broncoespasmo severo, edema laríngeo e hipotensión arterial (choque anafiláctico). El laboratorio de urgencias muestra elevación sérica de triptasa. Según Abbas Cap. 19, ¿qué mecanismo desencadena la reacción de hipersensibilidad inmediata (tipo I) en este paciente?',
    options: [
      'Entrecruzamiento por el alérgeno de moléculas de IgE unidas a receptores FcεRI de alta afinidad en mastocitos y basófilos, liberando histamina, triptasa y leucotrienos',
      'Depósito de inmunocomplejos circulantes IgG-antígeno en las arteriolas bronquiales con activación de C5a y reclutamiento neutrofílico a las 6 horas',
      'Citotoxicidad directa mediada por linfocitos T CD8+ sensibilizados contra el epitelio laríngeo a las 48–72 horas',
      'Activación de anticuerpos IgM frente a proteínas de la membrana basal alveolar con fijación del complejo C5b-9',
    ],
    correctIndex: 0,
    mechanismSummary:
      'La hipersensibilidad tipo I (inmediata) ocurre en individuos previamente sensibilizados con IgE específica fijada a los receptores FcεRI en mastocitos tisulares y basófilos. La reexposición al antígeno multivalente entrecruza dos o más moléculas de IgE, disparando la degranulación inmediata (histamina, triptasa) y la síntesis rápida de leucotrienos y prostaglandinas.',
    optionRationales: [
      'Correcta: el entrecruzamiento de IgE–FcεRI en mastocitos produce liberación inmediata de aminas vasoactivas (histamina), proteasas (triptasa) y mediadores lipídicos.',
      'Incorrecta: el depósito de inmunocomplejos con infiltrado neutrofílico corresponde a hipersensibilidad tipo III (ej. reacción de Arthus o enfermedad del suero), de curso subagudo.',
      'Incorrecta: la lesión tisular tardía mediada por linfocitos T corresponde a hipersensibilidad tipo IV (48–72 horas).',
      'Incorrecta: los anticuerpos contra la membrana basal alveolar corresponden a hipersensibilidad tipo II (síndrome de Goodpasture).',
    ],
  },
  {
    id: 'u3-t11-q2',
    topicId: 11,
    unitId: 'unidad-3',
    focus: 'Caso clínico',
    prompt:
      'Diez días después de recibir suero equino antiofídico, una paciente presenta fiebre, artralgias simétricas, exantema purpúrico palpable, proteinuria y disminución marcada de los niveles séricos de C3 y C4. ¿Qué tipo de hipersensibilidad de Abbas Cap. 19 explica esta enfermedad del suero aguda?',
    options: [
      'Hipersensibilidad tipo III, mediada por depósito vascular de inmunocomplejos circulantes antígeno-anticuerpo, activación del complemento e inflamación neutrofílica',
      'Hipersensibilidad tipo II no citotóxica mediada por anticuerpos estimulantes de receptores hormonales',
      'Hipersensibilidad tipo IV retardada mediada exclusivamente por macrófagos epitelioides formando granulomas',
      'Hipersensibilidad tipo I bifásica independiente del sistema del complemento',
    ],
    correctIndex: 0,
    mechanismSummary:
      'La enfermedad del suero clásica es el prototipo de hipersensibilidad tipo III sistémica. Al producirse anticuerpos IgG contra la proteína heteróloga en exceso leve de antígeno, se forman inmunocomplejos pequeños/intermedios que escapan a la depuración macrofágica, se depositan en glomérulos, vasos y sinovial, fijan complemento (consumiendo C3 y C4) y atraen neutrófilos vía C5a.',
    optionRationales: [
      'Correcta: el depósito de inmunocomplejos en paredes vasculares con consumo de C3/C4 y vasculitis leucocitoclástica define la hipersensibilidad tipo III.',
      'Incorrecta: la hipersensibilidad tipo II involucra anticuerpos dirigidos contra antígenos fijos en células o matriz tisular, no inmunocomplejos circulantes solubles (salvo excepciones).',
      'Incorrecta: la tipo IV es celular (linfocitos T) y no cursa con consumo agudo sérico de C3 y C4.',
      'Incorrecta: la fase tardía de la tipo I es mediada por citocinas Th2 y eosinófilos en mucosa/piel, sin vasculitis sistémica con hipocomplementemia.',
    ],
  },
  {
    id: 'u3-t11-q3',
    topicId: 11,
    unitId: 'unidad-3',
    focus: 'Caso clínico',
    prompt:
      'Una trabajadora de joyería desarrolla placas eritematosas, vesiculosas y pruriginosas en el lóbulo de las orejas 48 horas después de usar pendientes con níquel. Por otra parte, una paciente con enfermedad de Graves presenta hipertiroidismo por anticuerpos anti-receptor de TSH (TSHR). Según Abbas Cap. 19, ¿cómo se clasifican respectivamente ambas reacciones?',
    options: [
      'Dermatitis por níquel: hipersensibilidad tipo IV (mediada por linfocitos T); enfermedad de Graves: hipersensibilidad tipo II (anticuerpos agonistas anti-receptor)',
      'Dermatitis por níquel: hipersensibilidad tipo I (IgE); enfermedad de Graves: hipersensibilidad tipo III (inmunocomplejos tiroideos)',
      'Dermatitis por níquel: hipersensibilidad tipo III (reacción de Arthus); enfermedad de Graves: hipersensibilidad tipo IV',
      'Ambas corresponden a hipersensibilidad tipo II citotóxica dependiente de complemento C5b-9',
    ],
    correctIndex: 0,
    mechanismSummary:
      'En la dermatitis de contacto por níquel o hiedra venenosa, los haptenos modifican proteínas propias presentadas por células dendríticas cutáneas a linfocitos T CD4+ Th1/CD8+, produciendo inflamación retardada a las 24–72 h (tipo IV). En la enfermedad de Graves, los autoanticuerpos IgG se unen al receptor fijo de TSH simulando la hormona (tipo II funcional sin destrucción celular).',
    optionRationales: [
      'Correcta: la alergia de contacto retardada es tipo IV (linfocitos T) y los autoanticuerpos dirigidos contra un receptor celular fijo constituyen una variante funcional de hipersensibilidad tipo II.',
      'Incorrecta: el níquel no induce reacción inmediata tipo I ni la enfermedad de Graves es causada por depósito de inmunocomplejos tipo III.',
      'Incorrecta: invierte los mecanismos celulares y humorales de ambas entidades.',
      'Incorrecta: ni la dermatitis de contacto depende de anticuerpos ni los anticuerpos de Graves destruyen el tirocito por MAC.',
    ],
  },

  // Tema 12: Inmunología del Trasplante (Abbas Cap. 17)
  {
    id: 'u3-t12-q1',
    topicId: 12,
    unitId: 'unidad-3',
    focus: 'Caso clínico',
    prompt:
      'Minutos después de completar las anastomosis vasculares de un trasplante renal, el injerto se torna cianótico, flácido y moteado en el quirófano. La biopsia urgente muestra trombosis microvascular extensa, depósito lineal de IgG y C4d en el endotelio capilar peritubular e infiltrado neutrofílico. Según Abbas Cap. 17, ¿qué diagnóstico y mecanismo corresponden a este cuadro?',
    options: [
      'Rechazo hiperagudo mediado por anticuerpos preformados en el receptor (anti-HLA o anti-ABO) contra el endotelio del injerto con activación rápida del complemento',
      'Rechazo celular agudo mediado por linfocitos T CD8+ que reconocen péptidos del donante por vía indirecta',
      'Rechazo crónico por arteriosclerosis acelerada del injerto mediada por fibrosis intersticial tardía',
      'Enfermedad injerto contra huésped (EICH) provocada por linfocitos T pasajeros del riñón donado',
    ],
    correctIndex: 0,
    mechanismSummary:
      'El rechazo hiperagudo ocurre en minutos u horas tras la reperfusión cuando el receptor posee anticuerpos circulantes preformados (por transfusiones, embarazos o trasplantes previos, o incompatibilidad ABO) dirigidos contra antígenos endoteliales del donante. La fijación del complemento activa el endotelio, expone factor tisular/vWF y produce trombosis isquémica fulminante.',
    optionRationales: [
      'Correcta: el inicio en minutos tras la reperfusión con depósito de IgG/C4d y trombosis microvascular es diagnóstico de rechazo hiperagudo por anticuerpos preformados.',
      'Incorrecta: el rechazo celular agudo tarda días a semanas (requiere activación T y migración al injerto) y muestra tubulitis/endotelialitis linfocítica.',
      'Incorrecta: el rechazo crónico ocurre meses o años después con proliferación miointimal concéntrica y fibrosis.',
      'Incorrecta: la EICH ocurre principalmente en trasplante de progenitores hematopoyéticos donde los linfocitos T inmunocompetentes del injerto atacan los tejidos del receptor inmunodeprimido.',
    ],
  },
  {
    id: 'u3-t12-q2',
    topicId: 12,
    unitId: 'unidad-3',
    focus: 'Mecanismo inmunológico',
    prompt:
      'En los días posteriores a un trasplante alogénico de órgano sólido, se observa una altísima frecuencia de linfocitos T del receptor (hasta 1–10 %) capaces de activarse directamente en los ganglios linfáticos drenantes. Según Abbas Cap. 17, ¿qué distingue al alorreconocimiento directo del alorreconocimiento indirecto?',
    options: [
      'En la vía directa los linfocitos T del receptor reconocen moléculas CMH alogénicas intactas expresadas por células dendríticas del donante; en la vía indirecta las APC del receptor procesan y presentan péptidos del CMH del donante en CMH propio',
      'La vía directa solo ocurre en el rechazo crónico después de 5 años, mientras que la vía indirecta causa el rechazo hiperagudo en minutos',
      'La vía directa es mediada exclusivamente por células NK, mientras que la vía indirecta depende únicamente de IgM',
      'Ambas vías requieren obligatoriamente que el donante y el receptor compartan el 100 % de sus alelos HLA-A, HLA-B y HLA-DR',
    ],
    correctIndex: 0,
    mechanismSummary:
      'En el alorreconocimiento directo, los TCR del receptor reconocen la conformación intacta del complejo CMH alogénico + péptido en las APC pasajeras del donante (explica la potencia del rechazo agudo temprano). En el indirecto, las APC del receptor captan proteínas HLA alogénicas como antígenos exógenos, las procesan y las presentan en CMH clase II propio a T CD4+ (clave en rechazo crónico y producción de aloanticuerpos).',
    optionRationales: [
      'Correcta: la vía directa reconoce CMH alogénico intacto en APC del donante; la vía indirecta presenta péptidos alogénicos procesados en CMH propio de las APC del receptor.',
      'Incorrecta: es justamente al revés en temporalidad respecto al rechazo celular (vía directa domina el rechazo celular agudo; vía indirecta sostiene el rechazo crónico y humoral), y ninguna causa el hiperagudo.',
      'Incorrecta: tanto el alorreconocimiento directo como el indirecto son mecanismos de reconocimiento por el receptor TCR de los linfocitos T.',
      'Incorrecta: las respuestas alogénicas ocurren precisamente por incompatibilidad (discrepancia) de alelos HLA entre donante y receptor.',
    ],
  },
  {
    id: 'u3-t12-q3',
    topicId: 12,
    unitId: 'unidad-3',
    focus: 'Caso clínico',
    prompt:
      'Un receptor de trasplante alogénico de médula ósea por leucemia mieloide aguda presenta a las 3 semanas exantema maculopapular con descamación en palmas y plantas, diarrea acuosa profusa e ictericia colestásica. ¿Cuál es la fisiopatología de esta complicación según Abbas Cap. 17?',
    options: [
      'Linfocitos T maduros inmunocompetentes contenidos en el inóculo del donante reconocen aloantígenos del receptor inmunocomprometido y atacan piel, intestino e hígado (EICH aguda)',
      'Anticuerpos IgE del receptor atacan los eritrocitos del donante generando hemólisis intravascular masiva',
      'Células NK del receptor eliminan las células madre hematopoyéticas del donante antes del injerto por exceso de ciclosporina',
      'Neutrófilos del receptor forman inmunocomplejos contra el epitelio biliar del donante',
    ],
    correctIndex: 0,
    mechanismSummary:
      'La enfermedad injerto contra huésped (EICH / GVHD) ocurre cuando se transfieren linfocitos T alorreactivos maduros del donante hacia un receptor que ha recibido acondicionamiento inmunosupresor y no puede rechazarlos. Los linfocitos T del donante se activan frente a antígenos de histocompatibilidad mayores o menores del receptor, dañando típicamente piel, epitelio intestinal y conductos biliares hepáticos.',
    optionRationales: [
      'Correcta: la tríada clásica piel-intestino-hígado tras trasplante alogénico de progenitores hematopoyéticos corresponde a EICH aguda mediada por linfocitos T del donante.',
      'Incorrecta: no es una reacción mediada por IgE ni una hemólisis eritrocitaria.',
      'Incorrecta: las células NK atacando al injerto provocarían fallo de prendimiento (rechazo del injerto), no lesión en piel, intestino e hígado del receptor.',
      'Incorrecta: los inmunocomplejos neutrofílicos no explican la EICH; además, el epitelio biliar afectado es del propio receptor.',
    ],
  },

  // Tema 13: Inmunodeficiencias Primarias y Secundarias (Abbas Cap. 21)
  {
    id: 'u3-t13-q1',
    topicId: 13,
    unitId: 'unidad-3',
    focus: 'Caso clínico',
    prompt:
      'Un lactante varón de 3 meses ingresa por neumonía grave por Pneumocystis jirovecii, candidiasis oral persistente y diarrea crónica. La biometría muestra linfopenia profunda (320 linfocitos/mm³) y el inmunofenotipo confirma ausencia de linfocitos T (CD3+) y células NK (CD16+CD56+), con presencia de linfocitos B (CD19+) no funcionales y ausencia de sombra tímica. Según Abbas Cap. 21, ¿qué defecto genético explica este fenotipo T⁻B⁺NK⁻?',
    options: [
      'Mutación en la cadena gamma común (γc / IL2RG) del receptor de citocinas compartido por IL-2, IL-4, IL-7, IL-9, IL-15 e IL-21 (SCID ligada al X)',
      'Mutación en la subunidad gp91phox de la NADPH oxidasa fagocítica (enfermedad granulomatosa crónica)',
      'Deleción 22q11.2 con hipoplasia aislada de paratiroides y timo (síndrome de DiGeorge) con linfocitos NK normales',
      'Deficiencia selectiva de IgA con recuentos normales de linfocitos T CD4+ y CD8+',
    ],
    correctIndex: 0,
    mechanismSummary:
      'La forma más frecuente de inmunodeficiencia combinada grave (SCID) es la ligada al X causada por mutación en IL2RG (cadena γc). Al perderse la señalización de IL-7 (esencial para el desarrollo temprano de precursores T) e IL-15 (esencial para el desarrollo de células NK), el paciente presenta ausencia de T y NK, mientras que los linfocitos B humanos se desarrollan en número normal aunque sin ayuda T para producir anticuerpos.',
    optionRationales: [
      'Correcta: el defecto en γc (IL2RG) anula la señal de IL-7 (bloqueando linfocitos T) y de IL-15 (bloqueando NK), produciendo el perfil clásico T⁻B⁺NK⁻.',
      'Incorrecta: la enfermedad granulomatosa crónica afecta el estallido respiratorio de los fagocitos, no causa linfopenia T/NK ni infección por P. jirovecii.',
      'Incorrecta: el síndrome de DiGeorge produce déficit aislado de linfocitos T con linfocitos NK y B conservados y suele asociar hipocalcemia y cardiopatía troncoconal.',
      'Incorrecta: el déficit selectivo de IgA cursa con recuentos linfocitarios T, B y NK normales.',
    ],
  },
  {
    id: 'u3-t13-q2',
    topicId: 13,
    unitId: 'unidad-3',
    focus: 'Laboratorio diagnóstico',
    prompt:
      'Un niño de 4 años ha padecido múltiples abscesos hepáticos por Staphylococcus aureus, neumonía por Aspergillus fumigatus y adenitis supurativa por Serratia marcescens (microorganismos catalasa positivos). La prueba de dihidrorrodamina-123 (DHR) por citometría de flujo no muestra desplazamiento de fluorescencia tras estimular los neutrófilos con PMA. Según Abbas Cap. 21, ¿cuál es el defecto molecular?',
    options: [
      'Fallo en el complejo enzimático NADPH oxidasa (fagocito oxidasa) que impide generar anión superóxido y especies reactivas de oxígeno en el fagolisosoma',
      'Ausencia del factor de transcripción FoxP3 con pérdida de linfocitos T reguladores y autoinmunidad multiorgánica',
      'Mutación en el gen RAG1 que impide el reordenamiento V(D)J de receptores B y T',
      'Deficiencia en la proteína WASP con trombocitopenia con microplaquetas y eccema',
    ],
    correctIndex: 0,
    mechanismSummary:
      'La enfermedad granulomatosa crónica (EGC) resulta de mutaciones en las subunidades de la NADPH oxidasa (principalmente CYBB/gp91phox ligada al X). Los fagocitos ingieren bacterias pero no generan el estallido respiratorio (O2⁻, H2O2). Los patógenos catalasa positivos degradan su propio H2O2 impidiendo que la mieloperoxidasa del neutrófilo lo use, produciendo infecciones recurrentes y granulomas.',
    optionRationales: [
      'Correcta: la prueba DHR negativa confirma ausencia de estallido respiratorio por defecto en la NADPH oxidasa (EGC).',
      'Incorrecta: la mutación en FoxP3 causa el síndrome IPEX (desregulación inmune, poliendocrinopatía y enteropatía), no defectos microbicidas de neutrófilos.',
      'Incorrecta: las mutaciones en RAG1/RAG2 causan SCID T⁻B⁻NK⁺ sin afectar la actividad NADPH oxidasa del neutrófilo.',
      'Incorrecta: la mutación en WASP corresponde al síndrome de Wiskott-Aldrich (tríada eccema, trombocitopenia microplaquetaria e inmunodeficiencia).',
    ],
  },
  {
    id: 'u3-t13-q3',
    topicId: 13,
    unitId: 'unidad-3',
    focus: 'Caso clínico',
    prompt:
      'Un adulto con infección crónica por VIH-1 sin tratamiento antirretroviral presenta recuento de linfocitos T CD4+ de 140 células/mm³ e inicia diarrea por Cryptosporidium y neumonía oportunista. Según Abbas Cap. 21, ¿qué interacción molecular media el ingreso del VIH en los linfocitos T CD4+ y macrófagos, y por qué la pérdida de CD4+ colapsa también la respuesta humoral y de CD8+?',
    options: [
      'La glucoproteína viral gp120 se une a CD4 y a un correceptor de quimiocinas (CCR5 o CXCR4) permitiendo la fusión mediada por gp41; la depleción de T CD4+ elimina la cooperación T-B y la ayuda por IL-2/CD40L para CTL CD8+',
      'El VIH ingresa mediante endocitosis dependiente de CR2 (CD21) en linfocitos B de memoria provocando aplasia medular pura',
      'La proteína viral p24 se une al receptor FcγRIIIa destruyendo únicamente a los neutrófilos circulantes',
      'El virus bloquea selectivamente la síntesis de proteínas del complemento en el hígado sin infectar células inmunitarias',
    ],
    correctIndex: 0,
    mechanismSummary:
      'La envoltura del VIH contiene gp120, que se une con alta afinidad a la molécula CD4 y sufre un cambio conformacional para unirse al correceptor CCR5 (cepas trópicas R5 en macrófagos y T de memoria mucosos) o CXCR4 (cepas X4), exponiendo el péptido de fusión gp41. Al ser los T CD4+ los coordinadores centrales de la respuesta inmune (cooperación T-B, activación macrofágica, ayuda a CTL CD8+), su depleción genera inmunodeficiencia adquirida global.',
    optionRationales: [
      'Correcta: gp120–CD4–CCR5/CXCR4 más gp41 median la entrada viral y la caída de T CD4+ compromete toda la inmunidad adaptativa dependiente de cooperación.',
      'Incorrecta: el receptor CR2 (CD21) es utilizado por el virus de Epstein-Barr (VEB) para infectar linfocitos B, no por el VIH.',
      'Incorrecta: p24 es la proteína estructural de la cápside viral utilizada en el diagnóstico serológico, no la glucoproteína de unión a membrana.',
      'Incorrecta: el VIH infecta y destruye linfocitos T CD4+, macrófagos y células dendríticas, no inhibe la síntesis hepática del complemento.',
    ],
  },

  // Tema 14: Tolerancia y Autoinmunidad (Abbas Cap. 15)
  {
    id: 'u3-t14-q1',
    topicId: 14,
    unitId: 'unidad-3',
    focus: 'Caso clínico',
    prompt:
      'Un niño presenta candidiasis mucocutánea crónica, hipoparatiroidismo e insuficiencia suprarrenal autoinmune (síndrome poliglandular autoinmune tipo 1 o APS-1). El estudio genético detecta una mutación homocigota en el gen AIRE. Según Abbas Cap. 15, ¿cuál es la función del factor AIRE cuyo fallo origina estas múltiples enfermedades autoinmunes?',
    options: [
      'Promueve la expresión ectópica de antígenos específicos de tejidos periféricos en las células epiteliales medulares del timo para permitir la selección negativa de timocitos autorreactivos',
      'Codifica la fosfatasa SHP-1 responsable de la inhibición de linfocitos B de memoria en el bazo',
      'Induce la hipermutación somática de los anticuerpos en los centros germinales frente a antígenos fúngicos',
      'Activa directamente la apoptosis mediada por FasL en los neutrófilos circulantes al finalizar la inflamación',
    ],
    correctIndex: 0,
    mechanismSummary:
      'El regulador autoinmune (AIRE) actúa en las células epiteliales medulares tímicas (mTEC) permitiendo la transcripción de miles de proteínas restringidas a tejidos periféricos (como insulina, antígenos paratiroideos y suprarrenales). Esto asegura que los timocitos en desarrollo encuentren esos antígenos propios en el timo y sufran selección negativa (tolerancia central).',
    optionRationales: [
      'Correcta: sin AIRE no se expresan antígenos tejido-específicos en la médula tímica, escapando linfocitos T autorreactivos hacia órganos endocrinos periféricos.',
      'Incorrecta: AIRE es un regulador transcripcional nuclear tímico, no una fosfatasa citoplasmática de linfocitos B.',
      'Incorrecta: la hipermutación somática depende de la enzima AID, no de AIRE.',
      'Incorrecta: AIRE no participa en la apoptosis periférica de neutrófilos.',
    ],
  },
  {
    id: 'u3-t14-q2',
    topicId: 14,
    unitId: 'unidad-3',
    focus: 'Caso clínico',
    prompt:
      'Un recién nacido varón desarrolla diarrea acuosa intratable con atrofia vellositaria, diabetes mellitus neonatal y dermatitis exfoliativa grave (síndrome IPEX). El inmunofenotipo muestra ausencia de la población CD4+CD25+FoxP3+. Según Abbas Cap. 15, ¿qué mecanismos utilizan normalmente estos linfocitos T reguladores (Treg) para mantener la tolerancia periférica?',
    options: [
      'Secreción de citocinas inmunosupresoras (IL-10, TGF-β), consumo competitivo de IL-2 por alta expresión de CD25 y bloqueo de coestimulación B7 en las APC mediante CTLA-4',
      'Producción masiva de perforina para destruir todas las células B productoras de IgM del bazo',
      'Liberación de IL-17 e IL-22 para inducir tolerancia oral exclusivamente frente a proteínas del gluten',
      'Unión irreversible de Fas soluble a las moléculas del CMH clase I en los islotes pancreáticos',
    ],
    correctIndex: 0,
    mechanismSummary:
      'Los linfocitos T reguladores (dependientes del factor de transcripción maestro FoxP3) suprimen activamente las respuestas autorreactivas en la periferia produciendo IL-10 y TGF-β (que inhiben macrófagos, APC y células T efectoras), expresando CTLA-4 (que reduce la disponibilidad de B7 en APC) y secuestrando IL-2 mediante su receptor CD25 de alta afinidad.',
    optionRationales: [
      'Correcta: los Treg FoxP3+ combinan supresión por IL-10/TGF-β, inhibición vía CTLA-4 sobre APC y consumo de IL-2 vía CD25.',
      'Incorrecta: su función principal es la regulación supresora descrita, no la erradicación global de linfocitos B productores de IgM.',
      'Incorrecta: IL-17 e IL-22 son citocinas proinflamatorias de las células Th17, no mediadoras de la función supresora de Treg.',
      'Incorrecta: Fas no se une a moléculas CMH clase I.',
    ],
  },
  {
    id: 'u3-t14-q3',
    topicId: 14,
    unitId: 'unidad-3',
    focus: 'Caso clínico',
    prompt:
      'Una mujer de 24 años con eritema malar, artritis y nefritis lúpica presenta anticuerpos anti-ADN bicatenario y anti-Sm. En biopsias cutáneas se observa acumulación de restos celulares apoptóticos sin adecuada depuración. Según Abbas Cap. 15, ¿cómo contribuyen los defectos en las vías de apoptosis (como Fas/FasL) o en la depuración de cuerpos apoptóticos al desarrollo de lupus eritematoso sistémico?',
    options: [
      'Persisten linfocitos T y B autorreactivos (fallo de muerte celular inducida por activación) y se exponen antígenos nucleares (ADN, histonas, ribonucleoproteínas) que activan TLR7/9 en células B autorreactivas',
      'Aumenta la selección negativa en el timo eliminando a todos los linfocitos T reguladores antes del nacimiento',
      'Se bloquea completamente la síntesis de todas las inmunoglobulinas séricas por hiperactividad de receptores inhibitorios FcγRIIB',
      'Los antígenos nucleares se convierten en superantígenos capaces de activar exclusivamente células NK',
    ],
    correctIndex: 0,
    mechanismSummary:
      'En la tolerancia periférica, los linfocitos repetidamente estimulados por antígenos propios mueren por la vía mitocondrial (Bim) o por la vía de receptores de muerte Fas (CD95)–FasL. Si falla la apoptosis o la depuración de restos nucleares (ej. déficit de C1q/C4), los ácidos nucleicos propios activan TLR7/TLR9 junto con el BCR en células B autorreactivas, impulsando autoanticuerpos antinucleares.',
    optionRationales: [
      'Correcta: la persistencia de clones autorreactivos y la exposición de complejos ADN/ARN propios que coactivan BCR y TLR7/9 explican la producción de autoanticuerpos antinucleares.',
      'Incorrecta: los defectos de muerte periférica o depuración apoptótica reducen la eliminación de autorreactivos en periferia, no incrementan la selección negativa tímica.',
      'Incorrecta: en el lupus existe hiperactividad humoral y autoanticuerpos; precisamente el déficit o variantes de FcγRIIB empeoran la autoinmunidad al perderse la señal inhibidora.',
      'Incorrecta: el ADN y las histonas no son superantígenos para células NK.',
    ],
  },

  // Tema 15: Técnicas Inmunológicas de Laboratorio (Abbas Apéndice III)
  {
    id: 'u3-t15-q1',
    topicId: 15,
    unitId: 'unidad-3',
    focus: 'Laboratorio diagnóstico',
    prompt:
      'Un laboratorio necesita cuantificar concentraciones muy bajas de interleucina-6 (IL-6) soluble en el suero de un paciente con sepsis utilizando una placa de ELISA tipo sándwich (capture ELISA). Según Abbas Apéndice III, ¿qué requisito estructural debe cumplir el par de anticuerpos (de captura e indicador/detección) utilizados en este ensayo?',
    options: [
      'Deben reconocer dos epítopos distintos y espacialmente no solapados de la molécula de IL-6 para evitar impedimento estérico',
      'Ambos deben ser idénticos (mismo clon monoclonal) y dirigirse exactamente al mismo epítopo único de la IL-6',
      'El anticuerpo de captura debe ser obligatoriamente de isotipo IgE y el de detección debe fijar complemento C1q',
      'El ensayo requiere que la IL-6 se fije covalentemente al ADN de la placa mediante calor a 95 °C antes de añadir el primer anticuerpo',
    ],
    correctIndex: 0,
    mechanismSummary:
      'En el ELISA tipo sándwich, un anticuerpo de captura inmovilizado en el pocillo atrapa al antígeno soluble de la muestra y un segundo anticuerpo marcado con enzima detecta el antígeno capturado. Para que ambos anticuerpos puedan unirse simultáneamente a una misma molécula proteica monomérica (como una citocina), deben reconocer epítopos diferentes no superpuestos.',
    optionRationales: [
      'Correcta: reconocer epítopos independientes permite formar el complejo sándwich anticuerpo-antígeno-anticuerpo proporcional a la concentración del analito.',
      'Incorrecta: si ambos anticuerpos compiten por el mismo epítopo único en un antígeno monomérico, el anticuerpo de detección no podrá unirse.',
      'Incorrecta: los ELISA utilizan típicamente anticuerpos IgG monoclonales o policlonales conjugados a enzimas como HRP o fosfatasa alcalina, no IgE ni C1q.',
      'Incorrecta: el calentamiento a 95 °C desnaturalizaría las proteínas y epítopos conformacionales; la adsorción al plástico ocurre en frío/ambiente mediante uniones no covalentes.',
    ],
  },
  {
    id: 'u3-t15-q2',
    topicId: 15,
    unitId: 'unidad-3',
    focus: 'Laboratorio diagnóstico',
    prompt:
      'Para investigar un paciente con sospecha de lupus eritematoso sistémico se solicita determinación de anticuerpos antinucleares (ANA) por inmunofluorescencia indirecta (IFI) sobre células HEp-2. Por otro lado, en un banco de sangre se realiza la prueba de Coombs directa (antiglobulina humana) en un neonato con ictericia hemolítica. Según Abbas Apéndice III, ¿qué detecta exactamente cada una de estas pruebas?',
    options: [
      'La IFI detecta autoanticuerpos libres en el suero del paciente mediante un anticuerpo secundario anti-Ig humana conjugado a fluorocromo; la prueba de Coombs directa aglutina eritrocitos del paciente ya recubiertos in vivo por anticuerpos IgG o complemento',
      'La IFI cuantifica directamente el número absoluto de linfocitos CD4+ en suspensión líquida mediante láser; la prueba de Coombs directa mide anticuerpos libres en el suero materno sin usar eritrocitos del recién nacido',
      'Ambas pruebas se basan exclusivamente en la precipitación radial de inmunocomplejos en gel de agarosa sin uso de suero antiglobulina',
      'La IFI emplea eritrocitos de carnero sensibilizados para medir la actividad CH50; el Coombs directo utiliza enzimas quimioluminiscentes en placa sólida',
    ],
    correctIndex: 0,
    mechanismSummary:
      'En la IFI (estándar de oro para ANA en células HEp-2), el suero del paciente se incuba sobre células fijadas y los autoanticuerpos unidos se revelan con una anti-IgG humana fluorescente (FITC). En la prueba de Coombs directa (hemaglutinación), el reactivo de antiglobulina humana entrecruza IgG o C3d ya fijados in vivo sobre la superficie de los eritrocitos del paciente provocando aglutinación visible.',
    optionRationales: [
      'Correcta: la IFI usa un segundo anticuerpo fluorescente frente a anticuerpos séricos unidos al sustrato celular, y el Coombs directo revela IgG/complemento ya fijado in vivo a los eritrocitos mediante aglutinación.',
      'Incorrecta: el conteo láser de subpoblaciones en suspensión corresponde a citometría de flujo, y la medición de anticuerpos libres en suero corresponde a la prueba de Coombs indirecta.',
      'Incorrecta: la inmunodifusión radial en agarosa (Mancini) mide proteínas solubles por precipitación, distinta a la IFI y hemaglutinación.',
      'Incorrecta: los eritrocitos de carnero sensibilizados con IgG de conejo miden CH50 hemolítico, no IFI.',
    ],
  },
  {
    id: 'u3-t15-q3',
    topicId: 15,
    unitId: 'unidad-3',
    focus: 'Laboratorio diagnóstico',
    prompt:
      'El servicio de inmunología analiza por citometría de flujo multiparamétrica una muestra de sangre periférica teñida con anticuerpos anti-CD45, anti-CD3-FITC, anti-CD4-PE y anti-CD8-APC. Al examinar los gráficos de dispersión frontal (FSC) y lateral (SSC) previos a la ventana de fluorescencia, ¿qué información física aporta cada parámetro y cómo identifica el equipo las distintas subpoblaciones?',
    options: [
      'FSC estima el tamaño relativo celular y SSC la granularidad/complejidad interna (permitiendo aislar la ventana de linfocitos); los fluorocromos excitados por láseres identifican simultáneamente la coexpresión fenotípica de marcadores de superficie en cada célula individual',
      'FSC mide el peso molecular exacto de la IgG sérica soluble y SSC determina la concentración de sodio intracelular mediante espectrometría de masas',
      'FSC y SSC detectan únicamente la actividad enzimática de la peroxidasa de rábano en pocillos de poliestireno sin flujo hidrodinámico',
      'La citometría de flujo liza todas las células antes de pasar por el láser para analizar el ADN libre en solución homogénea',
    ],
    correctIndex: 0,
    mechanismSummary:
      'Según Abbas Apéndice III, en la citometría de flujo las células intactas alineadas por enfoque hidrodinámico atraviesan un haz láser una a una: la dispersión frontal (FSC) es proporcional al tamaño celular y la dispersión lateral a 90° (SSC) refleja la complejidad citoplasmática y granularidad (diferenciando linfocitos, monocitos y granulocitos). Posteriormente, la fluorescencia emitida por anticuerpos monoclonales marcados cuantifica marcadores como CD3+CD4+ o CD3+CD8+ célula a célula.',
    optionRationales: [
      'Correcta: FSC (tamaño) y SSC (granularidad) permiten seleccionar la población linfocitaria ("gating") y los fluorocromos caracterizan marcadores específicos en cada célula.',
      'Incorrecta: la citometría de flujo analiza células o partículas individuales en suspensión, no proteínas séricas solubles por espectrometría de masas.',
      'Incorrecta: la lectura enzimática en pocillos de poliestireno corresponde a ELISA, no a citometría de flujo.',
      'Incorrecta: para el inmunofenotipo de superficie las células permanecen intactas al cruzar la cámara de flujo.',
    ],
  },
];
