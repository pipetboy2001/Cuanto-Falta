import { Button } from '@/components/ui/button';
import { ButtonGroup } from '@/components/ui/button-group';
import { Calendar } from '@/components/ui/calendar';
import { Calendar as CalendarIcon } from 'lucide-react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import type { Preset } from '@/types/theme';

interface ControlPanelProps {
  presets: Preset[];
  targetDate: Date;
  calendarOpen: boolean;
  onPresetSelect: (preset: Preset) => void;
  onDateChange: (date: Date | undefined) => void;
  onCalendarOpenChange: (open: boolean) => void;
}

export function ControlPanel({
  presets,
  targetDate,
  calendarOpen,
  onPresetSelect,
  onDateChange,
  onCalendarOpenChange,
}: ControlPanelProps) {
  const formatDateDisplay = (date: Date) => {
    return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  const getPresetIcon = (theme: string) => {
    switch (theme) {
      case 'christmas': return "🎄";
      case 'halloween': return "🎃";
      case 'chile': return "🇨🇱";
      case 'new year': return "🎉";
      default: return "📅";
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 px-2 pb-2 flex justify-center z-50 pointer-events-none">
      <div className="
        pointer-events-auto
        bg-black/60 backdrop-blur-xl border border-white/10 
        p-2 rounded-xl shadow-xl 
        flex flex-col md:flex-row items-center gap-2 
        w-full max-w-md md:max-w-fit transition-all duration-300
      ">
        
        {/* ButtonGroup de Eventos */}
        <ButtonGroup className="w-full md:w-auto flex flex-col md:flex-row gap-2 md:gap-0">
          {presets.map((preset) => (
            <Button
              key={preset.label}
              onClick={() => onPresetSelect(preset)}
              variant={targetDate.toDateString() === new Date(preset.date + "T00:00:00").toDateString() ? "default" : "ghost"}
              className={`w-full md:w-auto whitespace-nowrap transition-all duration-300 flex items-center gap-2 px-4 py-2 text-base md:text-sm rounded-lg
                ${targetDate.toDateString() === new Date(preset.date + "T00:00:00").toDateString()
                  ? "bg-white text-black hover:bg-white/90" 
                  : "text-white/70 hover:bg-white/10 hover:text-white"}
              `}
            >
              {getPresetIcon(preset.theme)}
              {preset.label}
            </Button>
          ))}
        </ButtonGroup>

        {/* Popover con Calendar */}
        <Popover open={calendarOpen} onOpenChange={onCalendarOpenChange}>
          <PopoverTrigger asChild>
            <Button 
              variant="ghost"
              className="w-full md:w-auto bg-white/10 hover:bg-white/20 border border-white/10 text-white/90 flex items-center justify-center gap-2 px-4 py-2 text-base md:text-sm rounded-lg"
            >
              <CalendarIcon className="h-4 w-4" />
              <span>{formatDateDisplay(targetDate)}</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="center">
            <Calendar
              mode="single"
              selected={targetDate}
              onSelect={onDateChange}
              disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
            />
          </PopoverContent>
        </Popover>

      </div>
    </div>
  );
}
