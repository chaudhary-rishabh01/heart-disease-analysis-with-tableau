import { loadHeartData } from "@/lib/loadData";
import {
    getHeartDiseaseByGender,
    getHeartDiseaseByAge,
    getHeartDiseaseByRace,
    getPhysicalActivityVsHD,
    getGenHealthVsHD,
    getSmokingAlcoholVsHD,
    getDiabetesVsHD,
    getDiabetesVsStroke,
    getKPIs,
} from "@/lib/dataUtils";
import MainPageClient from "./MainPageClient";

export default function Home() {
    const data = loadHeartData();

    const pageData = {
        genderData: getHeartDiseaseByGender(data),
        raceData: getHeartDiseaseByRace(data),
        ageData: getHeartDiseaseByAge(data),
        diabetesData: getDiabetesVsHD(data),
        strokeData: getDiabetesVsStroke(data),
        smokingData: getSmokingAlcoholVsHD(data),
        activityData: getPhysicalActivityVsHD(data),
        genHealthData: getGenHealthVsHD(data),
        kpis: getKPIs(data),
        totalRecords: data.length,
    };

    return <MainPageClient pageData={pageData} />;
}
