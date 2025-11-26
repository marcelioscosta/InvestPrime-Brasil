import React, { useState, useEffect } from 'react';
import { AssetCategory, MarketAnalysis } from './types';
import Sidebar from './components/Sidebar';
import AssetCard from './components/AssetCard';
import { fetchMarketAnalysis } from './services/geminiService';

function App() {
  const [activeCategory, setActiveCategory] = useState<AssetCategory>(AssetCategory.STOCKS);
  const [data, setData] = useState<MarketAnalysis | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [sources, setSources] = useState<any[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      setLoading(true);
      setError(null);
      try {
        const result = await fetchMarketAnalysis(activeCategory);
        if (isMounted) {
          setData(result.data);
          setSources(result.sources);
        }
      } catch (err) {
        if (isMounted) {
          setError("Falha ao carregar dados do mercado. Verifique sua conexão ou tente novamente.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      isMounted = false;
    };
  }, [activeCategory]);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-slate-50/50">
      
      {/* Mobile Header */}
      <div className="lg:hidden bg-white border-b border-slate-200 p-4 flex justify-between items-center sticky top-0 z-30 shadow-sm">
        <div className="flex items-center gap-2">
            <div className="bg-gradient-to-tr from-blue-600 to-indigo-600 w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold shadow-blue-200 shadow-lg">IP</div>
            <span className="font-bold text-slate-800 text-lg">InvestPrime</span>
        </div>
        <button 
          onClick={() => setSidebarOpen(true)}
          className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 p-6 lg:p-12 order-2 lg:order-1 lg:pr-80 min-w-0">
        <div className="max-w-7xl mx-auto">
          
          {/* Header Section */}
          <header className="mb-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                   <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                   <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Análise em Tempo Real</p>
                </div>
                <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-3 tracking-tight">{activeCategory}</h1>
                <p className="text-slate-600 text-lg max-w-2xl">
                  Seleção premium de ativos baseada em fundamentos e momentum de mercado.
                </p>
              </div>
              <div className="text-right hidden md:block bg-white px-4 py-2 rounded-lg border border-slate-100 shadow-sm">
                 <p className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-1">Última atualização</p>
                 <p className="text-sm font-semibold text-slate-700 font-mono">{data?.lastUpdated || '...'}</p>
              </div>
            </div>
          </header>

          {/* Loading State */}
          {loading && (
            <div className="space-y-8">
                <div className="h-32 bg-white rounded-2xl animate-pulse"></div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[...Array(5)].map((_, i) => (
                    <div key={i} className={`bg-white rounded-2xl border border-slate-200 p-6 shadow-sm animate-pulse flex flex-col ${i === 0 ? 'md:col-span-2 lg:col-span-1 h-[400px]' : 'h-[350px]'}`}>
                        <div className="flex justify-between items-center mb-6">
                            <div className="h-8 w-8 bg-slate-200 rounded-lg"></div>
                            <div className="h-6 w-20 bg-slate-100 rounded-full"></div>
                        </div>
                        <div className="h-8 bg-slate-200 rounded w-1/2 mb-4"></div>
                        <div className="h-10 bg-slate-200 rounded w-3/4 mb-auto"></div>
                        <div className="h-20 bg-slate-100 rounded-xl w-full mt-6"></div>
                    </div>
                    ))}
                </div>
            </div>
          )}

          {/* Error State */}
          {error && !loading && (
            <div className="flex flex-col items-center justify-center min-h-[400px] bg-rose-50 border border-rose-200 text-rose-800 px-6 rounded-3xl text-center">
              <div className="w-16 h-16 bg-rose-100 rounded-full flex items-center justify-center mb-4 text-2xl">⚠️</div>
              <p className="text-xl font-bold mb-2">Não foi possível analisar o mercado</p>
              <p className="text-slate-600 mb-8 max-w-md">{error}</p>
              <button 
                onClick={() => setActiveCategory(activeCategory)} // Trigger re-render/fetch
                className="bg-rose-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-rose-700 transition-all shadow-lg shadow-rose-200 hover:shadow-xl transform hover:-translate-y-1"
              >
                Tentar Novamente
              </button>
            </div>
          )}

          {/* Content */}
          {!loading && !error && data && (
            <div className="space-y-10 animate-fade-in">
              
              {/* Market Summary - Featured Box */}
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200 relative overflow-hidden">
                <div className={`absolute top-0 left-0 w-1.5 h-full ${
                    data.sentiment === 'Otimista' ? 'bg-emerald-500' : 
                    data.sentiment === 'Pessimista' ? 'bg-rose-500' : 'bg-amber-500'
                }`}></div>
                <div className="flex flex-col lg:flex-row gap-8 items-start">
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-4">
                            <h3 className="text-lg font-bold text-slate-900">Panorama do Mercado</h3>
                            <span className="px-2 py-0.5 bg-slate-100 text-slate-500 text-xs rounded-md font-medium">Resumo IA</span>
                        </div>
                        <p className="text-slate-600 leading-relaxed text-lg">{data.summary}</p>
                    </div>
                    
                    {/* Sentiment Widget */}
                    <div className="w-full lg:w-auto">
                        <div className="bg-slate-50 p-6 rounded-2xl min-w-[240px] border border-slate-100">
                            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-2">Sentimento Atual</p>
                            <div className="flex items-center gap-3">
                                <div className={`text-4xl ${
                                    data.sentiment === 'Otimista' ? 'grayscale-0' : 'grayscale opacity-50'
                                }`}>
                                    {data.sentiment === 'Otimista' ? '🚀' : data.sentiment === 'Pessimista' ? '🐻' : '⚖️'}
                                </div>
                                <div>
                                    <p className={`text-2xl font-bold ${
                                        data.sentiment === 'Otimista' ? 'text-emerald-600' : 
                                        data.sentiment === 'Pessimista' ? 'text-rose-600' : 'text-amber-600'
                                    }`}>
                                        {data.sentiment}
                                    </p>
                                    <p className="text-xs text-slate-500">Volatilidade: Moderada</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
              </div>

              {/* Recommendations Grid */}
              <div>
                  <div className="flex items-center justify-between mb-8">
                      <h3 className="text-2xl font-bold text-slate-900">
                        Oportunidades em Destaque
                      </h3>
                      <div className="text-sm text-slate-500 hidden sm:block">
                        Ordenado por relevância
                      </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {data.recommendations.map((asset, index) => (
                        <AssetCard key={asset.ticker} asset={asset} index={index} />
                    ))}
                  </div>
              </div>

              {/* Sources Section (Grounding) */}
              {sources && sources.length > 0 && (
                <div className="mt-16 bg-slate-50 rounded-2xl p-6 border border-slate-100">
                    <h4 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" />
                        </svg>
                        Fontes Verificadas
                    </h4>
                    <div className="flex flex-wrap gap-2">
                        {sources.map((chunk, idx) => {
                             const webSource = chunk.web;
                             if (!webSource) return null;
                             return (
                                <a 
                                    key={idx}
                                    href={webSource.uri} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="text-xs bg-white text-slate-600 hover:text-blue-600 hover:border-blue-200 border border-slate-200 px-3 py-1.5 rounded-full transition-colors truncate max-w-[200px]"
                                    title={webSource.title}
                                >
                                    {webSource.title}
                                </a>
                             );
                        })}
                    </div>
                </div>
              )}

            </div>
          )}
        </div>
      </main>

      {/* Sidebar */}
      <Sidebar 
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        isOpen={sidebarOpen}
        toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />

    </div>
  );
}

export default App;