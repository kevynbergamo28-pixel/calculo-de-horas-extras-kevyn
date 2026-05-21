import { ColorTheme } from './types';

export const COLOR_THEMES: ColorTheme[] = [
  {
    id: 'vinho',
    name: '🔴 Vinho Elegante',
    primary: 'bg-red-800 text-white',
    primaryHover: 'hover:bg-red-900',
    accent: 'text-red-700',
    bgGradient: 'from-red-50 to-orange-50/50',
    border: 'border-red-200 focus:border-red-500 focus:ring-red-500/20',
    cardHeader: 'bg-red-800 text-white',
    badge: 'bg-red-100 text-red-800 border-red-200'
  },
  {
    id: 'azul',
    name: '🔵 Azul Executivo',
    primary: 'bg-blue-600 text-white',
    primaryHover: 'hover:bg-blue-700',
    accent: 'text-blue-600',
    bgGradient: 'from-blue-50 to-indigo-50/50',
    border: 'border-blue-200 focus:border-blue-500 focus:ring-blue-500/20',
    cardHeader: 'bg-blue-600 text-white',
    badge: 'bg-blue-100 text-blue-800 border-blue-200'
  },
  {
    id: 'esmeralda',
    name: '🟢 Verde Esmeralda',
    primary: 'bg-emerald-600 text-white',
    primaryHover: 'hover:bg-emerald-700',
    accent: 'text-emerald-700',
    bgGradient: 'from-emerald-50 to-teal-50/50',
    border: 'border-emerald-200 focus:border-emerald-500 focus:ring-emerald-500/20',
    cardHeader: 'bg-emerald-700 text-white',
    badge: 'bg-emerald-100 text-emerald-800 border-emerald-200'
  },
  {
    id: 'sunset',
    name: '🟡 Laranja Sunset',
    primary: 'bg-amber-600 text-white',
    primaryHover: 'hover:bg-amber-700',
    accent: 'text-amber-700',
    bgGradient: 'from-amber-50 to-yellow-50/50',
    border: 'border-amber-200 focus:border-amber-500 focus:ring-amber-500/30',
    cardHeader: 'bg-amber-600 text-white',
    badge: 'bg-amber-100 text-amber-800 border-amber-200'
  },
  {
    id: 'esquilo',
    name: '⚫ Carbono & Slate',
    primary: 'bg-slate-800 text-white',
    primaryHover: 'hover:bg-slate-900',
    accent: 'text-slate-800',
    bgGradient: 'from-slate-50 to-zinc-150/50',
    border: 'border-slate-200 focus:border-slate-500 focus:ring-slate-500/20',
    cardHeader: 'bg-slate-800 text-white',
    badge: 'bg-slate-200 text-slate-800 border-slate-300'
  },
  {
    id: 'dark-gold',
    name: '🌟 Escuro & Ouro',
    primary: 'bg-gradient-to-r from-amber-500 to-yellow-500 text-black font-extrabold',
    primaryHover: 'hover:from-amber-400 hover:to-yellow-450',
    accent: 'text-amber-400',
    bgGradient: 'from-black via-zinc-950 to-black text-zinc-100',
    border: 'border-zinc-800 focus:border-amber-500/50 focus:ring-amber-500/15',
    cardHeader: 'bg-zinc-950 text-amber-400',
    badge: 'bg-amber-500/10 text-amber-400 border-amber-900/40',
    isDark: true
  }
];

export const SALARIO_MINIMO_2026 = 1512.00; // Salário mínimo projetado para 2026 corporativo/previdenciário

export const DEFAULT_DIAS_UTEIS = 26;
export const DEFAULT_DOMINGOS_FERIADOS = 4;
export const DEFAULT_DIVISOR = 220; // 44h semanais
