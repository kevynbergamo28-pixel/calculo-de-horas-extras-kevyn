export interface ColorTheme {
  id: string;
  name: string;
  primary: string;       // main accent color (e.g. bg-rose-700)
  primaryHover: string;  // hover state for primary buttons
  accent: string;        // contrast badge or highlight (e.g. text-rose-600)
  bgGradient: string;    // main hero container gradient background
  border: string;        // border highlights
  cardHeader: string;    // header accent of panels
  badge: string;         // small badge colors
  isDark?: boolean;      // optional dark mode modifier flags
}

export interface CalculationInput {
  salarioBruto: number;
  horas50: number; // quantidade de horas extras a 50%
  horas100: number; // quantidade de horas extras a 100%
  insalubridade: number; // valor do adicional em R$
  divisorMensal: number; // 220, 200, 180h, etc.
  diasUteis: number; // para cálculo de DSR
  domingosFeriados: number; // para cálculo de DSR
  insalubridadeBase: 'percentual' | 'valor'; // se calcula com base no mínimo ou valor fixo
  insalubridadePercentual: number; // 10%, 20%, 40%
  salarioMinimoReferencia: number; // para cálculo do percentual de insalubridade
  fgtsAliquota: number; // alíquota de FGTS (ex: 8 para CLT, 2 para Aprendiz)
}

export interface CalculationResult {
  valorHoraNormal: number;
  valorHora50: number;
  valorHora100: number;
  totalHoras50: number;
  totalHoras100: number;
  totalHorasExtras: number;
  valorDsr: number;
  rendimentoBrutoTotal: number;
  // Detalhamento do salário base considerado (Bruto + Insalubridade)
  baseCalculo: number;
  valorFgts: number; // Depósito de FGTS mensal calculado
  baseFgts: number;  // Base de cálculo do FGTS base (total bruto sujeito ao FGTS)
}

export interface HistoryEntry {
  id: string;
  username: string;
  dateStr: string;   // format "dd/mm/aaaa"
  year: number;
  input: CalculationInput;
  result: CalculationResult;
  timestamp: number;
}
