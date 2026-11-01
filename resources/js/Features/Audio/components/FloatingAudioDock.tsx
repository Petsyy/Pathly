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

    const handleToggleExpanded = () => {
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
                    className="fixed inset-0 z-40 bg-charcoal/20 backdrop-blur-[1px] sm:hidden"
                    onClick={() => setIsMenuOpen(false)}
                    aria-hidden="true"
                />
            )}

            <aside
                aria-label="Background music and audio controls"
                className="fixed bottom-4 sm:bottom-5 right-4 sm:right-5 z-50 inline-flex flex-col items-end"
                ref={popoverRef}
            >
                {/* EXPANDED STATE (Option 1: Smart 5-Row Compact Card) */}
                {isMenuOpen && (
                    <div className="absolute bottom-full right-0 mb-2.5 w-[280px] sm:w-[310px] max-w-[calc(100vw-2rem)] rounded-2xl sm:rounded-3xl border-2 border-charcoal bg-white p-3.5 sm:p-4 shadow-[4px_4px_0px_#29243A] animate-in fade-in zoom-in-95 duration-150 z-50">
                        {/* Row 1: Header */}
                        <div className="flex items-center justify-between pb-2 border-b-2 border-dashed border-charcoal/15 mb-2.5">
                            <div className="flex items-center gap-1.5">
                                <span className="text-purple font-bold text-xs sm:text-sm">✦</span>
                                <span className="font-heading text-xs sm:text-sm font-bold uppercase tracking-wider text-charcoal">
                                    Study Audio
                                </span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <span className="text-[9px] sm:text-[10px] font-heading font-bold px-2 py-0.5 rounded-full border border-charcoal bg-butter text-charcoal shadow-[1px_1px_0px_#29243A] max-w-[100px] truncate">
                                    {currentTrack.title}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => setIsMenuOpen(false)}
                                    className="flex h-5 w-5 items-center justify-center rounded-md border border-charcoal bg-cream text-charcoal text-[10px] font-bold hover:bg-peach transition-colors shadow-[0.5px_0.5px_0px_#29243A] cursor-pointer"
                                    aria-label="Collapse audio controls"
                                    title="Collapse"
                                >
                                    ✕
                                </button>
                            </div>
                        </div>

                        {/* Row 2: 3-Pill Horizontal Track Selector */}
                        <div className="mb-2.5">
                            <div className="grid grid-cols-3 gap-1.5">
                                {tracks.map((track, idx) => {
                                    const isSelected = currentTrackIndex === idx;
                                    return (
                                        <button
                                            key={track.id}
                                            type="button"
                                            onClick={() => handleSelectTrack(idx)}
                                            className={`flex flex-col items-center justify-center rounded-xl py-1.5 px-1 font-heading text-[10px] sm:text-[11px] font-bold transition-all cursor-pointer ${
                                                isSelected
                                                    ? 'border-2 border-charcoal bg-butter text-charcoal shadow-[1.5px_1.5px_0px_#29243A] -translate-y-0.5'
                                                    : 'border border-charcoal/20 bg-cream/40 text-charcoal/75 hover:bg-butter/40 hover:border-charcoal'
                                            }`}
                                            title={track.title}
                                        >
                                            <span className="flex items-center gap-1">
                                                <span>{idx + 1}.</span>
                                                <span className="truncate">{track.title.split(' ')[0]}</span>
                                            </span>
                                            {isSelected && (
                                                <span className="text-purple font-black text-[8px] leading-tight mt-0.5">
                                                    {isBgmPlaying ? '✦ playing' : '✦ active'}
                                                </span>
                                            )}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Row 3: Playback Controls (Prev, Big Play/Pause, Next) */}
                        <div className="flex items-center gap-1.5 mb-2.5">
                            {/* Prev Track */}
                            <button
                                type="button"
                                onClick={handlePrevTrack}
                                className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl border-2 border-charcoal bg-white text-charcoal shadow-[1px_1px_0px_#29243A] hover:bg-cream hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
                                title="Previous Track"
                                aria-label="Previous track"
                            >
                                <svg className="h-3 w-3 sm:h-3.5 sm:w-3.5" viewBox="0 0 24 24" fill="currentColor">
                                    <polygon points="19 20 9 12 19 4 19 20" />
                                    <line x1="5" y1="19" x2="5" y2="5" stroke="currentColor" strokeWidth="2.5" />
                                </svg>
                            </button>

                            {/* Primary Play/Pause Button */}
                            <button
                                type="button"
                                onClick={handleTogglePlayback}
                                className={`flex-1 flex h-8 sm:h-9 items-center justify-center gap-1.5 rounded-xl border-2 border-charcoal py-1 px-3 font-heading text-xs font-bold transition-all shadow-[1.5px_1.5px_0px_#29243A] hover:-translate-y-0.5 hover:shadow-[2.5px_2.5px_0px_#29243A] active:translate-y-0 active:shadow-none cursor-pointer truncate ${
                                    isBgmPlaying
                                        ? 'bg-mint text-charcoal'
                                        : 'bg-purple text-white'
                                }`}
                            >
                                {isBgmPlaying ? (
                                    <>
                                        <svg className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                                            <rect x="6" y="4" width="4" height="16" rx="1" />
                                            <rect x="14" y="4" width="4" height="16" rx="1" />
                                        </svg>
                                        <span className="truncate">Pause Music</span>
                                    </>
                                ) : (
                                    <>
                                        <svg className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                                            <polygon points="5 3 19 12 5 21 5 3" />
                                        </svg>
                                        <span className="truncate">Play {currentTrack.title}</span>
                                    </>
                                )}
                            </button>

                            {/* Next Track */}
                            <button
                                type="button"
                                onClick={handleNextTrack}
                                className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-xl border-2 border-charcoal bg-white text-charcoal shadow-[1px_1px_0px_#29243A] hover:bg-cream hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
                                title="Next Track"
                                aria-label="Next track"
                            >
                                <svg className="h-3 w-3 sm:h-3.5 sm:w-3.5" viewBox="0 0 24 24" fill="currentColor">
                                    <polygon points="5 4 15 12 5 20 5 4" />
                                    <line x1="19" y1="5" x2="19" y2="19" stroke="currentColor" strokeWidth="2.5" />
                                </svg>
                            </button>
                        </div>

                        {/* Row 4: Inline Volume Slider */}
                        <div className="flex items-center gap-2 py-1 mb-2.5">
                            <svg className="h-3.5 w-3.5 shrink-0 text-charcoal/70" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                            </svg>
                            <input
                                type="range"
                                min="0"
                                max="1"
                                step="0.05"
                                value={bgmVolume}
                                onChange={(e) => setBgmVolume(parseFloat(e.target.value))}
                                className="flex-1 accent-purple h-1.5 bg-cream border border-charcoal rounded-md cursor-pointer"
                                aria-label="Volume slider"
                            />
                            <span className="font-heading text-[10px] font-bold text-purple w-7 text-right">
                                {Math.round(bgmVolume * 100)}%
                            </span>
                        </div>

                        {/* Row 5: Settings Toggles Side-by-Side in 1 Row */}
                        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-charcoal/10">
                            {/* Auto-play Switch */}
                            <div className="flex items-center justify-between rounded-xl border border-charcoal/15 bg-cream/30 p-1.5">
                                <div className="flex flex-col">
                                    <span className="font-sans text-[10px] font-bold text-charcoal leading-none">
                                        Auto-play
                                    </span>
                                    <span className="font-sans text-[8px] text-muted leading-tight mt-0.5">
                                        On reload
                                    </span>
                                </div>
                                <button
                                    type="button"
                                    role="switch"
                                    aria-checked={isAutoplayEnabled}
                                    onClick={() => {
                                        playClick();
                                        toggleAutoplay();
                                    }}
                                    className={`relative inline-flex h-4.5 w-8 shrink-0 cursor-pointer rounded-full border border-charcoal transition-colors duration-200 ease-in-out focus:outline-none shadow-[0.5px_0.5px_0px_#29243A] ${
                                        isAutoplayEnabled ? 'bg-purple' : 'bg-charcoal/15'
                                    }`}
                                    aria-label="Toggle auto-play music"
                                >
                                    <span
                                        className={`pointer-events-none inline-block h-3 w-3 transform rounded-full border border-charcoal bg-white shadow-[0.5px_0.5px_0px_#29243A] transition-transform duration-200 ease-in-out mt-0.5 ${
                                            isAutoplayEnabled ? 'translate-x-3.5' : 'translate-x-0.5'
                                        }`}
                                    />
                                </button>
                            </div>

                            {/* Sound Effects Switch */}
                            <div className="flex items-center justify-between rounded-xl border border-charcoal/15 bg-cream/30 p-1.5">
                                <div className="flex flex-col">
                                    <span className="font-sans text-[10px] font-bold text-charcoal leading-none">
                                        Sound FX
                                    </span>
                                    <span className="font-sans text-[8px] text-muted leading-tight mt-0.5">
                                        Clicks
                                    </span>
                                </div>
                                <button
                                    type="button"
                                    role="switch"
                                    aria-checked={isSfxEnabled}
                                    onClick={() => {
                                        playClick();
                                        toggleSfx();
                                    }}
                                    className={`relative inline-flex h-4.5 w-8 shrink-0 cursor-pointer rounded-full border border-charcoal transition-colors duration-200 ease-in-out focus:outline-none shadow-[0.5px_0.5px_0px_#29243A] ${
                                        isSfxEnabled ? 'bg-purple' : 'bg-charcoal/15'
                                    }`}
                                    aria-label="Toggle sound effects"
                                >
                                    <span
                                        className={`pointer-events-none inline-block h-3 w-3 transform rounded-full border border-charcoal bg-white shadow-[0.5px_0.5px_0px_#29243A] transition-transform duration-200 ease-in-out mt-0.5 ${
                                            isSfxEnabled ? 'translate-x-3.5' : 'translate-x-0.5'
                                        }`}
                                    />
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* DEFAULT DOCKED STATE (Option 2: Floating Mini-Player Pill) */}
                <div
                    className={`flex items-center gap-2 rounded-2xl border-2 border-charcoal bg-white py-1.5 pl-2.5 pr-1.5 shadow-[3px_3px_0px_#29243A] hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#29243A] transition-all duration-200 ${
                        isBgmPlaying ? 'bg-mint/20' : 'bg-white'
                    }`}
                >
                    {/* Track Info (Click expands full controls) */}
                    <button
                        type="button"
                        onClick={handleToggleExpanded}
                        className="flex items-center gap-2 text-left cursor-pointer group"
                        title={isMenuOpen ? 'Collapse audio player' : 'Expand full audio controls'}
                        aria-label="Toggle full audio controls"
                    >
                        {/* Animated Equalizer or Headphones Icon */}
                        <span
                            className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl border border-charcoal transition-colors ${
                                isBgmPlaying ? 'bg-mint text-charcoal' : 'bg-cream text-charcoal'
                            }`}
                        >
                            {isBgmPlaying ? (
                                <span className="flex items-end gap-0.5 h-3.5 w-3.5 pb-0.5" aria-hidden="true">
                                    <span className="w-0.5 bg-charcoal rounded-full h-full animate-[pulse_0.75s_ease-in-out_infinite]" />
                                    <span className="w-0.5 bg-charcoal rounded-full h-3/5 animate-[pulse_0.55s_ease-in-out_infinite_0.15s]" />
                                    <span className="w-0.5 bg-charcoal rounded-full h-4/5 animate-[pulse_0.85s_ease-in-out_infinite_0.35s]" />
                                </span>
                            ) : (
                                <svg
                                    className="h-3.5 w-3.5 text-charcoal group-hover:scale-110 transition-transform"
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
                        </span>

                        {/* Text Label */}
                        <div className="flex flex-col max-w-[95px] sm:max-w-[125px] truncate">
                            <span className="font-heading text-[8px] font-bold uppercase tracking-wider text-muted leading-none">
                                {isBgmPlaying ? 'Now Playing' : 'Study Audio'}
                            </span>
                            <span className="font-heading text-[11px] sm:text-xs font-bold text-charcoal truncate leading-tight">
                                {currentTrack.title}
                            </span>
                        </div>
                    </button>

                    <div className="h-5 w-[1px] bg-charcoal/20 mx-0.5" aria-hidden="true" />

                    {/* Quick 1-Tap Play/Pause Button */}
                    <button
                        type="button"
                        onClick={handleTogglePlayback}
                        className={`flex h-7 w-7 items-center justify-center rounded-xl border border-charcoal font-bold transition-all shadow-[1px_1px_0px_#29243A] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer ${
                            isBgmPlaying ? 'bg-mint text-charcoal' : 'bg-purple text-white'
                        }`}
                        title={isBgmPlaying ? 'Pause Music' : `Play ${currentTrack.title}`}
                        aria-label={isBgmPlaying ? 'Pause Music' : `Play ${currentTrack.title}`}
                    >
                        {isBgmPlaying ? (
                            <svg className="h-2.5 w-2.5" viewBox="0 0 24 24" fill="currentColor">
                                <rect x="6" y="4" width="4" height="16" rx="1" />
                                <rect x="14" y="4" width="4" height="16" rx="1" />
                            </svg>
                        ) : (
                            <svg className="h-2.5 w-2.5 translate-x-0.5" viewBox="0 0 24 24" fill="currentColor">
                                <polygon points="5 3 19 12 5 21 5 3" />
                            </svg>
                        )}
                    </button>

                    {/* Expand/Collapse Chevron Button */}
                    <button
                        type="button"
                        onClick={handleToggleExpanded}
                        className={`flex h-7 w-7 items-center justify-center rounded-xl border border-charcoal bg-white text-charcoal shadow-[1px_1px_0px_#29243A] hover:bg-butter hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer ${
                            isMenuOpen ? 'bg-butter' : ''
                        }`}
                        title={isMenuOpen ? 'Collapse controls' : 'Expand full controls'}
                        aria-label="Expand audio controls"
                        aria-expanded={isMenuOpen}
                    >
                        <svg
                            className={`h-3 w-3 transition-transform duration-200 ${isMenuOpen ? 'rotate-180' : ''}`}
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <polyline points="18 15 12 9 6 15" />
                        </svg>
                    </button>
                </div>
            </aside>
        </>
    );
}
