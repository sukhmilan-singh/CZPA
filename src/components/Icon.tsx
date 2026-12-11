import React from 'react';
import {
  Calculator,
  BookOpen,
  Target,
  User,
  Sliders,
  PlusSquare,
  Plus,
  Flag,
  Shield,
  Award,
  ArrowLeft,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Settings,
  Trash2,
  RotateCcw,
  Zap,
  Terminal,
  Cpu,
  FlaskConical,
  HelpCircle,
  Code2,
  Timer,
  CheckSquare,
  ClipboardList,
  Star,
  Undo2,
  Download,
  Upload,
  GraduationCap,
  ShieldCheck,
  Check,
  X,
  Pencil,
  AlertTriangle,
  FileSpreadsheet,
  Info,
  History,
  Save,
  ExternalLink,
  Link2,
  LucideIcon,
} from 'lucide-react';

const ICON_MAP: Record<string, LucideIcon> = {
  calculate: Calculator,
  menu_book: BookOpen,
  track_changes: Target,
  person: User,
  tune: Sliders,
  add_box: PlusSquare,
  add: Plus,
  flag: Flag,
  shield_person: Shield,
  military_tech: Award,
  arrow_back: ArrowLeft,
  arrow_drop_down: ChevronDown,
  chevron_left: ChevronLeft,
  chevron_right: ChevronRight,
  settings: Settings,
  delete: Trash2,
  restart_alt: RotateCcw,
  bolt: Zap,
  terminal: Terminal,
  functions: Calculator,
  memory: Cpu,
  science: FlaskConical,
  quiz: HelpCircle,
  code: Code2,
  timer: Timer,
  fact_check: CheckSquare,
  assignment: ClipboardList,
  stars: Star,
  undo: Undo2,
  download: Download,
  upload: Upload,
  school: GraduationCap,
  verified_user: ShieldCheck,
  security: Shield,
  check: Check,
  close: X,
  edit: Pencil,
  warning: AlertTriangle,
  spreadsheet: FileSpreadsheet,
  info: Info,
  history: History,
  save: Save,
  open_in_new: ExternalLink,
  link: Link2,
};

interface IconProps {
  name: string;
  className?: string;
  size?: number;
  strokeWidth?: number;
  style?: React.CSSProperties;
}

export const Icon: React.FC<IconProps> = ({ name, className = '', size = 16, strokeWidth, style }) => {
  const Component = ICON_MAP[name] || HelpCircle;
  return <Component className={`inline-block shrink-0 ${className}`} size={size} strokeWidth={strokeWidth} style={style} />;
};

export default Icon;
