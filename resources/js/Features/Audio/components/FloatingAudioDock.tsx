import { useState, useRef, useEffect } from 'react';
import { useAudio } from '../context/AudioContext';

export default function FloatingAudioDock() {
    const {
        isBgmPlaying,
        isSfxEnabled,
        isAutoplayEnabled,
        bgmVolume,
        currentTrackIndex,
        currentTrack,
        tracks,
        toggleBgm,
        toggleSfx,
        toggleAutoplay,
        setBgmVolume,
        nextTrack,
        prevTrack,
        selectTrack,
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

    const handleIconClick = () => {
        playClick();
        setIsMenuOpen((prev) => !prev);
    };

    const handleTogglePlayback = () => {
        playClick();
        toggleBgm();
    };

    const handleNextTrack = () => {
        playClick();
        nextTrack();
    };

    const handlePrevTrack = () => {
        playClick();
        prevTrack();
    };

    const handleSelectTrack = (index: number) => {
        playClick();
        selectTrack(index);
    };

    return (
        <>
            {/* Mobile Touch Backdrop Overlay */}
            {isMenuOpen && (
                <div
                    className="fixed inset-0 z-40 bg-charcoal/30 backdrop-blur-[2px] sm:hidden"
                    onClick={() => setIsMenuOpen(false)}
                    aria-hidden="true"
                />
            )}

            <aside
                aria-label="Background music and audio controls"
                className="fixed bottom-4 sm:bottom-5 right-4 sm:right-5 z-50 inline-flex items-center"
                ref={popoverRef}
            >
                {/* Audio Controls: Mobile Bottom Sheet (<sm) and Desktop Floating Card (sm:) */}
                {isMenuOpen && (
                    <div className="fixed inset-x-0 bottom-0 z-50 max-h-[88vh] overflow-y-auto rounded-t-[1.75rem] border-t-2 border-x-2 border-charcoal bg-white px-5 pt-3 pb-8 shadow-[0px_-8px_30px_rgba(41,36,58,0.2)] animate-in slide-in-from-bottom duration-200 sm:absolute sm:inset-auto sm:bottom-full sm:right-0 sm:mb-3 sm:w-80 sm:max-h-none sm:overflow-visible sm:rounded-3xl sm:border-2 sm:p-5 sm:shadow-[5px_5px_0px_#29243A] sm:animate-in sm:fade-in sm:zoom-in-95">
                        {/* Mobile Grab Handle Indicator */}
                        <div
                            className="mx-auto mb-2.5 h-1.5 w-12 rounded-full bg-charcoal/20 sm:hidden cursor-pointer"
                            onClick={() => setIsMenuOpen(false)}
                            aria-hidden="true"
                        />

                        {/* Header */}
                        <div className="flex items-center justify-between pb-2.5 border-b-2 border-dashed border-charcoal/15 mb-3">
                            <div className="flex items-center gap-1.5">
                                <span className="text-purple font-bold text-sm">✦</span>
                                <span className="font-heading text-xs sm:text-sm font-bold uppercase tracking-wider text-charcoal">
                                    Study Audio
                                </span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <span className="text-[10px] font-heading font-bold px-2.5 py-0.5 rounded-full border border-charcoal bg-butter text-charcoal shadow-[1px_1px_0px_#29243A]">
                                    {currentTrack.title}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => setIsMenuOpen(false)}
                                    className="flex h-7 w-7 sm:h-6 sm:w-6 items-center justify-center rounded-lg border border-charcoal bg-cream text-charcoal text-xs font-bold hover:bg-peach transition-colors shadow-[1px_1px_0px_#29243A] cursor-pointer"
                                    aria-label="Close audio controls"
                                    title="Close"
                                >
                                    ✕
                                </button>
                            </div>
                        </div>

                        {/* Playlist Track Selection List */}
                        <div className="mb-3 space-y-1.5">
                            <span className="font-heading text-[10px] font-bold uppercase tracking-wider text-muted block mb-1">
                                Select Study Beat:
                            </span>
                            {tracks.map((track, idx) => {
                                const isSelected = currentTrackIndex === idx;
                                return (
                                    <button
                                        key={track.id}
                                        type="button"
                                        onClick={() => handleSelectTrack(idx)}
                                        className={`w-full flex items-center justify-between rounded-xl px-3 py-2 sm:px-2.5 sm:py-1.5 font-heading text-xs transition-all cursor-pointer ${
                                            isSelected
                                                ? 'border-2 border-charcoal bg-butter font-bold text-charcoal shadow-[1.5px_1.5px_0px_#29243A]'
                                                : 'border border-charcoal/20 bg-cream/40 text-charcoal/80 hover:bg-butter/40 hover:border-charcoal'
                                        }`}
                                    >
                                        <div className="flex items-center gap-2 truncate">
                                            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-charcoal bg-white text-[10px] font-bold">
                                                {idx + 1}
                                            </span>
                                            <span className="truncate">{track.title}</span>
                                        </div>
                                        {isSelected && (
                                            <span className="text-purple font-black text-[10px] shrink-0">
                                                {isBgmPlaying ? '✦ playing' : '✦ active'}
                                            </span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Playback Controls Row (Prev, Play/Pause, Next) */}
                        <div className="flex items-center gap-2 mb-3">
                            {/* Previous Track Button */}
                            <button
                                type="button"
                                onClick={handlePrevTrack}
                                className="flex h-11 w-11 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl border-2 border-charcoal bg-white text-charcoal shadow-[1.5px_1.5px_0px_#29243A] hover:bg-cream hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
                                title="Previous Track"
                                aria-label="Previous track"
                            >
                                <svg className="h-4 w-4 sm:h-3.5 sm:w-3.5" viewBox="0 0 24 24" fill="currentColor">
                                    <polygon points="19 20 9 12 19 4 19 20" />
                                    <line x1="5" y1="19" x2="5" y2="5" stroke="currentColor" strokeWidth="2.5" />
                                </svg>
                            </button>

                            {/* Big Primary Play/Pause Button */}
                            <button
                                type="button"
                                onClick={handleTogglePlayback}
                                className={`flex-1 flex items-center justify-center gap-2 rounded-xl border-2 border-charcoal py-2.5 sm:py-2 px-3 font-heading text-xs font-bold transition-all shadow-[2px_2px_0px_#29243A] hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#29243A] active:translate-y-0 active:shadow-none cursor-pointer truncate ${
                                    isBgmPlaying
                                        ? 'bg-mint text-charcoal'
                                        : 'bg-purple text-white'
                                }`}
                            >
                                {isBgmPlaying ? (
                                    <>
                                        <svg className="h-4 w-4 sm:h-3.5 sm:w-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                                            <rect x="6" y="4" width="4" height="16" rx="1" />
                                            <rect x="14" y="4" width="4" height="16" rx="1" />
                                        </svg>
                                        <span className="truncate">Pause Music</span>
                                    </>
                                ) : (
                                    <>
                                        <svg className="h-4 w-4 sm:h-3.5 sm:w-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                                            <polygon points="5 3 19 12 5 21 5 3" />
                                        </svg>
                                        <span className="truncate">Play {currentTrack.title}</span>
                                    </>
                                )}
                            </button>

                            {/* Next Track Button */}
                            <button
                                type="button"
                                onClick={handleNextTrack}
                                className="flex h-11 w-11 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl border-2 border-charcoal bg-white text-charcoal shadow-[1.5px_1.5px_0px_#29243A] hover:bg-cream hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
                                title="Next Track"
                                aria-label="Next track"
                            >
                                <svg className="h-4 w-4 sm:h-3.5 sm:w-3.5" viewBox="0 0 24 24" fill="currentColor">
                                    <polygon points="5 4 15 12 5 20 5 4" />
                                    <line x1="19" y1="5" x2="19" y2="19" stroke="currentColor" strokeWidth="2.5" />
                                </svg>
                            </button>
                        </div>

                        {/* Volume Slider */}
                        <div className="py-1 mb-2">
                            <div className="flex items-center justify-between text-xs sm:text-[11px] font-sans text-muted mb-1.5 sm:mb-1">
                                <span className="font-bold text-charcoal">Music Volume</span>
                                <span className="font-bold text-purple">{Math.round(bgmVolume * 100)}%</span>
                            </div>
                            <input
                                type="range"
                                min="0"
                                max="1"
                                step="0.05"
                                value={bgmVolume}
                                onChange={(e) => setBgmVolume(parseFloat(e.target.value))}
                                className="w-full accent-purple h-2.5 sm:h-2 bg-cream border border-charcoal rounded-lg cursor-pointer"
                            />
                        </div>

                        {/* Audio Options: Auto-play & Sound Effects Toggles */}
                        <div className="pt-2.5 border-t border-charcoal/10 space-y-2">
                            {/* Auto-play Music Toggle Switch */}
                            <div className="flex items-center justify-between">
                                <div>
                                    <span className="font-sans text-xs font-bold text-charcoal block">
                                        Auto-play Music
                                    </span>
                                    <span className="font-sans text-[10px] text-muted block">
                                        Continue playing on reload
                                    </span>
                                </div>

                                {/* Interactive Toggle Switch */}
                                <button
                                    type="button"
                                    role="switch"
                                    aria-checked={isAutoplayEnabled}
                                    onClick={() => {
                                        playClick();
                                        toggleAutoplay();
                                    }}
                                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-charcoal transition-colors duration-200 ease-in-out focus:outline-none shadow-[1.5px_1.5px_0px_#29243A] ${
                                        isAutoplayEnabled ? 'bg-purple' : 'bg-charcoal/15'
                                    }`}
                                    aria-label="Toggle auto-play music"
                                >
                                    <span
                                        className={`pointer-events-none inline-block h-4 w-4 transform rounded-full border border-charcoal bg-white shadow-[1px_1px_0px_#29243A] transition-transform duration-200 ease-in-out mt-0.5 ${
                                            isAutoplayEnabled ? 'translate-x-5' : 'translate-x-0.5'
                                        }`}
                                    />
                                </button>
                            </div>

                            {/* Sound Effects (SFX) Toggle Switch */}
                            <div className="flex items-center justify-between pt-2 border-t border-charcoal/10">
                                <div>
                                    <span className="font-sans text-xs font-bold text-charcoal block">
                                        Sound Effects
                                    </span>
                                    <span className="font-sans text-[10px] text-muted block">
                                        Clicks & Celebrations
                                    </span>
                                </div>

                                {/* Interactive Toggle Switch */}
                                <button
                                    type="button"
                                    role="switch"
                                    aria-checked={isSfxEnabled}
                                    onClick={() => {
                                        playClick();
                                        toggleSfx();
                                    }}
                                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-charcoal transition-colors duration-200 ease-in-out focus:outline-none shadow-[1.5px_1.5px_0px_#29243A] ${
                                        isSfxEnabled ? 'bg-purple' : 'bg-charcoal/15'
                                    }`}
                                    aria-label="Toggle sound effects"
                                >
                                    <span
                                        className={`pointer-events-none inline-block h-4 w-4 transform rounded-full border border-charcoal bg-white shadow-[1px_1px_0px_#29243A] transition-transform duration-200 ease-in-out mt-0.5 ${
                                            isSfxEnabled ? 'translate-x-5' : 'translate-x-0.5'
                                        }`}
                                    />
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Floating Circular Audio Icon Button */}
                <button
                    type="button"
                    onClick={handleIconClick}
                    className={`group relative flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl sm:rounded-[1.25rem] border-2 border-charcoal transition-all duration-200 cursor-pointer active:scale-95 ${
                        isMenuOpen ? 'hidden sm:flex' : 'flex'
                    } ${
                        isBgmPlaying
                            ? 'bg-mint text-charcoal shadow-[3.5px_3.5px_0px_#29243A] -translate-y-0.5'
                            : 'bg-white text-charcoal shadow-[2.5px_2.5px_0px_#29243A] hover:-translate-y-0.5 hover:shadow-[3.5px_3.5px_0px_#29243A]'
                    }`}
                    title={isBgmPlaying ? `${currentTrack.title} Playing (Tap for controls)` : 'Study Audio (Tap to open)'}
                    aria-label="Open study audio controls"
                    aria-expanded={isMenuOpen}
                >
                    {/* When Playing: Animated Equalizer Bars */}
                    {isBgmPlaying ? (
                        <span className="flex items-end gap-1 h-5 w-5 pb-0.5" aria-hidden="true">
                            <span className="w-1 bg-charcoal rounded-full h-full animate-[pulse_0.75s_ease-in-out_infinite]" />
                            <span className="w-1 bg-charcoal rounded-full h-3/5 animate-[pulse_0.55s_ease-in-out_infinite_0.15s]" />
                            <span className="w-1 bg-charcoal rounded-full h-4/5 animate-[pulse_0.85s_ease-in-out_infinite_0.35s]" />
                        </span>
                    ) : (
                        /* When Paused: Headphones Icon */
                        <svg
                            className="h-5 w-5 sm:h-6 sm:w-6 text-charcoal transition-transform group-hover:scale-110"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                            <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
                        </svg>
                    )}

                    {/* Sparkle badge when playing */}
                    {isBgmPlaying && (
                        <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full border border-charcoal bg-purple text-[9px] font-bold text-white shadow-[1px_1px_0px_#29243A]">
                            ✦
                        </span>
                    )}
                </button>
            </aside>
        </>
    );
}
