import { 
  Heart, 
  Cake, 
  Building2, 
  GraduationCap, 
  Users,
  type LucideIcon 
} from 'lucide-react'
import { images } from '../config/images'

export interface EventType {
  id: string
  title: string
  description: string
  icon: LucideIcon
  image: string
}

export const events: EventType[] = [
  {
    id: 'casamentos',
    title: 'Casamentos',
    description: 'Celebrações inesquecíveis com gastronomia refinada e cenografia exclusiva para o dia mais especial das suas vidas.',
    icon: Heart,
    image: images.events.casamentos,
  },
  {
    id: 'aniversarios',
    title: 'Aniversários',
    description: 'Festas personalizadas que celebram cada ano com elegância, sabor e momentos que ficam para sempre na memória.',
    icon: Cake,
    image: images.events.aniversarios,
  },
  {
    id: 'corporativos',
    title: 'Eventos Corporativos',
    description: 'Confraternizações, lançamentos e convenções com padrão premium que refletem a excelência da sua marca.',
    icon: Building2,
    image: images.events.corporativos,
  },
  {
    id: 'formaturas',
    title: 'Formaturas',
    description: 'Comemorações memoráveis para celebrar conquistas acadêmicas com requinte e sofisticação.',
    icon: GraduationCap,
    image: images.events.formaturas,
  },
  {
    id: 'sociais',
    title: 'Eventos Sociais',
    description: 'Encontros especiais, jantares intimistas e celebrações que unem pessoas queridas em atmosféras únicas.',
    icon: Users,
    image: images.events.sociais,
  },
]
