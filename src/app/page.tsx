import Banner from "@/components/sections/Home/Banner";
import { BestSeller } from "@/components/sections/Home/BestSeller";
import ComingSoonCourses from "@/components/sections/Home/ComingSoonCourses";
import CourseSections from "@/components/sections/Home/CourseSections";
import { ExploreMore } from "@/components/sections/Home/ExploreMore";
import FAQSection from "@/components/sections/Home/FAQSection";
import { FreeCourses } from "@/components/sections/Home/FreeCourses";
import HelpSection from "@/components/sections/Home/HelpSection";
import { NewCourses } from "@/components/sections/Home/NewCourses";
import OurTutors from "@/components/sections/Home/OurTutors";
import { SubscribeSection } from "@/components/sections/Home/SubscribeSection";
import { WorldwideCounter } from "@/components/sections/Home/WorldwideCounter";

export default function Home() {
  return (
    <section>
      <Banner />
      <div className="container mx-auto px-4" dir="rtl">
        <BestSeller />
        <NewCourses />
        <ComingSoonCourses/>
        <CourseSections />
        <FreeCourses />
        <SubscribeSection/>
        <WorldwideCounter/>
        <ExploreMore/>
        <OurTutors/>
        <HelpSection/>
        <FAQSection/>
      </div>
    </section>
  );
}
