import { loadHeartData } from "@/lib/loadData";
import DashboardClient from "./DashboardClient";

export default function DashboardPage() {
    const data = loadHeartData();
    return <DashboardClient rawData={data} />;
}
