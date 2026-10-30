import { CareerId } from '@/Features/Careers/types';
import { CAREER_PATHS } from '@/Features/Careers/data/careers';
import { POPULAR_COMPARISONS } from '../data/comparisonData';

interface CompareSelectorProps {
    careerId1: CareerId;
    careerId2: CareerId;
    onChangeCareer1: (id: CareerId) => void;
    onChangeCareer2: (id: CareerId) => void;
    onSwap: () => void;
}

export default function CompareSelector({
    careerId1,
    careerId2,
    onChangeCareer1,
    onChangeCareer2,
    onSwap,
}: CompareSelectorProps) {
    return (
        <div className="w-full">
            {/* Main Selector Box */}
            <div className="rounded-3xl border-2 border-charcoal bg-white p-4 sm:p-6 shadow-[4px_4px_0px_#29243A]">
                <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-4">
                    {/* Career 1 Select */}
                    <div className="flex flex-col gap-1.5">
                        <label
                            htmlFor="career-select-1"
                            className="font-heading text-xs font-bold uppercase tracking-wider text-muted flex items-center gap-1.5"
                        >
                            <span className="inline-block w-2.5 h-2.5 rounded-full bg-lavender border border-charcoal" />
                            First Career Path
                        </label>
                        <div className="relative">
                            <select
                                id="career-select-1"
                                value={careerId1}
                                onChange={(e) => onChangeCareer1(e.target.value as CareerId)}
                                className="w-full appearance-none rounded-2xl border-2 border-charcoal bg-cream px-4 py-3 font-heading text-base font-bold text-charcoal shadow-[2px_2px_0px_#29243A] cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple transition-all"
                            >
                                {CAREER_PATHS.map((career) => (
                                    <option
                                        key={career.id}
                                        value={career.id}
                                        disabled={career.id === careerId2}
                                    >
                                        {career.title} ({career.persona})
                                    </option>
                                ))}
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-charcoal font-bold">
                                ▼
                            </div>
                        </div>
                    </div>

                    {/* Swap / VS Button */}
                    <div className="flex md:flex-col items-center justify-center pt-2 md:pt-5">
                        <button
                            type="button"
                            onClick={onSwap}
                            title="Swap comparison order"
                            className="inline-flex items-center gap-1.5 rounded-full border-2 border-charcoal bg-butter px-4 py-2 font-heading text-xs font-bold text-charcoal shadow-[2px_2px_0px_#29243A] transition-all hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[3px_3px_0px_#29243A] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none cursor-pointer"
                        >
                            <span className="text-sm">⇄</span>
                            <span>VS</span>
                        </button>
                    </div>

                    {/* Career 2 Select */}
                    <div className="flex flex-col gap-1.5">
                        <label
                            htmlFor="career-select-2"
                            className="font-heading text-xs font-bold uppercase tracking-wider text-muted flex items-center gap-1.5"
                        >
                            <span className="inline-block w-2.5 h-2.5 rounded-full bg-peach border border-charcoal" />
                            Second Career Path
                        </label>
                        <div className="relative">
                            <select
                                id="career-select-2"
                                value={careerId2}
                                onChange={(e) => onChangeCareer2(e.target.value as CareerId)}
                                className="w-full appearance-none rounded-2xl border-2 border-charcoal bg-cream px-4 py-3 font-heading text-base font-bold text-charcoal shadow-[2px_2px_0px_#29243A] cursor-pointer focus:outline-none focus:ring-2 focus:ring-purple transition-all"
                            >
                                {CAREER_PATHS.map((career) => (
                                    <option
                                        key={career.id}
                                        value={career.id}
                                        disabled={career.id === careerId1}
                                    >
                                        {career.title} ({career.persona})
                                    </option>
                                ))}
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-charcoal font-bold">
                                ▼
                            </div>
                        </div>
                    </div>
                </div>

                {/* Popular Comparisons Quick Picks */}
                <div className="mt-5 pt-4 border-t-2 border-dashed border-charcoal/15">
                    <p className="font-heading text-xs font-bold uppercase tracking-wider text-muted mb-2.5 flex items-center gap-1.5">
                        <span className="text-purple">✦</span>
                        <span>Popular Comparisons</span>
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {POPULAR_COMPARISONS.map((p) => {
                            const isCurrent =
                                (careerId1 === p.career1 && careerId2 === p.career2) ||
                                (careerId1 === p.career2 && careerId2 === p.career1);

                            return (
                                <button
                                    key={p.title}
                                    type="button"
                                    onClick={() => {
                                        onChangeCareer1(p.career1);
                                        onChangeCareer2(p.career2);
                                    }}
                                    className={`rounded-full border-2 border-charcoal px-3 py-1 font-heading text-xs font-bold transition-all cursor-pointer ${
                                        isCurrent
                                            ? 'bg-purple text-white shadow-[2px_2px_0px_#29243A]'
                                            : 'bg-white text-charcoal hover:bg-cream shadow-[1px_1px_0px_#29243A] hover:-translate-y-[1px]'
                                    }`}
                                >
                                    {p.title}
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
