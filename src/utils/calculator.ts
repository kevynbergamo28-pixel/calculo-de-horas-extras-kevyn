import { CalculationInput, CalculationResult } from '../types';

export function calculateOvertime(input: CalculationInput): CalculationResult {
  const {
    salarioBruto,
    horas50,
    horas100,
    insalubridade,
    divisorMensal,
    diasUteis,
    domingosFeriados,
    insalubridadeBase,
    insalubridadePercentual,
    salarioMinimoReferencia
  } = input;

  // 1. Calcular o valor real do adicional de insalubridade
  let valorInsalubridade = 0;
  if (insalubridadeBase === 'percentual') {
    valorInsalubridade = (insalubridadePercentual / 100) * salarioMinimoReferencia;
  } else {
    valorInsalubridade = insalubridade;
  }

  // 2. Base de cálculo das horas extras inclui salário bruto + adicional de insalubridade
  // sob a ótica CLT (Súmula 139 do TST)
  const baseCalculo = salarioBruto + valorInsalubridade;

  // 3. Valor do salário por hora comum
  const divisorValido = divisorMensal > 0 ? divisorMensal : 220;
  const valorHoraNormal = baseCalculo / divisorValido;

  // 4. Tarifas das Horas Extras
  const valorHora50 = valorHoraNormal * 1.5;
  const valorHora100 = valorHoraNormal * 2.0;

  // 5. Totais por tipo de hora extra
  const totalHoras50 = valorHora50 * horas50;
  const totalHoras100 = valorHora100 * horas100;
  const totalHorasExtras = totalHoras50 + totalHoras100;

  // 6. Cálculo do DSR (Descanso Semanal Remunerado) sobre as Horas Extras
  // Fórmula: (Valor total das horas extras no mês / Dias úteis do mês) * (Domingos + Feriados do mês)
  const totalDiasUteis = diasUteis > 0 ? diasUteis : 26;
  const totalDomingosFeriados = domingosFeriados >= 0 ? domingosFeriados : 4;
  const valorDsr = (totalHorasExtras / totalDiasUteis) * totalDomingosFeriados;

  // 7. Rendimento Bruto Total no holerite com Horas Extras e DSR
  const rendimentoBrutoTotal = salarioBruto + valorInsalubridade + totalHorasExtras + valorDsr;

  // 8. Fundo de Garantia por Tempo de Serviço (FGTS)
  // Alíquota padrão CLT: 8%, Aprendiz: 2%
  const aliquotaReal = input.fgtsAliquota !== undefined ? input.fgtsAliquota : 8;
  const baseFgts = rendimentoBrutoTotal;
  const valorFgts = baseFgts * (aliquotaReal / 100);

  return {
    valorHoraNormal,
    valorHora50,
    valorHora100,
    totalHoras50,
    totalHoras100,
    totalHorasExtras,
    valorDsr,
    rendimentoBrutoTotal,
    baseCalculo,
    valorFgts,
    baseFgts
  };
}

// Formatador amigável para Moeda Real (BRL)
export function formatCurrency(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

// Formatador genérico de números em pt-BR
export function formatNumber(value: number, decimals: number = 2): string {
  return value.toLocaleString('pt-BR', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}
