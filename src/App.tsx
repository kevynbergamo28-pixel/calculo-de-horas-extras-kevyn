import React, { useState, useMemo, useEffect } from 'react';
import { 
  User, 
  Calendar as CalendarIcon, 
  DollarSign, 
  Clock, 
  RotateCcw, 
  Edit3, 
  Check, 
  Settings2, 
  Sparkles, 
  Award, 
  Info,
  TrendingUp,
  Percent,
  HelpCircle,
  Save,
  History,
  Trash2,
  Trash,
  Plus,
  BookOpen,
  ArrowRight,
  Calculator
} from 'lucide-react';
import { COLOR_THEMES, SALARIO_MINIMO_2026, DEFAULT_DIAS_UTEIS, DEFAULT_DOMINGOS_FERIADOS, DEFAULT_DIVISOR } from './constants';
import { CalculationInput, ColorTheme, HistoryEntry } from './types';
import { calculateOvertime, formatCurrency, formatNumber } from './utils/calculator';
import EducationalTips from './components/EducationalTips';
import ResultDetails from './components/ResultDetails';

export default function App() {
  // Theme state
  const [selectedThemeId, setSelectedThemeId] = useState<string>('vinho');
  const theme = useMemo(() => {
    return COLOR_THEMES.find(t => t.id === selectedThemeId) || COLOR_THEMES[0];
  }, [selectedThemeId]);

  // User details state (editable name)
  const [username, setUsername] = useState<string>('bananinikauan');
  const [isEditingName, setIsEditingName] = useState<boolean>(false);
  const [nameInput, setNameInput] = useState<string>(username);

  // Advanced menus toggles
  const [showAdvanced, setShowAdvanced] = useState<boolean>(false);
  const [showSettingsCard, setShowSettingsCard] = useState<boolean>(false);

  // Calculation parameters inputs
  const [salarioBruto, setSalarioBruto] = useState<string>('3000');
  const [horas50, setHoras50] = useState<string>('12');
  const [horas100, setHoras100] = useState<string>('5');
  
  // Insalubridade state options
  const [insalubridadeBase, setInsalubridadeBase] = useState<'percentual' | 'valor'>('percentual');
  const [insalubridadePercentual, setInsalubridadePercentual] = useState<number>(20); // 20% médio padrão
  const [insalubridadeValorFix, setInsalubridadeValorFix] = useState<string>('302.40'); // corresponde a 20% do salário mínimo de R$ 1.512,00 

  // CLT divisors, DSR days and Custom references
  const [divisorMensal, setDivisorMensal] = useState<number>(DEFAULT_DIVISOR);
  const [diasUteis, setDiasUteis] = useState<string>(DEFAULT_DIAS_UTEIS.toString());
  const [domingosFeriados, setDomingosFeriados] = useState<string>(DEFAULT_DOMINGOS_FERIADOS.toString());
  
  // Configurable base references
  const [salarioMinimoRef, setSalarioMinimoRef] = useState<string>(SALARIO_MINIMO_2026.toFixed(2));
  const [referenceYear, setReferenceYear] = useState<number>(2026);

  // FGTS Settings
  const [fgtsAliquota, setFgtsAliquota] = useState<number>(8); // Alíquota padrão de 8% para CLT

  // History state list
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [successToast, setSuccessToast] = useState<string | null>(null);

  // Manual calculation results (updated only when user explicitly calculates or restores/loads a state)
  const [calculatedData, setCalculatedData] = useState<{
    input: CalculationInput;
    result: ReturnType<typeof calculateOvertime>;
  } | null>(null);

  // Load history from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('clt_overtime_history');
      if (stored) {
        setHistory(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Erro ao carregar o histórico:", e);
    }
  }, []);

  // Save history to localStorage on state change
  const saveHistoryToStorage = (newHistory: HistoryEntry[]) => {
    try {
      localStorage.setItem('clt_overtime_history', JSON.stringify(newHistory));
      setHistory(newHistory);
    } catch (e) {
      console.error("Erro ao salvar o histórico:", e);
    }
  };

  // Convert inputs to numeric values safely
  const currentCalculationInput = useMemo<CalculationInput>(() => {
    const rawSalario = parseFloat(salarioBruto) || 0;
    const rawHoras50 = parseFloat(horas50) || 0;
    const rawHoras100 = parseFloat(horas100) || 0;
    const rawInsalubridadeValor = parseFloat(insalubridadeValorFix) || 0;
    const rawDiasUteis = parseInt(diasUteis) || DEFAULT_DIAS_UTEIS;
    const rawDomingosFeriados = parseInt(domingosFeriados) ?? DEFAULT_DOMINGOS_FERIADOS;
    const rawSalarioMinimo = parseFloat(salarioMinimoRef) || SALARIO_MINIMO_2026;

    return {
      salarioBruto: rawSalario,
      horas50: rawHoras50,
      horas100: rawHoras100,
      insalubridade: rawInsalubridadeValor,
      divisorMensal: divisorMensal,
      diasUteis: rawDiasUteis,
      domingosFeriados: rawDomingosFeriados,
      insalubridadeBase,
      insalubridadePercentual,
      salarioMinimoReferencia: rawSalarioMinimo,
      fgtsAliquota: fgtsAliquota
    };
  }, [
    salarioBruto, 
    horas50, 
    horas100, 
    insalubridadeValorFix, 
    divisorMensal, 
    diasUteis, 
    domingosFeriados, 
    insalubridadeBase, 
    insalubridadePercentual,
    salarioMinimoRef,
    fgtsAliquota
  ]);

  // Handle name change save
  const [results] = useState<any>(null); // Kept for backwards compatibility but we rely on manual calculations

  // Handler to manually compute the result
  const handleTriggerCalculate = () => {
    setCalculatedData({
      input: currentCalculationInput,
      result: calculateOvertime(currentCalculationInput)
    });
    
    // Scroll smoothly to results card
    setTimeout(() => {
      const element = document.getElementById('calculo-detalhado');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const handleSaveName = () => {
    if (nameInput.trim()) {
      setUsername(nameInput.trim());
    }
    setIsEditingName(false);
  };

  // Handler to Save item to history list
  const handleSaveToHistory = () => {
    if (!calculatedData) {
      setSuccessToast("Por favor, clique em 'Calcular Resultado' antes de salvar no histórico!");
      setTimeout(() => setSuccessToast(null), 3000);
      return;
    }

    const now = new Date();
    const formattedDate = now.toLocaleDateString('pt-BR');
    
    const entryId = 'clt_over_' + Date.now();
    const newEntry: HistoryEntry = {
      id: entryId,
      username: username,
      dateStr: formattedDate,
      year: referenceYear,
      input: { ...calculatedData.input },
      result: { ...calculatedData.result },
      timestamp: Date.now()
    };

    const updatedHistory = [newEntry, ...history];
    saveHistoryToStorage(updatedHistory);
    
    setSuccessToast("Simulação salva com sucesso no Histórico!");
    setTimeout(() => setSuccessToast(null), 3000);
  };

  // Handler to populate calculator inputs from a history entry
  const handleLoadHistoryEntry = (entry: HistoryEntry) => {
    setSalarioBruto(entry.input.salarioBruto.toString());
    setHoras50(entry.input.horas50.toString());
    setHoras100(entry.input.horas100.toString());
    setInsalubridadeBase(entry.input.insalubridadeBase);
    setInsalubridadePercentual(entry.input.insalubridadePercentual);
    setInsalubridadeValorFix(entry.input.insalubridade.toString());
    setDivisorMensal(entry.input.divisorMensal);
    setDiasUteis(entry.input.diasUteis.toString());
    setDomingosFeriados(entry.input.domingosFeriados.toString());
    
    if (entry.input.fgtsAliquota !== undefined) {
      setFgtsAliquota(entry.input.fgtsAliquota);
    } else {
      setFgtsAliquota(8);
    }
    
    if (entry.input.salarioMinimoReferencia) {
      setSalarioMinimoRef(entry.input.salarioMinimoReferencia.toString());
    }
    if (entry.year) {
      setReferenceYear(entry.year);
    }

    // Load with calculation completed!
    setCalculatedData({
      input: entry.input,
      result: entry.result
    });
    
    setSuccessToast(`Cálculo de ${entry.username} (${entry.dateStr}) foi restaurado na tela!`);
    setTimeout(() => setSuccessToast(null), 3000);
  };

  // Handler to remove a history entry
  const handleDeleteHistoryEntry = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering loading entry on item click
    const filtered = history.filter(item => item.id !== id);
    saveHistoryToStorage(filtered);
  };

  // Clear all saved history
  const handleClearHistory = () => {
    if (window.confirm("Deseja realmente limpar todo o histórico de simulações salvas?")) {
      saveHistoryToStorage([]);
    }
  };

  // Quick preset loader helper
  const handleLoadPreset = (type: 'padrao' | 'estudante' | 'premium') => {
    let rawSalario = '2800';
    let rawHoras50 = '15';
    let rawHoras100 = '4';
    let rawInsalBase: 'percentual' | 'valor' = 'percentual';
    let rawInsalPerc = 20;
    let rawInsalVal = '302.40';
    let div = 220;

    if (type === 'padrao') {
      rawSalario = '2800';
      rawHoras50 = '15';
      rawHoras100 = '4';
      rawInsalBase = 'percentual';
      rawInsalPerc = 20;
      rawInsalVal = (0.2 * (parseFloat(salarioMinimoRef) || SALARIO_MINIMO_2026)).toFixed(2);
      div = 220;
    } else if (type === 'estudante') {
      rawSalario = '1412';
      rawHoras50 = '8';
      rawHoras100 = '0';
      rawInsalBase = 'percentual';
      rawInsalPerc = 10;
      rawInsalVal = (0.1 * (parseFloat(salarioMinimoRef) || SALARIO_MINIMO_2026)).toFixed(2);
      div = 180;
    } else if (type === 'premium') {
      rawSalario = '6500';
      rawHoras50 = '22';
      rawHoras100 = '10';
      rawInsalBase = 'valor';
      rawInsalPerc = 0;
      rawInsalVal = '500.00';
      div = 220;
    }

    setSalarioBruto(rawSalario);
    setHoras50(rawHoras50);
    setHoras100(rawHoras100);
    setInsalubridadeBase(rawInsalBase);
    setInsalubridadePercentual(rawInsalPerc);
    setInsalubridadeValorFix(rawInsalVal);
    setDivisorMensal(div);
    setFgtsAliquota(8);

    // Auto-calculate loaded preset
    const presetInput: CalculationInput = {
      salarioBruto: parseFloat(rawSalario) || 0,
      horas50: parseFloat(rawHoras50) || 0,
      horas100: parseFloat(rawHoras100) || 0,
      insalubridade: parseFloat(rawInsalVal) || 0,
      divisorMensal: div,
      diasUteis: parseInt(diasUteis) || DEFAULT_DIAS_UTEIS,
      domingosFeriados: parseInt(domingosFeriados) ?? DEFAULT_DOMINGOS_FERIADOS,
      insalubridadeBase: rawInsalBase,
      insalubridadePercentual: rawInsalPerc,
      salarioMinimoReferencia: parseFloat(salarioMinimoRef) || SALARIO_MINIMO_2026,
      fgtsAliquota: 8
    };

    setCalculatedData({
      input: presetInput,
      result: calculateOvertime(presetInput)
    });
  };

  // Clear inputs helper
  const handleReset = () => {
    setSalarioBruto('');
    setHoras50('');
    setHoras100('');
    setInsalubridadeValorFix('0');
    setInsalubridadeBase('percentual');
    setInsalubridadePercentual(0);
    setDivisorMensal(220);
    setDiasUteis('26');
    setDomingosFeriados('4');
    setFgtsAliquota(8);
    setCalculatedData(null);
  };

  // Pre-calculated insalubridade value for current state for visual reference
  const derivedInsalubridadeVal = useMemo(() => {
    const parsedMin = parseFloat(salarioMinimoRef) || SALARIO_MINIMO_2026;
    if (insalubridadeBase === 'percentual') {
      return (insalubridadePercentual / 100) * parsedMin;
    }
    return parseFloat(insalubridadeValorFix) || 0;
  }, [insalubridadeBase, insalubridadePercentual, insalubridadeValorFix, salarioMinimoRef]);

  // Dynamic dark-theme style properties
  const isDark = theme.isDark;
  const cardClass = isDark 
    ? 'bg-zinc-950 border border-zinc-800/80 text-zinc-100 shadow-lg shadow-black/40' 
    : 'bg-white border border-slate-150 text-slate-800 shadow-sm';
  const textTitleClass = isDark ? 'text-amber-400 font-extrabold' : 'text-slate-800 font-extrabold';
  const textMutedClass = isDark ? 'text-zinc-400' : 'text-slate-500';
  const textSubtleClass = isDark ? 'text-zinc-500 font-medium' : 'text-slate-400';
  const bgSubtleClass = isDark ? 'bg-black/60 border border-zinc-850' : 'bg-slate-50 border border-slate-100';
  const textBoldClass = isDark ? 'text-zinc-200' : 'text-slate-800';

  // Dynamic consolidado card colors based on selected theme
  const consolidadoStyle = useMemo(() => {
    switch (theme.id) {
      case 'vinho':
        return {
          bg: 'from-red-950 via-stone-950 to-red-950 border-red-900/60',
          headerText: 'text-red-300',
          badgeBg: 'bg-red-500 text-white',
          borderT: 'border-red-900/40',
        };
      case 'azul':
        return {
          bg: 'from-blue-950 via-slate-950 to-slate-950 border-blue-900/60',
          headerText: 'text-sky-300',
          badgeBg: 'bg-blue-600 text-white',
          borderT: 'border-blue-900/40',
        };
      case 'esmeralda':
        return {
          bg: 'from-emerald-950 via-stone-950 to-emerald-950 border-emerald-900/60',
          headerText: 'text-emerald-300',
          badgeBg: 'bg-emerald-600 text-white',
          borderT: 'border-emerald-900/40',
        };
      case 'sunset':
        return {
          bg: 'from-amber-950 via-stone-950 to-amber-950 border-amber-900/60',
          headerText: 'text-amber-300',
          badgeBg: 'bg-amber-600 text-white',
          borderT: 'border-amber-900/40',
        };
      case 'esquilo':
        return {
          bg: 'from-slate-800 via-slate-900 to-slate-950 border-slate-700',
          headerText: 'text-slate-300',
          badgeBg: 'bg-slate-600 text-white',
          borderT: 'border-slate-800',
        };
      case 'dark-gold':
      default:
        return {
          bg: 'from-black via-zinc-950 to-black border-zinc-900',
          headerText: 'text-amber-400',
          badgeBg: 'bg-gradient-to-r from-amber-500 to-yellow-500 text-black',
          borderT: 'border-zinc-800',
        };
    }
  }, [theme.id]);

  return (
    <div className={`min-h-screen bg-gradient-to-b ${theme.bgGradient} transition-all duration-300 pb-16`}>
      
      {/* Dynamic Alert Messages */}
      {successToast && (
        <div className="fixed bottom-4 right-4 z-50 bg-slate-900 border border-slate-700 text-white text-xs font-semibold py-3 px-5 rounded-xl shadow-lg flex items-center gap-2 animate-bounce">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>{successToast}</span>
        </div>
      )}

      {/* Top Banner & User Meta */}
      <div className={`transition-colors duration-300 shadow-sm border-b ${isDark ? 'bg-zinc-950 border-zinc-900' : 'bg-white border-slate-100'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            
            {/* User Details Left */}
            <div className="flex items-center gap-3">
              <div className={`p-2.5 rounded-full ${theme.primary} shadow-xs shrink-0`}>
                <User className={`w-5 h-5 ${isDark ? 'text-black' : 'text-white'}`} />
              </div>
              <div className="space-y-0.5">
                <div className="flex items-center gap-2 flex-wrap">
                  {isEditingName ? (
                    <div className="flex items-center gap-1.5 mt-1">
                      <input 
                        type="text" 
                        value={nameInput} 
                        onChange={(e) => setNameInput(e.target.value)}
                        className={`border rounded px-2.5 py-0.5 text-xs font-semibold focus:outline-none w-44 ${isDark ? 'bg-black border-zinc-800 focus:border-amber-500 text-white' : 'border-slate-300 focus:border-slate-500'}`} 
                        placeholder="Nome do Colaborador"
                        onKeyDown={(e) => { if(e.key === 'Enter') handleSaveName(); }}
                        autoFocus
                      />
                      <button 
                        onClick={handleSaveName}
                        className={`p-1 rounded bg-emerald-50 text-emerald-700 hover:bg-emerald-100 transition-colors cursor-pointer`}
                        title="Salvar"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <span className="text-xs text-slate-400 font-bold uppercase tracking-wide">Colaborador:</span>
                      <span className={`font-extrabold text-sm ${isDark ? 'text-white' : 'text-slate-800'}`}>{username}</span>
                      <button 
                        onClick={() => { setNameInput(username); setIsEditingName(true); }}
                        className="text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
                        title="Editar nome"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                    </>
                  )}
                </div>
                
                {/* Date Reference Display */}
                <div className="flex items-center gap-1.5 text-xs text-slate-500 font-semibold">
                  <CalendarIcon className="w-3.5 h-3.5 text-slate-400" />
                  <span className={isDark ? 'text-zinc-400 font-medium' : 'text-slate-500'}>Quinta-feira, 21 de Maio de {referenceYear}</span>
                </div>
              </div>
            </div>

            {/* Central Information Widget */}
            <div className={`hidden lg:flex items-center gap-3 p-2 rounded-xl border ${isDark ? 'bg-black/60 border-zinc-850 text-slate-200' : 'bg-slate-50 border-slate-100'}`}>
              <div className="text-right">
                <p className="text-[10px] text-slate-400 font-bold uppercase">Referência Mínimo</p>
                <p className={`text-xs font-extrabold font-mono ${isDark ? 'text-amber-400' : 'text-slate-800'}`}>{formatCurrency(parseFloat(salarioMinimoRef) || SALARIO_MINIMO_2026)}</p>
              </div>
              <div className={`border-l h-8 ${isDark ? 'border-zinc-800' : 'border-slate-200'}`}></div>
              <div>
                <p className="text-[10px] text-slate-400 font-bold uppercase">Exercício</p>
                <p className={`text-xs font-extrabold ${isDark ? 'text-slate-205' : 'text-slate-800'}`}>{referenceYear}</p>
              </div>
            </div>

            {/* Right Side Theme Switcher and Config Switcher */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full md:w-auto self-stretch md:self-auto shrink-0 justify-end">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowSettingsCard(!showSettingsCard)}
                  className={`p-2 rounded-xl border transition-all inline-flex items-center gap-1.5 cursor-pointer ${
                    showSettingsCard 
                      ? `${theme.primary} border-transparent shadow` 
                      : (isDark ? 'bg-black border-zinc-800 text-zinc-300 hover:bg-zinc-900' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50')
                  }`}
                  title="Configurações globais e de cores"
                >
                  <Settings2 className="w-4 h-4" />
                  <span className="text-xs font-bold">Opções</span>
                </button>
              </div>

              {/* Theme Fast bar */}
              <div className={`flex p-1 rounded-xl border w-full sm:w-auto ${isDark ? 'bg-black border-zinc-800' : 'bg-slate-100 border-slate-200'}`}>
                <div className="grid grid-cols-6 gap-0.5 w-full">
                  {COLOR_THEMES.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setSelectedThemeId(t.id)}
                      className={`py-1 px-1.5 text-center font-extrabold rounded-lg transition-all text-[9.5px] tracking-tight cursor-pointer ${
                        selectedThemeId === t.id 
                          ? `${t.primary} shadow-sm` 
                          : `${isDark ? 'text-zinc-400 hover:bg-zinc-900' : 'text-slate-500 hover:bg-white/40'}`
                      }`}
                      title={t.name}
                    >
                      {t.name.split(' ').slice(1).join(' ') || t.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Settings Panel Widget drawer */}
      {showSettingsCard && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4 animate-fade-in">
          <div className={`rounded-xl p-6 border-2 transition-all space-y-4 ${isDark ? 'bg-zinc-950 border-amber-500/30 text-zinc-100 shadow-md shadow-black/35' : 'bg-white rounded-2xl border-slate-150 shadow-md text-slate-800'}`}>
            <div className={`flex items-center justify-between border-b pb-2 ${isDark ? 'border-zinc-800/80' : 'border-slate-100'}`}>
              <h3 className="font-bold text-sm flex items-center gap-2">
                <Settings2 className={`w-4 h-4 ${theme.accent}`} />
                Painel de Configurações do Sistema e Temas de Cores
              </h3>
              <button 
                onClick={() => setShowSettingsCard(false)}
                className={`text-xs font-extrabold cursor-pointer transition-colors ${isDark ? 'text-amber-400 hover:text-white' : 'text-slate-400 hover:text-slate-700'}`}
              >
                [Fechar]
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Color themes list */}
              <div className="space-y-2">
                <span className={`text-xs font-bold uppercase tracking-wider block ${isDark ? 'text-amber-500/80' : 'text-slate-500'}`}>Estilo Visual do Aplicativo:</span>
                <div className="space-y-1.5">
                  {COLOR_THEMES.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => setSelectedThemeId(t.id)}
                      className={`w-full text-left py-2 px-3 rounded-lg text-xs font-bold border transition-all flex items-center justify-between cursor-pointer ${
                        selectedThemeId === t.id
                          ? `${t.primary} border-transparent shadow`
                          : (isDark ? 'bg-black text-zinc-300 border-zinc-800 hover:bg-zinc-900' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100')
                      }`}
                    >
                      <span>{t.name}</span>
                      {selectedThemeId === t.id && <Check className="w-3.5 h-3.5" />}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reference Values settings */}
              <div className="space-y-3">
                <span className={`text-xs font-bold uppercase tracking-wider block ${isDark ? 'text-amber-500/80' : 'text-slate-500'}`}>Valores Legislação Base:</span>
                
                <div className="space-y-2.5">
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold flex justify-between">
                      <span className={isDark ? 'text-zinc-200' : 'text-slate-650'}>Salário Mínimo de Referência (R$)</span>
                      <span className="text-slate-400 font-normal">Base para grau de insalubridade</span>
                    </label>
                    <div className="relative">
                      <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none text-xs font-bold text-slate-400">R$</span>
                      <input 
                        type="number" 
                        value={salarioMinimoRef}
                        onChange={(e) => { setSalarioMinimoRef(e.target.value); setCalculatedData(null); }}
                        step="10"
                        className={`w-full text-xs font-bold rounded-lg pl-8 pr-3 py-2 border outline-none transition-colors ${isDark ? 'bg-black text-white border-zinc-800 focus:border-amber-500' : 'bg-slate-50 text-slate-800 border-slate-200 focus:border-slate-500 focus:bg-white'}`}
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className={`text-[11px] font-bold ${isDark ? 'text-zinc-200' : 'text-slate-650'}`}>Ano Civil Fiscal de Exercício</label>
                    <input 
                      type="number" 
                      value={referenceYear}
                      onChange={(e) => { setReferenceYear(parseInt(e.target.value) || 2026); setCalculatedData(null); }}
                      className={`w-full text-xs font-bold rounded-lg px-3 py-2 border outline-none transition-colors ${isDark ? 'bg-black text-white border-zinc-800 focus:border-amber-500' : 'bg-slate-50 text-slate-800 border-slate-200 focus:border-slate-500 focus:bg-white'}`}
                    />
                  </div>
                </div>
              </div>

              {/* Informational help panel */}
              <div className={`p-4 rounded-xl space-y-2 text-xs leading-relaxed self-start border ${isDark ? 'bg-slate-950/70 border-slate-800/80 text-slate-305' : 'bg-slate-50 border-slate-150 text-slate-600'}`}>
                <h4 className={`font-bold flex items-center gap-1.5 ${isDark ? 'text-slate-200' : 'text-slate-705'}`}>
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  Personalização Dinâmica
                </h4>
                <p>
                  As alterações feitas nestas opções se aplicam instantaneamente ao mecanismo de cálculo! 
                  Se você alterar o salário mínimo de referência, o percentual de insalubridade de 10%/20%/40% se ajustará automaticamente ao novo patamar financeiro.
                </p>
                <div className="pt-1 text-[10px] text-slate-400 font-mono">
                  Salvamento persistente em escopo local com suporte a múltiplos holerites.
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        
        {/* Title Presentation */}
        <div className="mb-6 space-y-1">
          <h1 className={`text-2xl sm:text-3xl font-black tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
            Calculadora de Horas Extras | CLT & DSR
          </h1>
          <p className={`text-xs sm:text-sm leading-relaxed ${isDark ? 'text-zinc-300' : 'text-slate-500'}`}>
            Simule com precisão o valor de suas horas trabalhadas além da jornada, incluindo reflexos automáticos sobre o Descanso Semanal Remunerado (DSR) e o adicional de insalubridade.
          </p>
        </div>

        {/* Quick Presets row */}
        <div className={`flex flex-wrap items-center gap-2 mb-6 p-3 rounded-2xl border transition-all shadow-xs ${isDark ? 'bg-zinc-950 border-zinc-800' : 'bg-white border-slate-100/80'}`}>
          <span className={`text-xs font-bold px-2 flex items-center gap-1 ${isDark ? 'text-zinc-300' : 'text-slate-400'}`}>
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            Simulações Prontas de Cenários:
          </span>
          <button 
            type="button"
            onClick={() => handleLoadPreset('padrao')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition-colors cursor-pointer ${isDark ? 'bg-black text-zinc-350 border-zinc-800 hover:bg-zinc-900 hover:text-white' : 'bg-slate-50 text-slate-705 font-semibold hover:bg-slate-100 border-slate-200'}`}
          >
            Exemplo CLT Padrão (220h)
          </button>
          <button 
            type="button"
            onClick={() => handleLoadPreset('estudante')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition-colors cursor-pointer ${isDark ? 'bg-black text-zinc-350 border-zinc-800 hover:bg-zinc-900 hover:text-white' : 'bg-slate-50 text-slate-705 font-semibold hover:bg-slate-100 border-slate-200'}`}
          >
            Exemplo Turno Reduzido (180h)
          </button>
          <button 
            type="button"
            onClick={() => handleLoadPreset('premium')}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition-colors cursor-pointer ${isDark ? 'bg-black text-zinc-350 border-zinc-800 hover:bg-zinc-900 hover:text-white' : 'bg-slate-50 text-slate-705 font-semibold hover:bg-slate-100 border-slate-200'}`}
          >
            Liderança + Insalubridade Fixa
          </button>
          <button 
            type="button"
            onClick={handleReset}
            className={`ml-auto px-2.5 py-1.5 text-xs font-extrabold rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer border-none bg-transparent ${isDark ? 'text-rose-400 hover:bg-black hover:text-rose-350' : 'text-red-505 hover:bg-rose-50'}`}
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Limpar Form
          </button>
        </div>

        {/* Grid Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Panel (Takes 5 columns) - Inputs & Saved History */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Calculator Inputs Card */}
            <div className={`rounded-xl border p-6 transition-all space-y-5 ${isDark ? 'bg-zinc-950 border-zinc-800' : 'bg-white border-slate-150 shadow-sm'}`}>
              <div className={`flex items-center justify-between border-b pb-3 ${isDark ? 'border-zinc-800' : 'border-slate-100'}`}>
                <h2 className={`text-sm font-extrabold flex items-center gap-2 ${textTitleClass}`}>
                  <Settings2 className={`w-4 h-4 ${theme.accent}`} />
                  Variáveis de Simulação (CLT)
                </h2>
                <span className={`text-[9px] tracking-wider font-extrabold px-2 py-0.5 rounded border ${theme.badge}`}>
                  Ano: {referenceYear}
                </span>
              </div>

              {/* Form entries */}
              <div className="space-y-4">
                
                {/* 1. Salário Bruto */}
                <div className="space-y-1.5">
                  <label className="text-xs font-extrabold flex items-center justify-between">
                    <span className={isDark ? 'text-zinc-200' : 'text-slate-700'}>Salário bruto (R$)</span>
                    <span className="text-[10px] text-zinc-500 font-normal">Valor de registro na carteira CTPS</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <span className="text-sm font-bold">R$</span>
                    </div>
                    <input
                      type="number"
                      value={salarioBruto}
                      onChange={(e) => { setSalarioBruto(e.target.value); setCalculatedData(null); }}
                      placeholder="Ex: 3000"
                      min="0"
                      className={`w-full text-sm font-bold rounded-xl pl-10 pr-4 py-3 border transition-all outline-none focus:ring-2 ${isDark ? 'bg-black text-white border-zinc-800 focus:ring-amber-500/30 focus:border-amber-500' : 'bg-slate-50/50 hover:bg-slate-50 focus:bg-white text-slate-800 focus:ring-indigo-100 focus:border-indigo-400'}`}
                    />
                  </div>
                </div>

                {/* 2. Adicional de Insalubridade Row option */}
                <div className={`space-y-1.5 p-4 rounded-xl border ${isDark ? 'bg-black/60 border-zinc-850 text-white' : 'bg-slate-50/70 border-slate-150'}`}>
                  <label className="text-xs font-extrabold flex items-center justify-between mb-2">
                    <span className={`flex items-center gap-1 ${isDark ? 'text-zinc-200' : 'text-slate-700'}`}>Adicional de Insalubridade</span>
                    <span className="text-[10px] text-zinc-500 font-normal">Súmula 139 do TST</span>
                  </label>
                  
                  {/* Select approach */}
                  <div className={`grid grid-cols-2 p-1 rounded-lg text-xs font-bold mb-3 ${isDark ? 'bg-zinc-950 border border-zinc-900' : 'bg-slate-200/60'}`}>
                    <button
                      type="button"
                      onClick={() => { setInsalubridadeBase('percentual'); setCalculatedData(null); }}
                      className={`py-1.5 rounded-md transition-all cursor-pointer ${
                        insalubridadeBase === 'percentual' 
                          ? (isDark ? 'bg-black text-amber-400 border border-zinc-800' : 'bg-white text-slate-850 shadow-xs') 
                          : (isDark ? 'text-zinc-400 hover:text-white' : 'text-slate-500 hover:text-slate-800')
                      }`}
                    >
                      % Grau do Risco
                    </button>
                    <button
                      type="button"
                      onClick={() => { setInsalubridadeBase('valor'); setCalculatedData(null); }}
                      className={`py-1.5 rounded-md transition-all cursor-pointer ${
                        insalubridadeBase === 'valor' 
                          ? (isDark ? 'bg-black text-amber-400 border border-zinc-805' : 'bg-white text-slate-850 shadow-xs') 
                          : (isDark ? 'text-zinc-400 hover:text-white' : 'text-slate-500 hover:text-slate-800')
                      }`}
                    >
                      Valor Customizado R$
                    </button>
                  </div>

                  {insalubridadeBase === 'percentual' ? (
                    <div className="space-y-2.5">
                      <div className="grid grid-cols-4 gap-1.5">
                        {[0, 10, 20, 40].map((perc) => (
                          <button
                            key={perc}
                            type="button"
                            onClick={() => { setInsalubridadePercentual(perc); setCalculatedData(null); }}
                            className={`py-1.5 text-xs font-extrabold rounded-lg border transition-all cursor-pointer ${
                              insalubridadePercentual === perc
                                ? `${theme.primary} border-transparent shadow-xs text-slate-950`
                                : (isDark ? 'bg-zinc-900 text-zinc-350 border-zinc-800 hover:text-white' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300')
                            }`}
                          >
                            {perc === 0 ? 'Sem' : `${perc}%`}
                          </button>
                        ))}
                      </div>
                      {insalubridadePercentual > 0 && (
                        <div className="text-[11px] text-zinc-500 leading-tight">
                          Equivale a <strong className={`font-extrabold ${isDark ? 'text-amber-400' : 'text-slate-800'}`}>{formatCurrency(derivedInsalubridadeVal)}</strong> adicionados ao cálculo (Grau {insalubridadePercentual === 10 ? 'Mínimo' : insalubridadePercentual === 20 ? 'Médio' : 'Máximo'}).
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 text-xs font-bold">
                        R$
                      </div>
                      <input
                        type="number"
                        value={insalubridadeValorFix}
                        onChange={(e) => { setInsalubridadeValorFix(e.target.value); setCalculatedData(null); }}
                        placeholder="Ex: 300,00"
                        min="0"
                        className={`w-full text-xs font-bold rounded-lg pl-8 pr-4 py-2 border transition-all outline-none focus:ring-2 ${isDark ? 'bg-zinc-900 border-zinc-800 text-white focus:border-amber-500' : 'bg-white text-slate-800 border-slate-200'}`}
                      />
                    </div>
                  )}
                </div>

                {/* 3. Horas extras a 50% */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-extrabold flex items-center gap-1.5">
                      <span className={isDark ? 'text-zinc-200' : 'text-slate-700'}>Horas extras a 50% (dias úteis)</span>
                      <span className={`inline-flex text-[9px] border px-1.5 rounded font-extrabold ${isDark ? 'bg-black border-zinc-800 text-zinc-400' : 'bg-slate-100 text-slate-500'}`}>Seg a Sáb</span>
                    </label>
                    <span className="text-[10px] text-slate-400 italic">Multiplicador 1.5</span>
                  </div>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Clock className="w-4 h-4" />
                    </div>
                    <input
                      type="number"
                      value={horas50}
                      onChange={(e) => { setHoras50(e.target.value); setCalculatedData(null); }}
                      placeholder="Qtd. Horas"
                      min="0"
                      className={`w-full text-sm font-bold rounded-xl pl-10 pr-16 py-3 border transition-all outline-none focus:ring-2 ${isDark ? 'bg-black text-white border-zinc-800 focus:ring-amber-500/20 focus:border-amber-500' : 'bg-slate-50/50 hover:bg-slate-50 focus:bg-white text-slate-800 focus:ring-indigo-100 focus:border-indigo-400'}`}
                    />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                      <span className="text-[11px] text-slate-400 font-bold">horas</span>
                    </div>
                  </div>
                </div>

                {/* 4. Horas extras a 100% */}
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center">
                    <label className="text-xs font-extrabold flex items-center gap-1.5">
                      <span className={isDark ? 'text-zinc-200' : 'text-slate-705'}>Horas extras a 100% (domingos/feriados)</span>
                      <span className={`inline-flex text-[9px] border px-1.5 rounded font-extrabold ${isDark ? 'bg-black border-zinc-800 text-zinc-400' : 'bg-slate-100 text-slate-500'}`}>Feriados</span>
                    </label>
                    <span className="text-[10px] text-slate-400 italic">Multiplicador 2.0</span>
                  </div>
                  <div className="relative text-xs">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                      <Clock className="w-4 h-4" />
                    </div>
                    <input
                      type="number"
                      value={horas100}
                      onChange={(e) => { setHoras100(e.target.value); setCalculatedData(null); }}
                      placeholder="Qtd. Horas"
                      min="0"
                      className={`w-full text-sm font-bold rounded-xl pl-10 pr-16 py-3 border transition-all outline-none focus:ring-2 ${isDark ? 'bg-black text-white border-zinc-800 focus:ring-amber-500/20 focus:border-amber-500' : 'bg-slate-50/50 hover:bg-slate-50 focus:bg-white text-slate-805 focus:ring-indigo-100 focus:border-indigo-400'}`}
                    />
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-slate-400 font-bold">
                      horas
                    </div>
                  </div>
                </div>

                {/* Advanced parameters trigger drawer */}
                <div className={`border-t pt-3 ${isDark ? 'border-zinc-800' : 'border-slate-100'}`}>
                  <button
                    type="button"
                    onClick={() => setShowAdvanced(!showAdvanced)}
                    className={`w-full flex items-center justify-between text-xs font-bold transition-colors cursor-pointer border-none bg-transparent focus:outline-none ${isDark ? 'text-zinc-400 hover:text-white' : 'text-slate-500 hover:text-slate-805'}`}
                  >
                    <span className="flex items-center gap-1.5">
                      <Settings2 className="w-3.5 h-3.5" />
                      Variáveis de Calendário e DSR
                    </span>
                    <span className={`text-[10px] py-0.5 px-2 rounded border ${isDark ? 'bg-black border-zinc-800 text-zinc-350' : 'bg-slate-100'}`}>
                      {showAdvanced ? 'Recolher 🡡' : 'Customizar 🡣'}
                    </span>
                  </button>

                  {showAdvanced && (
                    <div className={`mt-3.5 p-4 rounded-xl space-y-4 border animate-fade-in text-xs ${isDark ? 'bg-black/85 border-zinc-800/80 text-white' : 'bg-slate-50 border-slate-150'}`}>
                      <div className="space-y-1.5">
                        <label className="text-[11px] font-bold flex justify-between">
                          <span className={isDark ? 'text-zinc-200' : 'text-slate-700'}>Divisor de Carga Horária</span>
                          <span className="text-slate-400 font-medium">Divisores CLT padrão</span>
                        </label>
                        <div className="grid grid-cols-4 gap-1">
                          {[150, 180, 200, 220].map((div) => (
                            <button
                              type="button"
                              key={div}
                              onClick={() => { setDivisorMensal(div); setCalculatedData(null); }}
                              className={`py-1.5 font-bold rounded-md text-center border transition-all cursor-pointer ${
                                divisorMensal === div
                                  ? `${theme.primary} border-transparent shadow-xs text-slate-950 font-black`
                                  : (isDark ? 'bg-zinc-900 text-zinc-350 border-zinc-805' : 'bg-white text-slate-600 border-slate-200')
                              }`}
                            >
                              {div}h
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className={`border-t pt-3 space-y-3 ${isDark ? 'border-zinc-800/80' : 'border-slate-200/60'}`}>
                        <span className={`text-[11px] font-bold block ${isDark ? 'text-zinc-200' : 'text-slate-700'}`}>Meses Específicos (Cálculo de Reflexo DSR)</span>
                        <div className="grid grid-cols-2 gap-2">
                          <div className="space-y-1">
                            <label className="text-[10px] text-slate-400 font-bold">Dias Úteis</label>
                            <input 
                              type="number"
                              value={diasUteis}
                              onChange={(e) => { setDiasUteis(e.target.value); setCalculatedData(null); }}
                              min="1"
                              className={`w-full p-2 text-xs font-bold rounded border outline-none ${isDark ? 'bg-zinc-900 text-white border-zinc-800 focus:border-amber-500' : 'bg-white text-slate-800 border-slate-200'}`}
                            />
                          </div>
                          <div className="space-y-1">
                            <label className="text-[10px] text-slate-400 font-bold font-sans">Domingos / Feriados</label>
                            <input 
                              type="number"
                              value={domingosFeriados}
                              onChange={(e) => { setDomingosFeriados(e.target.value); setCalculatedData(null); }}
                              min="0"
                              className={`w-full p-2 text-xs font-bold rounded border outline-none ${isDark ? 'bg-zinc-900 text-white border-zinc-800 focus:border-amber-500' : 'bg-white text-slate-800 border-slate-200'}`}
                            />
                          </div>
                        </div>
                        <p className="text-[10px] text-slate-400 leading-normal font-sans">
                          O DSR sobre as extras divide as horas pelos dias de trabalho útil ({diasUteis}) e multiplica pelos domingos/feriados do mês ({domingosFeriados}).
                        </p>
                      </div>

                      <div className={`border-t pt-3 space-y-2.5 ${isDark ? 'border-zinc-800/80' : 'border-slate-200/60'}`}>
                        <label className="text-[11px] font-bold flex justify-between">
                          <span className={isDark ? 'text-zinc-200' : 'text-slate-700'}>Alíquota de Depósito do FGTS</span>
                          <span className="text-slate-400 font-medium">8% Padrão CLT</span>
                        </label>
                        <div className="grid grid-cols-3 gap-1">
                          {[
                            { label: '8% CLT', value: 8 },
                            { label: '2% Aprendiz', value: 2 },
                            { label: 'Sem FGTS', value: 0 }
                          ].map((alig) => (
                            <button
                              type="button"
                              key={alig.value}
                              onClick={() => { setFgtsAliquota(alig.value); setCalculatedData(null); }}
                              className={`py-1.5 font-bold rounded-md text-[10px] text-center border transition-all cursor-pointer ${
                                fgtsAliquota === alig.value
                                  ? `${theme.primary} border-transparent shadow-xs text-slate-950 font-black`
                                  : (isDark ? 'bg-zinc-900 text-zinc-350 border-zinc-805 hover:text-white' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300')
                              }`}
                            >
                              {alig.label}
                            </button>
                          ))}
                        </div>
                        <p className="text-[10px] text-slate-400 leading-normal font-sans">
                          O FGTS é depositado mensalmente pelo empregador com base em sua remuneração bruta total (salário + insalubridade + horas extras + de DSR).
                        </p>
                      </div>
                    </div>
                  )}
                </div>

              </div>

              {/* ACTIONS: CALCULAR & SALVAR */}
              <div className={`pt-3 border-t flex flex-col gap-2.5 ${isDark ? 'border-zinc-800' : 'border-slate-100'}`}>
                <button
                  type="button"
                  onClick={handleTriggerCalculate}
                  className={`w-full py-3.5 px-4 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shadow-md text-slate-950 ${theme.primary} ${theme.primaryHover}`}
                  id="btn-calcular-resultado"
                >
                  <Calculator className="w-5 h-5 animate-pulse" />
                  Calcular Resultado
                </button>

                <button
                  type="button"
                  onClick={handleSaveToHistory}
                  className={`w-full py-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer border shadow-xs ${isDark ? 'bg-black border-zinc-800 text-zinc-300 hover:bg-zinc-900' : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'}`}
                  id="btn-salvar-historico"
                >
                  <Save className="w-3.5 h-3.5" />
                  Salvar no Histórico
                </button>
              </div>

            </div>

            {/* Simulated state sum summary card */}
            <div className={`p-5 rounded-2xl bg-gradient-to-br transition-all border duration-300 ${consolidadoStyle.bg} text-white shadow-md space-y-2`}>
              <div className="flex items-center justify-between">
                <span className={`text-[10px] tracking-widest ${consolidadoStyle.headerText} uppercase font-extrabold`}>Consolidado Final Real</span>
                <span className={`font-mono text-[9px] py-0.5 px-2 rounded-full font-bold uppercase ${calculatedData ? consolidadoStyle.badgeBg : 'bg-zinc-800 text-zinc-300 animate-pulse'}`}>
                  {calculatedData ? 'Bruto Total' : 'Pendente'}
                </span>
              </div>
              <p className="text-3xl font-black font-mono tracking-tight text-white">
                {calculatedData ? formatCurrency(calculatedData.result.rendimentoBrutoTotal) : 'R$ --'}
              </p>
              <div className={`text-[11px] text-zinc-400 leading-normal border-t ${consolidadoStyle.borderT} pt-2 flex flex-col gap-1`}>
                <div className="flex justify-between">
                  <span>Vencimento Básico CLT:</span>
                  <span className="font-bold text-zinc-200">{formatCurrency(parseFloat(salarioBruto) || 0)}</span>
                </div>
                {derivedInsalubridadeVal > 0 && (
                  <div className="flex justify-between">
                    <span>Adicional Insalubridade:</span>
                    <span className="font-bold text-zinc-200">+{formatCurrency(derivedInsalubridadeVal)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Soma do Trabalho Extra:</span>
                  <span className="font-semibold text-emerald-400">
                    {calculatedData ? `+${formatCurrency(calculatedData.result.totalHorasExtras)}` : 'R$ --'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Reflexo em DSR:</span>
                  <span className="font-semibold text-emerald-400">
                    {calculatedData ? `+${formatCurrency(calculatedData.result.valorDsr)}` : 'R$ --'}
                  </span>
                </div>
                {calculatedData && calculatedData.result.valorFgts > 0 && (
                  <div className={`flex justify-between border-t ${consolidadoStyle.borderT} pt-1.5 mt-1 text-[10px] text-emerald-300`}>
                    <span>Depósito FGTS Estimado ({calculatedData.input.fgtsAliquota ?? 8}%):</span>
                    <span className="font-bold">+{formatCurrency(calculatedData.result.valorFgts)}</span>
                  </div>
                )}
              </div>
            </div>

            {/* HISTÓRICO DE CÁLCULOS WORKFLOW (Saved items display) */}
            <div className={`rounded-xl border p-6 transition-all space-y-4 ${isDark ? 'bg-zinc-950 border-zinc-800' : 'bg-white border-slate-150 shadow-sm'}`}>
              <div className={`flex items-center justify-between border-b pb-2 ${isDark ? 'border-zinc-800' : 'border-slate-100'}`}>
                <h3 className={`font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 ${isDark ? 'text-zinc-300' : 'text-slate-800'}`}>
                  <History className={`w-4 h-4 ${theme.accent}`} />
                  Salvos: Histórico de Simulações
                </h3>
                {history.length > 0 && (
                  <button
                    onClick={handleClearHistory}
                    className={`text-[10px] font-bold underline cursor-pointer bg-transparent border-none ${isDark ? 'text-rose-400 hover:text-rose-300' : 'text-red-500 hover:text-red-750'}`}
                    title="Limpar todos os salvos"
                  >
                    Limpar
                  </button>
                )}
              </div>

              {history.length === 0 ? (
                <div className={`text-center py-8 px-4 border border-dashed rounded-xl space-y-2 ${isDark ? 'bg-black/40 border-zinc-805' : 'bg-slate-50/50 border-slate-200'}`}>
                  <History className="w-8 h-8 text-zinc-600 mx-auto" />
                  <p className={`text-xs ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>Nenhum cálculo salvo ainda.</p>
                  <p className="text-[10px] text-zinc-550">
                    Preencha as informações do formulário acima e clique no botão <strong>"Salvar no Histórico"</strong> para criar registros.
                  </p>
                </div>
              ) : (
                <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                  {history.map((item) => (
                    <div
                      key={item.id}
                      onClick={() => handleLoadHistoryEntry(item)}
                      className={`group p-3 border rounded-xl flex flex-col gap-1 cursor-pointer transition-all ${isDark ? 'bg-black border-zinc-800 hover:bg-zinc-900/60 hover:border-amber-500/30 text-zinc-100' : 'bg-slate-50/40 hover:bg-slate-40 border-slate-150 hover:border-slate-350'}`}
                      title="Clique para restaurar este cálculo"
                    >
                      <div className="flex justify-between items-start gap-2">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className={`text-xs font-bold leading-tight ${isDark ? 'text-white' : 'text-slate-800'}`}>
                              {item.username}
                            </span>
                            <span className="text-[9px] text-slate-400 font-medium">
                              ({item.dateStr})
                            </span>
                          </div>
                          <p className="text-[10px] text-slate-450 leading-tight">
                            Salário: {formatCurrency(item.input.salarioBruto)} | Extras: {item.input.horas50}h50% / {item.input.horas100}h100%
                          </p>
                        </div>

                        {/* Delete entry icon */}
                        <button
                          type="button"
                          onClick={(e) => handleDeleteHistoryEntry(item.id, e)}
                          className={`p-1 rounded transition-colors border-none bg-transparent cursor-pointer ${isDark ? 'text-zinc-500 hover:text-rose-400 hover:bg-zinc-900/60' : 'text-slate-400 hover:text-red-600 hover:bg-red-50/50'}`}
                          title="Excluir simulação do histórico"
                        >
                          <Trash className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className={`border-t border-dashed my-1 ${isDark ? 'border-zinc-800' : 'border-slate-200/60'}`}></div>
                      <div className="flex justify-between items-baseline">
                        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Líquido Extraordinário:</span>
                        <span className={`text-xs font-black ${theme.accent}`}>
                          {formatCurrency(item.result.totalHorasExtras + item.result.valorDsr)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>

          {/* Right Panel (Takes 7 columns) - Results details, steps, educational content tabs */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* 1. Results detailed accordion logic or Pending calculation placeholder card */}
            {calculatedData ? (
              <ResultDetails 
                input={calculatedData.input}
                result={calculatedData.result}
                theme={theme}
              />
            ) : (
              <div className={`rounded-xl p-8 text-center space-y-5 py-12 border ${isDark ? 'bg-zinc-950 border-zinc-800 text-zinc-300' : 'bg-white border-slate-200 shadow-sm'}`} id="calculo-detalhado">
                <div className={`mx-auto p-4 rounded-full border shadow-inner w-16 h-16 flex items-center justify-center shrink-0 ${isDark ? 'bg-black border-zinc-800' : theme.badge}`}>
                  <Calculator className={`w-8 h-8 animate-pulse ${isDark ? 'text-amber-400' : 'text-slate-705'}`} />
                </div>
                <div className="max-w-md mx-auto space-y-2">
                  <h3 className={`text-base font-extrabold ${textTitleClass}`}>Cálculo de Extras Pendente</h3>
                  <p className={`text-xs leading-relaxed ${isDark ? 'text-zinc-400' : 'text-slate-500'}`}>
                    Você modificou as variáveis de simulação de horas extras. Para visualizar o demonstrativo de holerite detalhado com a discriminação dos adicionais e do DSR, clique no botão <strong className={isDark ? 'text-amber-400 font-extrabold' : 'text-slate-850'}>"Calcular Resultado"</strong> no painel esquerdo.
                  </p>
                </div>
                <div className="pt-2 flex justify-center flex-wrap gap-1.5 text-[10px] text-slate-450 font-mono">
                  <span>● Salário CLT</span>
                  <span>•</span>
                  <span>● Horas 50%</span>
                  <span>•</span>
                  <span>● Horas 100%</span>
                  <span>•</span>
                  <span>● Reflexo DSR</span>
                </div>
              </div>
            )}

            {/* 2. Educational tips guide */}
            <EducationalTips theme={theme} />

          </div>

        </div>

      </main>

      {/* Footer copyright */}
      <footer className={`mt-16 text-center text-xs max-w-lg mx-auto leading-relaxed border-t pt-6 px-4 ${isDark ? 'border-zinc-800/80 text-zinc-400' : 'border-slate-200/50 text-slate-450'}`}>
        <p>© 2026 Simulação de Direitos Trabalhistas de Horas Extras.</p>
        <p className="mt-1 font-mono text-[10px]">
          Baseado nas leis consolidadas do trabalho CLT e súmulas de precedentes do Tribunal Superior do Trabalho (TST) referente ao ano civil {referenceYear}.
        </p>
      </footer>

    </div>
  );
}
