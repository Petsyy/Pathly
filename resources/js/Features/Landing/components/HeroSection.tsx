import HeroHeadline from './HeroHeadline';
import HeroIllustration from './HeroIllustration';

export default function HeroSection() {
    return (
        <section className="relative overflow-hidden pt-10 pb-16 sm:pt-16 sm:pb-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-8">
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
                    <HeroHeadline />
                    <HeroIllustration />
                </div>
            </div>
        </section>
    );
}

