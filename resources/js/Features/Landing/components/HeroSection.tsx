import HeroHeadline from './HeroHeadline';
import HeroIllustration from './HeroIllustration';

export default function HeroSection() {
    return (
        <section className="relative overflow-hidden pt-6 pb-12 sm:pt-12 sm:pb-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-8">
                <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
                    <HeroHeadline />
                    <HeroIllustration />
                </div>
            </div>
        </section>
    );
}

