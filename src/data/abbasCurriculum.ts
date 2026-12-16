import { Topic, Unit } from '../types/immunology';

export const ABBAS_UNITS: Unit[] = [
  {
    id: 'unidad-1',
    code: 'Unidad 1',
    title: 'Inmunología Básica',
    subtitle: 'Reconocimiento antigénico, inmunidad innata, complemento, inflamación, CMH y ontogenia linfocitaria.',
  },
  {
    id: 'unidad-2',
    code: 'Unidad 2',
    title: 'Inmunidad frente a Microorganismos',
    subtitle: 'Mecanismos efectores y evasión inmune frente a bacterias, virus y helmintos.',
    abbasRef: 'Abbas Cap. 16',
  },
  {
    id: 'unidad-3',
    code: 'Unidad 3',
    title: 'Inmunología Clínica y Laboratorio',
    subtitle: 'Hipersensibilidades, trasplante, inmunodeficiencias, tolerancia, autoinmunidad y pruebas diagnósticas.',
  },
];

export const ABBAS_TOPICS: Topic[] = [
  // UNIDAD 1
  {
    id: 1,
    unitId: 'unidad-1',
    title: 'Antígeno, Anticuerpos y Citocinas',
    abbasChapter: 'Abbas Cap. 05',
    summary: 'Estructura de inmunoglobulinas, isotipos, epítopos, haptenos y redes de señalización por citocinas.',
  },
  {
    id: 2,
    unitId: 'unidad-1',
    title: 'Inmunidad Innata',
    abbasChapter: 'Abbas Cap. 04',
    summary: 'Receptores de reconocimiento de patrones (TLR, NLR), células NK, neutrófilos y barreras epiteliales.',
  },
  {
    id: 3,
    unitId: 'unidad-1',
    title: 'Sistema del Complemento',
    abbasChapter: 'Abbas Cap. 04 y 13',
    summary: 'Vías clásica, alternativa y de las lectinas; opsonización, anafilotoxinas y complejo de ataque a membrana.',
  },
  {
    id: 4,
    unitId: 'unidad-1',
    title: 'Inflamación y Antiinflamatorios',
    abbasChapter: 'Abbas Cap. 04',
    summary: 'Cascada de adhesión leucocitaria, mediadores lipídicos, citocinas pirogénicas y blancos farmacológicos.',
  },
  {
    id: 5,
    unitId: 'unidad-1',
    title: 'Complejo Mayor de Histocompatibilidad - CMH',
    abbasChapter: 'Abbas Cap. 06',
    summary: 'Estructura y polimorfismo de HLA clase I y II, procesamiento endógeno, endocítico y presentación cruzada.',
  },
  {
    id: 6,
    unitId: 'unidad-1',
    title: 'Generalidades de Linfocitos, Ontogenia T y Ontogenia B',
    abbasChapter: 'Abbas Cap. 08',
    summary: 'Recombinación V(D)J, selección positiva y negativa tímica, y maduración de linfocitos B en médula ósea.',
  },
  {
    id: 7,
    unitId: 'unidad-1',
    title: 'Activación de Linfocitos T',
    abbasChapter: 'Abbas Cap. 09',
    summary: 'Señal 1 (TCR-CMH), señal 2 coestimuladora (CD28-B7), sinapsis inmunológica y diferenciación Th1/Th2/Th17.',
  },
  // UNIDAD 2
  {
    id: 8,
    unitId: 'unidad-2',
    title: 'Inmunidad frente a Bacterias',
    abbasChapter: 'Abbas Cap. 16',
    summary: 'Opsonización y fagocitosis frente a bacterias extracelulares; inmunidad Th1 e IFN-γ en bacterias intracelulares.',
  },
  {
    id: 9,
    unitId: 'unidad-2',
    title: 'Inmunidad frente a Virus',
    abbasChapter: 'Abbas Cap. 16',
    summary: 'Interferones de tipo I, linfocitos T citotóxicos CD8+, células NK y mecanismos virales de evasión del CMH-I.',
  },
  {
    id: 10,
    unitId: 'unidad-2',
    title: 'Inmunidad frente a Helmintos',
    abbasChapter: 'Abbas Cap. 16',
    summary: 'Respuesta Th2 (IL-4, IL-5, IL-13), síntesis de IgE, activación de eosinófilos y citotoxicidad dependiente de anticuerpos.',
  },
  // UNIDAD 3
  {
    id: 11,
    unitId: 'unidad-3',
    title: 'Hipersensibilidades I, II, III y IV',
    abbasChapter: 'Abbas Cap. 19',
    summary: 'Clasificación de Gell y Coombs: anafilaxia por IgE, citotoxicidad mediada por anticuerpos, inmunocomplejos y linfocitos T.',
  },
  {
    id: 12,
    unitId: 'unidad-3',
    title: 'Inmunología del Trasplante',
    abbasChapter: 'Abbas Cap. 17',
    summary: 'Alorreconocimiento directo e indirecto, rechazo hiperagudo, agudo y crónico, e inmunosupresores.',
  },
  {
    id: 13,
    unitId: 'unidad-3',
    title: 'Inmunodeficiencias Primarias y Secundarias',
    abbasChapter: 'Abbas Cap. 21',
    summary: 'Agammaglobulinemia de Bruton, SCID, síndrome de DiGeorge, enfermedad granulomatosa crónica y VIH/SIDA.',
  },
  {
    id: 14,
    unitId: 'unidad-3',
    title: 'Tolerancia y Autoinmunidad',
    abbasChapter: 'Abbas Cap. 15',
    summary: 'Tolerancia central (AIRE) y periférica (Treg, anergia, CTLA-4/PD-1), y ruptura en enfermedades autoinmunes.',
  },
  {
    id: 15,
    unitId: 'unidad-3',
    title: 'Técnicas Inmunológicas de Laboratorio - ELISA, Inmunofluorescencia, Aglutinación, Citometría de flujo',
    abbasChapter: 'Abbas Apéndice III',
    summary: 'Principios cuantitativos y cualitativos de ELISA sándwich/indirecto, IFI, aglutinación y citometría multiparamétrica.',
  },
];
