import NavBar from "@/components/NavBar";
import CustomCursor from "@/components/CustomCursor";
import Footer from "@/components/Footer";
import AboutClient from "./AboutClient";

export const metadata = {
    title: "About the Project | Heart Disease Analysis",
    description:
        "Meet the team and learn about the methodology behind the Heart Disease Analysis Smartbridge project.",
};

export default function AboutPage() {
    return <AboutClient />;
}
