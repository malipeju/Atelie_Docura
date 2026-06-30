import { 
  UserCheck, 
  ChefHat, 
  Leaf, 
  Clock, 
  Users, 
  Sparkles,
  UtensilsCrossed,
  FileText,
  type LucideIcon 
} from 'lucide-react'

export interface Differential {
  id: string
  icon: LucideIcon
  title: string
  description: string
}

export const differentials: Differential[] = [
  {
    id: 'atendimento',
    icon: UserCheck,
    title: 'Atendimento Personalizado',
    description: 'Cada evento é único. Oferecemos consultoria exclusiva para entender suas necessidades e criar uma experiência sob medida.',
  },
  {
    id: 'chefs',
    icon: ChefHat,
    title: 'Chefs Especializados',
    description: 'Nossa equipe é formada por chefs renomados com experiência em gastronomia premium e alta cozinha internacional.',
  },
  {
    id: 'ingredientes',
    icon: Leaf,
    title: 'Ingredientes Selecionados',
    description: 'Selecionamos os melhores ingredientes, frescos e sazonais, para garantir sabor e qualidade em cada prato servido.',
  },
  {
    id: 'pontualidade',
    icon: Clock,
    title: 'Pontualidade',
    description: 'Compromisso absoluto com os horários. Sua celebração começa no minuto marcado, sem imprevistos ou atrasos.',
  },
  {
    id: 'equipe',
    icon: Users,
    title: 'Equipe Treinada',
    description: 'Profissionais capacitados e uniformizados que oferecem um serviço discreto, elegante e impecável durante todo o evento.',
  },
  {
    id: 'decoracao',
    icon: Sparkles,
    title: 'Decoração Exclusiva',
    description: 'Cenografia personalizada que transforma qualquer espaço em um ambiente sofisticado e memorável.',
  },
  {
    id: 'gastronomia',
    icon: UtensilsCrossed,
    title: 'Experiência Gastronômica',
    description: 'Menu elaborado para proporcionar uma jornada de sabores que encanta e surpreende os convidados.',
  },
  {
    id: 'menus',
    icon: FileText,
    title: 'Menus Personalizados',
    description: 'Cardápios criados especialmente para você, com opções que atendem a todos os gostos e restrições alimentares.',
  },
]
