import {
  HeartPulse,
  Baby,
  Sparkles,
  Bone,
  Brain,
  Eye,
  Ear,
  Smile,
  Apple,
  Activity,
  Droplets,
  Wind,
  Dumbbell,
  Flower2,
  Syringe,
  Pill,
  Microscope,
  Scan,
  Hand,
  Footprints,
  Stethoscope,
} from 'lucide-react-native';

// Cada item: palavras-chave (sem acento, minúsculas) + ícone.
// Para incluir uma nova especialidade, basta adicionar uma linha aqui.
const ICONES = [
  { chaves: ['cardio'], Icon: HeartPulse },
  { chaves: ['pedia'], Icon: Baby },
  { chaves: ['derma'], Icon: Sparkles },
  { chaves: ['ortop', 'traumat'], Icon: Bone },
  { chaves: ['psico', 'psiqui'], Icon: Brain },
  { chaves: ['neuro'], Icon: Activity },
  { chaves: ['oftalm'], Icon: Eye },
  { chaves: ['otorrino'], Icon: Ear },
  { chaves: ['odonto', 'dentist'], Icon: Smile },
  { chaves: ['nutri'], Icon: Apple },
  { chaves: ['gineco', 'obstet'], Icon: Flower2 },
  { chaves: ['urolog', 'nefro'], Icon: Droplets },
  { chaves: ['pneumo'], Icon: Wind },
  { chaves: ['fisio', 'reabilit'], Icon: Dumbbell },
  { chaves: ['endocrin'], Icon: Syringe },
  { chaves: ['gastro'], Icon: Pill },
  { chaves: ['hemato', 'patolog', 'laborat'], Icon: Microscope },
  { chaves: ['radio', 'imagem'], Icon: Scan },
  { chaves: ['reumato'], Icon: Hand },
  { chaves: ['podolog'], Icon: Footprints },
  { chaves: ['clinic', 'geral', 'generalista'], Icon: Stethoscope },
];

const normalizar = (texto = '') =>
  texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

// devolve o componente do ícone ou null se a especialidade não estiver na lista
export function obterIconeEspecialidade(nome) {
  const alvo = normalizar(nome);
  const item = ICONES.find(({ chaves }) => chaves.some((c) => alvo.includes(c)));

  return item ? item.Icon : null;
}