"use client";

import { useState } from "react";
import { 
  Calendar, 
  Activity, 
  TrendingUp, 
  User, 
  Heart,
  Droplet,
  Moon,
  Sun,
  Award,
  MessageCircle,
  Plus,
  ChevronRight,
  Sparkles,
  Clock,
  AlertCircle,
  Smile,
  Frown,
  Meh
} from "lucide-react";

type Tab = "dashboard" | "colica" | "tpm" | "historico" | "perfil" | "comunidade";

export default function CicloPRO() {
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const [cycleDay, setCycleDay] = useState(14);
  const [painLevel, setPainLevel] = useState(0);
  const [mood, setMood] = useState<"good" | "neutral" | "bad" | null>(null);

  // Dados mockados para demonstração
  const cyclePhase = cycleDay <= 5 ? "Menstruação" : cycleDay <= 14 ? "Folicular" : cycleDay <= 16 ? "Ovulação" : "Lútea";
  const nextPeriod = 28 - cycleDay;

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
      {/* Header Premium */}
      <header className="bg-white/80 backdrop-blur-md border-b border-pink-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-pink-500 to-rose-400 flex items-center justify-center shadow-lg shadow-pink-200">
                <Heart className="w-5 h-5 text-white" fill="white" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-pink-600 to-rose-500 bg-clip-text text-transparent">
                  CicloPRO
                </h1>
                <p className="text-xs text-gray-500">Seu ciclo, sua saúde</p>
              </div>
            </div>
            <button className="p-2 hover:bg-pink-50 rounded-xl transition-all duration-300">
              <Sparkles className="w-5 h-5 text-pink-500" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Dashboard */}
        {activeTab === "dashboard" && (
          <div className="space-y-6 animate-in fade-in duration-500">
            {/* Cycle Overview Card */}
            <div className="bg-gradient-to-br from-pink-500 to-rose-400 rounded-3xl p-6 sm:p-8 text-white shadow-2xl shadow-pink-200 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-32 -mt-32" />
              <div className="relative">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <p className="text-pink-100 text-sm mb-1">Fase Atual</p>
                    <h2 className="text-3xl sm:text-4xl font-bold">{cyclePhase}</h2>
                  </div>
                  <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <Calendar className="w-10 h-10" />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                    <p className="text-pink-100 text-xs mb-1">Dia do Ciclo</p>
                    <p className="text-2xl font-bold">{cycleDay}/28</p>
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
                    <p className="text-pink-100 text-xs mb-1">Próxima Menstruação</p>
                    <p className="text-2xl font-bold">{nextPeriod} dias</p>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="mt-6">
                  <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-white rounded-full transition-all duration-500"
                      style={{ width: `${(cycleDay / 28) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
              <button 
                onClick={() => setActiveTab("colica")}
                className="bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-pink-100"
              >
                <div className="w-12 h-12 rounded-xl bg-pink-50 flex items-center justify-center mb-3 mx-auto">
                  <Activity className="w-6 h-6 text-pink-500" />
                </div>
                <p className="text-sm font-semibold text-gray-800">Cólica</p>
              </button>

              <button 
                onClick={() => setActiveTab("tpm")}
                className="bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-pink-100"
              >
                <div className="w-12 h-12 rounded-xl bg-rose-50 flex items-center justify-center mb-3 mx-auto">
                  <Moon className="w-6 h-6 text-rose-500" />
                </div>
                <p className="text-sm font-semibold text-gray-800">TPM</p>
              </button>

              <button 
                onClick={() => setActiveTab("historico")}
                className="bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-pink-100"
              >
                <div className="w-12 h-12 rounded-xl bg-purple-50 flex items-center justify-center mb-3 mx-auto">
                  <TrendingUp className="w-6 h-6 text-purple-500" />
                </div>
                <p className="text-sm font-semibold text-gray-800">Histórico</p>
              </button>

              <button 
                onClick={() => setActiveTab("comunidade")}
                className="bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 border border-pink-100"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-3 mx-auto">
                  <MessageCircle className="w-6 h-6 text-blue-500" />
                </div>
                <p className="text-sm font-semibold text-gray-800">Comunidade</p>
              </button>
            </div>

            {/* Today's Summary */}
            <div className="bg-white rounded-3xl p-6 shadow-lg border border-pink-100">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-pink-500" />
                Resumo de Hoje
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-pink-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <Droplet className="w-5 h-5 text-pink-500" />
                    <span className="text-sm text-gray-700">Fluxo registrado</span>
                  </div>
                  <span className="text-xs font-semibold text-pink-600">Moderado</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-rose-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <Heart className="w-5 h-5 text-rose-500" />
                    <span className="text-sm text-gray-700">Humor</span>
                  </div>
                  <span className="text-xs font-semibold text-rose-600">Bom</span>
                </div>
              </div>
            </div>

            {/* Badges/Gamification */}
            <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl p-6 text-white shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold flex items-center gap-2">
                  <Award className="w-5 h-5" />
                  Conquistas
                </h3>
                <span className="text-xs bg-white/20 px-3 py-1 rounded-full">3/10</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-2">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <p className="text-xs">7 dias</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-2">
                    <Heart className="w-6 h-6" />
                  </div>
                  <p className="text-xs">Consistente</p>
                </div>
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-center opacity-50">
                  <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-2">
                    <Award className="w-6 h-6" />
                  </div>
                  <p className="text-xs">Bloqueado</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Acompanhamento de Cólica */}
        {activeTab === "colica" && (
          <div className="space-y-6 animate-in fade-in duration-500">
            <button 
              onClick={() => setActiveTab("dashboard")}
              className="flex items-center gap-2 text-pink-600 hover:text-pink-700 transition-colors"
            >
              <ChevronRight className="w-4 h-4 rotate-180" />
              <span className="text-sm font-medium">Voltar</span>
            </button>

            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-pink-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-pink-100 flex items-center justify-center">
                  <Activity className="w-6 h-6 text-pink-600" />
                </div>
                Nível de Cólica
              </h2>

              {/* Pain Level Selector */}
              <div className="mb-8">
                <p className="text-sm text-gray-600 mb-4">Como está sua dor hoje?</p>
                <div className="flex gap-2 sm:gap-3">
                  {[0, 1, 2, 3, 4, 5].map((level) => (
                    <button
                      key={level}
                      onClick={() => setPainLevel(level)}
                      className={`flex-1 h-16 sm:h-20 rounded-2xl font-bold text-lg transition-all duration-300 ${
                        painLevel === level
                          ? "bg-gradient-to-br from-pink-500 to-rose-400 text-white shadow-lg scale-105"
                          : "bg-pink-50 text-pink-400 hover:bg-pink-100"
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
                <div className="flex justify-between mt-2 px-1">
                  <span className="text-xs text-gray-500">Sem dor</span>
                  <span className="text-xs text-gray-500">Dor intensa</span>
                </div>
              </div>

              {/* Symptoms */}
              <div className="space-y-3">
                <p className="text-sm font-semibold text-gray-700 mb-3">Sintomas Associados</p>
                {["Dor abdominal", "Dor nas costas", "Náusea", "Fadiga"].map((symptom) => (
                  <label key={symptom} className="flex items-center gap-3 p-4 bg-pink-50 rounded-xl cursor-pointer hover:bg-pink-100 transition-colors">
                    <input type="checkbox" className="w-5 h-5 rounded accent-pink-500" />
                    <span className="text-sm text-gray-700">{symptom}</span>
                  </label>
                ))}
              </div>

              <button className="w-full mt-6 bg-gradient-to-r from-pink-500 to-rose-400 text-white py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                Salvar Registro
              </button>
            </div>

            {/* Recent Records */}
            <div className="bg-white rounded-3xl p-6 shadow-lg border border-pink-100">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Registros Recentes</h3>
              <div className="space-y-3">
                {[
                  { date: "Hoje", level: 3, time: "14:30" },
                  { date: "Ontem", level: 4, time: "09:15" },
                  { date: "2 dias atrás", level: 2, time: "16:45" }
                ].map((record, idx) => (
                  <div key={idx} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div>
                      <p className="text-sm font-semibold text-gray-800">{record.date}</p>
                      <p className="text-xs text-gray-500">{record.time}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, i) => (
                          <div
                            key={i}
                            className={`w-2 h-6 rounded-full ${
                              i < record.level ? "bg-pink-500" : "bg-gray-200"
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Registro de TPM */}
        {activeTab === "tpm" && (
          <div className="space-y-6 animate-in fade-in duration-500">
            <button 
              onClick={() => setActiveTab("dashboard")}
              className="flex items-center gap-2 text-pink-600 hover:text-pink-700 transition-colors"
            >
              <ChevronRight className="w-4 h-4 rotate-180" />
              <span className="text-sm font-medium">Voltar</span>
            </button>

            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-pink-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-rose-100 flex items-center justify-center">
                  <Moon className="w-6 h-6 text-rose-600" />
                </div>
                Como você está se sentindo?
              </h2>

              {/* Mood Selector */}
              <div className="grid grid-cols-3 gap-4 mb-8">
                <button
                  onClick={() => setMood("good")}
                  className={`p-6 rounded-2xl transition-all duration-300 ${
                    mood === "good"
                      ? "bg-gradient-to-br from-green-400 to-emerald-500 text-white shadow-lg scale-105"
                      : "bg-green-50 text-green-600 hover:bg-green-100"
                  }`}
                >
                  <Smile className="w-12 h-12 mx-auto mb-2" />
                  <p className="text-sm font-semibold">Bem</p>
                </button>
                <button
                  onClick={() => setMood("neutral")}
                  className={`p-6 rounded-2xl transition-all duration-300 ${
                    mood === "neutral"
                      ? "bg-gradient-to-br from-yellow-400 to-orange-500 text-white shadow-lg scale-105"
                      : "bg-yellow-50 text-yellow-600 hover:bg-yellow-100"
                  }`}
                >
                  <Meh className="w-12 h-12 mx-auto mb-2" />
                  <p className="text-sm font-semibold">Normal</p>
                </button>
                <button
                  onClick={() => setMood("bad")}
                  className={`p-6 rounded-2xl transition-all duration-300 ${
                    mood === "bad"
                      ? "bg-gradient-to-br from-red-400 to-rose-500 text-white shadow-lg scale-105"
                      : "bg-red-50 text-red-600 hover:bg-red-100"
                  }`}
                >
                  <Frown className="w-12 h-12 mx-auto mb-2" />
                  <p className="text-sm font-semibold">Mal</p>
                </button>
              </div>

              {/* Symptoms Checklist */}
              <div className="space-y-3">
                <p className="text-sm font-semibold text-gray-700 mb-3">Sintomas de TPM</p>
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    "Irritabilidade",
                    "Ansiedade",
                    "Tristeza",
                    "Insônia",
                    "Inchaço",
                    "Dor de cabeça",
                    "Sensibilidade nos seios",
                    "Compulsão alimentar"
                  ].map((symptom) => (
                    <label key={symptom} className="flex items-center gap-3 p-4 bg-rose-50 rounded-xl cursor-pointer hover:bg-rose-100 transition-colors">
                      <input type="checkbox" className="w-5 h-5 rounded accent-rose-500" />
                      <span className="text-sm text-gray-700">{symptom}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button className="w-full mt-6 bg-gradient-to-r from-rose-500 to-pink-400 text-white py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                Salvar Registro
              </button>
            </div>
          </div>
        )}

        {/* Histórico Mensal */}
        {activeTab === "historico" && (
          <div className="space-y-6 animate-in fade-in duration-500">
            <button 
              onClick={() => setActiveTab("dashboard")}
              className="flex items-center gap-2 text-pink-600 hover:text-pink-700 transition-colors"
            >
              <ChevronRight className="w-4 h-4 rotate-180" />
              <span className="text-sm font-medium">Voltar</span>
            </button>

            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-pink-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-purple-100 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-purple-600" />
                </div>
                Histórico Mensal
              </h2>

              {/* Calendar View */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-700">Janeiro 2025</h3>
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                      <ChevronRight className="w-4 h-4 rotate-180" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                
                <div className="grid grid-cols-7 gap-2">
                  {["D", "S", "T", "Q", "Q", "S", "S"].map((day, idx) => (
                    <div key={idx} className="text-center text-xs font-semibold text-gray-500 py-2">
                      {day}
                    </div>
                  ))}
                  {[...Array(31)].map((_, idx) => (
                    <div
                      key={idx}
                      className={`aspect-square rounded-xl flex items-center justify-center text-sm font-medium transition-all duration-300 cursor-pointer ${
                        idx + 1 === cycleDay
                          ? "bg-gradient-to-br from-pink-500 to-rose-400 text-white shadow-lg"
                          : idx + 1 <= 5
                          ? "bg-red-100 text-red-600 hover:bg-red-200"
                          : idx + 1 <= 14
                          ? "bg-blue-100 text-blue-600 hover:bg-blue-200"
                          : idx + 1 <= 16
                          ? "bg-green-100 text-green-600 hover:bg-green-200"
                          : "bg-purple-100 text-purple-600 hover:bg-purple-200"
                      }`}
                    >
                      {idx + 1}
                    </div>
                  ))}
                </div>
              </div>

              {/* Legend */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-red-200" />
                  <span className="text-xs text-gray-600">Menstruação</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-blue-200" />
                  <span className="text-xs text-gray-600">Folicular</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-green-200" />
                  <span className="text-xs text-gray-600">Ovulação</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded bg-purple-200" />
                  <span className="text-xs text-gray-600">Lútea</span>
                </div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-pink-500 to-rose-400 rounded-2xl p-6 text-white shadow-lg">
                <p className="text-pink-100 text-sm mb-1">Duração Média</p>
                <p className="text-3xl font-bold">5 dias</p>
              </div>
              <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl p-6 text-white shadow-lg">
                <p className="text-purple-100 text-sm mb-1">Ciclo Médio</p>
                <p className="text-3xl font-bold">28 dias</p>
              </div>
              <div className="bg-gradient-to-br from-blue-500 to-purple-500 rounded-2xl p-6 text-white shadow-lg">
                <p className="text-blue-100 text-sm mb-1">Regularidade</p>
                <p className="text-3xl font-bold">95%</p>
              </div>
            </div>
          </div>
        )}

        {/* Perfil do Usuário */}
        {activeTab === "perfil" && (
          <div className="space-y-6 animate-in fade-in duration-500">
            <button 
              onClick={() => setActiveTab("dashboard")}
              className="flex items-center gap-2 text-pink-600 hover:text-pink-700 transition-colors"
            >
              <ChevronRight className="w-4 h-4 rotate-180" />
              <span className="text-sm font-medium">Voltar</span>
            </button>

            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-pink-100">
              <div className="flex flex-col items-center mb-8">
                <div className="w-24 h-24 rounded-full bg-gradient-to-br from-pink-500 to-rose-400 flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-lg">
                  M
                </div>
                <h2 className="text-2xl font-bold text-gray-800">Maria Silva</h2>
                <p className="text-sm text-gray-500">maria@email.com</p>
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-pink-50 rounded-xl">
                  <label className="text-sm font-semibold text-gray-700 block mb-2">
                    Duração do Ciclo
                  </label>
                  <input
                    type="number"
                    defaultValue={28}
                    className="w-full p-3 rounded-lg border border-pink-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition-all"
                  />
                </div>

                <div className="p-4 bg-pink-50 rounded-xl">
                  <label className="text-sm font-semibold text-gray-700 block mb-2">
                    Duração da Menstruação
                  </label>
                  <input
                    type="number"
                    defaultValue={5}
                    className="w-full p-3 rounded-lg border border-pink-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition-all"
                  />
                </div>

                <div className="p-4 bg-pink-50 rounded-xl">
                  <label className="text-sm font-semibold text-gray-700 block mb-2">
                    Notificações
                  </label>
                  <div className="space-y-3">
                    <label className="flex items-center justify-between cursor-pointer">
                      <span className="text-sm text-gray-700">Lembrete de período</span>
                      <input type="checkbox" defaultChecked className="w-5 h-5 rounded accent-pink-500" />
                    </label>
                    <label className="flex items-center justify-between cursor-pointer">
                      <span className="text-sm text-gray-700">Lembrete de ovulação</span>
                      <input type="checkbox" defaultChecked className="w-5 h-5 rounded accent-pink-500" />
                    </label>
                    <label className="flex items-center justify-between cursor-pointer">
                      <span className="text-sm text-gray-700">Dicas de saúde</span>
                      <input type="checkbox" className="w-5 h-5 rounded accent-pink-500" />
                    </label>
                  </div>
                </div>
              </div>

              <button className="w-full mt-6 bg-gradient-to-r from-pink-500 to-rose-400 text-white py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                Salvar Alterações
              </button>
            </div>
          </div>
        )}

        {/* Comunidade */}
        {activeTab === "comunidade" && (
          <div className="space-y-6 animate-in fade-in duration-500">
            <button 
              onClick={() => setActiveTab("dashboard")}
              className="flex items-center gap-2 text-pink-600 hover:text-pink-700 transition-colors"
            >
              <ChevronRight className="w-4 h-4 rotate-180" />
              <span className="text-sm font-medium">Voltar</span>
            </button>

            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-pink-100">
              <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-blue-600" />
                </div>
                Comunidade
              </h2>

              {/* New Post */}
              <div className="mb-6 p-4 bg-gradient-to-r from-pink-50 to-rose-50 rounded-2xl">
                <textarea
                  placeholder="Compartilhe sua experiência..."
                  className="w-full p-4 rounded-xl border border-pink-200 focus:border-pink-500 focus:ring-2 focus:ring-pink-200 outline-none transition-all resize-none"
                  rows={3}
                />
                <button className="mt-3 bg-gradient-to-r from-pink-500 to-rose-400 text-white px-6 py-2 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
                  Publicar
                </button>
              </div>

              {/* Feed */}
              <div className="space-y-4">
                {[
                  {
                    user: "Ana Costa",
                    time: "2h atrás",
                    content: "Descobri que chá de camomila ajuda muito com as cólicas! Alguém mais já tentou?",
                    likes: 24,
                    comments: 8
                  },
                  {
                    user: "Julia Santos",
                    time: "5h atrás",
                    content: "Hoje é dia de autocuidado! Quem mais está aproveitando para relaxar? 💆‍♀️",
                    likes: 42,
                    comments: 15
                  },
                  {
                    user: "Carla Lima",
                    time: "1d atrás",
                    content: "Alguém tem dicas para lidar com a TPM? Estou precisando de ajuda...",
                    likes: 18,
                    comments: 23
                  }
                ].map((post, idx) => (
                  <div key={idx} className="p-5 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-rose-400 flex items-center justify-center text-white font-bold text-sm">
                        {post.user[0]}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <h4 className="font-semibold text-gray-800">{post.user}</h4>
                          <span className="text-xs text-gray-500">{post.time}</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-2">{post.content}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-6 ml-13 text-sm text-gray-500">
                      <button className="flex items-center gap-2 hover:text-pink-500 transition-colors">
                        <Heart className="w-4 h-4" />
                        <span>{post.likes}</span>
                      </button>
                      <button className="flex items-center gap-2 hover:text-pink-500 transition-colors">
                        <MessageCircle className="w-4 h-4" />
                        <span>{post.comments}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md border-t border-pink-100 safe-area-bottom">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-around py-3">
            <button
              onClick={() => setActiveTab("dashboard")}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-300 ${
                activeTab === "dashboard"
                  ? "text-pink-600 bg-pink-50"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <Calendar className="w-6 h-6" />
              <span className="text-xs font-medium">Início</span>
            </button>

            <button
              onClick={() => setActiveTab("colica")}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-300 ${
                activeTab === "colica"
                  ? "text-pink-600 bg-pink-50"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <Activity className="w-6 h-6" />
              <span className="text-xs font-medium">Cólica</span>
            </button>

            <button
              onClick={() => setActiveTab("tpm")}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-300 ${
                activeTab === "tpm"
                  ? "text-pink-600 bg-pink-50"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <Moon className="w-6 h-6" />
              <span className="text-xs font-medium">TPM</span>
            </button>

            <button
              onClick={() => setActiveTab("historico")}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-300 ${
                activeTab === "historico"
                  ? "text-pink-600 bg-pink-50"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <TrendingUp className="w-6 h-6" />
              <span className="text-xs font-medium">Histórico</span>
            </button>

            <button
              onClick={() => setActiveTab("perfil")}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-300 ${
                activeTab === "perfil"
                  ? "text-pink-600 bg-pink-50"
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <User className="w-6 h-6" />
              <span className="text-xs font-medium">Perfil</span>
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
}
