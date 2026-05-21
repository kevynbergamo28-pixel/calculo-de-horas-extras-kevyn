import React, { useState } from 'react';
import { BookOpen, HelpCircle, ArrowRight, Shield, Award, Calendar, DollarSign, ChevronDown, ChevronUp, Link as LinkIcon, Briefcase } from 'lucide-react';
import { ColorTheme } from '../types';

interface EducationalTipsProps {
  theme: ColorTheme;
}

export default function EducationalTips({ theme }: EducationalTipsProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'explicacoes' | 'exemplos' | 'legislacao'>('explicacoes');

  const isDark = theme.isDark;
  const cardClass = isDark ? 'bg-zinc-950 border-zinc-800 text-zinc-100' : 'bg-white border-slate-100';
  const textTitleClass = isDark ? 'text-amber-400 font-extrabold' : 'text-slate-800';
  const textSubClass = isDark ? 'text-zinc-400' : 'text-slate-500';
  const bgSubtleClass = isDark ? 'bg-black/40 border border-zinc-850' : 'bg-slate-50 border border-slate-100';
  const bgInsideClass = isDark ? 'bg-black border border-zinc-800 text-zinc-200' : 'bg-white border border-slate-100';
  const textMutedClass = isDark ? 'text-zinc-300 font-medium' : 'text-slate-600';

  const faqs = [
    {
      q: "O adicional de insalubridade entra no cálculo da hora extra?",
      a: "Sim! De acordo com a Súmula 139 do Tribunal Superior do Trabalho (TST), o adicional de insalubridade, por integrar o salário do trabalhador, deve fazer parte da base de cálculo das horas extras. Dessa forma: Base de Cálculo = Salário Bruto + Adicional de Insalubridade."
    },
    {
      q: "Como sei qual divisor de horas (Jornada Mensal) devo usar?",
      a: "O divisor depende da sua carga horária semanal definida em contrato:\n• 44 horas semanais = usar divisor 220 horas mensais\n• 40 horas semanais = usar divisor 200 horas mensais\n• 36 horas semanais = usar divisor 180 horas mensais\n• 30 horas semanais = usar divisor 150 horas mensais"
    },
    {
      q: "Como funciona a diferença entre a hora extra de 50% e a de 100%?",
      a: "• O adicional de 50% aplica-se para horas excedentes em dias úteis (segunda a sábado, exceto feriados).\n• O adicional de 100% aplica-se para horas trabalhadas em domingos e feriados decretados, a menos que o funcionário tenha folga compensatória na semana."
    },
    {
      q: "O que é o cálculo de DSR (Descanso Semanal Remunerado)?",
      a: "Todo trabalhador que faz horas extras tem direito a receber o reflexo dessas horas sobre o descanso semanal remunerado. A lei manda somar as horas extras do mês, dividir pelos dias úteis e multiplicar pelos domingos e feriados daquele mesmo mês para obter o valor extra referente ao DSR."
    }
  ];

  return (
    <div id="guia-calculo" className={`rounded-2xl shadow-sm border p-6 space-y-6 ${isDark ? 'bg-zinc-950 border-zinc-800' : 'bg-white border-slate-100'}`}>
      {/* Header */}
      <div className={`flex items-center gap-3 border-b pb-4 ${isDark ? 'border-zinc-800' : 'border-slate-100'}`}>
        <div className={`p-2 rounded-lg shrink-0 ${theme.primary}`}>
          <BookOpen className="w-5 h-5 text-black" />
        </div>
        <div>
          <h2 className={`text-lg font-bold ${textTitleClass}`}>Guia: Como Funciona o Cálculo?</h2>
          <p className={`text-xs ${textSubClass}`}>Explicado de maneira didática, passo a passo, sem complicação</p>
        </div>
      </div>

      {/* Navigation Tabs for Educational Section */}
      <div className={`flex p-1 rounded-xl border ${isDark ? 'border-zinc-800 bg-black/50' : 'border-slate-150 bg-slate-50'}`}>
        <button
          onClick={() => setActiveTab('explicacoes')}
          className={`flex-1 text-center py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
            activeTab === 'explicacoes'
              ? (isDark ? 'bg-amber-500 text-black font-black shadow-sm' : 'bg-white text-slate-800 shadow-xs')
              : (isDark ? 'text-zinc-400 hover:text-zinc-200' : 'text-slate-500 hover:text-slate-850')
          }`}
        >
          📚 Conceitos Básicos
        </button>
        <button
          onClick={() => setActiveTab('exemplos')}
          className={`flex-1 text-center py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
            activeTab === 'exemplos'
              ? (isDark ? 'bg-amber-500 text-black font-black shadow-sm' : 'bg-white text-slate-800 shadow-xs')
              : (isDark ? 'text-zinc-400 hover:text-zinc-200' : 'text-slate-500 hover:text-slate-850')
          }`}
        >
          💡 Exemplos Práticos
        </button>
        <button
          onClick={() => setActiveTab('legislacao')}
          className={`flex-1 text-center py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
            activeTab === 'legislacao'
              ? (isDark ? 'bg-amber-500 text-black font-black shadow-sm' : 'bg-white text-slate-800 shadow-xs')
              : (isDark ? 'text-zinc-400 hover:text-zinc-200' : 'text-slate-500 hover:text-slate-850')
          }`}
        >
          ⚖️ Legislação / Links
        </button>
      </div>

      {/* Tab Contents: Explanations */}
      {activeTab === 'explicacoes' && (
        <div className="space-y-4 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Card 1: Importância do Salário Bruto */}
            <div className={`p-4 rounded-xl flex gap-3 ${bgSubtleClass}`}>
              <div className={`p-1.5 rounded-lg shrink-0 h-fit mt-0.5 ${isDark ? 'bg-black border border-zinc-800 text-amber-400' : 'bg-orange-50 text-orange-700'}`}>
                <DollarSign className="w-4 h-4" />
              </div>
              <div>
                <h3 className={`font-bold text-sm mb-1 ${isDark ? 'text-zinc-100' : 'text-slate-800'}`}>Por que o Salário Bruto Importa?</h3>
                <p className={`text-xs leading-relaxed ${textMutedClass}`}>
                  O salário bruto registrado em seu contrato profissional serve de ponto de partida absoluto. Quaisquer proventos variáveis, inclusive o valor da sua hora extraordinária remunerada, são deduzidos diretamente deste valor base estipulado na carteira.
                </p>
              </div>
            </div>

            {/* Card 2: Aplicação do Adicional de Insalubridade */}
            <div className={`p-4 rounded-xl flex gap-3 ${bgSubtleClass}`}>
              <div className={`p-1.5 rounded-lg shrink-0 h-fit mt-0.5 ${isDark ? 'bg-black border border-zinc-800 text-amber-400' : 'bg-emerald-50 text-emerald-700'}`}>
                <Shield className="w-4 h-4" />
              </div>
              <div>
                <h3 className={`font-bold text-sm mb-1 ${isDark ? 'text-zinc-100' : 'text-slate-800'}`}>Adicional de Insalubridade</h3>
                <p className={`text-xs leading-relaxed ${textMutedClass}`}>
                  Trabalhadores em ambientes nocivos recebem 10%, 20% ou 40% sobre o <strong>salário mínimo vigente</strong>. A jurisprudência manda somar este adicional ao salário bruto antes de dividir pelas horas de trabalho, valorizando o valor da hora extra!
                </p>
              </div>
            </div>

            {/* Card 3: 50% vs 100% */}
            <div className={`p-4 rounded-xl flex gap-3 ${bgSubtleClass}`}>
              <div className={`p-1.5 rounded-lg shrink-0 h-fit mt-0.5 ${isDark ? 'bg-black border border-zinc-800 text-amber-400' : 'bg-blue-50 text-blue-700'}`}>
                <Award className="w-4 h-4" />
              </div>
              <div>
                <h3 className={`font-bold text-sm mb-1 ${isDark ? 'text-zinc-100' : 'text-slate-800'}`}>Distorção das Tarifas (50% e 100%)</h3>
                <p className={`text-xs leading-relaxed ${textMutedClass}`}>
                  • <strong>Adicional de 50%:</strong> Prestado para horas excedentes em dias úteis convencionais.<br />
                  • <strong>Adicional de 100%:</strong> Quando você trabalha em dias de dedicação e descanso legal, como domingos regulares e feriados oficiais.
                </p>
              </div>
            </div>

            {/* Card 4: DSR proporcional */}
            <div className={`p-4 rounded-xl flex gap-3 ${bgSubtleClass}`}>
              <div className={`p-1.5 rounded-lg shrink-0 h-fit mt-0.5 ${isDark ? 'bg-black border border-zinc-800 text-amber-400' : 'bg-indigo-50 text-indigo-700'}`}>
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <h3 className={`font-bold text-sm mb-1 ${isDark ? 'text-zinc-100' : 'text-slate-800'}`}>Repouso Remunerado (DSR)</h3>
                <p className={`text-xs leading-relaxed ${textMutedClass}`}>
                  Muitas pessoas não sabem, mas suas horas extras dão direito a receber um valor a mais equivalente ao descanso proporcional. Esse cálculo matemático garante que quando você faz extras, o seu domingo de descanso também vale mais.
                </p>
              </div>
            </div>
          </div>

          {/* Formula segment inside tab */}
          <div className={`p-5 rounded-2xl space-y-2 mt-4 ${isDark ? 'bg-black text-zinc-300 border border-zinc-800' : 'bg-slate-900 text-slate-350'}`}>
            <h3 className={`font-extrabold text-xs uppercase tracking-wider ${isDark ? 'text-amber-400' : 'text-emerald-400'}`}>A Regra de Ouro CLT</h3>
            <p className="text-xs leading-relaxed">
              Base de cálculo para qualquer hora extra = <strong className={isDark ? 'text-white font-extrabold' : 'text-white'}>Salário Base de Carteira + Adicional de Insalubridade</strong>. 
              Divida esse resultado pela sua jornada contratual total (ex: 220h) para encontrar o valor da sua hora normal de trabalho.
            </p>
          </div>
        </div>
      )}

      {/* Tab Contents: Practical Examples */}
      {activeTab === 'exemplos' && (
        <div className="space-y-4 animate-fade-in">
          {/* Example Case 1 */}
          <div className={`p-5 rounded-xl border space-y-3 ${isDark ? 'border-zinc-800 bg-black/40' : 'border-slate-150 bg-slate-50/50'}`}>
            <div className="flex items-center gap-2">
              <span className={`text-[10px] uppercase font-bold tracking-wider py-0.5 px-2 rounded-full ${theme.badge} border`}>
                Exemplo 1
              </span>
              <h3 className={`font-bold text-sm ${textTitleClass}`}>O Operador de Máquinas (Carga de 220h)</h3>
            </div>
            <div className={`text-xs space-y-2 leading-relaxed ${textMutedClass}`}>
              <p>
                Imagine um profissional com salário de <strong>R$ 2.500,00</strong>, atuando com grau médio de insalubridade (20% sobre o mínimo nacional de R$ 1.512,00 = <strong>R$ 302,40</strong>), que trabalhou 10 horas extras com 50% de adicional.
              </p>
              <ul className={`list-disc list-inside space-y-1 p-3 rounded-lg border font-mono text-[11px] ${bgInsideClass}`}>
                <li>🛠️ <strong>Base Conjugada de Salário:</strong> R$ 2.500,00 + R$ 302,40 = R$ 2.802,40</li>
                <li>⏱️ <strong>Hora Normal (Divisor 220):</strong> R$ 2.802,40 ÷ 220 = R$ 12,74 por hora</li>
                <li>⚡ <strong>Valor da Hora Extra (+50%):</strong> R$ 12,74 × 1,5 = R$ 19,11 por hora extra</li>
                <li>💰 <strong>Total Ganho (10 Horas):</strong> R$ 19,11 × 10 = R$ 191,10</li>
              </ul>
            </div>
          </div>

          {/* Example Case 2 */}
          <div className={`p-5 rounded-xl border space-y-3 ${isDark ? 'border-slate-800 bg-slate-950/40' : 'border-slate-150 bg-slate-50/50'}`}>
            <div className="flex items-center gap-2">
              <span className={`text-[10px] uppercase font-bold tracking-wider py-0.5 px-2 rounded-full ${theme.badge} border`}>
                Exemplo 2
              </span>
              <h3 className={`font-bold text-sm ${textTitleClass}`}>O Técnico em Informática no Feriado (Jornada 180h)</h3>
            </div>
            <div className={`text-xs space-y-2 leading-relaxed ${textMutedClass}`}>
              <p>
                Trabalhador com salário de <strong>R$ 3.600,00</strong>, sem adicional de insalubridade, mas que foi convocado para realizar um plantão de suporte em um feriado oficial, totalizando 8 horas extras com 100% de acréscimo.
              </p>
              <ul className={`list-disc list-inside space-y-1 p-3 rounded-lg border font-mono text-[11px] ${bgInsideClass}`}>
                <li>⏱️ <strong>Hora Normal (Divisor 180):</strong> R$ 3.600,00 ÷ 180 = R$ 20,00 por hora</li>
                <li>⚡ <strong>Valor da Hora Extra (+100%):</strong> R$ 20,00 × 2 = R$ 40,00 por hora extra em dobro</li>
                <li>💰 <strong>Total Ganho (8 Horas):</strong> R$ 40,00 × 8 = R$ 320,00 de compensação</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Tab Contents: Legislation / External Links */}
      {activeTab === 'legislacao' && (
        <div className="space-y-4 animate-fade-in">
          <p className={`text-xs leading-relaxed ${textMutedClass}`}>
            As fórmulas e critérios aplicados em nosso sistema de simulação têm embasamento direto na legislação pátria federal brasileira e na consolidada jurisprudência do Tribunal Superior do Trabalho (TST).
          </p>

          <div className="space-y-3">
            {/* Link item 1 */}
            <div className={`p-3.5 rounded-xl space-y-1 ${bgSubtleClass}`}>
              <div className="flex items-center justify-between">
                <span className={`text-xs font-bold ${isDark ? 'text-zinc-200' : 'text-slate-800'}`}>Artigo 59 da CLT (Constituição Trabalhista)</span>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${isDark ? 'bg-amber-500/10 text-amber-400 border border-amber-900/40' : 'bg-emerald-50 text-emerald-700'}`}>Lei Federal</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Estipula o limite máximo diário de 2 horas suplementares contratuais e dita a obrigatoriedade da taxa adicional de acréscimo de no mínimo 50%.
              </p>
              <a 
                href="https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452compilado.htm" 
                target="_blank" 
                rel="referrer noopener"
                className={`inline-flex items-center gap-1 text-[11px] font-bold hover:underline mt-1 ${isDark ? 'text-amber-400' : 'text-blue-600'}`}
              >
                <LinkIcon className="w-3 h-3" /> Ver Decreto-lei no Planalto
              </a>
            </div>

            {/* Link item 2 */}
            <div className={`p-3.5 rounded-xl space-y-1 ${bgSubtleClass}`}>
              <div className="flex items-center justify-between">
                <span className={`text-xs font-bold ${isDark ? 'text-zinc-200' : 'text-slate-800'}`}>Súmula nº 139 do TST (Insalubridade na Base)</span>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${isDark ? 'bg-amber-500/10 text-amber-400 border border-amber-900/40' : 'bg-blue-50 text-blue-700'}`}>TST</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Determina expressamente que o Adicional de Insalubridade deve fazer parte integrante do salário para fixação do valor pago a título de horas extraordinárias.
              </p>
              <a 
                href="https://www3.tst.jus.br/jurisprudencia/Sumulas_com_indice/Sumulas_101_150.html" 
                target="_blank" 
                rel="referrer noopener"
                className={`inline-flex items-center gap-1 text-[11px] font-bold hover:underline mt-1 ${isDark ? 'text-amber-400' : 'text-blue-600'}`}
              >
                <LinkIcon className="w-3 h-3" /> Consultar Súmulas TST Online
              </a>
            </div>

            {/* Link item 3 */}
            <div className={`p-3.5 rounded-xl space-y-1 ${bgSubtleClass}`}>
              <div className="flex items-center justify-between">
                <span className={`text-xs font-bold ${isDark ? 'text-zinc-200' : 'text-slate-800'}`}>Súmula nº 264 do TST (Remuneração Complementar)</span>
                <span className={`text-[10px] font-semibold px-2 py-0.5 rounded ${isDark ? 'bg-amber-500/10 text-amber-400 border border-amber-900/40' : 'bg-blue-50 text-blue-700'}`}>TST</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Assegura que a remuneração do serviço de extras deve considerar a soma de todas as parcelas salariais fixas pagas ao trabalhador de forma habitual no mês.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Accordion FAQ for deep explanation */}
      <div className={`space-y-3 pt-4 border-t ${isDark ? 'border-zinc-800' : 'border-slate-150'}`}>
        <div className="flex items-center gap-2 mb-2">
          <HelpCircle className="w-4 h-4 text-slate-400" />
          <h3 className={`font-bold text-sm ${isDark ? 'text-zinc-300' : 'text-slate-700'}`}>Perguntas Frequentes</h3>
        </div>

        <div className="space-y-2 animate-fade-in">
          {faqs.map((faq, i) => (
            <div 
              key={i} 
              id={`faq-${i}`}
              className={`border rounded-xl overflow-hidden transition-all duration-200 ${isDark ? 'border-zinc-800' : 'border-slate-150'}`}
            >
              <button
                type="button"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className={`w-full text-left py-3 px-4 flex justify-between items-center transition-colors border-none cursor-pointer focus:outline-none ${isDark ? 'bg-black/20 hover:bg-black/40 text-zinc-200' : 'bg-slate-50/50 hover:bg-slate-50 text-slate-705'}`}
                aria-expanded={openFaq === i}
              >
                <span className={`font-bold text-xs md:text-sm ${isDark ? 'text-zinc-300' : 'text-slate-700'}`}>{faq.q}</span>
                {openFaq === i ? (
                  <ChevronUp className="w-4 h-4 text-slate-500 shrink-0" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" />
                )}
              </button>

              <div 
                className={`transition-all duration-300 ease-in-out ${
                  openFaq === i 
                    ? `border-t p-4 opacity-100 ${isDark ? 'max-h-72 border-zinc-800 bg-black/40 text-zinc-300' : 'max-h-60 border-slate-100 bg-white'}` 
                    : 'max-h-0 overflow-hidden opacity-0'
                }`}
              >
                <p className={`text-xs md:text-sm leading-relaxed whitespace-pre-line ${isDark ? 'text-zinc-350' : 'text-slate-600'}`}>
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
