import { useState, useRef, useEffect } from 'react';
import { useAudio } from '../context/AudioContext';

export default function AudioPlayerButton() {
    const {
        isBgmPlaying,
        isSfxEnabled,
        bgmVolume,
        toggleBgm,
        toggleSfx,
        setBgmVolume,
        playClick,
    } = useAudio();

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const popoverRef = useRef<HTMLDivElement>(null);

    // Close popover when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (
                popoverRef.current &&
                !popoverRef.current.contains(event.target as Node)
            ) {
                setIsMenuOpen(false);
            }
        }

        if (isMenuOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isMenuOpen]);

    const handleMainClick = () => {
        playClick();
        toggleBgm();
    };

    return (
        <div className="relative inline-flex items-center" ref={popoverRef}>
            {/* Primary Pill Button */}
            <div className="inline-flex items-center rounded-full border border-charcoal bg-white shadow-[1.5px_1.5px_0px_#29243A] transition-all hover:-translate-y-0.5 hover:shadow-[2.5px_2.5px_0px_#29243A]">
                {/* Play / Pause Toggle Button */}
                <button
                    type="button"
                    onClick={handleMainClick}
                    className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 font-heading text-xs font-bold transition-colors cursor-pointer rounded-l-full ${
                        isBgmPlaying
                            ? 'bg-mint text-charcoal'
                            : 'bg-white text-charcoal/80 hover:bg-cream'
                    }`}
                    title={isBgmPlaying ? 'Pause Lo-Fi Study Music' : 'Play Lo-Fi Study Music'}
                    aria-label={isBgmPlaying ? 'Pause background music' : 'Play background music'}
                >
                    {isBgmPlaying ? (
                        <>
                            {/* Animated Equalizer Bars */}
                            <span className="flex items-end gap-0.5 h-3 w-3 pb-0.5">
                                <span className="w-0.5 bg-charcoal rounded-full h-full animate-[pulse_0.8s_ease-in-out_infinite]" />
                                <span className="w-0.5 bg-charcoal rounded-full h-2/3 animate-[pulse_0.6s_ease-in-out_infinite_0.2s]" />
                                <span className="w-0.5 bg-charcoal rounded-full h-4/5 animate-[pulse_0.9s_ease-in-out_infinite_0.4s]" />
                            </span>
                            <span className="hidden sm:inline">Lo-Fi Study</span>
                        </>
                    ) : (
                        <>
                            {/* Music Note Icon */}
                            <svg
                                className="h-3 w-3 text-charcoal"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M9 18V5l12-2v13" />
                                <circle cx="6" cy="18" r="3" />
                                <circle cx="18" cy="16" r="3" />
                            </svg>
                            <span className="hidden sm:inline text-charcoal/70">Sound</span>
                        </>
                    )}
                </button>

                {/* Settings Toggle Dropdown Trigger */}
                <button
                    type="button"
                    onClick={() => setIsMenuOpen((prev) => !prev)}
                    className="border-l border-charcoal/20 px-1.5 py-1 text-charcoal hover:bg-cream rounded-r-full transition-colors cursor-pointer"
                    title="Audio Settings"
                    aria-label="Open sound settings"
                    aria-expanded={isMenuOpen}
                >
                    <svg
                        className={`h-3 w-3 transition-transform ${isMenuOpen ? 'rotate-180' : ''}`}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <polyline points="6 9 12 15 18 9" />
                    </svg>
                </button>
            </div>

            {/* Audio Settings Popover */}
            {isMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-56 rounded-2xl border-2 border-charcoal bg-white p-3.5 shadow-[3px_3px_0px_#29243A] z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                    <div className="flex items-center justify-between pb-2 border-b border-charcoal/10 mb-2.5">
                        <span className="font-heading text-xs font-bold uppercase tracking-wider text-charcoal">
                            Audio Controls
                        </span>
                        <span className="text-[10px] font-heading font-bold px-1.5 py-0.5 rounded border border-charcoal bg-butter text-charcoal">
                            Lo-Fi Beats
                        </span>
                    </div>

                    {/* BGM Toggle */}
                    <div className="flex items-center justify-between py-1.5">
                        <span className="font-sans text-xs font-bold text-charcoal">
                            Background Music
                        </span>
                        <button
                            type="button"
                            onClick={() => {
                                playClick();
                                toggleBgm();
                            }}
                            className={`rounded-full border border-charcoal px-2 py-0.5 font-heading text-[10px] font-bold transition-all shadow-[1px_1px_0px_#29243A] cursor-pointer ${
                                isBgmPlaying
                                    ? 'bg-mint text-charcoal'
                                    : 'bg-white text-muted hover:bg-cream'
                            }`}
                        >
                            {isBgmPlaying ? 'Playing' : 'Paused'}
                        </button>
                    </div>

                    {/* Volume Slider */}
                    <div className="py-1.5">
                        <div className="flex items-center justify-between text-[11px] font-sans text-muted mb-1">
                            <span>Music Volume</span>
                            <span className="font-bold text-charcoal">{Math.round(bgmVolume * 100)}%</span>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max="1"
                            step="0.05"
                            value={bgmVolume}
                            onChange={(e) => setBgmVolume(parseFloat(e.target.value))}
                            className="w-full accent-purple h-1.5 bg-cream border border-charcoal rounded-lg cursor-pointer"
                        />
                    </div>

                    {/* Sound Effects (SFX) Toggle */}
                    <div className="flex items-center justify-between pt-2 border-t border-charcoal/10 mt-1">
                        <div>
                            <span className="font-sans text-xs font-bold text-charcoal block">
                                Sound Effects
                            </span>
                            <span className="font-sans text-[10px] text-muted block">
                                Clicks & Rewards
                            </span>
                        </div>
                        <button
                            type="button"
                            onClick={() => {
                                playClick();
                                toggleSfx();
                            }}
                            className={`rounded-full border border-charcoal px-2 py-0.5 font-heading text-[10px] font-bold transition-all shadow-[1px_1px_0px_#29243A] cursor-pointer ${
                                isSfxEnabled
                                    ? 'bg-butter text-charcoal'
                                    : 'bg-white text-muted hover:bg-cream'
                            }`}
                        >
                            {isSfxEnabled ? 'Enabled' : 'Muted'}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
