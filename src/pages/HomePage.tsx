import { HeroSlider } from "../components/sections/HeroSlider";
import { ServicesSection } from "../components/sections/ServicesSection";
import { CtaSection } from "../components/sections/CtaSection";
import { SpacesSection } from "../components/sections/SpacesSection";

export function HomePage() {
    return (
        <>
            <HeroSlider />
            <ServicesSection />
            <SpacesSection />
            <CtaSection />
        </>
    );
}
