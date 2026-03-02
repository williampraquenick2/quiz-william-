/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Instagram, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle, 
  MessageCircle, 
  TrendingUp, 
  Users, 
  Smartphone,
  ChevronRight
} from "lucide-react";

type Screen = "impact" | "q1" | "q2" | "q3" | "q4" | "social-proof" | "warming" | "final";

export default function App() {
  const [screen, setScreen] = useState<Screen>("impact");
  const [progress, setProgress] = useState(0);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isDisqualified, setIsDisqualified] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const totalQuestions = 4;
  const questionSteps: Screen[] = ["q1", "q2", "q3", "q4"];

  useEffect(() => {
    if (screen === "impact") setProgress(0);
    else if (questionSteps.includes(screen)) {
      const index = questionSteps.indexOf(screen);
      setProgress(((index + 1) / (totalQuestions + 2)) * 100);
    } else if (screen === "social-proof") {
      setProgress(80);
    } else if (screen === "warming") {
      setProgress(90);
    } else if (screen === "final") {
      setProgress(100);
    }
  }, [screen]);

  const nextScreen = (next: Screen) => {
    setFeedback(null);
    setScreen(next);
  };

  const handleAnswer = (next: Screen, feedbackMsg?: string, disqualify?: boolean) => {
    if (feedbackMsg) {
      setFeedback(feedbackMsg);
      if (disqualify) setIsDisqualified(true);
      
      // Auto-advance after 2 seconds if not disqualified or just showing a message
      setTimeout(() => {
        if (!disqualify) {
          nextScreen(next);
        }
      }, 2500);
    } else {
      nextScreen(next);
    }
  };

  const images = [
    "https://i.imgur.com/fnQ1igN.jpeg",
    "https://i.imgur.com/OK63OiY.jpeg",
    "https://i.imgur.com/42BDpei.jpeg",
    "https://i.imgur.com/h7DwIQ1.jpeg"
  ];

  return (
    <div className="min-h-screen bg-[#FDFDFD] text-slate-800 font-sans selection:bg-emerald-100">
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1.5 bg-slate-100 z-50">
        <motion.div 
          className="h-full bg-emerald-500"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.5 }}
        />
      </div>

      {/* Header */}
      <header className="pt-8 pb-4 px-6 max-w-2xl mx-auto flex flex-col items-center text-center border-b border-slate-100">
        <h1 className="text-xl font-bold tracking-tight text-emerald-700">Método Alho & Renda Extra</h1>
        <div className="mt-1 flex items-center gap-2 text-sm text-slate-500">
          <span>Criado por William</span>
          <span className="w-1 h-1 rounded-full bg-slate-300" />
          <a 
            href="https://www.instagram.com/alho_eso" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-emerald-600 hover:text-emerald-700 transition-colors font-medium"
          >
            <Instagram size={14} />
            @alho_eso
          </a>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 py-12">
        <AnimatePresence mode="wait">
          {/* Screen 1: Impact */}
          {screen === "impact" && (
            <motion.div
              key="impact"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8 text-center"
            >
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-extrabold leading-tight tracking-tight text-slate-900">
                  Se nada mudar, como sua vida estará daqui <span className="text-emerald-600">1 ano?</span>
                </h2>
                <p className="text-lg text-slate-600 max-w-md mx-auto">
                  Descubra agora se você tem perfil para criar uma nova fonte de renda.
                </p>
                <p className="text-sm text-emerald-600/80 font-medium max-w-xs mx-auto">
                  Após responder estas perguntas você vai ser direcionado diretamente para falar comigo no WhatsApp.
                </p>
              </div>
              <button
                onClick={() => nextScreen("q1")}
                className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white transition-all duration-200 bg-emerald-600 font-pj rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-600 hover:bg-emerald-700 w-full md:w-auto"
              >
                👉 Quero Descobrir
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </button>
            </motion.div>
          )}

          {/* Question 1: Dor Financeira */}
          {screen === "q1" && (
            <motion.div
              key="q1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="space-y-2">
                <span className="text-emerald-600 font-bold text-sm uppercase tracking-widest">Pergunta 1</span>
                <h2 className="text-2xl font-bold text-slate-900">Quando você pensa na sua renda hoje, o que sente?</h2>
              </div>

              <div className="grid gap-4">
                {[
                  { label: "Ansiedade porque nunca sobra", value: "ansiedade" },
                  { label: "Cansaço de trabalhar muito e ganhar pouco", value: "cansaco" },
                  { label: "Medo de imprevistos", value: "medo" },
                  { label: "Estou satisfeito", value: "satisfeito", feedback: "Esse método é para quem realmente quer crescer financeiramente." }
                ].map((opt) => (
                  <button
                    key={opt.value}
                    disabled={!!feedback}
                    onClick={() => handleAnswer("q2", opt.feedback)}
                    className={`w-full text-left p-6 rounded-2xl border-2 transition-all duration-300 flex justify-between items-center group shadow-sm hover:shadow-md ${
                      feedback && opt.feedback ? "border-emerald-500 bg-emerald-50" : "border-slate-100 hover:border-emerald-500 hover:bg-emerald-50/50"
                    }`}
                  >
                    <span className="font-semibold text-slate-700">{opt.label}</span>
                    <ChevronRight size={20} className="text-slate-300 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
              </div>

              {feedback && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-lg bg-emerald-100 text-emerald-800 flex items-center gap-3 font-medium"
                >
                  <AlertCircle size={20} />
                  {feedback}
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Question 2: Verdade Interna */}
          {screen === "q2" && (
            <motion.div
              key="q2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="space-y-2">
                <span className="text-emerald-600 font-bold text-sm uppercase tracking-widest">Pergunta 2</span>
                <h2 className="text-2xl font-bold text-slate-900">Você realmente está fazendo tudo que pode para melhorar sua renda?</h2>
              </div>

              <div className="grid gap-4">
                {[
                  { label: "Não, sei que poderia fazer mais", value: "mais" },
                  { label: "Quero mudar, mas não sei como", value: "mudar" },
                  { label: "Prefiro não sair da zona de conforto", value: "conforto", feedback: "Resultados vêm para quem decide agir." }
                ].map((opt) => (
                  <button
                    key={opt.value}
                    disabled={!!feedback}
                    onClick={() => handleAnswer("q3", opt.feedback)}
                    className={`w-full text-left p-6 rounded-2xl border-2 transition-all duration-300 flex justify-between items-center group shadow-sm hover:shadow-md ${
                      feedback && opt.feedback ? "border-emerald-500 bg-emerald-50" : "border-slate-100 hover:border-emerald-500 hover:bg-emerald-50/50"
                    }`}
                  >
                    <span className="font-semibold text-slate-700">{opt.label}</span>
                    <ChevronRight size={20} className="text-slate-300 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
              </div>

              {feedback && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-lg bg-emerald-100 text-emerald-800 flex items-center gap-3 font-medium"
                >
                  <AlertCircle size={20} />
                  {feedback}
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Question 3: Mentalidade */}
          {screen === "q3" && (
            <motion.div
              key="q3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="space-y-2">
                <span className="text-emerald-600 font-bold text-sm uppercase tracking-widest">Pergunta 3</span>
                <h2 className="text-2xl font-bold text-slate-900">Se existisse um método simples, validado e passo a passo para começar pequeno e vender todos os dias, você:</h2>
              </div>

              <div className="grid gap-4">
                {[
                  { label: "Aplicaria imediatamente", value: "aplicaria" },
                  { label: "Analisaria com atenção", value: "analisaria" },
                  { label: "Provavelmente não colocaria em prática", value: "nao_pratica", feedback: "Esse material exige ação prática." }
                ].map((opt) => (
                  <button
                    key={opt.value}
                    disabled={!!feedback}
                    onClick={() => handleAnswer("q4", opt.feedback)}
                    className={`w-full text-left p-6 rounded-2xl border-2 transition-all duration-300 flex justify-between items-center group shadow-sm hover:shadow-md ${
                      feedback && opt.feedback ? "border-emerald-500 bg-emerald-50" : "border-slate-100 hover:border-emerald-500 hover:bg-emerald-50/50"
                    }`}
                  >
                    <span className="font-semibold text-slate-700">{opt.label}</span>
                    <ChevronRight size={20} className="text-slate-300 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
              </div>

              {feedback && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-lg bg-emerald-100 text-emerald-800 flex items-center gap-3 font-medium"
                >
                  <AlertCircle size={20} />
                  {feedback}
                </motion.div>
              )}
            </motion.div>
          )}

          {/* Question 4: Compromisso */}
          {screen === "q4" && (
            <motion.div
              key="q4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="space-y-2">
                <span className="text-emerald-600 font-bold text-sm uppercase tracking-widest">Pergunta 4</span>
                <h2 className="text-2xl font-bold text-slate-900">Se em 30 dias você já estivesse fazendo suas primeiras vendas, isso mudaria sua realidade?</h2>
              </div>

              <div className="grid gap-4">
                {[
                  { label: "Sim, ajudaria muito", value: "ajudaria" },
                  { label: "Sim, me daria segurança", value: "seguranca" },
                  { label: "Não faria diferença", value: "nao_diferenca", feedback: "Esse método é focado em resultados reais para quem precisa.", disqualify: true }
                ].map((opt) => (
                  <button
                    key={opt.value}
                    disabled={!!feedback}
                    onClick={() => handleAnswer("social-proof", opt.feedback, opt.disqualify)}
                    className={`w-full text-left p-6 rounded-2xl border-2 transition-all duration-300 flex justify-between items-center group shadow-sm hover:shadow-md ${
                      feedback && opt.feedback ? "border-emerald-500 bg-emerald-50" : "border-slate-100 hover:border-emerald-500 hover:bg-emerald-50/50"
                    }`}
                  >
                    <span className="font-semibold text-slate-700">{opt.label}</span>
                    <ChevronRight size={20} className="text-slate-300 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
                  </button>
                ))}
              </div>

              {feedback && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-lg flex items-center gap-3 font-medium ${isDisqualified ? "bg-red-100 text-red-800" : "bg-emerald-100 text-emerald-800"}`}
                >
                  <AlertCircle size={20} />
                  {feedback}
                </motion.div>
              )}

              {isDisqualified && (
                <button
                  onClick={() => window.location.reload()}
                  className="w-full py-4 text-slate-500 hover:text-slate-700 font-medium underline"
                >
                  Recomeçar Quiz
                </button>
              )}
            </motion.div>
          )}

          {/* Social Proof Section */}
          {screen === "social-proof" && (
            <motion.div
              key="social-proof"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="space-y-10"
            >
              <div className="bg-emerald-50 -mx-6 px-6 py-12 text-center rounded-3xl">
                <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Resultados Reais de Pessoas Comuns</h2>
                <div className="space-y-1 text-emerald-700 font-medium">
                  <p>Essas pessoas decidiram agir.</p>
                  <p>Elas começaram pequenas.</p>
                  <p>E hoje já estão vendendo.</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {images.map((img, idx) => (
                  <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    onClick={() => setSelectedImage(img)}
                    className="aspect-[3/4] rounded-2xl overflow-hidden shadow-lg border border-slate-100 cursor-zoom-in group relative"
                  >
                    <img 
                      src={img} 
                      alt={`Resultado ${idx + 1}`} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                      <Smartphone className="text-white opacity-0 group-hover:opacity-100 transition-opacity" size={24} />
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="text-center space-y-6">
                <p className="text-sm text-slate-400 italic">
                  "Resultados variam de acordo com dedicação e aplicação."
                </p>
                <button
                  onClick={() => nextScreen("warming")}
                  className="w-full py-5 bg-emerald-600 text-white font-bold rounded-2xl shadow-xl shadow-emerald-200 hover:bg-emerald-700 transition-all flex items-center justify-center gap-2"
                >
                  Continuar para o Resultado
                  <ArrowRight size={20} />
                </button>
              </div>
            </motion.div>
          )}

          {/* Warming Screen */}
          {screen === "warming" && (
            <motion.div
              key="warming"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-10"
            >
              <div className="space-y-6 text-center">
                <div className="space-y-2">
                  <h2 className="text-3xl font-extrabold text-slate-900">Você não precisa de mais motivação.</h2>
                  <h2 className="text-3xl font-extrabold text-emerald-600">Você precisa de direção.</h2>
                </div>

                <div className="grid gap-4 text-left">
                  <div className="flex items-start gap-4 p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
                    <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600">
                      <TrendingUp size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">Hoje eu vendo mais de 180 potes por semana.</h3>
                      <p className="text-slate-500 text-sm">Resultados validados na prática.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
                    <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600">
                      <Users size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">Mais de 150 pessoas já aprenderam comigo.</h3>
                      <p className="text-slate-500 text-sm">Uma comunidade que cresce junta.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-white border border-slate-100 rounded-2xl shadow-sm">
                    <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600">
                      <Smartphone size={24} />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">Mais de 6 mil seguidores acompanham meu trabalho.</h3>
                      <p className="text-slate-500 text-sm">Transparência real no Instagram @alho_eso.</p>
                    </div>
                  </div>
                </div>

                <div className="py-6 space-y-4 border-t border-slate-100">
                  <p className="text-xl font-medium text-slate-700">
                    Não é sobre alho.
                  </p>
                  <p className="text-lg text-slate-600 leading-relaxed">
                    É sobre criar uma nova fonte de renda usando estratégia simples e o que você já tem: <span className="font-bold text-slate-900">seu celular.</span>
                  </p>
                </div>

                <div className="bg-emerald-50 p-6 rounded-2xl">
                  <p className="text-emerald-800 font-bold text-xl">E pelas suas respostas...</p>
                </div>

                <button
                  onClick={() => nextScreen("final")}
                  className="w-full py-5 bg-emerald-600 text-white font-bold rounded-2xl shadow-xl shadow-emerald-200 hover:bg-emerald-700 transition-all flex items-center justify-center gap-2"
                >
                  Ver Meu Resultado
                  <ArrowRight size={20} />
                </button>
              </div>
            </motion.div>
          )}

          {/* Final Screen: Qualification */}
          {screen === "final" && (
            <motion.div
              key="final"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-8 text-center"
            >
              <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={48} />
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl font-extrabold text-slate-900 leading-tight">
                  🎉 Você tem perfil para aprender o Método Alho & Renda Extra.
                </h2>
                <div className="p-6 bg-amber-50 border border-amber-100 rounded-2xl text-left space-y-3">
                  <h3 className="font-bold text-amber-800 flex items-center gap-2">
                    <AlertCircle size={18} />
                    Mas atenção:
                  </h3>
                  <ul className="space-y-2 text-amber-900/80 font-medium">
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                      Esse método é para quem aplica.
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                      Não é para curioso.
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                      Não é para quem quer só assistir.
                    </li>
                  </ul>
                </div>
              </div>

              <a
                href="https://wa.me/5511994760149?text=William%2C%20fiz%20o%20quiz%20e%20quero%20aprender%20trabalhar%20com%20alho."
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center justify-center px-8 py-5 font-bold text-white transition-all duration-200 bg-emerald-600 rounded-2xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-600 hover:bg-emerald-700 w-full shadow-xl shadow-emerald-200"
              >
                <MessageCircle className="mr-2" size={24} />
                👉 Quero Falar com William no WhatsApp
              </a>

              <p className="text-slate-400 text-sm">
                Clique no botão acima para iniciar sua jornada.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="max-w-2xl mx-auto px-6 py-12 text-center text-slate-400 text-xs border-t border-slate-50">
        <p>© {new Date().getFullYear()} Método Alho & Renda Extra. Todos os direitos reservados.</p>
      </footer>

      {/* Image Zoom Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl w-full h-full flex items-center justify-center"
            >
              <img
                src={selectedImage}
                alt="Resultado ampliado"
                className="max-w-full max-h-full object-contain rounded-lg"
                referrerPolicy="no-referrer"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 text-white bg-white/10 hover:bg-white/20 p-2 rounded-full transition-colors"
              >
                <AlertCircle className="rotate-45" size={32} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
