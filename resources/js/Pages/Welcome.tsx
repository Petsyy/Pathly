import AppLayout from '@/Layouts/AppLayout';
import HeroSection from '@/Features/Landing/components/HeroSection';
import ExploreCareersSection from '@/Features/Landing/components/ExploreCareersSection';
import CompareSection from '@/Features/Landing/components/CompareSection';
import HowItWorksSection from '@/Features/Landing/components/HowItWorksSection';
import CtaBanner from '@/Features/Landing/components/CtaBanner';
import { PageProps } from '@/types';

interface Props extends PageProps {
    laravelVersion?: string;
    phpVersion?: string;
}

export default function Welcome({ auth }: Props) {
    return (
        <AppLayout title="Discover Your IT Path">
            <HeroSection />
            <ExploreCareersSection />
            <CompareSection />
            <HowItWorksSection />
            <CtaBanner />
        </AppLayout>
    );
}
