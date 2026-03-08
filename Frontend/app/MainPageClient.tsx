"use client";
import CustomCursor from "@/components/CustomCursor";
import NavBar from "@/components/NavBar";
import Hero from "@/components/Hero";
import StorySection from "@/components/StorySection";
import ProjectCards from "@/components/ProjectCards";
import InsightsSection from "@/components/InsightsSection";
import Footer from "@/components/Footer";

interface PageData {
    genderData: any[];
    raceData: any[];
    ageData: any[];
    diabetesData: any[];
    strokeData: any[];
    smokingData: any[];
    activityData: any[];
    genHealthData: any[];
    kpis: {
        total: number;
        hdCount: number;
        hdRate: number;
        avgBMI: number;
        activeRate: number;
    };
    totalRecords: number;
}

export default function MainPageClient({ pageData }: { pageData: PageData }) {
    return (
        <>
            <CustomCursor />
            <NavBar />
            <main>
                <Hero
                    totalRecords={pageData.totalRecords}
                    hdRate={pageData.kpis.hdRate}
                />
                <StorySection
                    genderData={pageData.genderData}
                    raceData={pageData.raceData}
                    ageData={pageData.ageData}
                    diabetesData={pageData.diabetesData}
                    strokeData={pageData.strokeData}
                    smokingData={pageData.smokingData}
                    activityData={pageData.activityData}
                    genHealthData={pageData.genHealthData}
                />
                <ProjectCards />
                <InsightsSection />
                <Footer />
            </main>
        </>
    );
}
