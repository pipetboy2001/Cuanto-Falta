import { motion } from 'framer-motion';
import type { Theme, ThemeId } from '@/types/theme';
import { THEMES } from '@/config/themes';

interface CountdownHeaderProps {
  themeId: ThemeId;
  theme: Theme;
  isCustomDate: boolean;
}

export function CountdownHeader({ themeId, theme, isCustomDate }: CountdownHeaderProps) {
  return (
    <motion.div
      key={themeId}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="text-center mb-12 relative z-10"
    >
      <h1 className={`text-4xl md:text-7xl font-black uppercase tracking-tighter drop-shadow-2xl mb-2 ${theme.text}`}>
        {isCustomDate ? "¿CUÁNTO FALTA?" : THEMES[themeId]?.title || "¿Cuánto Falta?"}
      </h1>
      <p className={`text-sm md:text-lg opacity-80 font-medium ${theme.text} drop-shadow-lg`}>
        Tiempo restante para el evento
      </p>
    </motion.div>
  );
}
