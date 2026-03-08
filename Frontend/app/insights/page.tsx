import { loadHeartData } from "@/lib/loadData";
import {
    getHeartDiseaseByAge,
    getHeartDiseaseByGender,
    getSmokingAlcoholVsHD,
    getPhysicalActivityVsHD,
    getHeartDiseaseByGenHealth,
    getHeartDiseaseByDiabetic,
    getKPIs,
} from "@/lib/dataUtils";
import InsightsClient from "./InsightsClient";

export const metadata = {
    title: "Key Insights | Heart Disease Analysis",
    description:
        "Five critical findings extracted from 4,500 patient records on cardiovascular disease risk factors.",
};

export default function InsightsPage() {
    const rawData = loadHeartData();
    const kpis = getKPIs(rawData);
    const ageData = getHeartDiseaseByAge(rawData);
    const genderData = getHeartDiseaseByGender(rawData);
    const smokingData = getSmokingAlcoholVsHD(rawData);
    const activityData = getPhysicalActivityVsHD(rawData);
    const genHealthData = getHeartDiseaseByGenHealth(rawData);
    const diabetesData = getHeartDiseaseByDiabetic(rawData);

    return (
        <InsightsClient
            kpis={kpis}
            ageData={ageData}
            genderData={genderData}
            smokingData={smokingData}
            activityData={activityData}
            genHealthData={genHealthData}
            diabetesData={diabetesData}
        />
    );
}
