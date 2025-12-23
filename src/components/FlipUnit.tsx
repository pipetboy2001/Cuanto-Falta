import { motion, AnimatePresence } from 'framer-motion';
import type { Theme } from '@/types/theme';

interface FlipUnitProps {
  value: number;
  label: string;
  themeStyles: Theme;
}

export function FlipUnit({ value, label, themeStyles }: FlipUnitProps) {
  const formattedValue = String(value).padStart(2, '0');
  const numberColor = themeStyles.numberColor || themeStyles.text;
  
  // Ajustar ancho según cantidad de dígitos
  const digits = formattedValue.length;
  const widthClass = digits >= 3 
    ? "w-20 sm:w-28 md:w-36" 
    : "w-16 sm:w-24 md:w-32";

  return (
    <div className="flex flex-col items-center gap-2 md:gap-4 group">
      <div className={`
        relative ${widthClass} h-24 sm:h-36 md:h-44 
        rounded-xl shadow-2xl overflow-hidden flex items-center justify-center 
        border-b-[6px] transition-colors duration-500 ease-in-out
        ${themeStyles.cardBg} ${themeStyles.cardBorder}
      `}>
        
        {/* Brillo superior "plástico" */}
        <div className="absolute top-0 w-full h-1/2 bg-white/10 pointer-events-none z-20 border-b border-black/10"></div>
        
        {/* Número Animado */}
        <AnimatePresence mode='popLayout'>
          <motion.span
            key={formattedValue}
            initial={{ y: "100%", rotateX: -90, opacity: 0 }}
            animate={{ y: "0%", rotateX: 0, opacity: 1 }}
            exit={{ y: "-100%", rotateX: 90, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 18 }}
            className={`${digits >= 3 ? 'text-4xl sm:text-6xl md:text-7xl' : 'text-5xl sm:text-7xl md:text-8xl'} font-mono font-black z-10 block ${numberColor}`}
            style={{ textShadow: '0 2px 10px rgba(0,0,0,0.2)' }}
          >
            {formattedValue}
          </motion.span>
        </AnimatePresence>

        {/* Línea divisoria mecánica central */}
        <div className="absolute w-full h-px bg-black/20 top-1/2 z-30 shadow-sm transform -translate-y-1/2"></div>
        
        {/* Muescas laterales estilo aeropuerto (decorativo) */}
        <div className="absolute top-1/2 -left-1 w-2 h-4 bg-black/20 rounded-r-full transform -translate-y-1/2 z-30"></div>
        <div className="absolute top-1/2 -right-1 w-2 h-4 bg-black/20 rounded-l-full transform -translate-y-1/2 z-30"></div>
      </div>

      <span className={`text-[10px] sm:text-xs md:text-sm font-bold uppercase tracking-[0.2em] opacity-70 ${themeStyles.text}`}>
        {label}
      </span>
    </div>
  );
}
