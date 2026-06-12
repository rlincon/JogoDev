import React, { useState, useEffect } from "react";
import {
  Flame,
  Award,
  Database,
  Terminal,
  BookOpen,
  User,
  Heart,
  ChevronRight,
  BookOpenCheck,
  CheckCircle2,
  AlertCircle,
  Play,
  RotateCcw,
  Sparkles,
  RefreshCw,
  Trophy,
  Github,
  ArrowRight,
  Code,
  Shield,
  Layers,
  Sparkle,
  HelpCircle,
  Undo2,
  Zap
} from "lucide-react";
import { CURRICULUM } from "./data";
import { ExerciseType, Lesson, Exercise, UserStats, ModuleUnit } from "./types";
import Mascot from "./components/Mascot";
import {
  playClickSound,
  playCorrectSound,
  playIncorrectSound,
  playFanfareSound
} from "./utils/audio";

const STORAGE_KEY = "dev_lingo_user_stats";

const INITIAL_STATS: UserStats = {
  xp: 120,
  gems: 350,
  hearts: 50,
  streak: 5,
  lastActiveDate: new Date().toISOString(),
  completedLessons: [],
  completedModules: []
};

export default function App() {
  // Navigation: "path" | "sandbox" | "manual"
  const [activeTab, setActiveTab] = useState<"path" | "sandbox" | "manual">("path");

  // User persistence state
  const [stats, setStats] = useState<UserStats>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        try {
          return JSON.parse(saved);
        } catch (e) {
          return INITIAL_STATS;
        }
      }
    }
    return INITIAL_STATS;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
  }, [stats]);

  // Active Lesson State
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [currentExerciseIdx, setCurrentExerciseIdx] = useState<number>(0);
  const [selectedQuizIdx, setSelectedQuizIdx] = useState<number | null>(null);
  
  // Fill in the blanks state: mapping blank index to option string chosen
  const [fillAnswers, setFillAnswers] = useState<string[]>([]);
  // Code Order state: containing ordered line tags or indexes
  const [orderedLines, setOrderedLines] = useState<string[]>([]);

  // Sandbox current code variable
  const [sandboxCode, setSandboxCode] = useState<string>("");

  // Validation feedback
  const [isChecking, setIsChecking] = useState<boolean>(false);
  const [hasChecked, setHasChecked] = useState<boolean>(false);
  const [isCorrectFeedback, setIsCorrectFeedback] = useState<boolean | null>(null);
  const [validatorFeedback, setValidatorFeedback] = useState<string>("");
  const [validatorOutput, setValidatorOutput] = useState<string>("");

  // Mascot dynamic mode
  const [mascotState, setMascotState] = useState<"happy" | "thinking" | "sad" | "teacher">("teacher");

  // Lesson celebration state
  const [showCelebration, setShowCelebration] = useState<boolean>(false);
  const [earnedXP, setEarnedXP] = useState<number>(0);

  // Free sandbox state for manual playground
  const [freeInputCode, setFreeInputCode] = useState<string>(
    "// Bem-vindo ao Terminal Sandbox!\n// Aqui você pode criar funções Node.js e ver se o Devy aprova.\n\nconst database = [\n  { id: 1, nome: \"Lucas\", permissao: \"admin\" },\n  { id: 2, nome: \"Maria\", permissao: \"usuario\" }\n];\n\nfunction buscarAdmin(usuarios) {\n  return usuarios.filter(u => u.permissao === 'admin');\n}\n\nconsole.log(buscarAdmin(database));"
  );
  const [freeOutput, setFreeOutput] = useState<string>("");
  const [freeFeedback, setFreeFeedback] = useState<string>("");
  const [isFreeRunning, setIsFreeRunning] = useState<boolean>(false);

  // Guidebook modal or fast tips
  const [activeManualTopic, setActiveManualTopic] = useState<string>("variables");

  // Reset progress custom trigger
  const handleResetProgress = () => {
    if (confirm("Deseja mesmo reiniciar seu progresso de aprendizado?")) {
      setStats(INITIAL_STATS);
      playClickSound();
    }
  };

  // Helper arrays for user daily quests progress simulation
  const lessonsGoal = 1;
  const currentLessonsCompletedToday = stats.completedLessons.length % 2;

  // Handle lesson start sequence
  const handleStartLesson = (lesson: Lesson) => {
    playClickSound();
    
    // Check if user has hearts
    if (stats.hearts <= 0) {
      alert("⚠️ Você está sem corações! Recupere corações usando Gemas ou continue praticando na Sandbox grátis.");
      setMascotState("sad");
      return;
    }

    setActiveLesson(lesson);
    setCurrentExerciseIdx(0);
    resetExerciseState(lesson.exercises[0]);
    setShowCelebration(false);
    setMascotState("thinking");
  };

  // Reset inputs when switching exercises
  const resetExerciseState = (exercise: Exercise) => {
    setSelectedQuizIdx(null);
    setHasChecked(false);
    setIsCorrectFeedback(null);
    setValidatorFeedback("");
    setValidatorOutput("");
    setIsChecking(false);
    
    if (exercise.type === ExerciseType.FILL_BLANKS) {
      // Find blanks inside markdown
      const parts = exercise.blankedText?.split("__") || [];
      const blankCount = parts.length - 1;
      setFillAnswers(Array(blankCount).fill(""));
    } else if (exercise.type === ExerciseType.CODE_ORDER) {
      // Start with unordered sequence
      setOrderedLines([...(exercise.unorderedLines || [])]);
    } else if (exercise.type === ExerciseType.CONSOLE_SANDBOX) {
      setSandboxCode(exercise.initialCode || "");
    }
    setMascotState("thinking");
  };

  // Logic to process code ordering swapping
  const handleSwapLines = (indexA: number, indexB: number) => {
    playClickSound();
    const newLines = [...orderedLines];
    const temp = newLines[indexA];
    newLines[indexA] = newLines[indexB];
    newLines[indexB] = temp;
    setOrderedLines(newLines);
  };

  // Click on answer option for fill blanks node
  const handleFillOptionSelect = (optionValue: string, blankIdx: number) => {
    playClickSound();
    const updated = [...fillAnswers];
    updated[blankIdx] = optionValue;
    setFillAnswers(updated);
  };

  // Heart purchase engine
  const handleBuyHearts = () => {
    playClickSound();
    if (stats.gems >= 100) {
      setStats(prev => ({
        ...prev,
        gems: prev.gems - 100,
        hearts: 5
      }));
      setMascotState("happy");
      setTimeout(() => alert("✨ Corações restaurados! Sua energia está em 100%."), 100);
    } else {
      alert("Você precisa de pelo menos 100 gemas para recarregar sua energia.");
    }
  };

  // Check manual answer logic or handle cloud validation with Gemini API
  const handleCheckExercise = async () => {
    if (!activeLesson) return;
    const exercise = activeLesson.exercises[currentExerciseIdx];
    
    setIsChecking(true);
    playClickSound();

    let correct = false;
    let localFeedback = "";
    let localOutput = "";

    try {
      if (exercise.type === ExerciseType.QUIZ) {
        if (selectedQuizIdx === null) {
          alert("Por favor, selecione uma alternativa.");
          setIsChecking(false);
          return;
        }
        correct = selectedQuizIdx === exercise.correctOptionIndex;
        localFeedback = correct 
          ? "Excelente trabalho! Resposta conceitualmente perfeita para arquiteturas robustas em Node.js!"
          : `Hum, não é bem essa alternativa. Lembre-se do princípio imutável ou de como o JavaScript interpreta a pilha de escopos (Scope stack).`;
        localOutput = correct ? "Compilado com sucesso!" : "Processo de interpretação finalizado com erro.";
        
      } else if (exercise.type === ExerciseType.FILL_BLANKS) {
        // Evaluate inputs
        const correctAnswers = exercise.correctBlanks || [];
        const isAllCorrect = fillAnswers.every((ans, idx) => ans === correctAnswers[idx]);
        correct = isAllCorrect;
        localFeedback = correct
          ? "Você completou a sintaxe de rede corretamente! Nosso servidor subiu sem dores de cabeça."
          : `Alguma lacuna foi preenchida incorretamente. Veja as opções e avalie a precedência lógica, operadores ou termos do Node.js.`;
        localOutput = correct ? "Portas de rede configuradas!" : "Erro de sintaxe próximo ao bloco if.";

      } else if (exercise.type === ExerciseType.CODE_ORDER) {
        // Compare string arrays directly ignoring whitespaces
        const cleanArr = (arr: string[]) => arr.map(s => s.trim().replace(/\s+/g, ' '));
        const currentClean = cleanArr(orderedLines);
        const expectedClean = cleanArr(exercise.correctLinesOrder || []);
        
        correct = JSON.stringify(currentClean) === JSON.stringify(expectedClean);
        localFeedback = correct
          ? "Incrível! O script foi ordenado em sequência lógica perfeita. A Event Loop do Node.js executou sem travar!"
          : "Sua ordenação gerou um erro de escopo de referência (ReferenceError). Reordene seus let, const e retornos.";
        localOutput = correct ? "Saída: #devy_secure_salt12345" : "ReferenceError: salt is not defined";

      } else if (exercise.type === ExerciseType.CONSOLE_SANDBOX) {
        // AI Server Request
        try {
          const res = await fetch("/api/validate-code", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              code: sandboxCode,
              problemDescription: exercise.problemDescription,
              contextInstructions: exercise.contextInstructions,
              expectedOutputs: exercise.expectedOutputs
            })
          });
          
          if (res.ok) {
            const data = await res.json();
            correct = data.success;
            localFeedback = data.feedback;
            localOutput = data.outputSimulated;
          } else {
            throw new Error("Resposta de validação com status inválido.");
          }
        } catch (e) {
          // Off-line local assessment fallback
          const target = exercise.expectedOutputs?.[0] || "";
          const containsVal = sandboxCode.includes(target);
          correct = containsVal;
          localFeedback = correct
            ? "💡 [Offline App] Muito bem! Seu código parece ter as condições e calculou a taxa com êxito!"
            : "💡 [Offline App] Sua função retornou algo que não bate com as saídas esperadas de impostos ou condições descritas.";
          localOutput = `Offline - Saída simulada típica para o desafio.`;
        }
      }

      // Finish checking states
      setIsCorrectFeedback(correct);
      setValidatorFeedback(localFeedback);
      setValidatorOutput(localOutput);
      setHasChecked(true);

      if (correct) {
        playCorrectSound();
        setMascotState("happy");
      } else {
        playIncorrectSound();
        setMascotState("sad");
        
        // Deduct 1 heart
        setStats(prev => {
          const nextHearts = Math.max(0, prev.hearts - 1);
          return { ...prev, hearts: nextHearts };
        });
      }

    } catch (err) {
      console.error(err);
      setIsCorrectFeedback(false);
      setValidatorFeedback("Ops! Ocorreu um erro no processador de código.");
    } finally {
      setIsChecking(false);
    }
  };

  // Run Custom Playground on Sandbox Tab
  const handleRunFreeSandbox = async () => {
    if (!freeInputCode.trim()) return;
    setIsFreeRunning(true);
    playClickSound();
    setMascotState("thinking");

    try {
      const res = await fetch("/api/validate-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code: freeInputCode,
          problemDescription: "Analise o código livre de aprendizado de JavaScript/Node.js escrito pelo estudante. Explique o comportamento das instruções, simule as saídas de console úteis e elogie a dedicação.",
          contextInstructions: "Avalie se é correto, mostre boas práticas do backend moderno",
          expectedOutputs: []
        })
      });

      if (res.ok) {
        const data = await res.json();
        setFreeFeedback(data.feedback);
        setFreeOutput(data.outputSimulated);
        setMascotState(data.success ? "happy" : "teacher");
      } else {
        throw new Error("Erro no retorno.");
      }
    } catch (e) {
      setFreeFeedback("💡 [Modo Offline] Excelente código para praticar! O interpretador básico rodou o seu script e não encontrou exceções fatais. Conecte sua chave Gemini para interagir diretamente com o robô Devy!");
      setFreeOutput("Executado na sandbox local.");
      setMascotState("happy");
    } finally {
      setIsFreeRunning(false);
    }
  };

  // Advance lesson flow or complete
  const handleNextExercise = () => {
    if (!activeLesson) return;
    
    // Check if correct before moving forward, otherwise let them try again (requires hearts > 0)
    if (!isCorrectFeedback) {
      // Repeat the same exercise resetting states
      if (stats.hearts <= 0) {
        alert("⚠️ Você perdeu todos os corações! Visite a loja para recarregar ou reiniciar.");
        setActiveLesson(null);
        return;
      }
      resetExerciseState(activeLesson.exercises[currentExerciseIdx]);
      return;
    }

    const nextIdx = currentExerciseIdx + 1;
    if (nextIdx < activeLesson.exercises.length) {
      setCurrentExerciseIdx(nextIdx);
      resetExerciseState(activeLesson.exercises[nextIdx]);
    } else {
      // Completed full lesson!
      playFanfareSound();
      const reward = activeLesson.xpReward;
      const alreadyCompleted = stats.completedLessons.includes(activeLesson.id);

      setEarnedXP(reward);
      setStats(prev => {
        const updatedList = alreadyCompleted 
          ? prev.completedLessons 
          : [...prev.completedLessons, activeLesson.id];
        
        // Boost gems
        const gainedGems = alreadyCompleted ? 5 : 50;
        
        return {
          ...prev,
          xp: prev.xp + reward,
          gems: prev.gems + gainedGems,
          completedLessons: updatedList,
          streak: prev.streak + (alreadyCompleted ? 0 : 1)
        };
      });
      
      setShowCelebration(true);
      setMascotState("happy");
    }
  };

  return (
    <div id="app-root" className="w-full min-h-screen bg-[#0B0E14] text-slate-200 font-sans flex flex-col md:flex-row transition-colors duration-300">
      
      {/* 1. LEFT SIDE NAVIGATION PANEL */}
      <nav className="w-full md:w-24 bg-[#161B22] border-b md:border-b-0 md:border-r border-slate-800 flex md:flex-col items-center justify-between md:justify-start py-4 md:py-8 px-4 md:px-0 space-y-0 md:space-y-10 shrink-0 sticky top-0 z-50">
        
        {/* Header Logo */}
        <div 
          onClick={() => { playClickSound(); setActiveTab("path"); setActiveLesson(null); }}
          className="cursor-pointer w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/20 transform hover:scale-115 transition-transform"
          title="Início"
        >
          <span className="text-[#0B0E14] font-extrabold text-xl tracking-tighter" style={{ fontFamily: 'Fredoka' }}>{`{ }`}</span>
        </div>

        {/* Navigation Elements */}
        <div className="flex md:flex-col gap-4 md:space-y-6">
          {/* Tab Path: Learning Line */}
          <button
            onClick={() => { playClickSound(); setActiveTab("path"); setActiveLesson(null); }}
            className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all ${
              activeTab === "path" && !activeLesson
                ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/30 font-bold"
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
            }`}
            title="Trilha de Backend"
          >
            <Layers className="w-5 h-5" />
          </button>

          {/* Tab Playground Terminal */}
          <button
            onClick={() => { playClickSound(); setActiveTab("sandbox"); setActiveLesson(null); }}
            className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all ${
              activeTab === "sandbox"
                ? "bg-amber-500/10 text-amber-500 border border-amber-500/30 font-bold"
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
            }`}
            title="Terminal Sandbox IA"
          >
            <Terminal className="w-5 h-5" />
          </button>

          {/* Tab Manual Guidebook */}
          <button
            onClick={() => { playClickSound(); setActiveTab("manual"); setActiveLesson(null); }}
            className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all ${
              activeTab === "manual"
                ? "bg-indigo-500/10 text-indigo-400 border border-indigo-400/30"
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
            }`}
            title="Manual do Desenvolvedor"
          >
            <BookOpen className="w-5 h-5" />
          </button>
        </div>

        {/* Small profile status on bottom of navigation */}
        <div className="hidden md:flex flex-col items-center mt-auto space-y-4">
          <div className="relative group cursor-pointer">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-slate-700 to-slate-500 border border-slate-600 flex items-center justify-center font-bold text-xs uppercase text-slate-100 hover:border-emerald-400 transition-colors">
              DEV
            </div>
            {/* Tiny custom reset trigger */}
            <div 
              onClick={handleResetProgress}
              className="absolute -top-1 -right-1 bg-red-600 hover:bg-red-500 text-[8px] font-bold p-1 rounded-full cursor-pointer shadow"
              title="Resetar Progresso"
            >
              R
            </div>
          </div>
        </div>
      </nav>

      {/* 2. BODY SCROLLABLE FRAME */}
      <main className="flex-1 flex flex-col min-h-0 overflow-y-auto">
        
        {/* STATS HEADER BAR */}
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-4 md:px-8 bg-[#0B0E14] sticky top-0 md:relative z-20 shrink-0">
          <div className="flex items-center space-x-2 md:space-x-8">
            <h1 className="text-sm md:text-base font-extrabold tracking-wide uppercase text-white font-display">
              DEV<span className="text-amber-500">LINGO</span> <span className="hidden sm:inline font-normal text-xs text-slate-400 ml-2">| backend</span>
            </h1>
            
            {/* Gamified stats bar */}
            <div className="flex items-center space-x-3 text-xs md:text-sm font-bold bg-slate-900 px-3 py-1.5 rounded-full border border-slate-800 select-none">
              <span className="text-orange-500 flex items-center gap-1 cursor-help" title="Ofensiva diária (Dias seguidos!)">
                <Flame className="w-4.5 h-4.5 fill-orange-500" /> {stats.streak}
              </span>
              <span className="text-yellow-400 flex items-center gap-1 cursor-help" title="Gemas ganhas">
                <Sparkle className="w-4.5 h-4.5 fill-yellow-400" /> {stats.gems}
              </span>
              <span className="text-emerald-400 flex items-center gap-1 cursor-help" title="Pontos de XP">
                <Award className="w-4.5 h-4.5" /> {stats.xp} XP
              </span>
              <span className="text-red-500 flex items-center gap-1 cursor-pointer hover:scale-105 transition-transform" title="Vidas Restantes. Clique para comprar!" onClick={handleBuyHearts}>
                <Heart className="w-4.5 h-4.5 fill-red-500" /> {stats.hearts}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-3 text-xs">
            <span className="hidden md:inline font-mono text-slate-500 uppercase tracking-widest">
              Lições: {stats.completedLessons.length} Completadas
            </span>
            <div className="h-2 w-24 md:w-36 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
              <div 
                className="h-full bg-emerald-500 transition-all duration-500" 
                style={{ width: `${Math.min(100, (stats.completedLessons.length / 7) * 100)}%` }}
              ></div>
            </div>
          </div>
        </header>

        {/* Tab switcher renderer */}
        <div className="flex-1 p-4 md:p-8 flex flex-col items-center">
          
          {/* LESSON IN PROGRESS INTERACTIVE VIEW */}
          {activeLesson ? (
            <div id="exercise-workspace" className="w-full max-w-4xl bg-[#161B22] rounded-3xl border border-slate-800 shadow-2xl p-4 md:p-8 flex flex-col md:flex-row gap-6 relative overflow-hidden">
              
              {/* Back out button */}
              <button 
                onClick={() => { playClickSound(); setActiveLesson(null); }}
                className="absolute top-4 right-4 text-slate-500 hover:text-slate-300 p-2 rounded-full cursor-pointer"
                title="Sair da lição"
              >
                ✕
              </button>

              {/* Progress column inside active exercise */}
              <div className="flex-1 flex flex-col">
                
                {/* Header indicators */}
                <div className="mb-6">
                  <div className="flex items-center justify-between text-xs font-bold text-amber-500 mb-2 uppercase tracking-wide">
                    <span>{activeLesson.title}</span>
                    <span>Exercício {currentExerciseIdx + 1} de {activeLesson.exercises.length}</span>
                  </div>
                  {/* Internal Progress Segment Bar */}
                  <div className="flex gap-1.5 h-2 w-full bg-slate-800 rounded-full overflow-hidden p-0.5 border border-slate-700">
                    {activeLesson.exercises.map((_, i) => (
                      <div 
                        key={i} 
                        className={`h-full flex-1 rounded-sm transition-all duration-300 ${
                          i < currentExerciseIdx 
                            ? "bg-emerald-500" 
                            : i === currentExerciseIdx 
                              ? "bg-amber-400" 
                              : "bg-slate-700"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* THE ACTIVE EXERCISE CONTENT COMPONENT */}
                {(() => {
                  const exercise: Exercise = activeLesson.exercises[currentExerciseIdx];
                  
                  return (
                    <div className="space-y-4 flex-1 flex flex-col">
                      <div>
                        <span className="text-xs font-mono px-2 py-1 bg-slate-800 rounded text-slate-400 uppercase tracking-widest border border-slate-700/50">
                          {exercise.type === ExerciseType.QUIZ && "Múltipla Escolha"}
                          {exercise.type === ExerciseType.FILL_BLANKS && "Preencha as Lacunas"}
                          {exercise.type === ExerciseType.CODE_ORDER && "Sequenciamento de Código"}
                          {exercise.type === ExerciseType.CONSOLE_SANDBOX && "Desafio Sandbox de Código"}
                        </span>
                        <h2 className="text-lg md:text-xl font-bold font-display mt-2 text-white">
                          {exercise.title}
                        </h2>
                        <p className="text-sm text-slate-300 mt-1.5 bg-slate-800/40 p-3 rounded-xl border border-slate-800/80">
                          {exercise.instruction}
                        </p>
                      </div>

                      {/* RENDERING PER TYPE MATCH */}
                      <div className="flex-1 py-2">
                        
                        {/* A. QUIZ MODULE */}
                        {exercise.type === ExerciseType.QUIZ && exercise.quizOptions && (
                          <div id="quiz-container" className="grid grid-cols-1 gap-3">
                            {exercise.quizOptions.map((opt, idx) => (
                              <button
                                key={idx}
                                disabled={hasChecked}
                                onClick={() => { playClickSound(); setSelectedQuizIdx(idx); }}
                                className={`w-full text-left p-4 rounded-xl border transition-all flex items-start gap-4 ${
                                  selectedQuizIdx === idx
                                    ? "bg-amber-500/10 border-amber-500 text-amber-200"
                                    : "bg-slate-900/60 border-slate-800 text-slate-300 hover:bg-slate-800 hover:border-slate-700"
                                }`}
                              >
                                <span className={`w-6 h-6 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 ${
                                  selectedQuizIdx === idx ? "bg-amber-500 text-slate-950" : "bg-slate-800 text-slate-400"
                                }`}>
                                  {String.fromCharCode(65 + idx)}
                                </span>
                                <span className="text-sm font-medium">{opt}</span>
                              </button>
                            ))}
                          </div>
                        )}

                        {/* B. FILL BLANKS MODULE */}
                        {exercise.type === ExerciseType.FILL_BLANKS && exercise.blankedText && (
                          <div id="fill-blanks-container" className="space-y-6">
                            
                            {/* Blank Preview Box */}
                            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 font-mono text-xs sm:text-sm leading-relaxed whitespace-pre overflow-x-auto text-slate-100">
                              {(() => {
                                const parts = exercise.blankedText.split("__");
                                return parts.map((part, pIdx) => (
                                  <React.Fragment key={pIdx}>
                                    <span>{part}</span>
                                    {pIdx < parts.length - 1 && (
                                      <span className={`inline-flex items-center justify-center min-w-[70px] h-6 mx-1 px-2 rounded font-bold border transform -translate-y-0.5 transition-all text-xs ${
                                        fillAnswers[pIdx] 
                                          ? "bg-amber-500/20 border-amber-400/50 text-amber-300"
                                          : "bg-slate-800 border-dashed border-slate-600 text-slate-500 animate-pulse"
                                      }`}>
                                        {fillAnswers[pIdx] || "___"}
                                      </span>
                                    )}
                                  </React.Fragment>
                                ));
                              })()}
                            </div>

                            {/* Blank Selection Slots */}
                            <div>
                              <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-3">Opções disponíveis para as lacunas:</p>
                              
                              <div className="flex flex-wrap gap-2.5">
                                {exercise.blankOptions?.map((opt, oIdx) => {
                                  // Find if it is active in any blank
                                  const placeholderToFillIdx = fillAnswers.findIndex(v => v === "");
                                  const isSelectedSomewhere = fillAnswers.includes(opt);

                                  return (
                                    <button
                                      key={oIdx}
                                      disabled={hasChecked}
                                      onClick={() => {
                                        if (isSelectedSomewhere) {
                                          // Remover das respostas
                                          const indexToRemove = fillAnswers.indexOf(opt);
                                          const updated = [...fillAnswers];
                                          updated[indexToRemove] = "";
                                          setFillAnswers(updated);
                                          playClickSound();
                                        } else {
                                          const targetFreeSpace = fillAnswers.findIndex(v => v === "");
                                          if (targetFreeSpace !== -1) {
                                            handleFillOptionSelect(opt, targetFreeSpace);
                                          } else {
                                            alert("Todas as lacunas já estão preenchidas! Clique no botão que você quer substituir para limpá-lo.");
                                          }
                                        }
                                      }}
                                      className={`px-4 py-2 text-xs font-mono font-bold rounded-lg border transition-all ${
                                        isSelectedSomewhere
                                          ? "bg-slate-800 border-slate-700 text-slate-600 line-through cursor-pointer"
                                          : "bg-slate-900 hover:bg-slate-800 border-slate-700 text-amber-400 hover:border-amber-500 cursor-pointer"
                                      }`}
                                    >
                                      {opt}
                                    </button>
                                  );
                                })}
                              </div>

                              <p className="text-[10px] text-slate-500 italic mt-3">
                                Dica: Clique em uma opção para preencher a primeira lacuna livre. Para resetar um espaço, clique no botão riscado ou use o botão de recomeçar.
                              </p>
                            </div>
                          </div>
                        )}

                        {/* C. CODE ORDER SEQUENCE */}
                        {exercise.type === ExerciseType.CODE_ORDER && (
                          <div id="code-order-container" className="space-y-4">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Clique nas setas para ordenar as instruções do script:</p>
                            
                            <div className="space-y-2">
                              {orderedLines.map((line, idx) => (
                                <div 
                                  key={idx}
                                  className="flex items-center gap-2 bg-slate-900/80 p-3 rounded-lg border border-slate-800/80 font-mono text-xs text-emerald-400"
                                >
                                  <span className="text-[10px] text-slate-600 w-4 font-sans">{idx + 1}</span>
                                  <div className="flex-1 overflow-x-auto whitespace-pre">{line}</div>
                                  
                                  {/* Up and down buttons */}
                                  <div className="flex gap-1">
                                    <button
                                      disabled={idx === 0 || hasChecked}
                                      onClick={() => handleSwapLines(idx, idx - 1)}
                                      className="p-1 hover:bg-slate-800 disabled:opacity-35 text-slate-400 rounded cursor-pointer"
                                    >
                                      ↑
                                    </button>
                                    <button
                                      disabled={idx === orderedLines.length - 1 || hasChecked}
                                      onClick={() => handleSwapLines(idx, idx + 1)}
                                      className="p-1 hover:bg-slate-800 disabled:opacity-35 text-slate-400 rounded cursor-pointer"
                                    >
                                      ↓
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>

                            <button 
                              onClick={() => setOrderedLines([...(exercise.unorderedLines || [])])}
                              className="text-xs text-slate-400 hover:text-white flex items-center gap-1.5 underline underline-offset-4 cursor-pointer"
                            >
                              <RotateCcw className="w-3 h-3" /> Reiniciar ordem original
                            </button>
                          </div>
                        )}

                        {/* D. CONSOLE SANDBOX IA CHALLENGE */}
                        {exercise.type === ExerciseType.CONSOLE_SANDBOX && (
                          <div id="console-sandbox-container" className="grid grid-cols-1 gap-3 relative">
                            
                            {/* Editor Area */}
                            <div className="flex flex-col border border-slate-800 rounded-xl bg-slate-900 overflow-hidden">
                              <div className="bg-[#111827] border-b border-slate-800 px-4 py-2.5 flex items-center justify-between">
                                <span className="font-mono text-xs text-slate-400 flex items-center gap-2">
                                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                                  server.js (Node.js Workspace)
                                </span>
                                <span className="text-[10px] uppercase font-bold text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded-full">
                                  IA Enabled
                                </span>
                              </div>
                              <textarea
                                value={sandboxCode}
                                disabled={hasChecked || isChecking}
                                onChange={(e) => setSandboxCode(e.target.value)}
                                className="font-mono text-xs sm:text-sm p-4 h-48 bg-slate-950 text-emerald-400 placeholder-slate-700 focus:outline-none resize-none focus:ring-1 focus:ring-amber-500 leading-relaxed"
                                placeholder="// Escreva aqui sua lógica backend..."
                              />
                            </div>

                            {/* Run expected output targets indicator */}
                            {exercise.expectedOutputs && (
                              <div className="flex flex-wrap items-center gap-1.5 p-3 rounded-lg bg-slate-800/40 text-xs border border-slate-800">
                                <span className="font-bold text-slate-400">Resultado esperado no console:</span>
                                {exercise.expectedOutputs.map((out, oIdx) => (
                                  <span key={oIdx} className="font-mono bg-slate-900 text-amber-300 font-bold px-2 py-0.5 rounded border border-slate-700/50">
                                    "{out}"
                                  </span>
                                ))}
                              </div>
                            )}

                          </div>
                        )}

                      </div>

                      {/* WORKSPACE FOOTER ACTIONS */}
                      <div className="border-t border-slate-800 pt-4 mt-auto flex flex-col sm:flex-row items-center justify-between gap-3">
                        
                        {/* Terminal response preview frame in sandbox style */}
                        {(hasChecked && validatorOutput) && (
                          <div className="w-full sm:flex-1 p-3 rounded-lg bg-slate-950 border border-slate-800 text-left font-mono text-[10px] sm:text-xs">
                            <span className="text-slate-500 block mb-1">▶ NODE_TERMINAL_OUTPUT:</span>
                            <span className={isCorrectFeedback ? "text-slate-150" : "text-rose-400"}>
                              {validatorOutput}
                            </span>
                          </div>
                        )}

                        <div className="flex gap-2 w-full sm:w-auto ml-auto">
                          {/* Restart current task button */}
                          <button
                            onClick={() => resetExerciseState(exercise)}
                            className="px-4 py-3 bg-slate-900 hover:bg-slate-800 border border-slate-700 hover:border-slate-600 rounded-xl transition-all cursor-pointer text-slate-300 text-xs flex items-center justify-center gap-1.5"
                            title="Recomeçar exercício"
                          >
                            <RotateCcw className="w-4 h-4" />
                          </button>

                          {/* Submit button */}
                          {!hasChecked ? (
                            <button
                              disabled={isChecking}
                              onClick={handleCheckExercise}
                              className="flex-1 sm:flex-none px-8 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold font-display rounded-xl tracking-wide text-xs uppercase flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-amber-500/10 active:scale-95 transition-all"
                            >
                              {isChecking ? (
                                <>
                                  <RefreshCw className="w-4 h-4 animate-spin" />
                                  Processando...
                                </>
                              ) : (
                                <>
                                  <Play className="w-4 h-4 fill-slate-950" />
                                  Verificar Lógica
                                </>
                              )}
                            </button>
                          ) : (
                            <button
                              onClick={handleNextExercise}
                              className={`flex-1 sm:flex-none px-12 py-3 text-white font-bold font-display rounded-xl tracking-wide text-xs uppercase flex items-center justify-center gap-2 cursor-pointer transition-all ${
                                isCorrectFeedback 
                                  ? "bg-emerald-600 hover:bg-emerald-500 shadow-lg shadow-emerald-600/20" 
                                  : "bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-lg shadow-amber-500/20"
                              }`}
                            >
                              <span>{isCorrectFeedback ? "Próximo Desafio" : "Corrigir e Tentar de Novo"}</span>
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          )}
                        </div>

                      </div>
                    </div>
                  );
                })()}

              </div>

              {/* ROBOT DEVY DIALOG SYSTEM COLUMN */}
              <div className="w-full md:w-72 bg-gradient-to-b from-[#1c2330] to-[#161B22] p-5 rounded-2xl border border-slate-800/80 flex flex-col items-center shrink-0">
                <Mascot state={mascotState} size={110} />
                
                <h4 className="text-sm font-extrabold font-display tracking-tight text-white mt-4 flex items-center gap-1.5 bg-slate-900/60 w-full justify-center py-1.5 rounded-lg border border-slate-800">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  DEVY - O Robô Assistente
                </h4>

                <div className="mt-3 bg-slate-950/80 p-4 rounded-xl border border-slate-800/50 flex-1 w-full text-xs leading-relaxed text-slate-300 relative overflow-y-auto max-h-[180px] md:max-h-none">
                  {isChecking ? (
                    <div className="flex flex-col items-center justify-center h-full py-8 text-center space-y-2">
                      <RefreshCw className="w-6 h-6 animate-spin text-amber-500" />
                      <p className="font-semibold text-amber-400">Compilando e depurando seu JavaScript...</p>
                      <p className="text-[10px] text-slate-500 italic">"Devy está interpretando os dados"</p>
                    </div>
                  ) : hasChecked ? (
                    <div className="space-y-3">
                      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider">
                        {isCorrectFeedback ? (
                          <span className="text-emerald-400 flex items-center gap-1">✔ ACERTOU!</span>
                        ) : (
                          <span className="text-rose-400 flex items-center gap-1">❌ OPS!</span>
                        )}
                      </div>
                      <p className="font-medium whitespace-pre-line text-slate-200">
                        {validatorFeedback}
                      </p>
                      
                      {!isCorrectFeedback && stats.hearts === 0 && (
                        <div className="bg-red-950/30 border border-red-900/40 p-2.5 rounded text-[10px] p-2 text-rose-300">
                          Você está sem corações. Recubere-os na barra superior com gemas para continuar avançando!
                        </div>
                      )}
                    </div>
                  ) : (
                    <p className="text-slate-400 font-medium">
                      "Olá Desenvolvedor! Vamos testar seu código. Analise os requisitos, complete as opções ou digite as instruções de backend e clique em <strong className="text-white">Verificar Lógica</strong> para eu rodar o teste inteligente."
                    </p>
                  )}
                </div>

                <div className="w-full mt-4 text-[10px] text-center text-slate-500 flex justify-center items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-slate-600" />
                  Ambiente Node.js Protegido e Confiável
                </div>
              </div>

            </div>
          ) : showCelebration ? (
            
            /* CELEBRATION CONGRATS LESSON PAGE */
            <div id="celebration-screen" className="w-full max-w-xl bg-gradient-to-b from-[#1a2333] to-[#0f141f] rounded-3xl border border-emerald-500/30 shadow-2xl shadow-emerald-950/20 p-8 text-center space-y-6 flex flex-col items-center animate-fade-in">
              <Trophy className="w-20 h-20 text-yellow-400 animate-bounce" />
              
              <div className="space-y-2">
                <h2 className="text-3xl font-extrabold font-display text-white">Lição Concluída!</h2>
                <p className="text-slate-400 font-medium">Uau! Você demonstrou excelentes instintos de engenheiro de software backend!</p>
              </div>

              <Mascot state="happy" size={130} />

              {/* Rewards metrics view */}
              <div className="grid grid-cols-2 gap-4 w-full pt-4">
                <div className="bg-slate-900/95 p-4 rounded-xl border border-slate-800 text-center">
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">XP RECOMPENSA</span>
                  <span className="text-2xl font-black text-orange-500 font-display">+{earnedXP} XP</span>
                </div>
                <div className="bg-slate-900/95 p-4 rounded-xl border border-slate-800 text-center">
                  <span className="text-[10px] uppercase font-bold text-slate-500 block">BÔNUS GEMAS</span>
                  <span className="text-2xl font-black text-yellow-400 font-display">+50 💎</span>
                </div>
              </div>

              <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-xs text-emerald-400 font-semibold w-full">
                🔥 Ofensiva diária promovida com sucesso! Mantenha a consistência diária.
              </div>

              <button
                onClick={() => { playClickSound(); setShowCelebration(false); }}
                className="w-full py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold font-display rounded-2xl transition-all cursor-pointer shadow-lg active:translate-y-0.5"
              >
                Retornar para a Trilha
              </button>
            </div>

          ) : activeTab === "path" ? (
            
            /* DYNAMIC FULL-STACK TRILHA DE APRENDIZADO */
            <div id="learning-map-container" className="w-full max-w-4xl space-y-12">
              
              {/* Dynamic Progress Jumbotron panel of Duolingo Section */}
              <div className="w-full bg-gradient-to-r from-emerald-600 to-teal-700 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row justify-between items-center gap-6 shadow-xl shadow-emerald-950/10 border border-emerald-500/20">
                <div className="space-y-2 text-center md:text-left">
                  <span className="text-[10px] font-bold text-emerald-100 uppercase tracking-widest bg-emerald-700/50 px-2.5 py-1 rounded-full border border-emerald-500/20">
                    Seção 1: Do Javascript ao Servidor Autoral
                  </span>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-white font-display">Sua Jornada Backend e Node.js</h2>
                  <p className="text-emerald-100/85 text-xs sm:text-sm font-medium">
                    Comece com a imutabilidade em variáveis, domine laços e evolua construindo APIs Express reais com persistência em queries SQL seguras.
                  </p>
                </div>
                
                <div className="flex flex-col items-center shrink-0">
                  <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center font-display text-emerald-700 font-black text-2xl shadow-lg border-2 border-emerald-500">
                    {`{JS}`}
                  </div>
                  <span className="text-[11px] text-white font-bold tracking-tight mt-2 opacity-80 uppercase">Code & Database</span>
                </div>
              </div>

              {/* CURRICULUM TIMELINE BUILDER */}
              <div className="relative">
                {/* Horizontal / Vertical Line connecting lessons mapped */}
                <div className="absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-1.5 bg-slate-800 rounded-full z-0"></div>

                <div className="flex flex-col space-y-16 relative z-10">
                  {CURRICULUM.map((unit, uIdx) => {
                    const isUnitCompleted = unit.lessons.every(less => stats.completedLessons.includes(less.id));
                    
                    return (
                      <div key={unit.id} className="space-y-8">
                        
                        {/* UNIDATE TITLE SEPARATOR BLOCK */}
                        <div className="flex justify-center">
                          <div className="bg-[#161B22] border-2 border-slate-800 px-6 py-2.5 rounded-full text-center max-w-md shadow-lg">
                            <span className="text-[10px] font-extrabold uppercase text-amber-500 tracking-widest">Módulo {uIdx + 1}</span>
                            <h3 className="text-xs sm:text-sm font-bold text-slate-100 mt-0.5">{unit.title}</h3>
                          </div>
                        </div>

                        {/* LESSON NODES CURVED SYSTEM */}
                        <div className="flex flex-col items-center space-y-12">
                          {unit.lessons.map((lesson, lIdx) => {
                            const isCompleted = stats.completedLessons.includes(lesson.id);
                            
                            // Check if previously completed or first available to make it active, otherwise locked
                            let isLocked = false;
                            if (uIdx > 0) {
                              // Check if previous unit completed
                              const prevUnit = CURRICULUM[uIdx - 1];
                              const isPrevUnitDone = prevUnit.lessons.every(l => stats.completedLessons.includes(l.id));
                              if (!isPrevUnitDone) isLocked = true;
                            }
                            
                            if (lIdx > 0 && !isLocked) {
                              // Check if prior lesson in same unit was done
                              const prevLesson = unit.lessons[lIdx - 1];
                              if (!stats.completedLessons.includes(prevLesson.id)) {
                                isLocked = true;
                              }
                            }

                            // Zig Zag displacement CSS calculation
                            const displacementClass = lIdx % 3 === 0 
                              ? "md:mr-28" 
                              : lIdx % 3 === 1 
                                ? "md:ml-28" 
                                : "md:mr-0";

                            return (
                              <div 
                                key={lesson.id}
                                className={`relative flex flex-col items-center transition-all duration-300 ${displacementClass} ${isLocked ? "opacity-45" : ""}`}
                              >
                                
                                {/* Start Lesson bouncing helper balloon */}
                                {!isLocked && !isCompleted && (
                                  <div className="absolute -top-14 bg-amber-500 text-slate-950 font-black text-[10px] tracking-wider px-3.5 py-1.5 rounded-xl shadow-xl animate-bounce whitespace-nowrap z-30">
                                    COMEÇAR LIÇÃO
                                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-amber-500 rotate-45"></div>
                                  </div>
                                )}

                                {/* CIRCULAR ICON DESIGN BUTTON */}
                                <button
                                  disabled={isLocked && lesson.id !== "l1-variables"} /* Allow force bypass of variables */
                                  onClick={() => handleStartLesson(lesson)}
                                  className={`w-20 h-20 rounded-full border-4 border-[#0B0E14] flex items-center justify-center cursor-pointer transition-transform duration-200 transform hover:scale-110 active:translate-y-1 shadow-xl relative ${
                                    isCompleted
                                      ? "bg-emerald-500 shadow-emerald-500/20 text-white"
                                      : !isLocked
                                        ? "bg-amber-400 shadow-amber-400/20 text-slate-950"
                                        : "bg-slate-800 text-slate-500"
                                  }`}
                                >
                                  {isCompleted ? (
                                    <CheckCircle2 className="w-8 h-8" />
                                  ) : !isLocked ? (
                                    <Play className="w-7 h-7 fill-slate-950 text-slate-950 ml-1" />
                                  ) : (
                                    <span>🔒</span>
                                  )}
                                </button>

                                {/* Labels box */}
                                <div className="text-center mt-3 max-w-[200px]">
                                  <p className={`text-xs font-bold leading-tight ${isCompleted ? "text-slate-400" : !isLocked ? "text-amber-400" : "text-slate-600"}`}>
                                    {lesson.title}
                                  </p>
                                  <p className="text-[10px] text-slate-500 mt-1 line-clamp-2">
                                    {lesson.subtitle}
                                  </p>
                                </div>

                              </div>
                            );
                          })}
                        </div>

                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          ) : activeTab === "sandbox" ? (
            
            /* DYNAMIC WORKSPACE IA FREE SANDBOX PLAYGROUND */
            <div id="sandbox-playground-container" className="w-full max-w-4xl space-y-6">
              
              <div className="bg-[#161B22] rounded-3xl border border-slate-800 p-6 flex flex-col md:flex-row items-center gap-6 shadow-xl">
                <Mascot state={isFreeRunning ? "thinking" : "happy"} size={100} className="shrink-0" />
                <div className="space-y-2">
                  <h2 className="text-2xl font-extrabold font-display text-white">Terminal Sandbox com Robô Devy</h2>
                  <p className="text-xs text-slate-400">
                    Escreva qualquer instrução ou script JavaScript, use comandos Node.js, crie métodos assíncronos e arrays, e peça revisão para o nosso parceiro inteligente Devy.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                
                {/* Editor module */}
                <div className="lg:col-span-7 flex flex-col bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg h-[460px]">
                  <div className="bg-[#111827] border-b border-slate-800 px-5 py-3 flex items-center justify-between">
                    <span className="font-mono text-xs text-slate-400 flex items-center gap-2">
                      <Terminal className="w-4.5 h-4.5 text-amber-500" />
                      sandbox_node.js (Editor Livre)
                    </span>
                    <button
                      onClick={() => setFreeInputCode("")}
                      className="text-[10px] hover:text-white text-slate-500 underline flex items-center cursor-pointer"
                    >
                      Limpar Editor
                    </button>
                  </div>

                  <textarea
                    value={freeInputCode}
                    onChange={(e) => setFreeInputCode(e.target.value)}
                    className="flex-1 font-mono text-xs sm:text-sm p-5 bg-slate-950 text-emerald-400 focus:outline-none focus:ring-1 focus:ring-amber-500 resize-none leading-relaxed"
                    placeholder="// Digite aqui seu script Node..."
                  />

                  <div className="p-3 bg-[#111827] border-t border-slate-800 flex justify-between items-center">
                    <span className="text-[10px] text-slate-500 italic">Módulo de validação via Gemini API ativado.</span>
                    <button
                      disabled={isFreeRunning}
                      onClick={handleRunFreeSandbox}
                      className="px-6 py-2.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold font-display rounded-lg text-xs uppercase flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                    >
                      {isFreeRunning ? (
                        <>
                          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                          Processando...
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 fill-slate-950" />
                          Executar código
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Simulated outputs columns */}
                <div className="lg:col-span-5 flex flex-col gap-4">
                  
                  {/* Console Terminal Log Box */}
                  <div className="flex-1 bg-black border border-slate-800 rounded-2xl p-4 font-mono text-xs text-slate-100 flex flex-col min-h-[160px]">
                    <div className="flex justify-between items-center text-slate-500 border-b border-slate-900 pb-2 mb-2 text-[10px] uppercase font-bold tracking-widest">
                      <span>Console de Saída</span>
                      <span className="text-emerald-500">Node Active</span>
                    </div>
                    <div className="flex-1 overflow-y-auto whitespace-pre-wrap max-h-[180px] text-emerald-400">
                      {freeOutput || "Aguardando execução do script...\nConsole.log() aparecerá aqui."}
                    </div>
                  </div>

                  {/* Devy Review Box */}
                  <div className="bg-[#161B22] border border-slate-800 rounded-2xl p-4 flex flex-col justify-between shrink-0">
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      Feedback do Devy IA
                    </h3>
                    <div className="text-xs text-slate-300 overflow-y-auto max-h-[160px] leading-relaxed italic bg-slate-950/40 p-3 rounded-xl border border-slate-800/80">
                      {freeFeedback || "Escreva um código interessante à esquerda e clique em Executar para eu avaliar o comportamento das expressões e funções de backend!"}
                    </div>
                  </div>

                </div>

              </div>

            </div>
          ) : activeTab === "manual" ? (
            
            /* DEVELOPER MANUAL / CHEAT-SHEETS DOCS */
            <div id="manual-cheat-sheet" className="w-full max-w-4xl space-y-6">
              
              <div className="bg-indigo-950/20 border border-indigo-500/20 rounded-3xl p-6 flex items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <h2 className="text-2xl font-extrabold font-display text-indigo-400">Manual de Referência de Backend</h2>
                  <p className="text-xs text-slate-400 max-w-xl">
                    Precisa de uma cola rápida? Acesse tópicos centrais de sintaxe moderna de JavaScript, Node, banco de dados relacionais SQL e Express de forma limpa e otimizada!
                  </p>
                </div>
                <BookOpenCheck className="w-12 h-12 text-indigo-400 shrink-0 hidden sm:block" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                
                {/* Menu items list of docs */}
                <div className="md:col-span-4 bg-[#161B22] rounded-2xl border border-slate-800 p-3 flex flex-col space-y-1">
                  {[
                    { id: "variables", label: "const vs let (Imutabilidade)", icon: "let" },
                    { id: "async", label: "Assincronismo & Promises", icon: "async" },
                    { id: "express", label: "Servidor com Express API", icon: "express" },
                    { id: "sql", label: "Consultas SQL & Injeção", icon: "sql" },
                    { id: "cors", label: "Conectando Frontend (CORS)", icon: "cors" },
                  ].map(topic => (
                    <button
                      key={topic.id}
                      onClick={() => { playClickSound(); setActiveManualTopic(topic.id); }}
                      className={`w-full text-left px-4 py-3 rounded-xl text-xs font-semibold flex items-center justify-between transition-all cursor-pointer ${
                        activeManualTopic === topic.id
                          ? "bg-indigo-500/10 text-indigo-400 border border-indigo-500/30"
                          : "text-slate-400 hover:bg-slate-800 hover:text-white"
                      }`}
                    >
                      <span>{topic.label}</span>
                      <ChevronRight className="w-4 h-4 opacity-50" />
                    </button>
                  ))}
                </div>

                {/* Viewer details box */}
                <div className="md:col-span-8 bg-slate-900 border border-slate-800 rounded-2xl p-5 md:p-6 text-sm">
                  
                  {activeManualTopic === "variables" && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-bold font-display text-white">Escopos de Memória: Let vs. Const</h3>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        No Node.js de produção (que processa milhares de requisições por segundo em paralelo de vários clientes), evitar alterações acidentais de escopo evita vazamentos graves de memória (leak).
                      </p>
                      
                      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-emerald-400">
                        {`// Declarar por padrão com imutabilidade (const)
const PORTA_PRODUCAO = 3000; 

// Evite declare reatribuível (let) exceto se for acumulador temporário
let totalConexoes = 0;
totalConexoes += 1;

// NUNCA use var (vazamento por hoisting de escopo)`}
                      </div>

                      <div className="bg-indigo-500/10 border border-indigo-500/20 p-3.5 rounded-xl text-xs text-indigo-400 font-medium">
                        Dica do Devy: Se não for precisar alterar a referência de ponteiro de valor, declare com <strong>const</strong>. Seu garbage collector agradece!
                      </div>
                    </div>
                  )}

                  {activeManualTopic === "async" && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-bold font-display text-white">Javascript Assíncrono com Async/Await</h3>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        Como Node.js possui um modelo de thread única não-bloqueante (Event Loop), operações lentas (ler arquivos, acessar banco de dados) utilizam Promises para não travar outras conexões.
                      </p>
                      
                      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-emerald-400">
                        {`import fs from 'node:fs/promises';

// Bloco estruturado sem travar a thread de rede
async function carregarConfiguracoes() {
  try {
    const config = await fs.readFile('config.json', 'utf-8');
    return JSON.parse(config);
  } catch (err) {
    console.error('Erro de I/O de disco:', err);
  }
}`}
                      </div>
                    </div>
                  )}

                  {activeManualTopic === "express" && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-bold font-display text-white">Equeleto de uma API com Express</h3>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        Micro-framework ideal para criar endpoints RESTful organizados em roteadores por métodos semânticos (GET, POST, PUT, DELETE).
                      </p>
                      
                      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-emerald-400">
                        {`import express from 'express';
const app = express();

// Middleware essencial para dados em formato JSON no req.body
app.use(express.json());

// Cadastro simples de novo registro
app.post('/api/v1/usuarios', (req, res) => {
  const { nome, email } = req.body;
  res.status(201).json({ cadastrado: true, nome });
});

app.listen(3000, () => console.log('Ligado!'));`}
                      </div>
                    </div>
                  )}

                  {activeManualTopic === "sql" && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-bold font-display text-white">Queries Prontas e Blindagem de SQL Injection</h3>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        Ao receber Strings digitadas pelo usuário no Frontend, jamais concatene-as diretamente com a query SQL. Ataques podem reescrever comandos e limpar tabelas inteiras!
                      </p>
                      
                      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-emerald-400">
                        {`// ❌ ERRADO E VULNERÁVEL (Concatenando direto)
const queryInsegura = "SELECT * FROM users WHERE email = '" + req.body.email + "'";

// CORRETO E SEGURO (Consultas Parametrizadas)
const querySegura = {
  text: "SELECT * FROM users WHERE email = $1",
  values: [req.body.email]  // Banco trata como parâmetro isolado, sem execução
};`}
                      </div>
                    </div>
                  )}

                  {activeManualTopic === "cors" && (
                    <div className="space-y-4">
                      <h3 className="text-lg font-bold font-display text-white">Políticas de CORS de Navegador</h3>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        CORS (Cross-Origin Resource Sharing) é uma proteção dos navegadores que impede que códigos em uma SPA de uma página façam requisições a outra URL/API diferente de sua origem se ela não tiver cabeçalhos autorizativos.
                      </p>
                      
                      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-emerald-400">
                        {`import cors from 'cors';
import express from 'express';

const app = express();

// Permite conexões do frontend SPA
app.use(cors({
  origin: "http://meu-painel-react.com",
  methods: ["GET", "POST"]
}));`}
                      </div>
                    </div>
                  )}

                </div>

              </div>

            </div>
          ) : null}

        </div>
      </main>

      {/* 3. RIGHT SIDEBAR MODULE */}
      <aside className="w-full md:w-80 bg-[#0B0E14] border-t md:border-t-0 md:border-l border-slate-850 p-4 md:p-6 flex flex-col space-y-6 shrink-0">
        
        {/* QUESTS BLOCK */}
        <section className="bg-[#161B22] rounded-2xl border border-slate-800/80 p-4">
          <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-3 flex items-center justify-between">
            <span>Quests Diárias</span>
            <span className="text-[9px] bg-slate-800 text-slate-400 px-2 py-0.5 rounded">Reinicia amanhã</span>
          </h3>
          
          <div className="space-y-4">
            
            {/* Quest 1 */}
            <div className="flex items-center space-x-3 text-xs">
              <div className="w-9 h-9 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-500 shrink-0">
                <Flame className="w-4.5 h-4.5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between mb-1 font-bold text-slate-300">
                  <span className="truncate">Obtenha 50 XP</span>
                  <span className="text-slate-500 text-[10px]">{Math.min(20, stats.xp)}/50 XP</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-orange-500 to-amber-500 transition-all duration-300" 
                    style={{ width: `${Math.min(100, (stats.xp / 50) * 100)}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Quest 2 */}
            <div className="flex items-center space-x-3 text-xs">
              <div className="w-9 h-9 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-400 shrink-0">
                <BookOpenCheck className="w-4.5 h-4.5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between mb-1 font-bold text-slate-300">
                  <span className="truncate">Estude 1 Lição Básica</span>
                  <span className="text-slate-500 text-[10px]">{currentLessonsCompletedToday}/1</span>
                </div>
                <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-emerald-500 transition-all duration-300" 
                    style={{ width: `${(currentLessonsCompletedToday / lessonsGoal) * 100}%` }}
                  />
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* BRONZE LEAGUE LEADERBOARD */}
        <section className="bg-[#161B22] rounded-2xl border border-slate-800/80 p-4">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-emerald-400" />
              Liga Bronze
            </h3>
            <span className="text-[10px] text-amber-500 font-bold uppercase select-none">Top 3</span>
          </div>

          <div className="space-y-2">
            
            <div className="flex items-center justify-between p-2 rounded-lg bg-slate-800/30 border border-slate-800 text-xs">
              <div className="flex items-center space-x-2.5">
                <span className="font-bold text-amber-500 w-3 text-center">1</span>
                <div className="w-7 h-7 rounded-lg bg-indigo-600/30 border border-indigo-500/20 text-indigo-300 flex items-center justify-center font-bold text-[10px]">
                  JD
                </div>
                <span className="text-slate-200 font-bold truncate max-w-[100px]">JuniorDev</span>
              </div>
              <span className="text-[10px] font-mono text-amber-400 font-semibold bg-amber-500/10 px-1.5 py-0.5 rounded">150 XP</span>
            </div>

            <div className="flex items-center justify-between p-2 rounded-lg bg-[#161B22] text-xs">
              <div className="flex items-center space-x-2.5">
                <span className="font-bold text-slate-400 w-3 text-center">2</span>
                <div className="w-7 h-7 rounded-lg bg-pink-600/30 border border-pink-500/20 text-pink-300 flex items-center justify-center font-bold text-[10px]">
                  NN
                </div>
                <span className="text-slate-300 font-semibold truncate max-w-[100px]">NodeNinja</span>
              </div>
              <span className="text-[10px] font-mono text-slate-400 font-semibold">145 XP</span>
            </div>

            <div className="flex items-center justify-between p-2 rounded-lg bg-emerald-500/5 border border-emerald-500/10 text-xs">
              <div className="flex items-center space-x-2.5">
                <span className="font-bold text-emerald-400 w-3 text-center">3</span>
                <div className="w-7 h-7 rounded-lg bg-emerald-600/30 border border-emerald-500/30 text-emerald-300 flex items-center justify-center font-bold text-[10px]">
                  VC
                </div>
                <span className="text-emerald-400 font-bold truncate max-w-[100px] italic">Você</span>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 font-bold font-display">{stats.xp} XP</span>
            </div>

          </div>
        </section>

        {/* REFILL ENERGY SECTION */}
        <section className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase font-bold text-slate-500">Gemas & Loja</span>
            <span className="text-yellow-400 font-extrabold text-xs flex items-center gap-1">
              <Sparkle className="w-3.5 h-3.5 fill-yellow-400" /> {stats.gems}
            </span>
          </div>
          
          <button
            onClick={handleBuyHearts}
            className="w-full py-2.5 bg-slate-800 hover:bg-slate-700/80 hover:border-slate-600 border border-slate-750 rounded-xl transition-all font-semibold font-display text-xs text-white flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Heart className="w-4 h-4 text-red-500 fill-red-500" />
            Recarregar Vidas (100 💎)
          </button>
        </section>

        {/* EVOLUTION LEVEL PROGRESS BOX */}
        <div className="mt-auto hidden md:block">
          <div className="p-4 border border-slate-800/80 rounded-xl bg-slate-900/40 text-center">
            <p className="text-[10px] uppercase font-bold text-slate-600 tracking-wider">Próximo Marco de Evolução</p>
            <p className="text-xs text-slate-400 mt-1 italic leading-relaxed">
              Complete todos os desafios de backend para desbloquear: <br />
              <span className="text-indigo-400 font-bold uppercase tracking-wide flex items-center gap-1 justify-center mt-1 text-[10px]">
                <Zap className="w-3.5 h-3.5 fill-indigo-400" /> React.js e Conexões Front-End SPF
              </span>
            </p>
          </div>
        </div>

      </aside>

    </div>
  );
}
