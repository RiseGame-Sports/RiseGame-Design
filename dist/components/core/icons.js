// The icons the design system ships, keyed by Lucide slug. Each one is a named
// import, so bundlers keep only these glyphs and nothing loads from the network.
// Apps add their own glyphs with registerIcons.
import { ArrowRight, Bell, CalendarDays, CalendarPlus, ChartNoAxesColumn, Check, ChevronDown, ChevronLeft, ChevronRight, ClipboardList, Clock, Copy, Download, Dumbbell, Ellipsis, FileChartColumn, FileText, Gauge, Info, KeyRound, LayoutDashboard, LayoutGrid, Link, Mail, MapPin, Pencil, Phone, Plus, Rocket, Search, Settings, Shield, Timer, Trash2, TrendingUp, Upload, UserPlus, UserRound, Users, X } from 'lucide-react';
export const ICONS = {
  'arrow-right': ArrowRight,
  bell: Bell,
  'calendar-days': CalendarDays,
  'calendar-plus': CalendarPlus,
  'chart-no-axes-column': ChartNoAxesColumn,
  check: Check,
  'chevron-down': ChevronDown,
  'chevron-left': ChevronLeft,
  'chevron-right': ChevronRight,
  'clipboard-list': ClipboardList,
  clock: Clock,
  copy: Copy,
  download: Download,
  dumbbell: Dumbbell,
  ellipsis: Ellipsis,
  'file-chart-column': FileChartColumn,
  'file-text': FileText,
  gauge: Gauge,
  info: Info,
  'key-round': KeyRound,
  'layout-dashboard': LayoutDashboard,
  'layout-grid': LayoutGrid,
  link: Link,
  mail: Mail,
  'map-pin': MapPin,
  pencil: Pencil,
  phone: Phone,
  plus: Plus,
  rocket: Rocket,
  search: Search,
  settings: Settings,
  shield: Shield,
  timer: Timer,
  'trash-2': Trash2,
  'trending-up': TrendingUp,
  upload: Upload,
  'user-plus': UserPlus,
  'user-round': UserRound,
  users: Users,
  x: X
};

// Adds or replaces icons by slug, for glyphs an app needs that the system does
// not ship. Call it once at startup, before the first render that uses them.
export function registerIcons(map) {
  Object.assign(ICONS, map);
}
