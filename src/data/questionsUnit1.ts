import { Question } from '../types/immunology';

export const QUESTIONS_UNIT_1: Question[] = [
  // Tema 1: Antígeno, Anticuerpos y Citocinas (Abbas Cap. 05)
  {
    id: 'u1-t1-q1',
    topicId: 1,
    unitId: 'unidad-1',
    focus: 'Caso clínico',
    prompt:
      'Un paciente recibe penicilina G por una faringitis estreptocócica y a los 8 días desarrolla un exantema urticariforme. La penicilina posee un peso molecular de 334 Da y por sí sola no induce respuesta inmune, pero tras unirse covalentemente a proteínas séricas desencadena producción de anticuerpos específicos. Según Abbas Cap. 05, ¿qué propiedad inmunológica explica este fenómeno?',
    options: [
      'Actúa como un hapteno que adquiere inmunogenicidad al acoplarse a una proteína transportadora',
      'Funciona como un superantígeno que enlaza directamente el TCR con moléculas del CMH clase II',
      'Se comporta como un antígeno timo-independiente tipo 1 que activa policlonalmente a los linfocitos B',
      'Induce cambio de isotipo directamente en la médula ósea sin participación de linfocitos T cooperadores',
    ],
    correctIndex: 0,
    mechanismSummary:
      'Los haptenos son moléculas pequeñas no inmunogénicas por sí mismas que pueden ser reconocidas por anticuerpos o BCR, pero requieren unirse covalentemente a una macromolécula transportadora (carrier) para presentar péptidos en el CMH-II a linfocitos T CD4+ y generar colaboración T-B.',
    optionRationales: [
      'Correcta: la penicilina se une covalentemente a proteínas propias formando un conjugado hapteno-transportador inmunogénico.',
      'Incorrecta: los superantígenos son proteínas microbianas intactas que unen regiones Vβ del TCR fuera de la hendidura peptídica del CMH-II.',
      'Incorrecta: los antígenos timo-independientes tipo 1 suelen ser componentes bacterianos poliméricos como el LPS que activan receptores TLR en células B.',
      'Incorrecta: el cambio de isotipo y la maduración de afinidad ocurren en órganos linfoides secundarios y requieren cooperación de linfocitos T foliculares.',
    ],
  },
  {
    id: 'u1-t1-q2',
    topicId: 1,
    unitId: 'unidad-1',
    focus: 'Laboratorio diagnóstico',
    prompt:
      'En el estudio serológico de un recién nacido con sospecha de infección congénita por Toxoplasma gondii, el laboratorio solicita determinar si los anticuerpos detectados son de producción fetal propia o transferidos desde la madre a través de la placenta. ¿Qué isotipo de inmunoglobulina atraviesa activamente la placenta mediante el receptor FcRn y qué isotipo confirma síntesis fetal?',
    options: [
      'La IgG materna atraviesa la placenta vía FcRn; la presencia de IgM específica confirma síntesis fetal',
      'La IgM materna atraviesa la placenta vía FcRn; la presencia de IgA confirma infección aguda del recién nacido',
      'La IgA secretora atraviesa la placenta vía receptor poli-Ig; la IgG específica indica síntesis fetal reciente',
      'La IgE y la IgD atraviesan por difusión pasiva la barrera placentaria; la IgG demuestra infección intrauterina propia',
    ],
    correctIndex: 0,
    mechanismSummary:
      'Según Abbas Cap. 05, el receptor Fc neonatal (FcRn) expresado en el sincitiotrofoblasto transporta activamente IgG materna por transcitosis hacia la circulación fetal (y prolonga su vida media plasmática). La IgM pentamérica no atraviesa la placenta, por lo que su detección en el neonato indica infección congénita.',
    optionRationales: [
      'Correcta: la IgG se une al FcRn a pH ácido endosomal en la placenta y pasa al feto, mientras que la IgM fetal no proviene de la madre.',
      'Incorrecta: la IgM es un pentámero de alto peso molecular incapaz de unirse al FcRn placentario.',
      'Incorrecta: el receptor poli-Ig (pIgR) media la transcitosis de IgA e IgM dimérica/pentamérica a través de epitelios mucosos, no de la placenta.',
      'Incorrecta: ni la IgE ni la IgD cruzan la placenta por difusión; además, la IgG neonatal es predominantemente de origen materno.',
    ],
  },
  {
    id: 'u1-t1-q3',
    topicId: 1,
    unitId: 'unidad-1',
    focus: 'Mecanismo inmunológico',
    prompt:
      'Un paciente con artritis reumatoide recibe tocilizumab, un anticuerpo monoclonal bloqueante del receptor de IL-6. Respecto a las propiedades generales de las citocinas descritas en Abbas Cap. 05, el hecho de que la IL-6 actúe simultáneamente estimulando hepatocitos para producir proteína C reactiva, diferenciando linfocitos B a células plasmáticas y favoreciendo linfocitos Th17 ilustra principalmente el concepto de:',
    options: [
      'Pleiotropismo de las citocinas sobre distintas poblaciones celulares',
      'Redundancia funcional exclusiva entre citocinas de la familia del TNF',
      'Antagonismo directo dependiente de la vía de señalización intrínseca Fas-FasL',
      'Restricción clonal estricta de un único tipo celular blanco por cada citocina',
    ],
    correctIndex: 0,
    mechanismSummary:
      'Abbas Cap. 05 define el pleiotropismo como la capacidad de una sola citocina de ejercer múltiples efectos biológicos diferentes sobre distintos tipos celulares (hepatocitos, linfocitos B, linfocitos T vírgenes, entre otros).',
    optionRationales: [
      'Correcta: una misma citocina (IL-6) induce respuestas distintas según la estirpe celular que exprese su receptor.',
      'Incorrecta: la redundancia ocurre cuando varias citocinas diferentes producen el mismo efecto sobre una célula diana, no cuando una citocina actúa sobre múltiples dianas.',
      'Incorrecta: Fas-FasL es un par receptor-ligando inductor de apoptosis en la membrana celular, no una propiedad general de las citocinas solubles.',
      'Incorrecta: las citocinas no tienen restricción clonal; actúan sobre múltiples linajes celulares de forma autocrina, paracrina o endocrina.',
    ],
  },

  // Tema 2: Inmunidad Innata (Abbas Cap. 04)
  {
    id: 'u1-t2-q1',
    topicId: 2,
    unitId: 'unidad-1',
    focus: 'Caso clínico',
    prompt:
      'Un lactante presenta episodios recurrentes de encefalitis necrotizante por virus del herpes simple tipo 1 (VHS-1) con inmunidad adaptativa y recuentos linfocitarios normales. La secuenciación genética revela una mutación con pérdida de función en TLR3. Según Abbas Cap. 04, ¿qué ligando microbiano reconoce normalmente este receptor y en qué compartimento celular se localiza?',
    options: [
      'ARN bicatenario viral en la membrana de los endosomas, induciendo producción de interferones de tipo I',
      'Lipopolisacárido de bacterias gramnegativas en la superficie de la membrana plasmática',
      'Flagelina bacteriana en la superficie celular, activando exclusivamente la vía dependiente de MyD88',
      'Peptidoglucano en el citosol mediante dominios NOD, ensamblando el inflamasoma NLRP3',
    ],
    correctIndex: 0,
    mechanismSummary:
      'Los receptores tipo Toll endosomales (TLR3, TLR7, TLR8, TLR9) detectan ácidos nucleicos microbianos. En concreto, TLR3 reconoce ARN bicatenario (dsRNA) generado durante la replicación viral y señala mediante la proteína adaptadora TRIF para activar IRF3 e inducir IFN-α/β.',
    optionRationales: [
      'Correcta: TLR3 es endosomal, detecta dsRNA y activa la síntesis antiviral de interferones tipo I vía TRIF.',
      'Incorrecta: el LPS de bacterias gramnegativas es reconocido en la membrana plasmática por el complejo TLR4-MD2-CD14.',
      'Incorrecta: la flagelina es reconocida por TLR5 en la membrana plasmática; además, TLR3 es el único TLR que señala exclusivamente vía TRIF y no vía MyD88.',
      'Incorrecta: el peptidoglucano citosólico es reconocido por receptores NOD1/NOD2, mientras que NLRP3 forma el inflamasoma activador de caspasa-1.',
    ],
  },
  {
    id: 'u1-t2-q2',
    topicId: 2,
    unitId: 'unidad-1',
    focus: 'Mecanismo inmunológico',
    prompt:
      'Al evaluar biopsias de un tumor epitelial que ha perdido la expresión de moléculas HLA de clase I en su superficie para evadir a los linfocitos T CD8+, se observa una intensa infiltración de células linfoides innatas citotóxicas que destruyen las células tumorales. ¿Qué mecanismo molecular explica esta destrucción mediada por células NK según Abbas Cap. 04?',
    options: [
      'Ausencia de señal inhibidora de receptores KIR/CD94-NKG2A al no detectar CMH clase I propio, predominando señales activadoras',
      'Reconocimiento directo de péptidos tumorales mutados mediante un receptor TCR αβ de alta afinidad',
      'Fagocitosis directa del tumor seguida de estallido respiratorio dependiente de NADPH oxidasa',
      'Activación de receptores TLR4 en la célula tumoral inducida por perforina soluble',
    ],
    correctIndex: 0,
    mechanismSummary:
      'Las células NK integran señales de receptores activadores (como NKG2D frente a ligandos de estrés MICA/MICB) y receptores inhibidores (KIR, CD94/NKG2A con motivos ITIM) que reconocen CMH-I propio. Cuando la célula blanco pierde CMH-I ("missing self"), cesa la inhibición por fosfatasas SHP-1 y se liberan perforina y granzimas.',
    optionRationales: [
      'Correcta: la pérdida de CMH-I elimina la señal inhibidora mediada por motivos ITIM de los receptores KIR/NKG2A, desencadenando la citotoxicidad NK.',
      'Incorrecta: las células NK carecen de TCR y de reordenamiento recombinacional RAG; pertenecen a la inmunidad innata.',
      'Incorrecta: las NK son linfocitos citotóxicos no fagocíticos; el estallido respiratorio es propio de neutrófilos y macrófagos.',
      'Incorrecta: las perforinas forman poros en la membrana diana para el ingreso de granzimas inductoras de apoptosis, no activan TLR4.',
    ],
  },
  {
    id: 'u1-t2-q3',
    topicId: 2,
    unitId: 'unidad-1',
    focus: 'Caso clínico',
    prompt:
      'Un paciente con gota aguda presenta artritis monoarticular súbita tras el depósito intraarticular de cristales de urato monosódico. El líquido sinovial muestra abundante infiltrado neutrofílico y niveles elevados de IL-1β activa. ¿Qué complejo multiproteico intracelular de los macrófagos sinoviales procesó la pro-IL-1β hacia su forma madura secretada?',
    options: [
      'El inflamasoma NLRP3, que activa la caspasa-1 para escindir pro-IL-1β y pro-IL-18',
      'El proteasoma 26S dependiente de ubiquitina en el citosol del macrófago',
      'El complejo adaptador MyD88-IRAK4 acoplado al receptor TLR2 de membrana',
      'El complejo de ataque a la membrana (C5b-9) ensamblado dentro del fagolisosoma',
    ],
    correctIndex: 0,
    mechanismSummary:
      'Los cristales de urato monosódico actúan como patrones moleculares asociados a daño (DAMP) que activan el sensor citosólico NLRP3. Este recluta la proteína adaptadora ASC y procaspasa-1 formando el inflamasoma, cuya caspasa-1 activa escinde pro-IL-1β y pro-IL-18 en citocinas inflamatorias maduras.',
    optionRationales: [
      'Correcta: el inflamasoma NLRP3 activa caspasa-1 en respuesta a cristales de urato, generando IL-1β bioactiva.',
      'Incorrecta: el proteasoma degrada proteínas citosólicas ubiquitinadas para generar péptidos presentados por CMH-I, no madura pro-IL-1β.',
      'Incorrecta: la vía MyD88 induce la transcripción del gen de pro-IL-1β vía NF-κB (señal 1), pero no realiza el corte proteolítico para secretarla.',
      'Incorrecta: el complejo C5b-9 es un efector extracelular del sistema del complemento en la superficie de patógenos o células.',
    ],
  },

  // Tema 3: Sistema del Complemento (Abbas Cap. 04 y 13)
  {
    id: 'u1-t3-q1',
    topicId: 3,
    unitId: 'unidad-1',
    focus: 'Caso clínico',
    prompt:
      'Un adulto joven consulta por su tercer episodio de meningitis meningocócica invasiva (Neisseria meningitidis). Los niveles séricos de inmunoglobulinas y de C3 y C4 son normales, pero la actividad hemolítica total del complemento (CH50) es prácticamente indetectable. Según Abbas Cap. 13, ¿qué deficiencia del complemento explica de forma clásica esta susceptibilidad selectiva a Neisseria?',
    options: [
      'Deficiencia de alguno de los componentes terminales formadores del complejo de ataque a la membrana (C5, C6, C7, C8 o C9)',
      'Deficiencia aislada del inhibidor de C1 (C1-INH) con consumo crónico de C4',
      'Deficiencia del factor regulador DAF (CD55) en la membrana eritrocitaria',
      'Deficiencia del receptor del complemento CR1 (CD35) en eritrocitos y fagocitos',
    ],
    correctIndex: 0,
    mechanismSummary:
      'Las bacterias del género Neisseria requieren la lisis osmótica mediada por el complejo de ataque a la membrana (C5b-9) para su eliminación efectiva. Las deficiencias de C5 a C9 preservan la opsonización por C3b (C3 y C4 normales), pero anulan la prueba funcional CH50 y predisponen a infecciones diseminadas por Neisseria.',
    optionRationales: [
      'Correcta: los defectos de la vía lítica terminal (C5–C9) impiden la formación del MAC y confieren susceptibilidad característica a Neisseria.',
      'Incorrecta: la deficiencia de C1-INH causa angioedema hereditario con C4 disminuido por activación descontrolada, no meningitis recurrente con C4 normal.',
      'Incorrecta: la deficiencia de CD55/CD59 adquirida en células hematopoyéticas produce hemoglobinuria paroxística nocturna (hemólisis intravascular).',
      'Incorrecta: la deficiencia o alteración de CR1 compromete la depuración de inmunocomplejos circulantes, asociándose a lupus más que a sepsis por Neisseria.',
    ],
  },
  {
    id: 'u1-t3-q2',
    topicId: 3,
    unitId: 'unidad-1',
    focus: 'Laboratorio diagnóstico',
    prompt:
      'En una evaluación hematológica de un paciente con orinas oscuras matutinas y anemia hemolítica intravascular, la citometría de flujo muestra ausencia de las proteínas CD55 (DAF) y CD59 en los eritrocitos debido a una mutación somática en el gen PIGA (anclaje GPI). Según Abbas Cap. 13, ¿cuál es la función fisiológica que se pierde al faltar CD59 en la superficie celular?',
    options: [
      'Inhibición de la incorporación de C9 al complejo C5b-8 para evitar el ensamblaje del complejo de ataque a la membrana (MAC)',
      'Escisión proteolítica directa de C3b en fragmentos inactivos iC3b por acción del factor I',
      'Bloqueo de la unión de la proteína C1q a la región Fc de los anticuerpos IgM unidos a la célula',
      'Aceleración de la disociación exclusiva de la enzima MASP-2 en la vía de las lectinas',
    ],
    correctIndex: 0,
    mechanismSummary:
      'En la hemoglobinuria paroxística nocturna faltan las proteínas reguladoras ancladas por GPI. Mientras DAF (CD55) acelera la disociación de las convertasas de C3, la protectina (CD59) se une a C5b-8 e impide la polimerización de C9 y la formación del poro lítico MAC en células propias.',
    optionRationales: [
      'Correcta: CD59 bloquea el paso final de polimerización de C9 en el complejo C5b-8 sobre membranas autólogas.',
      'Incorrecta: la actividad cofactor para la escisión de C3b por el factor I corresponde a MCP (CD46), factor H o CR1, no a CD59.',
      'Incorrecta: C1-INH inhibe las serina proteasas C1r y C1s en fase fluida, no es la función de CD59.',
      'Incorrecta: C1-INH también regula MASP-1/MASP-2, mientras CD59 actúa estrictamente sobre el complejo terminal C5b-8/C9.',
    ],
  },
  {
    id: 'u1-t3-q3',
    topicId: 3,
    unitId: 'unidad-1',
    focus: 'Mecanismo inmunológico',
    prompt:
      'Durante una bacteriemia aguda sin presencia previa de anticuerpos específicos, el sistema del complemento se activa en segundos sobre la superficie bacteriana rica en carbohidratos y carente de ácido siálico regulador. ¿Cuál es la enzima C3 convertasa generada en la vía alternativa y qué fragmento media directamente la opsonización para fagocitosis vía CR1?',
    options: [
      'C3bBb estabilizada por properdina; el fragmento C3b unido covalentemente actúa como opsonina',
      'C4b2a (C4b2b); el fragmento C3a actúa como opsonina principal para los macrófagos',
      'C3bBbP; el fragmento C5a se une covalentemente a la pared bacteriana como opsonina',
      'C1qrs; el fragmento C4a recubre la bacteria para ser reconocida por el receptor CR3',
    ],
    correctIndex: 0,
    mechanismSummary:
      'En la vía alternativa, el C3b generado por hidrólisis espontánea ("tick-over") se une covalentemente a la superficie microbiana, se asocia al factor B (escindido por el factor D en Bb) formando la C3 convertasa C3bBb, estabilizada por properdina. C3b es la opsonina clave reconocida por CR1 en fagocitos.',
    optionRationales: [
      'Correcta: C3bBb es la C3 convertasa de la vía alternativa (estabilizada por properdina) y C3b es la opsonina que une CR1.',
      'Incorrecta: C4b2a corresponde a las vías clásica y de las lectinas; además, C3a es una anafilotoxina soluble quimiotáctica, no una opsonina.',
      'Incorrecta: C5a es una potente anafilotoxina quimiotáctica soluble para neutrófilos, no se une covalentemente como opsonina.',
      'Incorrecta: C1qrs es el complejo iniciador de la vía clásica y C4a no funciona como opsonina ligada a CR3.',
    ],
  },

  // Tema 4: Inflamación y Antiinflamatorios (Abbas Cap. 04)
  {
    id: 'u1-t4-q1',
    topicId: 4,
    unitId: 'unidad-1',
    focus: 'Caso clínico',
    prompt:
      'Un recién nacido presenta retraso en la caída del cordón umbilical (más de 3 semanas), leucocitosis persistente con neutrofilia extrema (55.000/mm³) e infecciones bacterianas cutáneas profundas sin formación de pus en el tejido afectado. Según Abbas Cap. 04, ¿qué paso de la cascada de migración leucocitaria está bloqueado en la deficiencia de adhesión leucocitaria tipo 1 (LAD-1)?',
    options: [
      'La adhesión firme al endotelio activado por ausencia de la cadena β2 (CD18) de las integrinas LFA-1 y Mac-1',
      'El rodamiento inicial sobre el endotelio por déficit exclusivo de la enzima ciclooxigenasa endotelial',
      'La síntesis de óxido nítrico en las células musculares lisas arteriolares',
      'La producción hepática de fibrinógeno y proteínas de fase aguda inducida por IL-6',
    ],
    correctIndex: 0,
    mechanismSummary:
      'En la LAD-1 existe una mutación en el gen ITGB2 que codifica la subunidad β2 (CD18) común a las integrinas LFA-1 (CD11a/CD18) y Mac-1 (CD11b/CD18). Sin integrinas funcionales que se unan a ICAM-1 endotelial, los neutrófilos ruedan pero no logran adhesión firme ni transmigración al foco infeccioso (ausencia de pus).',
    optionRationales: [
      'Correcta: la pérdida de CD18 impide la unión de LFA-1/Mac-1 a ICAM-1 endotelial, bloqueando la adhesión estable y diapédesis.',
      'Incorrecta: el rodamiento inicial está mediado por selectinas E/P endoteliales y sus ligandos glucídicos (sialil-Lewis X, afectado en LAD-2), no por ciclooxigenasa.',
      'Incorrecta: el óxido nítrico participa en la vasodilatación inflamatoria, no en la adhesión firme leucocitaria.',
      'Incorrecta: las proteínas de fase aguda hepáticas están conservadas en la LAD-1.',
    ],
  },
  {
    id: 'u1-t4-q2',
    topicId: 4,
    unitId: 'unidad-1',
    focus: 'Mecanismo inmunológico',
    prompt:
      'Un paciente con enfermedad inflamatoria intestinal moderada inicia tratamiento con corticosteroides sistémicos (prednisona) para controlar un brote agudo. Según los mecanismos moleculares descritos en Abbas Cap. 04, ¿por qué los glucocorticoides suprimen de manera tan potente tanto la síntesis de prostaglandinas/leucotrienos como la transcripción de TNF e IL-1?',
    options: [
      'Inhiben la translocación nuclear de NF-κB e inducen anexina-1 (lipocortina), bloqueando la fosfolipasa A2 y genes proinflamatorios',
      'Bloquean de forma irreversible y selectiva únicamente el sitio activo de la enzima COX-2 mediante acetilación',
      'Neutralizan directamente en el plasma las moléculas de TNF solubles mediante dominios Fab',
      'Activan la vía de las caspasas en el endotelio vascular para reducir permanentemente la expresión de VCAM-1',
    ],
    correctIndex: 0,
    mechanismSummary:
      'Los glucocorticoides atraviesan la membrana y se unen al receptor citosólico de glucocorticoides, el cual inhibe factores de transcripción proinflamatorios como NF-κB y AP-1 (reduciendo TNF, IL-1, IL-6, COX-2 e iNOS) y aumenta IκB y anexina-1 (inhibidora de fosfolipasa A2, frenando tanto prostaglandinas como leucotrienos).',
    optionRationales: [
      'Correcta: los glucocorticoides actúan a nivel transcripcional inhibiendo NF-κB y bloqueando la liberación de ácido araquidónico vía anexina-1.',
      'Incorrecta: la acetilación irreversible de COX-1/COX-2 es el mecanismo del ácido acetilsalicílico (aspirina), que no bloquea la vía de los leucotrienos ni NF-κB.',
      'Incorrecta: la neutralización directa de TNF soluble corresponde a fármacos biológicos anti-TNF (como infliximab o adalimumab).',
      'Incorrecta: los corticoides no inducen apoptosis endotelial por caspasas, sino represión transcripcional de moléculas de adhesión.',
    ],
  },
  {
    id: 'u1-t4-q3',
    topicId: 4,
    unitId: 'unidad-1',
    focus: 'Caso clínico',
    prompt:
      'Durante una infección bacteriana grave, los macrófagos tisulares liberan TNF, IL-1β e IL-6. El paciente desarrolla fiebre de 39,2 °C y un aumento marcado de proteína C reactiva (PCR) y amiloide sérico A. Según Abbas Cap. 04, ¿qué mecanismo explica la respuesta febril y la respuesta de fase aguda sistémica?',
    options: [
      'TNF e IL-1 inducen síntesis de prostaglandina E2 en el hipotálamo (fiebre) e IL-6 estimula a los hepatocitos a sintetizar proteínas de fase aguda',
      'La histamina mastocitaria atraviesa la barrera hematoencefálica para elevar el punto de ajuste termorregulador',
      'El interferón tipo I actúa directamente sobre los túbulos renales reteniendo agua y aumentando la temperatura corporal',
      'Los neutrófilos circulantes secretan PCR directamente en el foco infeccioso tras completar el estallido respiratorio',
    ],
    correctIndex: 0,
    mechanismSummary:
      'Las citocinas proinflamatorias actúan como pirógenos endógenos: TNF e IL-1 inducen la expresión de COX-2 y producción de PGE2 en las células endoteliales vasculares periventriculares del hipotálamo, elevando el termostato central. Paralelamente, la IL-6 es el principal inductor hepático de proteínas de fase aguda como PCR y fibrinógeno.',
    optionRationales: [
      'Correcta: la PGE2 hipotalámica mediada por TNF/IL-1 genera fiebre y la IL-6 induce la síntesis hepática de PCR.',
      'Incorrecta: la histamina media vasodilatación y aumento de permeabilidad vascular inmediata en la inflamación aguda, no el ajuste térmico hipotalámico.',
      'Incorrecta: los interferones tipo I inducen estado antiviral celular, aunque pueden dar febrícula vía prostaglandinas, no actúan vía túbulos renales.',
      'Incorrecta: la proteína C reactiva es sintetizada en el hígado por los hepatocitos, no por los neutrófilos.',
    ],
  },

  // Tema 5: Complejo Mayor de Histocompatibilidad - CMH (Abbas Cap. 06)
  {
    id: 'u1-t5-q1',
    topicId: 5,
    unitId: 'unidad-1',
    focus: 'Caso clínico',
    prompt:
      'Un paciente presenta infecciones respiratorias sinopulmonares graves por virus y una disminución marcada de linfocitos T CD8+ circulantes, manteniendo cifras normales de T CD4+. El estudio molecular identifica mutación bialélica en el gen TAP1/TAP2 (síndrome del linfocito desnudo tipo I). Según Abbas Cap. 06, ¿qué defecto en el procesamiento antigénico explica la ausencia de CMH clase I en superficie?',
    options: [
      'Los péptidos generados por el proteasoma en el citosol no pueden transportarse al retículo endoplásmico, impidiendo el ensamblaje estable del CMH-I',
      'La cadena invariante (Ii) no se degrada a CLIP en los endosomas, bloqueando la carga peptídica en el retículo',
      'La molécula HLA-DM no logra intercambiar CLIP por péptidos endocíticos en el compartimento MIIC',
      'La proteína β2-microglobulina es degradada en los lisosomas antes de unirse a la cadena α del CMH clase II',
    ],
    correctIndex: 0,
    mechanismSummary:
      'En la vía endógena del CMH clase I, las proteínas citosólicas se degradan en el proteasoma y los péptidos ingresan a la luz del retículo endoplásmico mediante el heterodímero transportador TAP1/TAP2. Sin péptidos cargados en el RE, el complejo cadena α–β2-microglobulina es inestable y no alcanza la membrana plasmática.',
    optionRationales: [
      'Correcta: el defecto en TAP bloquea el transporte de péptidos citosólicos al RE, impidiendo la maduración y expresión estable de CMH-I y la selección positiva de CD8+.',
      'Incorrecta: la cadena invariante (Ii) y el fragmento CLIP pertenecen exclusivamente a la vía de procesamiento del CMH clase II.',
      'Incorrecta: HLA-DM cataliza el intercambio de CLIP en el compartimento endolisosomal para CMH clase II, no interviene en CMH clase I.',
      'Incorrecta: la β2-microglobulina forma parte del CMH clase I, no del CMH clase II (compuesto por cadenas α y β polimórficas).',
    ],
  },
  {
    id: 'u1-t5-q2',
    topicId: 5,
    unitId: 'unidad-1',
    focus: 'Mecanismo inmunológico',
    prompt:
      'Una célula dendrítica clásica CD8α+/XCR1+ endocita restos apoptóticos de una célula tumoral infectada por un virus que no infecta directamente a la célula dendrítica, y logra activar linfocitos T CD8+ vírgenes específicos. ¿Qué mecanismo del Abbas Cap. 06 permite que antígenos exógenos accedan a la presentación en moléculas de CMH clase I?',
    options: [
      'Presentación cruzada, donde las proteínas endocitadas salen del fagosoma al citosol, se procesan en el proteasoma y cargan CMH-I',
      'Autofagia clásica dependiente de lisosomas que dirige péptidos hacia moléculas HLA-DR y HLA-DQ',
      'Transfección directa de ADN viral desde la célula tumoral hacia el núcleo de la célula dendrítica vía unión estrecha',
      'Unión directa de proteínas tumorales intactas al dominio α3 no polimórfico del CMH clase I en superficie',
    ],
    correctIndex: 0,
    mechanismSummary:
      'La presentación cruzada (cross-presentation) es una propiedad especializada de ciertas células dendríticas (cDC1) mediante la cual antígenos proteicos captados desde el medio extracelular se translocan del fagosoma al citosol, son degradados por el proteasoma, transportados por TAP y presentados en CMH-I a linfocitos T CD8+.',
    optionRationales: [
      'Correcta: la presentación cruzada permite activar T CD8+ vírgenes frente a virus o tumores que no infectan a la célula dendrítica presentadora.',
      'Incorrecta: la autofagia entrega antígenos citosólicos hacia la vía endocítica del CMH clase II (HLA-DR/DQ) para activar T CD4+.',
      'Incorrecta: no ocurre transferencia nuclear de ADN tumoral para transcripción viral en la dendrítica en la presentación cruzada.',
      'Incorrecta: el dominio α3 del CMH-I es el sitio de unión del correceptor CD8, no un sitio de unión antigénica para proteínas intactas.',
    ],
  },
  {
    id: 'u1-t5-q3',
    topicId: 5,
    unitId: 'unidad-1',
    focus: 'Laboratorio diagnóstico',
    prompt:
      'Un estudio de tipificación HLA en una familia muestra que un hijo hereda exactamente un haplotipo HLA materno y un haplotipo HLA paterno, expresando ambos alelos en la superficie de sus células nucleadas. ¿Qué característica genética del CMH descrita en Abbas Cap. 06 explica la dificultad para hallar donantes no emparentados compatibles y la expresión simultánea de ambos alelos parentales?',
    options: [
      'Polimorfismo extremo de los genes HLA y expresión codominante de los alelos materno y paterno',
      'Exclusión alélica estricta similar a la observada en los genes de inmunoglobulinas y TCR',
      'Recombinación somática mediada por RAG-1 y RAG-2 en los linfocitos B maduros',
      'Impronta genómica materna que silencia los loci HLA-A, HLA-B y HLA-C de origen paterno',
    ],
    correctIndex: 0,
    mechanismSummary:
      'El sistema HLA es el conjunto de genes más polimórfico del genoma humano (polimorfismo y poligenia) y sus alelos se expresan de forma codominante, de modo que cada individuo expresa tanto los alelos del haplotipo materno como los del haplotipo paterno en sus células.',
    optionRationales: [
      'Correcta: la codominancia duplica la diversidad funcional de moléculas CMH expresadas por célula y el polimorfismo genera miles de variantes alélicas en la población.',
      'Incorrecta: la exclusión alélica ocurre en los loci de receptores de antígeno (BCR y TCR), jamás en los genes del CMH.',
      'Incorrecta: los genes del CMH están codificados en línea germinal y no sufren recombinación somática dependiente de RAG.',
      'Incorrecta: no existe silenciamiento parental (impronta) de los alelos HLA; ambos haplotipos se expresan activamente.',
    ],
  },

  // Tema 6: Generalidades de Linfocitos, Ontogenia T y Ontogenia B (Abbas Cap. 08)
  {
    id: 'u1-t6-q1',
    topicId: 6,
    unitId: 'unidad-1',
    focus: 'Caso clínico',
    prompt:
      'Durante la maduración tímica de un timocito doble positivo (CD4+CD8+), su receptor TCR recién reordenado interactúa con muy alta afinidad con complejos péptido propio–CMH presentados por células dendríticas medulares tímicas bajo control del factor AIRE. Según Abbas Cap. 08, ¿cuál es el destino fisiológico de este timocito?',
    options: [
      'Selección negativa con inducción de apoptosis (o diferenciación a Treg si es CD4+), eliminando clones autorreactivos',
      'Selección positiva con expansión clonal masiva y migración inmediata hacia los folículos linfoides del bazo',
      'Edición del receptor mediante reactivación de RAG para sustituir la cadena α por una cadena γδ',
      'Diferenciación irreversible en linfocito B de la zona marginal tras perder la expresión de CD3',
    ],
    correctIndex: 0,
    mechanismSummary:
      'En el timo, los timocitos que reconocen péptidos propios–CMH con baja/moderada afinidad reciben señales de supervivencia (selección positiva). Quienes reconocen antígenos propios con alta avidez/afinidad sufren selección negativa (muerte por apoptosis) o, en algunos clones CD4+, diferenciación hacia linfocitos T reguladores (FoxP3+).',
    optionRationales: [
      'Correcta: la interacción de alta afinidad con antígenos propios induce apoptosis por selección negativa (tolerancia central T) o desvío hacia linaje Treg.',
      'Incorrecta: la selección positiva ocurre ante reconocimiento de baja afinidad por CMH propio en la corteza tímica, no ante alta afinidad autorreactiva.',
      'Incorrecta: la edición del receptor es un mecanismo característico de linfocitos B inmaduros autorreactivos en médula ósea (reordenamiento de cadena ligera), no conversión a T γδ.',
      'Incorrecta: los timocitos comprometidos al linaje T αβ no se transdiferencian en linfocitos B.',
    ],
  },
  {
    id: 'u1-t6-q2',
    topicId: 6,
    unitId: 'unidad-1',
    focus: 'Mecanismo inmunológico',
    prompt:
      'En el análisis molecular de la diversidad del repertorio de receptores antigénicos (BCR y TCR), se observa que la variabilidad en las asas CDR3 supera ampliamente a la de CDR1 y CDR2. Según Abbas Cap. 08, ¿qué enzima nuclear es responsable de añadir nucleótidos no codificados en la plantilla (regiones N) en las uniones V-D-J para generar la máxima diversidad de unión?',
    options: [
      'Desoxinucleotidil transferasa terminal (TdT)',
      'Citidina desaminasa inducida por activación (AID)',
      'Recombinasa dependiente de ATP (DNA-PKcs)',
      'Telomerasa transcriptasa inversa (TERT)',
    ],
    correctIndex: 0,
    mechanismSummary:
      'Durante la recombinación V(D)J mediada por el complejo RAG-1/RAG-2 en timocitos y células pro-B/pre-B, la enzima TdT añade nucleótidos aleatorios (nucleótidos N) en los extremos rotos de las uniones codificantes, concentrando la hipervariabilidad en el asa CDR3 de contacto con el antígeno.',
    optionRationales: [
      'Correcta: la TdT introduce nucleótidos N sin plantilla en las uniones V(D)J, generando la enorme diversidad de unión de CDR3.',
      'Incorrecta: la enzima AID actúa en linfocitos B maduros activados en el centro germinal para producir hipermutación somática y cambio de isotipo, no en recombinación V(D)J.',
      'Incorrecta: DNA-PKcs/Artemis participa en la reparación por unión de extremos no homólogos (NHEJ) abriendo horquillas, no añadiendo nucleótidos N.',
      'Incorrecta: TERT mantiene los extremos teloméricos cromosómicos durante la división celular.',
    ],
  },
  {
    id: 'u1-t6-q3',
    topicId: 6,
    unitId: 'unidad-1',
    focus: 'Caso clínico',
    prompt:
      'Un niño con infecciones bacterianas recurrentes carece casi por completo de linfocitos B maduros CD19+CD20+ en sangre periférica. Su biopsia de médula ósea revela una detención madurativa exacta en la transición de estadio pro-B a pre-B tras el fallo de señalización del receptor pre-BCR. ¿Qué enzima citoplasmática está mutada en esta entidad (agammaglobulinemia ligada al X)?',
    options: [
      'Tirosina cinasa de Bruton (BTK)',
      'Proteína tirosina fosfatasa CD45',
      'Ligando de CD40 (CD40L / CD154)',
      'Adenosina desaminasa (ADA)',
    ],
    correctIndex: 0,
    mechanismSummary:
      'Tras el reordenamiento exitoso de la cadena pesada μ, la célula pre-B ensambla el receptor pre-BCR (cadena μ + cadena ligera sustituta VpreB/λ5 + Igα/Igβ). Este complejo activa la cinasa BTK para sobrevivir, proliferar e iniciar el reordenamiento de la cadena ligera. La mutación de BTK detiene la ontogenia B en el estadio pre-B.',
    optionRationales: [
      'Correcta: la pérdida de BTK bloquea la señalización del pre-BCR en la médula ósea, impidiendo el paso a linfocito B inmaduro y maduro.',
      'Incorrecta: el déficit de CD45 causa una inmunodeficiencia combinada grave (SCID) con fallo global de linfocitos T y NK.',
      'Incorrecta: la mutación de CD40L causa el síndrome de hiper-IgM ligado al X, donde los linfocitos B maduros existen en número normal pero no cambian de isotipo.',
      'Incorrecta: el déficit de ADA provoca acumulación de metabolitos tóxicos (dATP) que destruyen tempranamente precursores T, B y NK (SCID).',
    ],
  },

  // Tema 7: Activación de Linfocitos T (Abbas Cap. 09)
  {
    id: 'u1-t7-q1',
    topicId: 7,
    unitId: 'unidad-1',
    focus: 'Mecanismo inmunológico',
    prompt:
      'Un linfocito T CD4+ virgen reconoce un péptido específico presentado por HLA-DR en una célula epitelial tímica o periférica no profesional que carece de moléculas B7-1 (CD80) y B7-2 (CD86). Según el modelo de dos señales de Abbas Cap. 09, ¿cuál es la consecuencia funcional habitual sobre ese linfocito T?',
    options: [
      'Inducción de anergia clonal (falta de respuesta funcional prolongada) o apoptosis al recibir señal 1 sin señal 2 coestimuladora',
      'Diferenciación inmediata en linfocito Th17 productor de IL-17 tras activar directamente STAT3',
      'Expansión clonal acelerada mediada por síntesis autocrina masiva de IL-2 e incremento de CD25',
      'Conversión en linfocito T citotóxico CD8+ mediante cambio de correceptor en el ganglio linfático',
    ],
    correctIndex: 0,
    mechanismSummary:
      'La activación completa de un linfocito T virgen requiere la señal 1 (reconocimiento TCR–CMH/péptido) y la señal 2 coestimuladora (unión de CD28 en el linfocito T a B7-1/B7-2 en la célula dendrítica madura). Si recibe solo la señal 1 sin coestimulación, la célula entra en estado de anergia funcional o sufre apoptosis.',
    optionRationales: [
      'Correcta: la ausencia de coestimulación CD28–B7 frente a señal TCR induce anergia clonal, mecanismo clave de tolerancia periférica.',
      'Incorrecta: la diferenciación a Th17 requiere activación previa completa más el microambiente de TGF-β + IL-6/IL-23.',
      'Incorrecta: la producción robusta de IL-2 y la expresión del receptor de alta afinidad (CD25) dependen críticamente de la señal coestimuladora CD28.',
      'Incorrecta: un linfocito T CD4+ maduro no cambia de linaje hacia CD8+ en periferia.',
    ],
  },
  {
    id: 'u1-t7-q2',
    topicId: 7,
    unitId: 'unidad-1',
    focus: 'Caso clínico',
    prompt:
      'Un paciente con melanoma metastásico recibe tratamiento con ipilimumab (anticuerpo anti-CTLA-4). Semanas después logra regresión tumoral, pero desarrolla colitis autoinmune. Según Abbas Cap. 09, ¿cómo ejerce CTLA-4 su función fisiológica de freno inmunitario en los órganos linfoides secundarios?',
    options: [
      'Compite con CD28 con mayor afinidad por las moléculas B7-1/B7-2 de la APC e inhibe la activación temprana del linfocito T',
      'Se une directamente a la molécula Fas (CD95) de las células tumorales para bloquear la apoptosis',
      'Degrada el complejo CD3-ζ dentro del linfocito T mediante actividad proteolítica intrínseca',
      'Secuestra IL-2 libre en el plasma con una afinidad idéntica a la del receptor trimérico CD25/CD122/γc',
    ],
    correctIndex: 0,
    mechanismSummary:
      'CTLA-4 (CD152) se induce tras la activación T y también se expresa de forma constitutiva en las células Treg. Posee una afinidad 20 veces mayor que CD28 por los ligandos B7-1/B7-2, desplazando la coestimulación (y removiendo B7 por transendocitosis), frenando la activación de linfocitos T.',
    optionRationales: [
      'Correcta: CTLA-4 supera en afinidad a CD28 por B7-1/B7-2 y entrega señales inhibidoras que apagan la respuesta T naciente.',
      'Incorrecta: CTLA-4 no interactúa con Fas; la interacción con PD-L1/PD-L2 corresponde al receptor PD-1.',
      'Incorrecta: CTLA-4 carece de actividad proteolítica sobre CD3; recluta fosfatasas o bloquea el acceso de CD28 a B7.',
      'Incorrecta: la captura competitiva de IL-2 es un mecanismo de las células Treg vía CD25, no de la molécula CTLA-4.',
    ],
  },
  {
    id: 'u1-t7-q3',
    topicId: 7,
    unitId: 'unidad-1',
    focus: 'Mecanismo inmunológico',
    prompt:
      'Durante la activación del linfocito T en la sinapsis inmunológica, la fosfolipasa Cγ1 (PLCγ1) hidroliza PIP2 generando IP3 y DAG. El aumento sostenido de Ca²⁺ intracelular activa la fosfatasa calcineurina, blanco terapéutico de la ciclosporina y el tacrolimus. ¿Qué factor de transcripción desfosforila directamente la calcineurina para permitir su entrada al núcleo e inducir la transcripción de IL-2?',
    options: [
      'NFAT (Factor nuclear de linfocitos T activados)',
      'T-bet (Factor de transcripción maestro del linaje Th1)',
      'STAT6 (Transductor de señal activado por IL-4)',
      'BLIMP-1 (Regulador maestro de células plasmáticas)',
    ],
    correctIndex: 0,
    mechanismSummary:
      'Según Abbas Cap. 09, la señalización del TCR activa ZAP-70 y LAT, reclutando PLCγ1. El IP3 libera Ca²⁺ del retículo endoplásmico, lo que activa el complejo calmodulina-calcineurina; esta serina/treonina fosfatasa desfosforila al factor NFAT permitiendo su translocación nuclear para transcribir IL-2.',
    optionRationales: [
      'Correcta: la calcineurina desfosforila a NFAT en el citosol; al bloquearla, la ciclosporina y el tacrolimus impiden la expresión génica de IL-2.',
      'Incorrecta: T-bet se induce por señales de IFN-γ/STAT1 e IL-12/STAT4 durante la polarización Th1, no es desfosforilado por calcineurina.',
      'Incorrecta: STAT6 es fosforilado por cinasas JAK asociadas al receptor de IL-4/IL-13, no desfosforilado por calcineurina.',
      'Incorrecta: BLIMP-1 dirige la diferenciación terminal de linfocitos B en células plasmáticas secretoras de anticuerpos.',
    ],
  },
];
