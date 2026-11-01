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
    bgmVolume: number;
    currentTrackIndex: number;
    currentTrack: BgmTrack;
    tracks: BgmTrack[];
    toggleBgm: () => void;
    toggleSfx: () => void;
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
    const [bgmVolume, setBgmVolumeState] = useState<number>(0.3);
    const [currentTrackIndex, setCurrentTrackIndex] = useState<number>(0);
    const bgmRef = useRef<HTMLAudioElement | null>(null);

    // Initialize audio element and load persisted user preferences
    useEffect(() => {
        if (typeof window === 'undefined') return;

        let initialTrackIndex = 0;
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                const parsed = JSON.parse(saved);
                if (typeof parsed.isSfxEnabled === 'boolean') {
                    setIsSfxEnabled(parsed.isSfxEnabled);
                }
                if (typeof parsed.bgmVolume === 'number') {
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
        bgm.volume = bgmVolume;
        bgmRef.current = bgm;

        // Auto-advance to next track when one finishes
        const handleEnded = () => {
            setCurrentTrackIndex((prev) => {
                const next = (prev + 1) % BGM_PLAYLIST.length;
                if (bgmRef.current) {
                    bgmRef.current.src = BGM_PLAYLIST[next].src;
                    bgmRef.current.play().catch(() => {});
                }
                return next;
            });
        };

        bgm.addEventListener('ended', handleEnded);

        return () => {
            bgm.removeEventListener('ended', handleEnded);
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
                    bgmVolume,
                    currentTrackIndex,
                }),
            );
        } catch {}
    }, [isSfxEnabled, bgmVolume, currentTrackIndex]);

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
            bgmRef.current.pause();
            bgmRef.current.src = targetTrack.src;
            bgmRef.current.load();

            if (wasPlaying) {
                bgmRef.current
                    .play()
                    .then(() => setIsBgmPlaying(true))
                    .catch(() => setIsBgmPlaying(false));
            }
        },
        [isBgmPlaying],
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
                bgmVolume,
                currentTrackIndex,
                currentTrack,
                tracks: BGM_PLAYLIST,
                toggleBgm,
                toggleSfx,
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
            bgmVolume: 0.3,
            currentTrackIndex: 0,
            currentTrack: BGM_PLAYLIST[0],
            tracks: BGM_PLAYLIST,
            toggleBgm: () => {},
            toggleSfx: () => {},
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
