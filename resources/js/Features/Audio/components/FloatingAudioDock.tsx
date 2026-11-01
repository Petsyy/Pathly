import { useState, useRef, useEffect } from 'react';
import { useAudio } from '../context/AudioContext';

const VOLUME_RING_RADIUS = 18.5;
const VOLUME_RING_CIRCUMFERENCE = 2 * Math.PI * VOLUME_RING_RADIUS;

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

    const strokeDashoffset =
        VOLUME_RING_CIRCUMFERENCE * (1 - Math.max(0, Math.min(1, bgmVolume)));

    const handleDockWheel = (e: React.WheelEvent) => {
        const delta = e.deltaY < 0 ? 0.05 : -0.05;
        const nextVolume = Math.max(0, Math.min(1, Math.round((bgmVolume + delta) * 100) / 100));
        setBgmVolume(nextVolume);
    };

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
                        {/* Row 1: Clean Compressed Header */}
                        <div className="flex items-center justify-between pb-1.5 border-b border-charcoal/15 mb-2">
                            <div className="flex items-center gap-1.5">
                                <span className="text-purple font-bold text-xs">✦</span>
                                <span className="font-heading text-xs font-bold uppercase tracking-wider text-charcoal">
                                    Study Audio
                                </span>
                            </div>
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

                        {/* Row 2: 3-Pill Horizontal Track Selector (Single-line with animated bars beside label) */}
                        <div className="mb-2.5">
                            <div className="grid grid-cols-3 gap-1.5">
                                {tracks.map((track, idx) => {
                                    const isSelected = currentTrackIndex === idx;
                                    return (
                                        <button
                                            key={track.id}
                                            type="button"
                                            onClick={() => handleSelectTrack(idx)}
                                            className={`flex items-center justify-center gap-1.5 rounded-xl py-1.5 px-1 font-heading text-[10px] sm:text-[11px] font-bold transition-all cursor-pointer ${
                                                isSelected
                                                    ? 'border-2 border-charcoal bg-butter text-charcoal shadow-[1.5px_1.5px_0px_#29243A] -translate-y-0.5'
                                                    : 'border border-charcoal/20 bg-cream/40 text-charcoal/75 hover:bg-butter/40 hover:border-charcoal'
                                            }`}
                                            title={track.title}
                                        >
                                            <span className="truncate">{idx + 1}. {track.title.split(' ')[0]}</span>
                                            {isSelected && isBgmPlaying ? (
                                                <span className="flex items-end gap-[2px] h-3 w-3 shrink-0 pb-0.5" aria-hidden="true">
                                                    <span className="w-[2.5px] bg-charcoal rounded-full shrink-0 animate-[eqBounce1_0.75s_ease-in-out_infinite]" />
                                                    <span className="w-[2.5px] bg-charcoal rounded-full shrink-0 animate-[eqBounce2_0.55s_ease-in-out_infinite_0.15s]" />
                                                    <span className="w-[2.5px] bg-charcoal rounded-full shrink-0 animate-[eqBounce3_0.85s_ease-in-out_infinite_0.35s]" />
                                                </span>
                                            ) : isSelected ? (
                                                <span className="text-purple text-[8px] font-black shrink-0">✦</span>
                                            ) : null}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Row 3: Unified Audio Strip (Playback Controls + Volume Slider in 1 Row) */}
                        <div className="flex items-center gap-2 mb-2.5">
                            {/* Playback Trio (Prev, Play/Pause, Next) */}
                            <div className="flex items-center gap-1 shrink-0">
                                {/* Previous Track */}
                                <button
                                    type="button"
                                    onClick={handlePrevTrack}
                                    className="flex h-7 w-7 sm:h-7.5 sm:w-7.5 items-center justify-center rounded-lg sm:rounded-xl border border-charcoal bg-white text-charcoal shadow-[1px_1px_0px_#29243A] hover:bg-cream hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
                                    title="Previous Track"
                                    aria-label="Previous track"
                                >
                                    <svg className="h-2.5 w-2.5 sm:h-3 sm:w-3" viewBox="0 0 24 24" fill="currentColor">
                                        <polygon points="19 20 9 12 19 4 19 20" />
                                        <line x1="5" y1="19" x2="5" y2="5" stroke="currentColor" strokeWidth="2.5" />
                                    </svg>
                                </button>

                                {/* Primary Play/Pause Hero Button */}
                                <button
                                    type="button"
                                    onClick={handleTogglePlayback}
                                    className={`flex h-8 w-8 sm:h-8.5 sm:w-8.5 items-center justify-center rounded-xl border-2 border-charcoal transition-all shadow-[1.5px_1.5px_0px_#29243A] hover:-translate-y-0.5 hover:shadow-[2px_2px_0px_#29243A] active:translate-y-0 active:shadow-none cursor-pointer ${
                                        isBgmPlaying
                                            ? 'bg-mint text-charcoal'
                                            : 'bg-purple text-white'
                                    }`}
                                    title={isBgmPlaying ? 'Pause Music' : `Play ${currentTrack.title}`}
                                    aria-label={isBgmPlaying ? 'Pause Music' : `Play ${currentTrack.title}`}
                                >
                                    {isBgmPlaying ? (
                                        <svg className="h-3 w-3 sm:h-3.5 sm:w-3.5" viewBox="0 0 24 24" fill="currentColor">
                                            <rect x="6" y="4" width="4" height="16" rx="1" />
                                            <rect x="14" y="4" width="4" height="16" rx="1" />
                                        </svg>
                                    ) : (
                                        <svg className="h-3 w-3 sm:h-3.5 sm:w-3.5 translate-x-0.5" viewBox="0 0 24 24" fill="currentColor">
                                            <polygon points="5 3 19 12 5 21 5 3" />
                                        </svg>
                                    )}
                                </button>

                                {/* Next Track */}
                                <button
                                    type="button"
                                    onClick={handleNextTrack}
                                    className="flex h-7 w-7 sm:h-7.5 sm:w-7.5 items-center justify-center rounded-lg sm:rounded-xl border border-charcoal bg-white text-charcoal shadow-[1px_1px_0px_#29243A] hover:bg-cream hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
                                    title="Next Track"
                                    aria-label="Next track"
                                >
                                    <svg className="h-2.5 w-2.5 sm:h-3 sm:w-3" viewBox="0 0 24 24" fill="currentColor">
                                        <polygon points="5 4 15 12 5 20 5 4" />
                                        <line x1="19" y1="5" x2="19" y2="19" stroke="currentColor" strokeWidth="2.5" />
                                    </svg>
                                </button>
                            </div>

                            {/* Divider Line */}
                            <div className="h-5 w-[1.5px] bg-charcoal/15 shrink-0" aria-hidden="true" />

                            {/* Volume Slider Section */}
                            <div className="flex-1 flex items-center gap-1.5 min-w-0">
                                <svg
                                    className="h-3.5 w-3.5 shrink-0 text-charcoal/70"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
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
                                    className="w-full accent-purple h-1.5 bg-cream border border-charcoal rounded-md cursor-pointer"
                                    aria-label="Volume slider"
                                />
                                <span className="font-heading text-[10px] font-bold text-purple w-6 shrink-0 text-right">
                                    {Math.round(bgmVolume * 100)}%
                                </span>
                            </div>
                        </div>

                        {/* Row 4: Single-Line Settings Toggles */}
                        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-charcoal/10">
                            {/* Auto-play Switch */}
                            <div className="flex items-center justify-between rounded-xl border border-charcoal/15 bg-cream/30 px-2.5 py-1.5">
                                <span className="font-sans text-[11px] font-bold text-charcoal">
                                    Auto-play
                                </span>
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
                            <div className="flex items-center justify-between rounded-xl border border-charcoal/15 bg-cream/30 px-2.5 py-1.5">
                                <span className="font-sans text-[11px] font-bold text-charcoal">
                                    Sound FX
                                </span>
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

                {/* Floating Circular Audio Headset Button with Smooth Circular Volume Ring */}
                <button
                    type="button"
                    onClick={handleToggleExpanded}
                    onWheel={handleDockWheel}
                    className={`group relative flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border-2 border-charcoal transition-all duration-200 cursor-pointer active:scale-95 ${
                        isBgmPlaying
                            ? 'bg-mint text-charcoal shadow-[3px_3px_0px_#29243A] -translate-y-0.5'
                            : 'bg-white text-charcoal shadow-[2.5px_2.5px_0px_#29243A] hover:-translate-y-0.5 hover:shadow-[3.5px_3.5px_0px_#29243A]'
                    }`}
                    title={
                        isBgmPlaying
                            ? `${currentTrack.title} Playing · ${Math.round(bgmVolume * 100)}% Volume (Tap for controls)`
                            : `Study Audio · ${Math.round(bgmVolume * 100)}% Volume (Tap to open)`
                    }
                    aria-label={`Study audio controls, currently ${isBgmPlaying ? 'playing ' + currentTrack.title : 'paused'}, volume ${Math.round(bgmVolume * 100)}%`}
                    aria-expanded={isMenuOpen}
                >
                    {/* SVG Circular Volume Progress Ring */}
                    <svg
                        className="absolute inset-0 h-full w-full -rotate-90 pointer-events-none"
                        viewBox="0 0 44 44"
                        aria-hidden="true"
                    >
                        {/* Background Track Ring */}
                        <circle
                            cx="22"
                            cy="22"
                            r={VOLUME_RING_RADIUS}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            className="text-charcoal/15"
                        />
                        {/* Animated Active Volume Ring */}
                        <circle
                            cx="22"
                            cy="22"
                            r={VOLUME_RING_RADIUS}
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeDasharray={VOLUME_RING_CIRCUMFERENCE}
                            strokeDashoffset={strokeDashoffset}
                            strokeLinecap={bgmVolume <= 0.01 ? undefined : 'round'}
                            className="text-purple"
                            style={{
                                transition: 'stroke-dashoffset 350ms cubic-bezier(0.16, 1, 0.3, 1)',
                            }}
                        />
                    </svg>

                    {/* Button Center Content: Equalizer Bars (playing) or Headphones Icon (paused) */}
                    <div className="relative z-10 flex items-center justify-center">
                        {isBgmPlaying ? (
                            <span className="flex items-end gap-1 h-4 w-4 pb-0.5" aria-hidden="true">
                                <span className="w-[2.5px] bg-charcoal rounded-full shrink-0 animate-[eqBounce1_0.75s_ease-in-out_infinite]" />
                                <span className="w-[2.5px] bg-charcoal rounded-full shrink-0 animate-[eqBounce2_0.55s_ease-in-out_infinite_0.15s]" />
                                <span className="w-[2.5px] bg-charcoal rounded-full shrink-0 animate-[eqBounce3_0.85s_ease-in-out_infinite_0.35s]" />
                            </span>
                        ) : (
                            <svg
                                className="h-5 w-5 sm:h-5.5 sm:w-5.5 text-charcoal transition-transform group-hover:scale-110"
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
                    </div>

                    {/* Sparkle badge when playing */}
                    {isBgmPlaying && (
                        <span className="absolute -top-1 -right-1 z-20 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-charcoal bg-purple text-[8px] font-bold text-white shadow-[0.5px_0.5px_0px_#29243A]">
                            ✦
                        </span>
                    )}

                    {/* Muted badge when volume is 0% */}
                    {bgmVolume === 0 && (
                        <span
                            className="absolute -bottom-1 -left-1 z-20 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-charcoal bg-peach text-[8px] font-bold text-charcoal shadow-[0.5px_0.5px_0px_#29243A]"
                            title="Muted (0%)"
                            aria-hidden="true"
                        >
                            ✕
                        </span>
                    )}

                    {/* Desktop Hover Tooltip showing current Volume */}
                    {!isMenuOpen && (
                        <span className="pointer-events-none absolute -top-8 right-0 hidden sm:flex items-center gap-1 rounded-md border border-charcoal bg-white px-2 py-0.5 text-[10px] font-heading font-bold text-charcoal shadow-[1px_1px_0px_#29243A] opacity-0 group-hover:opacity-100 transition-opacity duration-150 whitespace-nowrap z-20">
                            <span>{bgmVolume === 0 ? 'Muted' : `${Math.round(bgmVolume * 100)}% Vol`}</span>
                        </span>
                    )}
                </button>
            </aside>
        </>
    );
}
