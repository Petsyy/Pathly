import {
    createContext,
    useContext,
    useState,
    useEffect,
    useRef,
    useCallback,
    ReactNode,
} from 'react';

export interface BgmTrack {
    id: string;
    title: string;
    src: string;
    tag: string;
}

export const BGM_PLAYLIST: BgmTrack[] = [
    {
        id: 'bgm-1',
        title: 'Lo-Fi Study',
        src: '/audio/bgm.mp3',
        tag: 'Track 1',
    },
    {
        id: 'bgm-2',
        title: 'Chill Vibes',
        src: '/audio/bgm2.mp3',
        tag: 'Track 2',
    },
    {
        id: 'bgm-3',
        title: 'Deep Focus',
        src: '/audio/bgm3.mp3',
        tag: 'Track 3',
    },
];

interface AudioContextValue {
    isBgmPlaying: boolean;
    isSfxEnabled: boolean;
    isAutoplayEnabled: boolean;
    bgmVolume: number;
    currentTrackIndex: number;
    currentTrack: BgmTrack;
    tracks: BgmTrack[];
    toggleBgm: () => void;
    toggleSfx: () => void;
    toggleAutoplay: () => void;
    setBgmVolume: (volume: number) => void;
    nextTrack: () => void;
    prevTrack: () => void;
    selectTrack: (index: number) => void;
    playClick: () => void;
    playSuccess: () => void;
}

const AudioContext = createContext<AudioContextValue | undefined>(undefined);

const STORAGE_KEY = 'pathly_audio_preferences';

const AUDIO_FILES = {
    click: '/audio/click.mp3',
    success: '/audio/success.mp3',
};

export function AudioProvider({ children }: { children: ReactNode }) {
    const [isBgmPlaying, setIsBgmPlaying] = useState<boolean>(false);
    const [isSfxEnabled, setIsSfxEnabled] = useState<boolean>(true);
    const [isAutoplayEnabled, setIsAutoplayEnabled] = useState<boolean>(false);
    const [bgmVolume, setBgmVolumeState] = useState<number>(0.3);
    const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(0);
    const bgmRef = useRef<HTMLAudioElement | null>(null);

    // Initialize audio element and load persisted user preferences
    useEffect(() => {
        if (typeof window === 'undefined') return;

        let initialTrackIndex = 0;
        let initialAutoplay = false;
        let initialVolume = 0.3;

        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                const parsed = JSON.parse(saved);
                if (typeof parsed.isSfxEnabled === 'boolean') {
                    setIsSfxEnabled(parsed.isSfxEnabled);
                }
                if (typeof parsed.isAutoplayEnabled === 'boolean') {
                    initialAutoplay = parsed.isAutoplayEnabled;
                    setIsAutoplayEnabled(parsed.isAutoplayEnabled);
                }
                if (typeof parsed.bgmVolume === 'number') {
                    initialVolume = parsed.bgmVolume;
                    setBgmVolumeState(parsed.bgmVolume);
                }
                if (
                    typeof parsed.currentTrackIndex === 'number' &&
                    parsed.currentTrackIndex >= 0 &&
                    parsed.currentTrackIndex < BGM_PLAYLIST.length
                ) {
                    initialTrackIndex = parsed.currentTrackIndex;
                    setCurrentTrackIndex(parsed.currentTrackIndex);
                }
            }
        } catch {
            // Ignore storage parsing issues
        }

        // Initialize background music element with selected track
        const initialSrc = BGM_PLAYLIST[initialTrackIndex]?.src || BGM_PLAYLIST[0].src;
        const bgm = new Audio(initialSrc);
        bgm.loop = false; // We use 'ended' event to loop playlist smoothly
        bgm.preload = 'metadata';
        bgm.volume = initialVolume;
        bgmRef.current = bgm;

        // If autoplay was enabled, attempt to resume playback (and restore track position)
        if (initialAutoplay) {
            try {
                const savedTime = sessionStorage.getItem('pathly_audio_time');
                if (savedTime) {
                    const time = parseFloat(savedTime);
                    if (!isNaN(time) && isFinite(time) && time > 0) {
                        bgm.currentTime = time;
                    }
                }
            } catch {}

            const attemptAutoplay = () => {
                bgm.play()
                    .then(() => {
                        setIsBgmPlaying(true);
                    })
                    .catch(() => {
                        // If browser blocks autoplay before user gesture:
                        // attach a one-time gesture listener so playback resumes on first user touch/click/press
                        const startOnFirstInteraction = () => {
                            if (bgmRef.current) {
                                bgmRef.current
                                    .play()
                                    .then(() => setIsBgmPlaying(true))
                                    .catch(() => {});
                            }
                            window.removeEventListener('pointerdown', startOnFirstInteraction);
                            window.removeEventListener('keydown', startOnFirstInteraction);
                        };
                        window.addEventListener('pointerdown', startOnFirstInteraction, { once: true });
                        window.addEventListener('keydown', startOnFirstInteraction, { once: true });
                    });
            };

            attemptAutoplay();
        }

        // Save playback position periodically so reload seamlessly resumes
        let lastSavedSec = -1;
        const handleTimeUpdate = () => {
            if (!bgmRef.current) return;
            const currentSec = Math.floor(bgmRef.current.currentTime);
            if (currentSec !== lastSavedSec && currentSec % 2 === 0) {
                lastSavedSec = currentSec;
                try {
                    sessionStorage.setItem('pathly_audio_time', bgmRef.current.currentTime.toString());
                } catch {}
            }
        };

        const handleBeforeUnload = () => {
            if (bgmRef.current) {
                try {
                    sessionStorage.setItem('pathly_audio_time', bgmRef.current.currentTime.toString());
                } catch {}
            }
        };

        bgm.addEventListener('timeupdate', handleTimeUpdate);
        window.addEventListener('beforeunload', handleBeforeUnload);

        // Auto-advance to next track when one finishes
        const handleEnded = () => {
            setCurrentTrackIndex((prev) => {
                const next = (prev + 1) % BGM_PLAYLIST.length;
                if (bgmRef.current) {
                    bgmRef.current.src = BGM_PLAYLIST[next].src;
                    bgmRef.current.currentTime = 0;
                    bgmRef.current.play().catch(() => {});
                }
                try {
                    sessionStorage.removeItem('pathly_audio_time');
                } catch {}
                return next;
            });
        };

        bgm.addEventListener('ended', handleEnded);

        return () => {
            bgm.removeEventListener('ended', handleEnded);
            bgm.removeEventListener('timeupdate', handleTimeUpdate);
            window.removeEventListener('beforeunload', handleBeforeUnload);
            bgm.pause();
            bgm.src = '';
            bgmRef.current = null;
        };
    }, []);

    // Keep volume synced with audio element
    useEffect(() => {
        if (bgmRef.current) {
            bgmRef.current.volume = bgmVolume;
        }
    }, [bgmVolume]);

    // Save preferences on change
    useEffect(() => {
        if (typeof window === 'undefined') return;
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify({
                    isSfxEnabled,
                    isAutoplayEnabled,
                    bgmVolume,
                    currentTrackIndex,
                }),
            );
        } catch {}
    }, [isSfxEnabled, isAutoplayEnabled, bgmVolume, currentTrackIndex]);

    const toggleBgm = useCallback(() => {
        const bgm = bgmRef.current;
        if (!bgm) return;

        if (isBgmPlaying) {
            bgm.pause();
            setIsBgmPlaying(false);
        } else {
            bgm.play()
                .then(() => {
                    setIsBgmPlaying(true);
                })
                .catch((err) => {
                    console.warn('Audio playback was prevented by the browser:', err);
                    setIsBgmPlaying(false);
                });
        }
    }, [isBgmPlaying]);

    const selectTrack = useCallback(
        (index: number) => {
            if (index < 0 || index >= BGM_PLAYLIST.length || !bgmRef.current) return;
            const targetTrack = BGM_PLAYLIST[index];
            const wasPlaying = isBgmPlaying;

            setCurrentTrackIndex(index);
            try {
                sessionStorage.removeItem('pathly_audio_time');
            } catch {}
            bgmRef.current.pause();
            bgmRef.current.src = targetTrack.src;
            bgmRef.current.currentTime = 0;
            bgmRef.current.load();

            if (wasPlaying || isAutoplayEnabled) {
                bgmRef.current
                    .play()
                    .then(() => setIsBgmPlaying(true))
                    .catch(() => setIsBgmPlaying(false));
            }
        },
        [isBgmPlaying, isAutoplayEnabled],
    );

    const nextTrack = useCallback(() => {
        const next = (currentTrackIndex + 1) % BGM_PLAYLIST.length;
        selectTrack(next);
    }, [currentTrackIndex, selectTrack]);

    const prevTrack = useCallback(() => {
        const prev = (currentTrackIndex - 1 + BGM_PLAYLIST.length) % BGM_PLAYLIST.length;
        selectTrack(prev);
    }, [currentTrackIndex, selectTrack]);

    const setBgmVolume = useCallback((vol: number) => {
        const clamped = Math.max(0, Math.min(1, vol));
        setBgmVolumeState(clamped);
        if (bgmRef.current) {
            bgmRef.current.volume = clamped;
        }
    }, []);

    const toggleSfx = useCallback(() => {
        setIsSfxEnabled((prev) => !prev);
    }, []);

    const toggleAutoplay = useCallback(() => {
        setIsAutoplayEnabled((prev) => {
            const next = !prev;
            if (next && !isBgmPlaying && bgmRef.current) {
                bgmRef.current
                    .play()
                    .then(() => setIsBgmPlaying(true))
                    .catch(() => {});
            }
            return next;
        });
    }, [isBgmPlaying]);

    const playClick = useCallback(() => {
        if (!isSfxEnabled || typeof Audio === 'undefined') return;
        try {
            const clickAudio = new Audio(AUDIO_FILES.click);
            clickAudio.volume = 0.45;
            clickAudio.play().catch(() => {});
        } catch {}
    }, [isSfxEnabled]);

    const playSuccess = useCallback(() => {
        if (!isSfxEnabled || typeof Audio === 'undefined') return;
        try {
            const successAudio = new Audio(AUDIO_FILES.success);
            successAudio.volume = 0.55;
            successAudio.play().catch(() => {});
        } catch {}
    }, [isSfxEnabled]);

    const currentTrack = BGM_PLAYLIST[currentTrackIndex] || BGM_PLAYLIST[0];

    return (
        <AudioContext.Provider
            value={{
                isBgmPlaying,
                isSfxEnabled,
                isAutoplayEnabled,
                bgmVolume,
                currentTrackIndex,
                currentTrack,
                tracks: BGM_PLAYLIST,
                toggleBgm,
                toggleSfx,
                toggleAutoplay,
                setBgmVolume,
                nextTrack,
                prevTrack,
                selectTrack,
                playClick,
                playSuccess,
            }}
        >
            {children}
        </AudioContext.Provider>
    );
}

export function useAudio(): AudioContextValue {
    const context = useContext(AudioContext);
    if (!context) {
        return {
            isBgmPlaying: false,
            isSfxEnabled: true,
            isAutoplayEnabled: false,
            bgmVolume: 0.3,
            currentTrackIndex: 0,
            currentTrack: BGM_PLAYLIST[0],
            tracks: BGM_PLAYLIST,
            toggleBgm: () => {},
            toggleSfx: () => {},
            toggleAutoplay: () => {},
            setBgmVolume: () => {},
            nextTrack: () => {},
            prevTrack: () => {},
            selectTrack: () => {},
            playClick: () => {},
            playSuccess: () => {},
        };
    }
    return context;
}
