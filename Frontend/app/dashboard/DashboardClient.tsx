"use client";
import { useState, useMemo } from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    ScatterChart,
    Scatter,
    CartesianGrid,
    Legend,
} from "recharts";
import {
    HeartRecord,
    FilterState,
    applyFilters,
    getKPIs,
    getHDDistribution,
    getHeartDiseaseByGender,
    getHeartDiseaseByAge,
    getHeartDiseaseByRace,
    getSmokingAlcoholVsHD,
    getPhysicalActivityVsHD,
    getBMICategoryVsHD,
    getAgeBMIScatter,
} from "@/lib/dataUtils";
import CustomCursor from "@/components/CustomCursor";
import NavBar from "@/components/NavBar";
import FilterSidebar from "@/components/FilterSidebar";
import KPICards from "@/components/KPICards";
import Footer from "@/components/Footer";

const defaultFilters: FilterState = {
    sex: [],
    ageCategory: [],
    smoking: null,
    alcohol: null,
    diabetic: [],
    physicalActivity: null,
    bmiCategory: [],
};

const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="custom-tooltip" style={{ padding: "10px 14px" }}>
            <p
                style={{
                    fontFamily: "Bebas Neue, sans-serif",
                    letterSpacing: "0.1em",
                    fontSize: "12px",
                    color: "#F1F5F9",
                    marginBottom: "4px",
                }}
            >
                {label}
            </p>
            {payload.map((e: any, i: number) => (
                <p
                    key={i}
                    style={{
                        fontFamily: "DM Mono, monospace",
                        fontSize: "10px",
                        color: e.color,
                    }}
                >
                    {e.name}:{" "}
                    {typeof e.value === "number"
                        ? e.value.toLocaleString()
                        : e.value}
                </p>
            ))}
        </div>
    );
};

export default function DashboardClient({
    rawData,
}: {
    rawData: HeartRecord[];
}) {
    const [filters, setFilters] = useState<FilterState>(defaultFilters);

    const filteredData = useMemo(
        () => applyFilters(rawData, filters),
        [rawData, filters],
    );
    const kpis = useMemo(() => getKPIs(filteredData), [filteredData]);
    const hdDist = useMemo(
        () => getHDDistribution(filteredData),
        [filteredData],
    );
    const genderData = useMemo(
        () => getHeartDiseaseByGender(filteredData),
        [filteredData],
    );
    const ageData = useMemo(
        () => getHeartDiseaseByAge(filteredData),
        [filteredData],
    );
    const raceData = useMemo(
        () => getHeartDiseaseByRace(filteredData),
        [filteredData],
    );
    const smokingData = useMemo(
        () => getSmokingAlcoholVsHD(filteredData),
        [filteredData],
    );
    const activityData = useMemo(
        () => getPhysicalActivityVsHD(filteredData),
        [filteredData],
    );
    const bmiData = useMemo(
        () => getBMICategoryVsHD(filteredData),
        [filteredData],
    );
    const scatterData = useMemo(
        () => getAgeBMIScatter(filteredData),
        [filteredData],
    );

    return (
        <>
            <CustomCursor />
            <NavBar />
            <main
                className="min-h-screen"
                style={{ background: "#04080F", paddingTop: "100px" }}
            >
                {/* Header */}
                <div className="max-w-7xl mx-auto px-6 mb-8">
                    <div className="section-label mb-3">
                        Interactive Dashboard
                    </div>
                    <h1
                        style={{
                            fontFamily: "Cormorant Garamond, serif",
                            fontSize: "clamp(2rem, 5vw, 3.5rem)",
                            fontWeight: 700,
                            color: "#F1F5F9",
                            marginBottom: "8px",
                        }}
                    >
                        Explore the Data Yourself
                    </h1>
                    <p
                        style={{
                            fontFamily: "DM Mono, monospace",
                            fontSize: "12px",
                            color: "#64748B",
                            lineHeight: 1.7,
                        }}
                    >
                        Use the filters to segment the{" "}
                        {rawData.length.toLocaleString()} patient records. All
                        charts update in real time — driven by the actual
                        dataset.
                    </p>
                </div>

                {/* Main content */}
                <div className="max-w-7xl mx-auto px-6 pb-20">
                    <div className="grid grid-cols-1 xl:grid-cols-[280px_1fr] gap-8">
                        <FilterSidebar
                            filters={filters}
                            onChange={setFilters}
                            totalRecords={rawData.length}
                            filteredCount={filteredData.length}
                        />

                        <div className="space-y-6">
                            <KPICards
                                total={kpis.total}
                                hdRate={kpis.hdRate}
                                avgBMI={kpis.avgBMI}
                                activeRate={kpis.activeRate}
                                hdCount={kpis.hdCount}
                            />

                            {/* Row 1 */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div
                                    className="glass-card-red rounded-xl p-6"
                                    data-cursor="chart"
                                >
                                    <div className="section-label mb-4">
                                        HD Distribution
                                    </div>
                                    <ResponsiveContainer
                                        width="100%"
                                        height={220}
                                    >
                                        <PieChart>
                                            <Pie
                                                data={hdDist}
                                                dataKey="value"
                                                nameKey="name"
                                                cx="50%"
                                                cy="50%"
                                                outerRadius={80}
                                                innerRadius={45}
                                                paddingAngle={3}
                                            >
                                                {hdDist.map((entry, i) => (
                                                    <Cell
                                                        key={i}
                                                        fill={entry.color}
                                                    />
                                                ))}
                                            </Pie>
                                            <Tooltip
                                                content={<CustomTooltip />}
                                            />
                                            <Legend
                                                formatter={(v) => (
                                                    <span
                                                        style={{
                                                            fontFamily:
                                                                "DM Mono",
                                                            fontSize: "10px",
                                                            color: "#64748B",
                                                        }}
                                                    >
                                                        {v}
                                                    </span>
                                                )}
                                            />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                                <div
                                    className="glass-card rounded-xl p-6"
                                    data-cursor="chart"
                                >
                                    <div className="section-label mb-4">
                                        Gender × Heart Disease
                                    </div>
                                    <ResponsiveContainer
                                        width="100%"
                                        height={220}
                                    >
                                        <BarChart data={genderData}>
                                            <CartesianGrid
                                                strokeDasharray="3 3"
                                                stroke="rgba(255,255,255,0.04)"
                                            />
                                            <XAxis
                                                dataKey="sex"
                                                tick={{
                                                    fill: "#64748B",
                                                    fontFamily: "DM Mono",
                                                    fontSize: 11,
                                                }}
                                            />
                                            <YAxis
                                                tick={{
                                                    fill: "#64748B",
                                                    fontFamily: "DM Mono",
                                                    fontSize: 10,
                                                }}
                                            />
                                            <Tooltip
                                                content={<CustomTooltip />}
                                            />
                                            <Bar
                                                dataKey="yes"
                                                name="With HD"
                                                fill="#E63946"
                                                radius={[4, 4, 0, 0]}
                                            />
                                            <Bar
                                                dataKey="no"
                                                name="Without HD"
                                                fill="#2EC4B6"
                                                opacity={0.5}
                                                radius={[4, 4, 0, 0]}
                                            />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            {/* Row 2 — Age (full width) */}
                            <div
                                className="glass-card-amber rounded-xl p-6"
                                data-cursor="chart"
                            >
                                <div
                                    className="section-label mb-4"
                                    style={{ color: "#F4A261" }}
                                >
                                    Age Category × Heart Disease
                                </div>
                                <ResponsiveContainer width="100%" height={240}>
                                    <BarChart data={ageData}>
                                        <CartesianGrid
                                            strokeDasharray="3 3"
                                            stroke="rgba(255,255,255,0.04)"
                                        />
                                        <XAxis
                                            dataKey="age"
                                            tick={{
                                                fill: "#64748B",
                                                fontFamily: "DM Mono",
                                                fontSize: 9,
                                            }}
                                        />
                                        <YAxis
                                            tick={{
                                                fill: "#64748B",
                                                fontFamily: "DM Mono",
                                                fontSize: 10,
                                            }}
                                        />
                                        <Tooltip content={<CustomTooltip />} />
                                        <Bar
                                            dataKey="yes"
                                            name="With HD"
                                            fill="#F4A261"
                                            radius={[4, 4, 0, 0]}
                                        />
                                        <Bar
                                            dataKey="no"
                                            name="Without HD"
                                            fill="#F4A261"
                                            opacity={0.25}
                                            radius={[4, 4, 0, 0]}
                                        />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>

                            {/* Row 3 */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div
                                    className="glass-card rounded-xl p-6"
                                    data-cursor="chart"
                                >
                                    <div className="section-label mb-4">
                                        Smoking & Alcohol Impact
                                    </div>
                                    <ResponsiveContainer
                                        width="100%"
                                        height={220}
                                    >
                                        <BarChart data={smokingData}>
                                            <CartesianGrid
                                                strokeDasharray="3 3"
                                                stroke="rgba(255,255,255,0.04)"
                                            />
                                            <XAxis
                                                dataKey="combo"
                                                tick={{
                                                    fill: "#64748B",
                                                    fontFamily: "DM Mono",
                                                    fontSize: 9,
                                                }}
                                            />
                                            <YAxis
                                                tick={{
                                                    fill: "#64748B",
                                                    fontFamily: "DM Mono",
                                                    fontSize: 10,
                                                }}
                                            />
                                            <Tooltip
                                                content={<CustomTooltip />}
                                            />
                                            <Bar
                                                dataKey="yes"
                                                name="With HD"
                                                fill="#E63946"
                                                radius={[4, 4, 0, 0]}
                                            />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                                <div
                                    className="glass-card-amber rounded-xl p-6"
                                    data-cursor="chart"
                                >
                                    <div
                                        className="section-label mb-4"
                                        style={{ color: "#F4A261" }}
                                    >
                                        BMI Category × Heart Disease
                                    </div>
                                    <ResponsiveContainer
                                        width="100%"
                                        height={220}
                                    >
                                        <BarChart data={bmiData}>
                                            <CartesianGrid
                                                strokeDasharray="3 3"
                                                stroke="rgba(255,255,255,0.04)"
                                            />
                                            <XAxis
                                                dataKey="cat"
                                                tick={{
                                                    fill: "#64748B",
                                                    fontFamily: "DM Mono",
                                                    fontSize: 9,
                                                }}
                                            />
                                            <YAxis
                                                tick={{
                                                    fill: "#64748B",
                                                    fontFamily: "DM Mono",
                                                    fontSize: 10,
                                                }}
                                            />
                                            <Tooltip
                                                content={<CustomTooltip />}
                                            />
                                            <Bar
                                                dataKey="rate"
                                                name="HD Rate %"
                                                fill="#F4A261"
                                                radius={[4, 4, 0, 0]}
                                            />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>

                            {/* Row 4 — Race (full width horizontal bar) */}
                            <div
                                className="glass-card rounded-xl p-6"
                                data-cursor="chart"
                            >
                                <div className="section-label mb-4">
                                    Race × Heart Disease Rate
                                </div>
                                <ResponsiveContainer width="100%" height={260}>
                                    <BarChart
                                        data={raceData}
                                        layout="vertical"
                                        margin={{ left: 30 }}
                                    >
                                        <CartesianGrid
                                            strokeDasharray="3 3"
                                            stroke="rgba(255,255,255,0.04)"
                                        />
                                        <XAxis
                                            type="number"
                                            tickFormatter={(v) => v + "%"}
                                            tick={{
                                                fill: "#64748B",
                                                fontFamily: "DM Mono",
                                                fontSize: 10,
                                            }}
                                        />
                                        <YAxis
                                            type="category"
                                            dataKey="race"
                                            tick={{
                                                fill: "#64748B",
                                                fontFamily: "DM Mono",
                                                fontSize: 9,
                                            }}
                                            width={130}
                                        />
                                        <Tooltip
                                            content={<CustomTooltip />}
                                            formatter={(v: any) => [
                                                v + "%",
                                                "HD Rate",
                                            ]}
                                        />
                                        <Bar
                                            dataKey="rate"
                                            name="HD Rate %"
                                            fill="#7B61FF"
                                            radius={[0, 4, 4, 0]}
                                        >
                                            {raceData.map((_, i) => (
                                                <Cell
                                                    key={i}
                                                    fill={`hsl(${250 + i * 20},70%,${60 - i * 3}%)`}
                                                />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>

                            {/* Row 5 — Scatter */}
                            <div
                                className="glass-card-violet rounded-xl p-6"
                                data-cursor="chart"
                            >
                                <div
                                    className="section-label mb-4"
                                    style={{ color: "#7B61FF" }}
                                >
                                    BMI vs Age — Scatter (colored by Heart
                                    Disease)
                                </div>
                                <ResponsiveContainer width="100%" height={280}>
                                    <ScatterChart
                                        margin={{
                                            top: 10,
                                            right: 20,
                                            bottom: 10,
                                            left: 0,
                                        }}
                                    >
                                        <CartesianGrid
                                            strokeDasharray="3 3"
                                            stroke="rgba(255,255,255,0.04)"
                                        />
                                        <XAxis
                                            type="number"
                                            dataKey="x"
                                            name="Age"
                                            tick={{
                                                fill: "#64748B",
                                                fontFamily: "DM Mono",
                                                fontSize: 10,
                                            }}
                                            label={{
                                                value: "Age",
                                                position: "insideBottom",
                                                fill: "#475569",
                                                fontFamily: "DM Mono",
                                                fontSize: 10,
                                            }}
                                        />
                                        <YAxis
                                            type="number"
                                            dataKey="y"
                                            name="BMI"
                                            tick={{
                                                fill: "#64748B",
                                                fontFamily: "DM Mono",
                                                fontSize: 10,
                                            }}
                                            label={{
                                                value: "BMI",
                                                angle: -90,
                                                position: "insideLeft",
                                                fill: "#475569",
                                                fontFamily: "DM Mono",
                                                fontSize: 10,
                                            }}
                                        />
                                        <Tooltip
                                            content={<CustomTooltip />}
                                            cursor={{
                                                stroke: "rgba(255,255,255,0.1)",
                                            }}
                                        />
                                        <Scatter
                                            data={scatterData
                                                .filter((d) => !d.hd)
                                                .slice(0, 300)}
                                            name="No HD"
                                            fill="#2EC4B6"
                                            opacity={0.4}
                                            r={3}
                                        />
                                        <Scatter
                                            data={scatterData
                                                .filter((d) => d.hd)
                                                .slice(0, 200)}
                                            name="With HD"
                                            fill="#E63946"
                                            opacity={0.7}
                                            r={4}
                                        />
                                        <Legend
                                            formatter={(v) => (
                                                <span
                                                    style={{
                                                        fontFamily: "DM Mono",
                                                        fontSize: "10px",
                                                        color: "#64748B",
                                                    }}
                                                >
                                                    {v}
                                                </span>
                                            )}
                                        />
                                    </ScatterChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
