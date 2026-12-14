import {
  Baby,
  BookOpen,
  Brain,
  ClipboardList,
  Compass,
  FileText,
  Gavel,
  HeartHandshake,
  Scale,
  SearchCheck,
  Smile,
  Sprout,
  User,
  Users,
  Video,
} from 'lucide-react'

// Solo se importan los íconos usados en src/data/site.js (el bundle queda liviano).
const icons = {
  Baby,
  BookOpen,
  Brain,
  ClipboardList,
  Compass,
  FileText,
  Gavel,
  HeartHandshake,
  Scale,
  SearchCheck,
  Smile,
  Sprout,
  User,
  Users,
  Video,
}

export default function Icon({ name, ...props }) {
  const Component = icons[name] ?? FileText
  return <Component aria-hidden="true" strokeWidth={1.75} {...props} />
}
