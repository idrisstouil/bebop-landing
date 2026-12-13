import {
  Bell, CalendarClock, CalendarDays, Camera, ChartColumn, ClipboardPaste, Clock, FilePenLine, FolderOpen, Hand,
  HandCoins, HardHat, Inbox, Info, Leaf, ListChecks, Lock, MapPin, MessageSquare, MessageSquareText,
  MessagesSquare, Mic, Monitor, Percent, Phone, QrCode, Receipt, Route, ScanEye, Send, Shield, ShieldCheck,
  Signature, Sparkles, Megaphone, Search, Globe, Filter, CircleCheck, SquareKanban, Star, Sun, Tags, UserCheck, UserRound, Users, WifiOff, Wrench, Zap,
  type LucideIcon, type LucideProps,
} from "lucide-react";
import type { IconName } from "@content/types";

const icones: Record<IconName | "route", LucideIcon> = {
  "square-kanban": SquareKanban, mic: Mic, "scan-eye": ScanEye, star: Star, sparkles: Sparkles, route: Route,
  "messages-square": MessagesSquare, "file-pen-line": FilePenLine, "shield-check": ShieldCheck,
  "message-square": MessageSquare, inbox: Inbox, "list-checks": ListChecks, phone: Phone,
  "folder-open": FolderOpen, zap: Zap, percent: Percent, send: Send, clock: Clock, wrench: Wrench,
  "qr-code": QrCode, bell: Bell, sun: Sun, hand: Hand, "wifi-off": WifiOff, monitor: Monitor, lock: Lock,
  "user-check": UserCheck, users: Users, shield: Shield, leaf: Leaf, "message-square-text": MessageSquareText,
  "hard-hat": HardHat, receipt: Receipt, "hand-coins": HandCoins, "user-round": UserRound, "map-pin": MapPin,
  info: Info, "calendar-days": CalendarDays, signature: Signature, camera: Camera,
  "clipboard-paste": ClipboardPaste, tags: Tags, "chart-column": ChartColumn, "calendar-clock": CalendarClock,
  megaphone: Megaphone, search: Search, globe: Globe, filter: Filter, "circle-check": CircleCheck,
};

/** Icône Lucide décorative, désignée par son nom de content/. */
export function Icon({ name, ...props }: { name: IconName | "route"; } & LucideProps) {
  const Composant = icones[name];
  return <Composant aria-hidden focusable={false} {...props} />;
}
