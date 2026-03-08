// lib/dataUtils.ts
// All data aggregation functions driven by real CSV data

export interface HeartRecord {
    HeartDisease: string;
    BMI: number;
    Smoking: string;
    AlcoholDrinking: string;
    Stroke: string;
    PhysicalHealth: number;
    MentalHealth: number;
    DiffWalking: string;
    Sex: string;
    AgeCategory: string;
    Race: string;
    Diabetic: string;
    PhysicalActivity: string;
    GenHealth: string;
    SleepTime: number;
    Asthma: string;
    KidneyDisease: string;
    SkinCancer: string;
}

export interface FilterState {
    sex: string[];
    ageCategory: string[];
    smoking: boolean | null;
    alcohol: boolean | null;
    diabetic: string[];
    physicalActivity: boolean | null;
    bmiCategory: string[];
}

// BMI Category logic from Tableau calculated field
export function getBMICategory(bmi: number): string {
    if (bmi < 18.5) return "Underweight";
    if (bmi < 25) return "Normal";
    if (bmi < 30) return "Overweight";
    return "Obese";
}

export const AGE_ORDER = [
    "18-24",
    "25-29",
    "30-34",
    "35-39",
    "40-44",
    "45-49",
    "50-54",
    "55-59",
    "60-64",
    "65-69",
    "70-74",
    "75-79",
    "80 or older",
];

export const GEN_HEALTH_ORDER = [
    "Poor",
    "Fair",
    "Good",
    "Very good",
    "Excellent",
];

// Apply filters to data
export function applyFilters(
    data: HeartRecord[],
    filters: FilterState,
): HeartRecord[] {
    return data.filter((row) => {
        if (filters.sex.length > 0 && !filters.sex.includes(row.Sex))
            return false;
        if (
            filters.ageCategory.length > 0 &&
            !filters.ageCategory.includes(row.AgeCategory)
        )
            return false;
        if (
            filters.smoking !== null &&
            (row.Smoking === "Yes") !== filters.smoking
        )
            return false;
        if (
            filters.alcohol !== null &&
            (row.AlcoholDrinking === "Yes") !== filters.alcohol
        )
            return false;
        if (
            filters.physicalActivity !== null &&
            (row.PhysicalActivity === "Yes") !== filters.physicalActivity
        )
            return false;
        if (filters.diabetic.length > 0) {
            const match = filters.diabetic.some((d) => {
                if (d === "Yes") return row.Diabetic === "Yes";
                if (d === "No") return row.Diabetic === "No";
                if (d === "Borderline")
                    return row.Diabetic === "No, borderline diabetes";
                if (d === "Pregnancy")
                    return row.Diabetic === "Yes (during pregnancy)";
                return false;
            });
            if (!match) return false;
        }
        if (
            filters.bmiCategory.length > 0 &&
            !filters.bmiCategory.includes(getBMICategory(row.BMI))
        )
            return false;
        return true;
    });
}

export function getHeartDiseaseByGender(data: HeartRecord[]) {
    const groups: Record<string, { yes: number; no: number; total: number }> =
        {};
    data.forEach((row) => {
        if (!groups[row.Sex]) groups[row.Sex] = { yes: 0, no: 0, total: 0 };
        groups[row.Sex].total++;
        if (row.HeartDisease === "Yes") groups[row.Sex].yes++;
        else groups[row.Sex].no++;
    });
    return Object.entries(groups).map(([sex, c]) => ({
        sex,
        yes: c.yes,
        no: c.no,
        total: c.total,
        rate: parseFloat(((c.yes / c.total) * 100).toFixed(1)),
    }));
}

export function getHeartDiseaseByAge(data: HeartRecord[]) {
    const groups: Record<string, { yes: number; total: number }> = {};
    data.forEach((row) => {
        const age = row.AgeCategory;
        if (!groups[age]) groups[age] = { yes: 0, total: 0 };
        groups[age].total++;
        if (row.HeartDisease === "Yes") groups[age].yes++;
    });
    return AGE_ORDER.filter((a) => groups[a]).map((age) => ({
        age,
        yes: groups[age].yes,
        total: groups[age].total,
        rate: parseFloat(
            ((groups[age].yes / groups[age].total) * 100).toFixed(1),
        ),
    }));
}

export function getHeartDiseaseByRace(data: HeartRecord[]) {
    const groups: Record<string, { yes: number; total: number }> = {};
    data.forEach((row) => {
        if (!groups[row.Race]) groups[row.Race] = { yes: 0, total: 0 };
        groups[row.Race].total++;
        if (row.HeartDisease === "Yes") groups[row.Race].yes++;
    });
    return Object.entries(groups)
        .map(([race, c]) => ({
            race,
            yes: c.yes,
            total: c.total,
            rate: parseFloat(((c.yes / c.total) * 100).toFixed(1)),
        }))
        .sort((a, b) => b.rate - a.rate);
}

export function getPhysicalActivityVsHD(data: HeartRecord[]) {
    const groups: Record<string, { yes: number; total: number }> = {
        Active: { yes: 0, total: 0 },
        Inactive: { yes: 0, total: 0 },
    };
    data.forEach((row) => {
        const key = row.PhysicalActivity === "Yes" ? "Active" : "Inactive";
        groups[key].total++;
        if (row.HeartDisease === "Yes") groups[key].yes++;
    });
    return Object.entries(groups).map(([status, c]) => ({
        status,
        yes: c.yes,
        no: c.total - c.yes,
        total: c.total,
        rate: parseFloat(((c.yes / c.total) * 100).toFixed(1)),
    }));
}

export function getGenHealthVsHD(data: HeartRecord[]) {
    const groups: Record<string, { yes: number; total: number }> = {};
    data.forEach((row) => {
        if (!groups[row.GenHealth])
            groups[row.GenHealth] = { yes: 0, total: 0 };
        groups[row.GenHealth].total++;
        if (row.HeartDisease === "Yes") groups[row.GenHealth].yes++;
    });
    return GEN_HEALTH_ORDER.filter((g) => groups[g]).map((health) => ({
        health,
        yes: groups[health].yes,
        total: groups[health].total,
        rate: parseFloat(
            ((groups[health].yes / groups[health].total) * 100).toFixed(1),
        ),
    }));
}

export function getSmokingAlcoholVsHD(data: HeartRecord[]) {
    const groups: Record<string, { yes: number; total: number }> = {
        Neither: { yes: 0, total: 0 },
        "Smoker Only": { yes: 0, total: 0 },
        "Drinker Only": { yes: 0, total: 0 },
        Both: { yes: 0, total: 0 },
    };
    data.forEach((row) => {
        const smokes = row.Smoking === "Yes";
        const drinks = row.AlcoholDrinking === "Yes";
        const key =
            smokes && drinks
                ? "Both"
                : smokes
                  ? "Smoker Only"
                  : drinks
                    ? "Drinker Only"
                    : "Neither";
        groups[key].total++;
        if (row.HeartDisease === "Yes") groups[key].yes++;
    });
    return Object.entries(groups).map(([combo, c]) => ({
        combo,
        yes: c.yes,
        no: c.total - c.yes,
        total: c.total,
        rate: parseFloat(((c.yes / c.total) * 100).toFixed(1)),
    }));
}

export function getDiabetesVsHD(data: HeartRecord[]) {
    const simplify = (d: string) => {
        if (d === "Yes") return "Diabetic";
        if (d === "No, borderline diabetes") return "Borderline";
        if (d === "Yes (during pregnancy)") return "Gestational";
        return "Non-Diabetic";
    };
    const groups: Record<string, { yes: number; total: number }> = {};
    data.forEach((row) => {
        const key = simplify(row.Diabetic);
        if (!groups[key]) groups[key] = { yes: 0, total: 0 };
        groups[key].total++;
        if (row.HeartDisease === "Yes") groups[key].yes++;
    });
    return Object.entries(groups).map(([status, c]) => ({
        status,
        yes: c.yes,
        total: c.total,
        rate: parseFloat(((c.yes / c.total) * 100).toFixed(1)),
    }));
}

export function getDiabetesVsStroke(data: HeartRecord[]) {
    const isDiabetic = (d: string) =>
        d === "Yes" || d === "Yes (during pregnancy)";
    const groups = {
        "Diabetic + Stroke": 0,
        "Diabetic, No Stroke": 0,
        "Non-Diabetic + Stroke": 0,
        "No Risk Factors": 0,
    };
    data.forEach((row) => {
        const diab = isDiabetic(row.Diabetic);
        const stroke = row.Stroke === "Yes";
        if (diab && stroke) groups["Diabetic + Stroke"]++;
        else if (diab) groups["Diabetic, No Stroke"]++;
        else if (stroke) groups["Non-Diabetic + Stroke"]++;
        else groups["No Risk Factors"]++;
    });
    return Object.entries(groups).map(([name, value]) => ({ name, value }));
}

export function getBMICategoryVsHD(data: HeartRecord[]) {
    const groups: Record<string, { yes: number; total: number }> = {};
    data.forEach((row) => {
        const cat = getBMICategory(row.BMI);
        if (!groups[cat]) groups[cat] = { yes: 0, total: 0 };
        groups[cat].total++;
        if (row.HeartDisease === "Yes") groups[cat].yes++;
    });
    return ["Underweight", "Normal", "Overweight", "Obese"]
        .filter((c) => groups[c])
        .map((cat) => ({
            cat,
            yes: groups[cat].yes,
            no: groups[cat].total - groups[cat].yes,
            total: groups[cat].total,
            rate: parseFloat(
                ((groups[cat].yes / groups[cat].total) * 100).toFixed(1),
            ),
        }));
}

export function getAgeBMIScatter(data: HeartRecord[]) {
    const ageMidpoints: Record<string, number> = {
        "18-24": 21,
        "25-29": 27,
        "30-34": 32,
        "35-39": 37,
        "40-44": 42,
        "45-49": 47,
        "50-54": 52,
        "55-59": 57,
        "60-64": 62,
        "65-69": 67,
        "70-74": 72,
        "75-79": 77,
        "80 or older": 82,
    };
    return data
        .filter((_, i) => i % 8 === 0)
        .map((row) => ({
            x: ageMidpoints[row.AgeCategory] || 50,
            y: row.BMI,
            hd: row.HeartDisease === "Yes",
            diabetic: row.Diabetic === "Yes",
        }));
}

export function getKPIs(data: HeartRecord[]) {
    const total = data.length;
    const withHD = data.filter((r) => r.HeartDisease === "Yes").length;
    const avgBMI = data.reduce((sum, r) => sum + r.BMI, 0) / total;
    const active = data.filter((r) => r.PhysicalActivity === "Yes").length;
    return {
        total,
        hdCount: withHD,
        hdRate: parseFloat(((withHD / total) * 100).toFixed(1)),
        avgBMI: parseFloat(avgBMI.toFixed(1)),
        activeRate: parseFloat(((active / total) * 100).toFixed(1)),
    };
}

export function getHDDistribution(data: HeartRecord[]) {
    const yes = data.filter((r) => r.HeartDisease === "Yes").length;
    const no = data.length - yes;
    return [
        { name: "Heart Disease", value: yes, color: "#E63946" },
        { name: "No Heart Disease", value: no, color: "#2EC4B6" },
    ];
}

// Named aliases for Insights page imports
export const getHeartDiseaseByGenHealth = getGenHealthVsHD;
export const getHeartDiseaseByDiabetic = getDiabetesVsHD;
