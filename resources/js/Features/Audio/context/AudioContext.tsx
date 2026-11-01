import {
    createContext,
    useContext,
    useState,
    useEffect,
    useRef,
    useCallback,
    ReactNode,
} from "react";

interface AudioContextValue {
    isBgmPlaying: boolean;
    isSfxEnabled: boolean;
    bgmVolume: number;
    toggleBgm: () => void;
    toggleSfx: () => void;
    setBgmVolume: (volume: number) => void;
    playClick: () => void;
    playSuccess: () => void;
}

const AudioContext = createContext<AudioContextValue | undefined>(undefined);

const STORAGE_KEY = "pathly_audio_preferences";

const AUDIO_FILES = {
    bgm: "/audio/bgm.mp3",
    click: "/audio/click.mp3",
    success: "/audio/success.mp3",
};

export function AudioProvider({ children }: { children: ReactNode }) {
    const [isBgmPlaying, setIsBgmPlaying] = useState<boolean>(false);
    const [isSfxEnabled, setIsSfxEnabled] = useState<boolean>(true);
    const [bgmVolume, setBgmVolumeState] = useState<number>(0.3);
    const bgmRef = useRef<HTMLAudioElement | null>(null);

    // Initialize audio element and load persisted user preferences
    useEffect(() => {
        if (typeof window === "undefined") return;

        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved) {
                const parsed = JSON.parse(saved);
                if (typeof parsed.isSfxEnabled === "boolean") {
                    setIsSfxEnabled(parsed.isSfxEnabled);
                }
                if (typeof parsed.bgmVolume === "number") {
                    setBgmVolumeState(parsed.bgmVolume);
                }
            }
        } catch {
            // Ignore JSON parse errors from corrupted storage
        }

        // Initialize background music element
        const bgm = new Audio(AUDIO_FILES.bgm);
        bgm.loop = true;
        bgm.preload = "metadata";
        bgm.volume = bgmVolume;
        bgmRef.current = bgm;

        return () => {
            bgm.pause();
            bgm.src = "";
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
        if (typeof window === "undefined") return;
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify({
                    isSfxEnabled,
                    bgmVolume,
                }),
            );
        } catch {}
    }, [isSfxEnabled, bgmVolume]);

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
                    console.warn(
                        "Audio playback was prevented by the browser:",
                        err,
                    );
                    setIsBgmPlaying(false);
                });
        }
    }, [isBgmPlaying]);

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
        if (!isSfxEnabled || typeof Audio === "undefined") return;
        try {
            const clickAudio = new Audio(AUDIO_FILES.click);
            clickAudio.volume = 0.45;
            clickAudio.play().catch(() => {});
        } catch {}
    }, [isSfxEnabled]);

    const playSuccess = useCallback(() => {
        if (!isSfxEnabled || typeof Audio === "undefined") return;
        try {
            const successAudio = new Audio(AUDIO_FILES.success);
            successAudio.volume = 0.55;
            successAudio.play().catch(() => {});
        } catch {}
    }, [isSfxEnabled]);

    return (
        <AudioContext.Provider
            value={{
                isBgmPlaying,
                isSfxEnabled,
                bgmVolume,
                toggleBgm,
                toggleSfx,
                setBgmVolume,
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
        // Safe fallback if used outside provider
        return {
            isBgmPlaying: false,
            isSfxEnabled: true,
            bgmVolume: 0.3,
            toggleBgm: () => {},
            toggleSfx: () => {},
            setBgmVolume: () => {},
            playClick: () => {},
            playSuccess: () => {},
        };
    }
    return context;
}
