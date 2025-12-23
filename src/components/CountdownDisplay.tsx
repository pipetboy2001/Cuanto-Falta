import { FlipUnit } from './FlipUnit';
import type { Theme, TimeLeft } from '@/types/theme';

interface CountdownDisplayProps {
  timeLeft: TimeLeft;
  theme: Theme;
}

export function CountdownDisplay({ timeLeft, theme }: CountdownDisplayProps) {
  return (
    <div className="flex gap-3 sm:gap-4 md:gap-8 justify-center z-10">
      <FlipUnit value={timeLeft.days} label="Días" themeStyles={theme} />
      <FlipUnit value={timeLeft.hours} label="Hrs" themeStyles={theme} />
      <FlipUnit value={timeLeft.minutes} label="Min" themeStyles={theme} />
      <FlipUnit value={timeLeft.seconds} label="Seg" themeStyles={theme} />
    </div>
  );
}
