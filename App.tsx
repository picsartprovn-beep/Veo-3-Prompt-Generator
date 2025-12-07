
import React, { useState, useEffect, useRef } from 'react';
import { generateVeoPrompt } from './services/geminiService';
import ImageUploader from './components/ImageUploader';
import ResultDisplay from './components/ResultDisplay';
import { PromptResult, MotionLevel, CameraStyle, Language } from './types';
import { MOTION_OPTIONS, CAMERA_OPTIONS } from './constants';
import { SparklesIcon, FilmIcon, GlobeIcon, ChevronDownIcon, SunIcon, MoonIcon } from './components/Icons';
import { translations } from './i18n';

const App: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState<PromptResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  
  // Theme State
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  // Language State
  const [lang, setLang] = useState<Language>('vi');
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const t = translations[lang];

  // Form State
  const [selectedMotion, setSelectedMotion] = useState<string>(MotionLevel.MEDIUM);
  const [selectedCamera, setSelectedCamera] = useState<string>(CameraStyle.PAN);
  const [extraContext, setExtraContext] = useState<string>("");

  // Close menu on click outside
  const langMenuRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setIsLangMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleGenerate = async () => {
    if (!image) return;
    
    setLoading(true);
    setError(null);
    setResult(null);
    setProgress(0);

    // Simulate progress
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 90) return prev;
        return prev + Math.floor(Math.random() * 5) + 2;
      });
    }, 200);

    try {
      const data = await generateVeoPrompt(image, selectedMotion, selectedCamera, extraContext, lang);
      
      clearInterval(progressInterval);
      setProgress(100);
      
      // Delay to show 100% completion
      setTimeout(() => {
        setResult(data);
        setLoading(false);
      }, 500);

    } catch (err: any) {
      clearInterval(progressInterval);
      setError(err.message || t.error_generic);
      setLoading(false);
    }
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'vi', label: 'Tiếng Việt', flag: '🇻🇳' },
    { code: 'en', label: 'English', flag: '🇺🇸' },
    { code: 'zh', label: '中文', flag: '🇨🇳' }
  ];

  const currentLangObj = languages.find(l => l.code === lang);

  return (
    <div className={`${theme}`}>
    <div className="min-h-screen bg-slate-50 dark:bg-[#0f172a] text-slate-800 dark:text-slate-200 selection:bg-indigo-500/30 selection:text-indigo-600 dark:selection:text-indigo-200 transition-colors duration-300">
      
      {/* Background Gradients */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/10 dark:bg-indigo-900/20 rounded-full blur-[128px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 dark:bg-blue-900/20 rounded-full blur-[128px]"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 py-8 md:py-12">
        
        {/* Header with Language & Theme Switcher */}
        <header className="mb-12 relative flex flex-col items-center">
            {/* Controls Top Right */}
            <div className="absolute top-0 right-0 z-50" ref={langMenuRef}>
                <button 
                    onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                    className="flex items-center gap-2 bg-white dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full px-4 py-2 transition-all text-sm font-medium shadow-sm"
                >
                    <span className="text-lg">{currentLangObj?.flag}</span>
                    <span className="hidden sm:inline">{currentLangObj?.label}</span>
                    <ChevronDownIcon className={`w-4 h-4 transition-transform duration-200 ${isLangMenuOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isLangMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xl overflow-hidden animate-fade-in-down">
                        <div className="py-1">
                            {languages.map((l) => (
                                <button
                                    key={l.code}
                                    onClick={() => {
                                        setLang(l.code);
                                        setIsLangMenuOpen(false);
                                    }}
                                    className={`w-full text-left px-4 py-3 flex items-center gap-3 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors ${lang === l.code ? 'bg-indigo-50 dark:bg-slate-700/50 text-indigo-600 dark:text-indigo-300' : 'text-slate-700 dark:text-slate-300'}`}
                                >
                                    <span className="text-lg">{l.flag}</span>
                                    <span className="text-sm font-medium">{l.label}</span>
                                </button>
                            ))}
                        </div>
                        
                        {/* Theme Toggle Inside Dropdown */}
                        <div className="border-t border-slate-200 dark:border-slate-700 py-1">
                            <button
                                onClick={toggleTheme}
                                className="w-full text-left px-4 py-3 flex items-center justify-between hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors text-slate-700 dark:text-slate-300"
                            >
                                <span className="text-sm font-medium flex items-center gap-2">
                                    {theme === 'dark' ? <MoonIcon className="w-4 h-4" /> : <SunIcon className="w-4 h-4" />}
                                    {theme === 'dark' ? t.theme_dark : t.theme_light}
                                </span>
                                <div className={`w-8 h-4 rounded-full relative transition-colors ${theme === 'dark' ? 'bg-indigo-600' : 'bg-slate-300'}`}>
                                    <div className={`absolute top-0.5 w-3 h-3 rounded-full bg-white shadow-sm transition-transform duration-200 ${theme === 'dark' ? 'left-[18px]' : 'left-0.5'}`} />
                                </div>
                            </button>
                        </div>
                    </div>
                )}
            </div>

          <div className="inline-flex items-center justify-center p-3 bg-indigo-500/10 rounded-2xl mb-4 border border-indigo-500/20 mt-8 md:mt-0">
            <FilmIcon className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-indigo-500 to-blue-600 dark:from-indigo-300 dark:via-white dark:to-blue-300 mb-3 text-center">
            {t.title}
          </h1>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-lg text-center">
            {t.subtitle}
          </p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Left Column: Inputs */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Image Upload Section */}
            <section className="space-y-3">
                <div className="flex justify-between items-end">
                    <label className="text-sm font-semibold text-slate-500 dark:text-slate-300 uppercase tracking-wider">{t.step1}</label>
                </div>
                <ImageUploader 
                    onImageSelect={setImage} 
                    selectedImage={image} 
                    texts={{
                        drag_drop: t.drag_drop,
                        drag_sub: t.drag_sub,
                        remove: t.remove
                    }}
                />
            </section>

            {/* Configuration Section */}
            <section className="bg-white dark:bg-slate-900/50 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-6 backdrop-blur-sm shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-xs font-bold text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-700">2</div>
                    <h2 className="text-base font-semibold text-slate-800 dark:text-slate-200">{t.config_header}</h2>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-xs text-slate-500 dark:text-slate-400 font-medium ml-1">{t.motion}</label>
                        <select 
                            value={selectedMotion}
                            onChange={(e) => setSelectedMotion(e.target.value)}
                            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 text-sm text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                        >
                            {MOTION_OPTIONS.map(opt => (
                                <option key={opt} value={opt}>
                                    {t.motions[opt as MotionLevel] || opt}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs text-slate-500 dark:text-slate-400 font-medium ml-1">{t.camera}</label>
                        <select 
                            value={selectedCamera}
                            onChange={(e) => setSelectedCamera(e.target.value)}
                            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-2.5 text-sm text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                        >
                            {CAMERA_OPTIONS.map(opt => (
                                <option key={opt} value={opt}>
                                    {t.cameras[opt as CameraStyle] || opt}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-xs text-slate-500 dark:text-slate-400 font-medium ml-1">{t.extra}</label>
                    <textarea 
                        value={extraContext}
                        onChange={(e) => setExtraContext(e.target.value)}
                        placeholder={t.extra_holder}
                        className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-3 text-sm text-slate-800 dark:text-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none h-24 resize-none placeholder-slate-400 dark:placeholder-slate-600"
                    />
                </div>

                <button
                    onClick={handleGenerate}
                    disabled={!image || loading}
                    className={`
                        w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 shadow-lg transition-all transform active:scale-95
                        ${!image || loading 
                            ? 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed' 
                            : 'bg-indigo-600 hover:bg-indigo-500 text-white hover:shadow-indigo-500/25'}
                    `}
                >
                    {loading ? (
                        <>
                            <div className="w-5 h-5 border-2 border-slate-400 border-t-transparent rounded-full animate-spin" />
                            <span>{t.btn_loading}</span>
                        </>
                    ) : (
                        <>
                            <SparklesIcon className="w-5 h-5" />
                            <span>{t.btn_gen}</span>
                        </>
                    )}
                </button>
            </section>
          </div>

          {/* Right Column: Output */}
          <div className="lg:col-span-7">
            <section className="h-full">
                <div className="flex justify-between items-end mb-3">
                    <label className="text-sm font-semibold text-slate-500 dark:text-slate-300 uppercase tracking-wider">{t.step3}</label>
                </div>

                {error && (
                     <div className="p-4 bg-red-100 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 rounded-xl text-red-600 dark:text-red-400 text-center animate-pulse">
                        {error}
                     </div>
                )}

                {/* Progress Bar Overlay/Indicator if loading but no result yet */}
                {!result && loading && (
                     <div className="h-full min-h-[400px] flex flex-col items-center justify-center bg-white dark:bg-slate-900/30 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl text-slate-600">
                         <div className="w-64 space-y-3">
                            <div className="flex justify-between text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                                <span>{t.loading_state}</span>
                                <span>{progress}%</span>
                            </div>
                            <div className="h-2 w-full bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                                <div 
                                    className="h-full bg-indigo-500 rounded-full transition-all duration-300 ease-out" 
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                         </div>
                     </div>
                )}

                {/* Empty State */}
                {!result && !loading && !error && (
                    <div className="h-full min-h-[400px] flex flex-col items-center justify-center bg-white dark:bg-slate-900/30 border border-dashed border-slate-200 dark:border-slate-800 rounded-xl text-slate-500 dark:text-slate-600">
                        <FilmIcon className="w-16 h-16 mb-4 opacity-20" />
                        <p>{t.empty_state}</p>
                    </div>
                )}

                {/* Result Display */}
                {result && !loading && (
                    <ResultDisplay 
                        result={result} 
                        texts={{
                            result_prompt: t.result_prompt,
                            result_desc: t.result_desc,
                            result_tech: t.result_tech,
                            copy: t.copy,
                            copied: t.copied
                        }}
                    />
                )}
            </section>
          </div>

        </main>
        
        <footer className="mt-16 text-center text-slate-500 dark:text-slate-600 text-sm">
            <p>{t.footer}</p>
        </footer>
      </div>
    </div>
    </div>
  );
};

export default App;