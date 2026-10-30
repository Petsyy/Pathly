import { useEffect } from 'react';
import Button from '@/Components/ui/Button';

interface QuizExitModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirmExit: () => void;
}

export default function QuizExitModal({
    isOpen,
    onClose,
    onConfirmExit,
}: QuizExitModalProps) {
    // Handle Escape key
    useEffect(() => {
        function handleKeyDown(e: KeyboardEvent) {
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        }
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/40 backdrop-blur-xs animate-in fade-in duration-200">
            <div
                className="relative w-full max-w-md rounded-3xl border-2 border-charcoal bg-white p-6 sm:p-8 shadow-[6px_6px_0px_#29243A] animate-in zoom-in-95 duration-150"
                role="dialog"
                aria-modal="true"
                aria-labelledby="exit-modal-title"
            >
                {/* Decorative Top Sparkle */}
                <span className="absolute -top-3.5 right-6 text-xl text-purple select-none">
                    ✦
                </span>

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-charcoal bg-butter text-charcoal shadow-[2px_2px_0px_#29243A]">
                    <svg
                        className="h-6 w-6 text-charcoal"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                        <polyline points="16 17 21 12 16 7" />
                        <line x1="21" y1="12" x2="9" y2="12" />
                    </svg>
                </div>

                <h3
                    id="exit-modal-title"
                    className="mt-4 font-heading text-2xl font-bold text-charcoal"
                >
                    Leave the quiz?
                </h3>

                <p className="mt-2 font-sans text-sm leading-relaxed text-muted">
                    Don't worry — your progress is automatically saved. You can come back and resume whenever you're ready!
                </p>

                <div className="mt-6 flex flex-col-reverse sm:flex-row items-center gap-3">
                    <button
                        type="button"
                        onClick={onConfirmExit}
                        className="w-full sm:w-auto px-5 py-2.5 rounded-full border-2 border-charcoal font-sans text-sm font-bold text-muted hover:text-charcoal hover:bg-cream transition-colors"
                    >
                        Exit Quiz
                    </button>

                    <Button
                        onClick={onClose}
                        variant="primary"
                        className="w-full sm:flex-1 justify-center"
                    >
                        Keep Going →
                    </Button>
                </div>
            </div>
        </div>
    );
}

