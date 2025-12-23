import './App.css'
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, PartyPopper, Sparkles } from 'lucide-react';
import { Button } from './components/ui/button';

// --- 1. CONFIGURACIÓN DE ESTILOS Y TEMAS ---
const THEMES = {
  default: {
    id: "default",
    label: "Estándar",
    bg: "bg-zinc-950",
    text: "text-zinc-100",
    cardBg: "bg-zinc-900",
    cardBorder: "border-zinc-800",
    accent: "bg-white text-black",
    title: "¿Cuánto Falta?",
    icon: Clock
  },
  christmas: {
    id: "christmas",
    label: "Navidad",
    // Gradiente rico de rojo a verde oscuro
    bg: "bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-900 via-red-950 to-green-950",
    text: "text-red-50",
    cardBg: "bg-red-800",
    cardBorder: "border-yellow-500", // Toque dorado
    accent: "bg-yellow-500 text-red-950",
    title: "🎄 Navidad 🎅",
    icon: Sparkles
  },
  halloween: {
    id: "halloween",
    label: "Halloween",
    // Gradiente misterioso morado/naranja
    bg: "bg-[conic-gradient(at_bottom_left,_var(--tw-gradient-stops))] from-orange-900 via-purple-950 to-black",
    text: "text-orange-50",
    cardBg: "bg-zinc-950",
    cardBorder: "border-orange-500",
    accent: "bg-orange-500 text-black",
    title: "🎃 Halloween 👻",
    icon: PartyPopper
  },
  chile: {
    id: "chile",
    label: "Fiestas Patrias",
    // Gradiente vertical patriótico
    bg: "bg-gradient-to-b from-blue-900 via-white/10 to-red-900",
    text: "text-white",
    cardBg: "bg-white",
    cardBorder: "border-blue-800",
    accent: "bg-red-600 text-white",
    numberColor: "text-blue-900", // Números azules sobre blanco
    title: "🇨🇱 Fiestas Patrias 🍷",
    icon: PartyPopper
  }
};

// Fechas predefinidas (Ajustadas dinámicamente al año actual/siguiente)
const getPresets = () => {
  const year = new Date().getFullYear();
  return [
    { label: "Navidad", date: `${year}-12-25`, theme: "christmas" },
    { label: "Año Nuevo", date: `${year + 1}-01-01`, theme: "default" },
    { label: "Fiestas Patrias", date: `${year}-09-18`, theme: "chile" },
    { label: "Halloween", date: `${year}-10-31`, theme: "halloween" },
  ];
};

// --- 2. COMPONENTE FLIP UNIT (CARTA MECÁNICA) ---
const FlipUnit = ({ value, label, themeStyles }: { value: number; label: string; themeStyles: typeof THEMES.default }) => {
  const formattedValue = String(value).padStart(2, '0');
  const numberColor = themeStyles.numberColor || themeStyles.text;

  return (
    <div className="flex flex-col items-center gap-2 md:gap-4 group">
      <div className={`
        relative w-16 h-24 sm:w-24 sm:h-36 md:w-32 md:h-44 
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
            className={`text-5xl sm:text-7xl md:text-8xl font-mono font-black z-10 block ${numberColor}`}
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
};

// --- 3. APLICACIÓN PRINCIPAL ---
export function CountdownApp() {
  const presets = getPresets();
  const [targetDate, setTargetDate] = useState(new Date(presets[0].date + "T00:00:00"));
  const [currentThemeId, setCurrentThemeId] = useState<keyof typeof THEMES>("christmas");
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  const theme = THEMES[currentThemeId];

  // Lógica del contador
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

  const handlePresetSelect = (preset: { label: string; date: string; theme: keyof typeof THEMES }) => {
    setTargetDate(new Date(preset.date + "T00:00:00"));
    setCurrentThemeId(preset.theme);
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value) {
      const selectedDate = new Date(e.target.value + "T00:00:00");
      setTargetDate(selectedDate);
      
      // Lógica inteligente: Detectar día y mes para cambiar el tema automáticamente
      const month = selectedDate.getMonth(); // 0 = Enero, 11 = Diciembre
      const day = selectedDate.getDate();

      // Navidad (25 Dic)
      if (month === 11 && day === 25) {
        setCurrentThemeId("christmas");
      }
      // Halloween (31 Oct)
      else if (month === 9 && day === 31) {
        setCurrentThemeId("halloween");
      }
      // Fiestas Patrias Chile (18 Sep)
      else if (month === 8 && day === 18) {
        setCurrentThemeId("chile");
      }
      // Año nuevo (1 Ene) - Usamos tema estándar por ahora
      else if (month === 0 && day === 1) {
        setCurrentThemeId("default");
      }
      // Cualquier otra fecha
      else {
        setCurrentThemeId("default");
      }
    }
  };

  // Formato de fecha para mostrar en el botón
  const formatDateDisplay = (date: Date) => {
    return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  return (
    <div className={`relative min-h-screen w-full flex flex-col overflow-hidden transition-colors duration-1000 ease-in-out ${theme.bg}`}>
      
      {/* --- ZONA HERO (CONTENIDO PRINCIPAL) --- */}
      <main className="grow flex flex-col items-center justify-center p-4 pb-40">
        
        {/* Título con animación */}
        <motion.div
          key={currentThemeId}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 relative z-10"
        >
          <h1 className={`text-4xl md:text-7xl font-black uppercase tracking-tighter drop-shadow-2xl mb-2 ${theme.text}`}>
            {THEMES[currentThemeId]?.title || "¿Cuánto Falta?"}
          </h1>
          <p className={`text-sm md:text-lg opacity-80 font-medium ${theme.text}`}>
            Tiempo restante para el evento
          </p>
        </motion.div>

        {/* El Contador */}
        <div className="flex gap-3 sm:gap-4 md:gap-8 justify-center z-10">
          <FlipUnit value={timeLeft.days} label="Días" themeStyles={theme} />
          <FlipUnit value={timeLeft.hours} label="Hrs" themeStyles={theme} />
          <FlipUnit value={timeLeft.minutes} label="Min" themeStyles={theme} />
          <FlipUnit value={timeLeft.seconds} label="Seg" themeStyles={theme} />
        </div>

        {/* Decoración de fondo sutil (Opcional) */}
        <div className="absolute inset-0 pointer-events-none opacity-20 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] mix-blend-overlay"></div>
      </main>

      {/* --- BARRA DE CONTROL FLOTANTE (GLASSMORPHISM) --- */}
      <div className="fixed bottom-0 left-0 right-0 p-6 flex justify-center z-50 pointer-events-none">
        <div className="
          pointer-events-auto
          bg-black/30 backdrop-blur-xl border border-white/10 
          p-2 rounded-2xl shadow-2xl 
          flex flex-col md:flex-row items-center gap-4 
          max-w-[95vw] md:max-w-fit transition-all duration-300
        ">
          
          {/* Scroll Horizontal de Eventos */}
          <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 px-2 scrollbar-hide mask-fade">
            {presets.map((preset) => (
              <Button
                key={preset.label}
                onClick={() => handlePresetSelect(preset)}
                className={`
                  px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-300
                  flex items-center gap-2
                  ${targetDate.toDateString() === new Date(preset.date + "T00:00:00").toDateString()
                    ? `${theme.accent} shadow-lg scale-105` 
                    : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/5"}
                `}
              >
                {/* Icono pequeño según el tema */}
                {preset.theme === 'christmas' && "🎄"}
                {preset.theme === 'halloween' && "🎃"}
                {preset.theme === 'chile' && "🇨🇱"}
                {preset.theme === 'default' && "🎉"}
                {preset.label}
              </Button>
            ))}
          </div>

          {/* Divisor Vertical (solo desktop) */}
          <div className="hidden md:block w-px h-8 bg-white/20"></div>

          {/* Selector de Fecha Manual */}
          <div className="relative w-full md:w-auto px-2">
            <Button className={`
              w-full md:w-auto px-5 py-2.5 rounded-full 
              bg-white/10 hover:bg-white/20 border border-white/10
              text-white/90 text-sm font-medium 
              flex items-center justify-center gap-2 transition-all
              active:scale-95
            `}>
              <Calendar size={16} />
              <span>{formatDateDisplay(targetDate)}</span>
            </Button>
            
            {/* Input nativo invisible para máxima compatibilidad móvil */}
            <input 
              type="date" 
              onChange={handleDateChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
            />
          </div>

        </div>
      </div>

    </div>
  );
}


function App() {
  return (
    <>
      <CountdownApp />
    </>
  )
}

export default App
