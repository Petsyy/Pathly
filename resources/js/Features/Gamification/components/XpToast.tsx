import { useEffect } from 'react';
import { useGamification } from '../context/GamificationContext';
import { useAudio } from '@/Features/Audio/context/AudioContext';

export default function XpToast() {
    const { activeToast, clearToast } = useGamification();
    const { playSuccess } = useAudio();

    useEffect(() => {
        if (activeToast) {
            playSuccess();
        }
    }, [activeToast, playSuccess]);

    if (!activeToast) return null;

    return (
        <div className="fixed bottom-16 sm:bottom-20 right-4 sm:right-5 z-50 max-w-sm w-full px-4 sm:px-0 pointer-events-none">
            <div className="flex items-center justify-between gap-3 rounded-2xl border-2 border-charcoal bg-white p-4 shadow-[4px_4px_0px_#29243A] animate-in slide-in-from-bottom-4 duration-200 pointer-events-auto">
                <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border-2 border-charcoal bg-butter text-charcoal shadow-[1px_1px_0px_#29243A] font-heading font-bold text-lg select-none">
                        ✦
                    </div>
                    <div>
                        <div className="flex items-center gap-1.5">
                            <span className="rounded-full border border-charcoal bg-mint px-2 py-0.2 font-heading text-xs font-bold text-charcoal">
                                +{activeToast.amount} XP
                            </span>
                            <span className="font-heading text-xs font-bold uppercase tracking-wider text-purple">
                                Level Progress
                            </span>
                        </div>
                        <p className="mt-0.5 font-sans text-xs sm:text-sm font-bold text-charcoal line-clamp-1">
                            {activeToast.reason}
                        </p>
                    </div>
                </div>

                <button
                    type="button"
                    onClick={clearToast}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-charcoal/30 bg-cream text-charcoal text-xs font-bold hover:bg-peach hover:border-charcoal transition-colors cursor-pointer"
                    aria-label="Dismiss toast"
                >
                    ✕
                </button>
            </div>
        </div>
    );
}

