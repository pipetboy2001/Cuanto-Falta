import { useState, useEffect } from 'react';
import type { TimeLeft, ThemeId } from '@/types/theme';

export function useCountdown(targetDate: Date) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ 
    days: 0, 
    hours: 0, 
    minutes: 0, 
    seconds: 0 
  });

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();
      const diff = (targetDate.getTime() - now.getTime()) / 1000;
      
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      } else {
        setTimeLeft({
          days: Math.floor(diff / (3600 * 24)),
          hours: Math.floor((diff % (3600 * 24)) / 3600),
          minutes: Math.floor((diff % 3600) / 60),
          seconds: Math.floor(diff % 60),
        });
      }
    };
    
    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return timeLeft;
}

export function useThemeDetection(selectedDate: Date) {
  const [themeId, setThemeId] = useState<ThemeId>("christmas");
  const [isCustomDate, setIsCustomDate] = useState(false);

  const detectTheme = (date: Date): { theme: ThemeId; isCustom: boolean } => {
    const month = date.getMonth();
    const day = date.getDate();

    // Navidad (25 Dic)
    if (month === 11 && day === 25) {
      return { theme: "christmas", isCustom: false };
    }
    // Halloween (31 Oct)
    else if (month === 9 && day === 31) {
      return { theme: "halloween", isCustom: false };
    }
    // Fiestas Patrias Chile (18 Sep)
    else if (month === 8 && day === 18) {
      return { theme: "chile", isCustom: false };
    }
    // Año nuevo (1 Ene)
    else if (month === 0 && day === 1) {
      return { theme: "new year", isCustom: false };
    }
    // Cualquier otra fecha
    else {
      return { theme: "default", isCustom: true };
    }
  };

  useEffect(() => {
    const { theme, isCustom } = detectTheme(selectedDate);
    setThemeId(theme);
    setIsCustomDate(isCustom);
  }, [selectedDate]);

  return { themeId, setThemeId, isCustomDate, setIsCustomDate };
}
