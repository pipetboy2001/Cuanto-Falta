

export interface Theme {
  id: string;
  label: string;
  bgImage: string;
  text: string;
  cardBg: string;
  cardBorder: string;
  accent: string;
  title: string;
  icon: any;
  numberColor?: string;
}

export type ThemeId = 'default' | 'christmas' | 'halloween' | 'chile';

export interface Preset {
  label: string;
  date: string;
  theme: ThemeId;
}

export interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}
