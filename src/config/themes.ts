import type { Theme, ThemeId, Preset } from '@/types/theme';
import { ClockIcon, PartyPopperIcon, SparklesIcon } from 'lucide-react';
import NavidadImg from '@/assets/Navidad.png';
import HalloweenImg from '@/assets/Halloween.png';
import NewYearImg from '@/assets/NewYear.png';
import DefaultBgImg from '@/assets/DefaultBg.png';
import ChileImg from '@/assets/Chile.jpg';

export const THEMES: Record<ThemeId, Theme> = {
  "new year": {
    id: "new year",
    label: "Año Nuevo",
    bgImage: NewYearImg,
    text: "text-white",
    cardBg: "bg-black/60 backdrop-blur-sm",
    cardBorder: "border-white/30",
    accent: "bg-white text-black",
    title: "🎉 Año Nuevo 🎊",
    icon: ClockIcon
  },
  default: {
    id: "default",
    label: "Cuenta regresiva",
    bgImage: DefaultBgImg,
    text: "text-white",
    cardBg: "bg-gray-800/70 backdrop-blur-sm",
    cardBorder: "border-white/30",
    accent: "bg-white text-black",
    title: "¿Cuánto falta?",
    icon: ClockIcon
  },
  christmas: {
    id: "christmas",
    label: "Navidad",
    bgImage: NavidadImg,
    text: "text-white",
    cardBg: "bg-red-900/70 backdrop-blur-sm",
    cardBorder: "border-yellow-500",
    accent: "bg-yellow-500 text-red-950",
    title: "🎄 Navidad 🎅",
    icon: SparklesIcon
  },
  halloween: {
    id: "halloween",
    label: "Halloween",
    bgImage: HalloweenImg,
    text: "text-orange-50",
    cardBg: "bg-black/70 backdrop-blur-sm",
    cardBorder: "border-orange-500",
    accent: "bg-orange-500 text-black",
    title: "🎃 Halloween 👻",
    icon: PartyPopperIcon
  },
  chile: {
    id: "chile",
    label: "Fiestas Patrias",
    bgImage: ChileImg,
    text: "text-white",
    cardBg: "bg-blue-900/70 backdrop-blur-sm",
    cardBorder: "border-red-600",
    accent: "bg-red-600 text-white",
    numberColor: "text-white",
    title: "🇨🇱 Fiestas Patrias 🍷",
    icon: PartyPopperIcon
  }
};

export const getPresets = (): Preset[] => {
  const now = new Date();
  const year = now.getFullYear();
  
  // Helper para obtener la fecha correcta (este año o próximo)
  const getNextOccurrence = (month: number, day: number): string => {
    const date = new Date(year, month - 1, day, 0, 0, 0, 0);
    // Si la fecha ya pasó este año, usar el próximo año
    if (date < now) {
      return `${year + 1}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    }
    return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };
  
  return [
    { label: "Navidad", date: getNextOccurrence(12, 25), theme: "christmas" },
    { label: "Año Nuevo", date: getNextOccurrence(1, 1), theme: "new year" },
    { label: "Fiestas Patrias", date: getNextOccurrence(9, 18), theme: "chile" },
    { label: "Halloween", date: getNextOccurrence(10, 31), theme: "halloween" },
  ];
};
