import React, { useState, useEffect } from 'react';
import { saveMessage, getMessages } from '../services/guestbookService';
import { GuestbookEntry } from '../types';
import { Send, RotateCcw, PenTool } from 'lucide-react';

interface GuestbookProps {
  onRestart: () => void;
}

const Guestbook: React.FC<GuestbookProps> = ({ onRestart }) => {
  const [messages, setMessages] = useState<GuestbookEntry[]>([]);
  const [inputText, setInputText] = useState('');
  const [inputName, setInputName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    const loadMessages = async () => {
      try {
        const data = await getMessages();
        if (isMounted) {
          setMessages(data);
        }
      } catch (err) {
        console.error(err);
        if (isMounted) {
          setError('留言加载失败，请稍后重试');
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadMessages();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    
    setIsSubmitting(true);
    setError(null);
    try {
      const updated = await saveMessage(inputText.trim(), inputName);
      setMessages(updated);
      setInputText('');
    } catch (err) {
      console.error(err);
      const message = err instanceof Error ? err.message : '留言提交失败，请稍后重试';
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="h-screen w-full bg-[#fdfbf7] text-stone-800 flex flex-col relative overflow-hidden transition-colors duration-1000">
      
      {/* 氛围背景：暖阳与晨曦 */}
      <div className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] bg-orange-100/40 rounded-full blur-[100px] animate-float mix-blend-multiply" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] bg-rose-100/40 rounded-full blur-[100px] animate-float-fast mix-blend-multiply" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-b from-white/0 via-white/20 to-stone-100/50 pointer-events-none" />

      {/* 主容器 */}
      <div className="z-10 w-full h-full max-w-7xl mx-auto flex flex-col md:flex-row p-6 md:p-12 gap-8 md:gap-16">
        
        {/* 左侧：书写与引导 */}
        <div className="w-full md:w-1/3 flex flex-col justify-center space-y-8 relative">
            <div className="animate-slide-up relative pl-2">
                {/* 装饰竖线 */}
                <div className="absolute -left-4 md:-left-6 top-2 w-1 h-16 bg-gradient-to-b from-gold to-transparent opacity-60" />
                
                <h2 className="font-serif text-5xl md:text-7xl text-stone-800 mb-6 tracking-tight font-bold">
                    寄语
                </h2>
                <p className="font-serif text-stone-500 text-lg leading-loose">
                    黄金时代不落幕。<br/>
                    在此刻写下你的祝福，<br/>
                    让瞬间成为永恒。
                </p>
            </div>

            {/* 书写卡片 */}
            <div className="bg-white/60 backdrop-blur-xl p-6 md:p-8 rounded-2xl shadow-xl border border-white/60 animate-slide-up-delayed ring-1 ring-stone-900/5">
                 <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                    <div className="relative group">
                        <input 
                            type="text" 
                            value={inputName}
                            onChange={(e) => setInputName(e.target.value)}
                            placeholder="署名 (可选)"
                            maxLength={20}
                            className="w-full bg-transparent border-b border-stone-300 px-2 py-2 text-stone-800 font-serif placeholder-stone-400 focus:border-gold outline-none transition-all"
                        />
                    </div>
                    <div className="relative group">
                        <textarea 
                            value={inputText}
                            onChange={(e) => setInputText(e.target.value)}
                            placeholder="写下一句祝福..."
                            required
                            rows={3}
                            className="w-full bg-transparent border-b border-stone-300 px-2 py-2 text-stone-800 font-serif placeholder-stone-400 focus:border-gold outline-none transition-all resize-none"
                        />
                    </div>
                    <button 
                        type="submit" 
                        disabled={isSubmitting || !inputText.trim()}
                        className="mt-2 w-full py-4 bg-stone-800 text-[#fdfbf7] font-serif text-sm tracking-[0.2em] hover:bg-stone-700 transition-all rounded-lg shadow-lg flex justify-center items-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed group"
                    >
                        {isSubmitting ? '投递中...' : '投递祝福'}
                        <Send className="w-3 h-3 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </button>
                    {error && (
                      <div className="text-sm text-rose-500 font-sans" role="alert">
                        {error}
                      </div>
                    )}
                 </form>
            </div>
            
            <button 
                onClick={onRestart}
                className="group flex items-center gap-2 text-stone-400 hover:text-stone-600 transition-colors text-sm font-serif tracking-widest self-start ml-1"
            >
                <RotateCcw className="w-4 h-4 group-hover:-rotate-180 transition-transform duration-700" />
                重温回忆
            </button>
        </div>

        {/* 右侧：祝福展示墙 */}
        <div className="w-full md:w-2/3 h-full overflow-y-auto relative pr-2" style={{ scrollbarGutter: 'stable' }}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pb-24 pt-4">
                {isLoading && (
                  <div className="col-span-full flex flex-col gap-3">
                    <div className="h-40 rounded-2xl bg-white/70 border border-stone-100 animate-pulse" />
                    <div className="h-32 rounded-2xl bg-white/70 border border-stone-100 animate-pulse" />
                  </div>
                )}

                {!isLoading && messages.length === 0 && (
                    <div className="col-span-full flex flex-col items-center justify-center h-64 border-2 border-stone-200/50 rounded-2xl border-dashed text-stone-400 font-serif gap-4">
                        <PenTool className="w-8 h-8 opacity-50" />
                        <span>成为第一个留下祝福的人...</span>
                    </div>
                )}
                
                {messages.map((msg, idx) => (
                    <div 
                        key={msg.id} 
                        className="bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-500 border border-stone-100 animate-fade-in group break-inside-avoid"
                        style={{ animationDelay: `${idx * 0.1}s` }}
                    >
                        <p className="font-serif text-stone-700 leading-relaxed mb-6 text-base whitespace-pre-wrap">
                            {msg.message}
                        </p>
                        <div className="flex items-center justify-between pt-4 border-t border-stone-100/50 h-10">
                            <div className="flex items-center gap-2">
                                {msg.name && msg.name !== '无名氏' && (
                                    <>
                                        <div className="w-1.5 h-1.5 rounded-full bg-gold/60 group-hover:scale-125 transition-transform" />
                                        <span className="text-stone-900 font-serif font-bold text-sm">
                                            {msg.name}
                                        </span>
                                    </>
                                )}
                            </div>
                            <span className="text-stone-300 text-xs font-sans">
                                {new Date(msg.timestamp).toLocaleString('zh-CN', {
                                  year: 'numeric',
                                  month: '2-digit',
                                  day: '2-digit',
                                  hour: '2-digit',
                                  minute: '2-digit',
                                  hour12: false,
                                })}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
            
            {/* 底部渐变遮罩，防止滚动截断感 */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#fdfbf7] via-[#fdfbf7]/80 to-transparent pointer-events-none" />
        </div>

      </div>
    </div>
  );
};

export default Guestbook;
