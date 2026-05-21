import React, { useState } from 'react';
import { ArrowRight, Calculator, Calendar, ChevronDown, ChevronUp, DollarSign, HelpCircle, Info, Percent } from 'lucide-react';
import { CalculationInput, CalculationResult, ColorTheme } from '../types';
import { formatCurrency, formatNumber } from '../utils/calculator';

interface ResultDetailsProps {
  input: CalculationInput;
  result: CalculationResult;
  theme: ColorTheme;
}

export default function ResultDetails({ input, result, theme }: ResultDetailsProps) {
  const [activeStep, setActiveStep] = useState<number | null>(0);

  const isDark = theme.isDark;
  const cardClass = isDark ? 'bg-zinc-950 border-zinc-800 text-zinc-100' : 'bg-white border-slate-100';
  const textTitleClass = isDark ? 'text-amber-400' : 'text-slate-800';
  const textSubClass = isDark ? 'text-zinc-400' : 'text-slate-500';
  const boxBgClass = isDark ? 'bg-black/50 border border-zinc-800' : 'bg-slate-50 border border-slate-100';
  const badgeBgClass = isDark ? 'bg-zinc-900 border border-zinc-800 text-amber-400 font-extrabold' : 'bg-slate-150 text-slate-600';
  const textMathHighlightClass = isDark ? 'text-amber-400' : 'text-slate-900';

  // Calcular valor do adicional de insalubridade separado para exibição explicativa
  const valorInsalubridade = input.insalubridadeBase === 'percentual'
    ? (input.insalubridadePercentual / 100) * input.salarioMinimoReferencia
    : input.insalubridade;

  const steps = [
    {
      title: "1. Base de Cálculo (Sua remuneração verdadeira)",
      description: "Sob a CLT, o adicional de insalubridade integra o salário e deve compor a base de cálculo para calcular a hora normal das horas extras extras.",
      formula: `Salário Bruto (${formatCurrency(input.salarioBruto)}) + Adicional de Insalubridade (${formatCurrency(valorInsalubridade)})`,
      math: `${formatCurrency(input.salarioBruto)} + ${formatCurrency(valorInsalubridade)} = ${formatCurrency(result.baseCalculo)}`
    },
    {
      title: `2. Valor do Salário-Hora Comum (Divisor: ${input.divisorMensal}h)`,
      description: "Dividimos o salário base pelo divisor mensal correspondente à sua jornada de trabalho semanal contratada.",
      formula: "Base de Cálculo ÷ Divisor Mensal",
      math: `${formatCurrency(result.baseCalculo)} ÷ ${input.divisorMensal}h = ${formatCurrency(result.valorHoraNormal)} por hora comum`
    },
    {
      title: "3. Adicional de 50% (Dias Úteis / Sábado)",
      description: "As horas extras em dias de semana ou sábados têm um acréscimo legal mínimo de 50% do valor da hora normal comum.",
      formula: `Hora Normal (${formatCurrency(result.valorHoraNormal)}) × 1,5 × Qtd. de Horas (${input.horas50}h)`,
      math: `Sua hora de 50% vale ${formatCurrency(result.valorHora50)} | Total: ${formatNumber(input.horas50, 1)}h × ${formatCurrency(result.valorHora50)} = ${formatCurrency(result.totalHoras50)}`
    },
    {
      title: "4. Adicional de 100% (Domingos e Feriados)",
      description: "Trabalhos realizados em feriados ou dias de repouso semanal obrigatório que não tenham folga compensatória são pagos em dobro (100%).",
      formula: `Hora Normal (${formatCurrency(result.valorHoraNormal)}) × 2,0 × Qtd. de Horas (${input.horas100}h)`,
      math: `Sua hora de 100% vale ${formatCurrency(result.valorHora100)} | Total: ${formatNumber(input.horas100, 1)}h × ${formatCurrency(result.valorHora100)} = ${formatCurrency(result.totalHoras100)}`
    },
    {
      title: "5. Descanso Semanal Remunerado (DSR)",
      description: "O reflexo das horas extras sobre o DSR remunera os seus dias de repouso proporcionalmente às horas extras feitas.",
      formula: `(Total de Horas Extras obtido ÷ Dias Úteis do Mês) × Domingos e Feriados no Mês`,
      math: `(${formatCurrency(result.totalHorasExtras)} ÷ ${input.diasUteis} dias úteis) × ${input.domingosFeriados} domingos/feriados = ${formatCurrency(result.valorDsr)}`
    },
    {
      title: `6. Depósito de FGTS do Mês (${input.fgtsAliquota ?? 8}%)`,
      description: "O Fundo de Garantia do Tempo de Serviço (FGTS) é um direito e poupança trabalhista. O empregador deposita mensalmente a alíquota de 8% (ou 2% para Aprendiz) calculada sobre a sua remuneração bruta total (incluindo o salário bruto base, horas extras, insalubridade e DSR). Importante: trata-se de uma obrigação do empregador, portanto NÃO há desconto no salário líquido do trabalhador.",
      formula: `Rendimento Bruto Total (${formatCurrency(result.rendimentoBrutoTotal)}) × Alíquota (${input.fgtsAliquota ?? 8}%)`,
      math: `${formatCurrency(result.rendimentoBrutoTotal)} × ${(input.fgtsAliquota ?? 8) / 100} = ${formatCurrency(result.valorFgts ?? (result.rendimentoBrutoTotal * ((input.fgtsAliquota ?? 8) / 100)))} depositados em conta vinculada`
    }
  ];

  return (
    <div id="calculo-detalhado" className={`rounded-2xl shadow-sm border overflow-hidden ${isDark ? 'bg-zinc-950 border-zinc-800' : 'bg-white border-slate-100'}`}>
      {/* Top Banner Stat */}
      <div className={`p-6 ${theme.primary} flex flex-col md:flex-row justify-between items-start md:items-center gap-4`}>
        <div className="space-y-1">
          <p className="text-xs text-slate-800/85 font-semibold tracking-wider uppercase">Retorno Calculado</p>
          <h2 className="text-2xl md:text-3xl font-black tracking-tight font-sans">
            {formatCurrency(result.totalHorasExtras + result.valorDsr)}
          </h2>
          <p className="text-xs text-slate-800/75 font-medium">
            Soma das Horas Extras ({formatCurrency(result.totalHorasExtras)}) + Reflexo DSR ({formatCurrency(result.valorDsr)})
          </p>
        </div>
        <div className={`backdrop-blur border py-2 px-4 rounded-xl text-xs flex flex-col gap-1 shrink-0 ${isDark ? 'bg-black/30 border-black/20 text-black' : 'bg-slate-950/20 border-slate-950/15'}`}>
          <div className="flex justify-between gap-4 text-slate-900/90">
            <span>Salário Base:</span>
            <span className="font-extrabold">{formatCurrency(input.salarioBruto)}</span>
          </div>
          {valorInsalubridade > 0 && (
            <div className="flex justify-between gap-4 text-slate-900/90">
              <span>Insalubridade:</span>
              <span className="font-extrabold">{formatCurrency(valorInsalubridade)}</span>
            </div>
          )}
          <div className="border-t border-slate-950/10 my-1"></div>
          <div className="flex justify-between gap-4 text-slate-950 font-black">
            <span>Rendimento Total Bruto:</span>
            <span>{formatCurrency(result.rendimentoBrutoTotal)}</span>
          </div>
        </div>
      </div>

      {/* Main Results Dashboard */}
      <div className="p-6 space-y-6">
        <h3 className={`font-bold text-sm flex items-center gap-2 ${textTitleClass}`}>
          <Calculator className={`w-4 h-4 ${theme.accent}`} />
          Detalhamento de Proventos Adicionais & Poupança FGTS
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className={`p-4 rounded-xl space-y-1 ${boxBgClass}`}>
            <span className={`text-xs font-semibold ${textSubClass}`}>Horas Extras de 50%</span>
            <div className="flex justify-between items-baseline">
              <span className={`text-lg font-bold ${textTitleClass}`}>{formatCurrency(result.totalHoras50)}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${badgeBgClass}`}>
                {input.horas50}h x {formatCurrency(result.valorHora50)}
              </span>
            </div>
          </div>

          <div className={`p-4 rounded-xl space-y-1 ${boxBgClass}`}>
            <span className={`text-xs font-semibold ${textSubClass}`}>Horas Extras de 100%</span>
            <div className="flex justify-between items-baseline">
              <span className={`text-lg font-bold ${textTitleClass}`}>{formatCurrency(result.totalHoras100)}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${badgeBgClass}`}>
                {input.horas100}h x {formatCurrency(result.valorHora100)}
              </span>
            </div>
          </div>

          <div className={`p-4 rounded-xl space-y-1 ${boxBgClass}`}>
            <span className={`text-xs font-semibold ${textSubClass}`}>DSR sobre Extras</span>
            <div className="flex justify-between items-baseline">
              <span className={`text-lg font-bold ${textTitleClass}`}>{formatCurrency(result.valorDsr)}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${badgeBgClass}`}>
                Reflexo
              </span>
            </div>
          </div>

          <div className={`p-4 rounded-xl space-y-1 ${boxBgClass}`}>
            <span className={`text-xs font-semibold ${textSubClass}`}>Depósito FGTS do Mês</span>
            <div className="flex justify-between items-baseline">
              <span className={`text-lg font-bold ${textTitleClass}`}>{formatCurrency(result.valorFgts ?? (result.rendimentoBrutoTotal * ((input.fgtsAliquota ?? 8) / 100)))}</span>
              <span className={`text-xs px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 border-none font-bold text-[10px]`}>
                +{input.fgtsAliquota ?? 8}% FGTS
              </span>
            </div>
          </div>
        </div>

        {/* Accordion Steps */}
        <div className="space-y-3 mt-4">
          <h4 className="font-extrabold text-xs text-slate-400 uppercase tracking-wider mb-2">Memória de Cálculo (Passo a Passo)</h4>
          
          {steps.map((step, idx) => (
            <div 
              key={idx} 
              id={`step-${idx}`}
              className={`border rounded-xl transition-all duration-200 ${
                activeStep === idx 
                  ? (isDark ? 'border-amber-500/40 shadow-md' : 'border-slate-300 shadow-sm') 
                  : (isDark ? 'border-zinc-800 hover:border-zinc-700' : 'border-slate-150 hover:border-slate-200')
              }`}
            >
              <button
                type="button"
                onClick={() => setActiveStep(activeStep === idx ? null : idx)}
                className={`w-full text-left py-3.5 px-4 flex justify-between items-center transition-colors rounded-t-xl ${isDark ? 'bg-black/20 hover:bg-black/40' : 'bg-slate-50/40 hover:bg-slate-50/80'}`}
                aria-expanded={activeStep === idx}
              >
                <span className={`font-bold text-xs md:text-sm ${isDark ? 'text-zinc-200' : 'text-slate-800'}`}>{step.title}</span>
                {activeStep === idx ? (
                  <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                )}
              </button>

              <div 
                className={`transition-all duration-300 overflow-hidden ${
                  activeStep === idx 
                    ? `border-t p-4 ${isDark ? 'max-h-96 border-zinc-800 bg-black/40 text-zinc-300' : 'max-h-80 border-slate-100 bg-white'}` 
                    : 'max-h-0 opacity-0'
                }`}
              >
                <div className="space-y-2.5 font-sans">
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-zinc-300 font-medium' : 'text-slate-600'}`}>
                    {step.description}
                  </p>
                  
                  <div className={`text-xs p-2.5 rounded-lg flex flex-col gap-1 font-mono border ${isDark ? 'bg-black/60 border-zinc-800 text-amber-100' : 'bg-slate-50 border-slate-100 text-slate-600'}`}>
                    <div>
                      <span className={`text-[10px] uppercase font-sans font-bold tracking-wider mr-1 \${isDark ? 'text-amber-400' : 'text-slate-400'}\` : \`\${isDark ? 'text-amber-500/80' : 'text-slate-400'}\` /* use standard isDark condition */ ${isDark ? 'text-amber-400/80' : 'text-slate-400'}`}>Fórmula:</span> 
                      {step.formula}
                    </div>
                    <div className={`border-t border-dashed my-1 ${isDark ? 'border-zinc-800' : 'border-slate-200'}`}></div>
                    <div className={`font-semibold flex items-center gap-1 ${textMathHighlightClass}`}>
                      <ArrowRight className="w-3 h-3 text-emerald-500 shrink-0" />
                      <span>{step.math}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Warning Notes */}
        <div className={`p-4 rounded-xl border flex gap-3 text-xs leading-relaxed ${isDark ? 'bg-black/40 border-zinc-800 text-zinc-300' : 'bg-slate-50 border-slate-150 text-slate-600'}`}>
          <Info className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <strong className={`font-bold ${isDark ? 'text-zinc-100' : 'text-slate-850'}`}>Nota legal (IRRF & INSS):</strong>
            <p>
              Os valores obtidos acima representam proventos brutos sobre os adicionais de horas extras. No contracheque real, haverá também os descontos legais obrigatórios do INSS e do Imposto de Renda Retido na Fonte (IRRF), que variam conforme a faixa do salário final consolidado do trabalhador.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
