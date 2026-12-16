import {
  ChartSpline,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  CircleAlert,
  CircleX,
  Clock,
  Eye,
  ArrowUpRight,
  FileText,
  Flame,
  Mail,
  MessageSquare,
  NotebookText,
  Pencil,
  Plus,
  Search,
  UserRoundPen,
  UsersRound,
  X,
} from "lucide-react";

/* One name per meaning. Import from here, so an icon means the same thing on
   every screen and can be swapped in one place. */

export const signalIcons = {
  authors: UserRoundPen,
  reviewers: UsersRound,
  editors: NotebookText,
  submission: FileText,
  citations: ChartSpline,
  multiple: Flame,
} as const;

export const changeIcons = {
  added: Pencil,
  removed: CircleX,
} as const;

export const interfaceIcons = {
  alert: CircleAlert,
  back: ChevronLeft,
  check: Check,
  close: X,
  collapse: ChevronUp,
  email: Mail,
  expand: ChevronDown,
  external: ArrowUpRight,
  note: MessageSquare,
  plus: Plus,
  screener: Eye,
  search: Search,
  time: Clock,
} as const;
