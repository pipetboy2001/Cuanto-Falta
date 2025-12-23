import { useState } from 'react';
import { getPresets, THEMES } from '@/config/themes';
import { BackgroundImage } from '@/components/BackgroundImage';
import { CountdownHeader } from '@/components/CountdownHeader';
import { CountdownDisplay } from '@/components/CountdownDisplay';
import { ControlPanel } from '@/components/ControlPanel';
import { useCountdown, useThemeDetection } from '@/hooks/useCountdown';
import type { Preset } from '@/types/theme';

export default function App() {
  const presets = getPresets();
  const [targetDate, setTargetDate] = useState(new Date(presets[0].date + "T00:00:00"));
  const [calendarOpen, setCalendarOpen] = useState(false);

  const timeLeft = useCountdown(targetDate);
  const { themeId, setThemeId, isCustomDate, setIsCustomDate } = useThemeDetection(targetDate);

  const theme = THEMES[themeId];

  const handlePresetSelect = (preset: Preset) => {
    setTargetDate(new Date(preset.date + "T00:00:00"));
    setThemeId(preset.theme);
    setIsCustomDate(false);
  };

  const handleDateChange = (date: Date | undefined) => {
    if (date) {
      const selectedDate = new Date(date);
      selectedDate.setHours(0, 0, 0, 0);
      setTargetDate(selectedDate);
      setCalendarOpen(false);
    }
  };

  return (
    <div className="relative h-screen w-screen flex flex-col overflow-hidden">
      
      {/* Imagen de fondo que cubre toda la pantalla */}
      <BackgroundImage theme={theme} themeId={themeId} />

      {/* --- ZONA HERO (CONTENIDO PRINCIPAL) --- */}
      <main className="grow flex flex-col items-center justify-center p-4 pb-40 relative z-10">
        
        {/* Título con animación */}
        <CountdownHeader 
          themeId={themeId} 
          theme={theme} 
          isCustomDate={isCustomDate} 
        />

        {/* El Contador */}
        <CountdownDisplay timeLeft={timeLeft} theme={theme} />
      </main>

      {/* --- BARRA DE CONTROL FLOTANTE --- */}
      <ControlPanel
        presets={presets}
        targetDate={targetDate}
        calendarOpen={calendarOpen}
        onPresetSelect={handlePresetSelect}
        onDateChange={handleDateChange}
        onCalendarOpenChange={setCalendarOpen}
      />

    </div>
  );
}
