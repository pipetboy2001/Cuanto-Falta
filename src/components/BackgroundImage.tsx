import { motion } from 'framer-motion';
import type { Theme } from '@/types/theme';

interface BackgroundImageProps {
  theme: Theme;
  themeId: string;
}

export function BackgroundImage({ theme, themeId }: BackgroundImageProps) {
  return (
    <div className="fixed inset-0 w-screen h-screen">
      <motion.img 
        key={themeId}
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        src={theme.bgImage} 
        alt={theme.title}
        className="w-full h-full object-cover"
      />
      {/* Overlay oscuro para mejor legibilidad */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>
    </div>
  );
}
