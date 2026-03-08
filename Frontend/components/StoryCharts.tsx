"use client";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area,
    PieChart,
    Pie,
    Cell,
    CartesianGrid,
    Legend,
} from "recharts";

const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div
            className="custom-tooltip"
            style={{ padding: "12px 16px", minWidth: "120px" }}
        >
            <p
                style={{
                    fontFamily: "Bebas Neue, sans-serif",
                    letterSpacing: "0.1em",
                    fontSize: "13px",
                    color: "#F1F5F9",
                    marginBottom: "6px",
                }}
            >
                {label}
            </p>
            {payload.map((entry: any, i: number) => (
                <p
                    key={i}
                    style={{
                        fontFamily: "DM Mono, monospace",
                        fontSize: "11px",
                        color: entry.color || "#F1F5F9",
                        marginBottom: "2px",
                    }}
                >
                    {entry.name}:{" "}
                    <span style={{ color: "#F1F5F9" }}>
                        {typeof entry.value === "number"
                            ? entry.value.toLocaleString()
                            : entry.value}
                    </span>
                </p>
            ))}
        </div>
    );
};

export function PanelGender({
    genderData,
    raceData,
}: {
    genderData: any[];
    raceData: any[];
}) {
    return (
        <div
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            data-cursor="chart"
        >
            <div className="glass-card-red rounded-xl p-6">
                <div className="section-label mb-4">
                    Heart Disease by Gender
                </div>
                <ResponsiveContainer width="100%" height={240}>
                    <BarChart
                        data={genderData}
                        layout="vertical"
                        margin={{ left: 0, right: 20 }}
                    >
                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="rgba(255,255,255,0.04)"
                        />
                        <XAxis
                            type="number"
                            style={{ fontFamily: "DM Mono", fontSize: 11 }}
                            tick={{ fill: "#64748B" }}
                        />
                        <YAxis
                            type="category"
                            dataKey="sex"
                            style={{ fontFamily: "DM Mono", fontSize: 11 }}
                            tick={{ fill: "#64748B" }}
                            width={60}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Bar
                            dataKey="yes"
                            name="With HD"
                            fill="#E63946"
                            radius={[0, 4, 4, 0]}
                        />
                        <Bar
                            dataKey="no"
                            name="Without HD"
                            fill="#2EC4B6"
                            opacity={0.5}
                            radius={[0, 4, 4, 0]}
                        />
                    </BarChart>
                </ResponsiveContainer>
                <div className="mt-4 flex gap-4">
                    {genderData.map((d) => (
                        <div
                            key={d.sex}
                            className="flex-1 glass-card-red rounded-lg p-3 text-center"
                        >
                            <div
                                style={{
                                    fontFamily: "Cormorant Garamond",
                                    fontSize: "22px",
                                    fontWeight: 700,
                                    color: "#E63946",
                                }}
                            >
                                {d.rate}%
                            </div>
                            <div
                                style={{
                                    fontFamily: "DM Mono",
                                    fontSize: "10px",
                                    color: "#64748B",
                                }}
                            >
                                {d.sex} HD Rate
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="glass-card rounded-xl p-6">
                <div className="section-label mb-4">Heart Disease by Race</div>
                <ResponsiveContainer width="100%" height={280}>
                    <BarChart
                        data={raceData.slice(0, 6)}
                        layout="vertical"
                        margin={{ left: 10, right: 20 }}
                    >
                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="rgba(255,255,255,0.04)"
                        />
                        <XAxis
                            type="number"
                            tickFormatter={(v) => v + "%"}
                            style={{ fontFamily: "DM Mono", fontSize: 10 }}
                            tick={{ fill: "#64748B" }}
                        />
                        <YAxis
                            type="category"
                            dataKey="race"
                            style={{ fontFamily: "DM Mono", fontSize: 9 }}
                            tick={{ fill: "#64748B" }}
                            width={100}
                        />
                        <Tooltip content={<CustomTooltip />} />
                        <Bar
                            dataKey="rate"
                            name="HD Rate %"
                            fill="#F4A261"
                            radius={[0, 4, 4, 0]}
                        >
                            {raceData.slice(0, 6).map((_, i) => (
                                <Cell
                                    key={i}
                                    fill={`hsl(${20 + i * 25},85%,${55 - i * 3}%)`}
                                />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

export function PanelAge({ ageData }: { ageData: any[] }) {
    return (
        <div className="glass-card-amber rounded-xl p-6" data-cursor="chart">
            <div className="section-label mb-4" style={{ color: "#F4A261" }}>
                Heart Disease Rate by Age Category
            </div>
            <ResponsiveContainer width="100%" height={320}>
                <AreaChart data={ageData} margin={{ left: 0, right: 20 }}>
                    <defs>
                        <linearGradient
                            id="ageGrad"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                        >
                            <stop
                                offset="5%"
                                stopColor="#F4A261"
                                stopOpacity={0.3}
                            />
                            <stop
                                offset="95%"
                                stopColor="#F4A261"
                                stopOpacity={0}
                            />
                        </linearGradient>
                    </defs>
                    <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="rgba(255,255,255,0.04)"
                    />
                    <XAxis
                        dataKey="age"
                        style={{ fontFamily: "DM Mono", fontSize: 9 }}
                        tick={{ fill: "#64748B" }}
                    />
                    <YAxis
                        tickFormatter={(v) => v + "%"}
                        style={{ fontFamily: "DM Mono", fontSize: 10 }}
                        tick={{ fill: "#64748B" }}
                    />
                    <Tooltip
                        content={<CustomTooltip />}
                        formatter={(v: any) => [v + "%", "HD Rate"]}
                    />
                    <Area
                        type="monotone"
                        dataKey="rate"
                        name="HD Rate %"
                        stroke="#F4A261"
                        strokeWidth={2}
                        fill="url(#ageGrad)"
                        dot={{ fill: "#F4A261", r: 3 }}
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
}

export function PanelDiabetes({
    diabetesData,
    strokeData,
}: {
    diabetesData: any[];
    strokeData: any[];
}) {
    const COLORS = ["#7B61FF", "#E63946", "#2EC4B6", "#F4A261"];
    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div
                className="glass-card-violet rounded-xl p-6"
                data-cursor="chart"
            >
                <div
                    className="section-label mb-4"
                    style={{ color: "#7B61FF" }}
                >
                    Diabetes vs Heart Disease Rate
                </div>
                <ResponsiveContainer width="100%" height={280}>
                    <BarChart data={diabetesData}>
                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="rgba(255,255,255,0.04)"
                        />
                        <XAxis
                            dataKey="status"
                            style={{ fontFamily: "DM Mono", fontSize: 10 }}
                            tick={{ fill: "#64748B" }}
                        />
                        <YAxis
                            tickFormatter={(v) => v + "%"}
                            tick={{ fill: "#64748B" }}
                        />
                        <Tooltip
                            content={<CustomTooltip />}
                            formatter={(v: any) => [v + "%", "HD Rate"]}
                        />
                        <Bar
                            dataKey="rate"
                            name="HD Rate %"
                            radius={[4, 4, 0, 0]}
                        >
                            {diabetesData.map((_, i) => (
                                <Cell
                                    key={i}
                                    fill={COLORS[i % COLORS.length]}
                                />
                            ))}
                        </Bar>
                    </BarChart>
                </ResponsiveContainer>
            </div>
            <div
                className="glass-card rounded-xl p-6 flex flex-col items-center"
                data-cursor="chart"
            >
                <div
                    className="section-label mb-4"
                    style={{ color: "#7B61FF" }}
                >
                    Diabetes + Stroke Breakdown
                </div>
                <ResponsiveContainer width="100%" height={280}>
                    <PieChart>
                        <Pie
                            data={strokeData}
                            dataKey="value"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            outerRadius={100}
                            innerRadius={50}
                            paddingAngle={3}
                        >
                            {strokeData.map((_, i) => (
                                <Cell
                                    key={i}
                                    fill={COLORS[i % COLORS.length]}
                                />
                            ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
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
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}

export function PanelSmoking({ smokingData }: { smokingData: any[] }) {
    return (
        <div className="glass-card-amber rounded-xl p-6" data-cursor="chart">
            <div className="section-label mb-4" style={{ color: "#F4A261" }}>
                Impact of Smoking & Alcohol on Heart Disease
            </div>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={smokingData}>
                    <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="rgba(255,255,255,0.04)"
                    />
                    <XAxis
                        dataKey="combo"
                        style={{ fontFamily: "DM Mono", fontSize: 10 }}
                        tick={{ fill: "#64748B" }}
                    />
                    <YAxis tick={{ fill: "#64748B" }} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar
                        dataKey="yes"
                        name="With HD"
                        fill="#E63946"
                        radius={[4, 4, 0, 0]}
                    />
                    <Bar
                        dataKey="no"
                        name="Without HD"
                        fill="#F4A261"
                        opacity={0.4}
                        radius={[4, 4, 0, 0]}
                    />
                </BarChart>
            </ResponsiveContainer>
            <div className="mt-6">
                {smokingData.map((d) => (
                    <div key={d.combo} className="mb-3">
                        <div className="flex justify-between mb-1">
                            <span
                                style={{
                                    fontFamily: "DM Mono",
                                    fontSize: "10px",
                                    color: "#64748B",
                                }}
                            >
                                {d.combo}
                            </span>
                            <span
                                style={{
                                    fontFamily: "DM Mono",
                                    fontSize: "10px",
                                    color: "#F4A261",
                                }}
                            >
                                {d.rate}%
                            </span>
                        </div>
                        <div
                            style={{
                                height: "4px",
                                background: "rgba(255,255,255,0.05)",
                                borderRadius: "2px",
                                overflow: "hidden",
                            }}
                        >
                            <div
                                className="risk-meter-fill"
                                style={{
                                    width: `${Math.min(d.rate * 3, 100)}%`,
                                    height: "100%",
                                    borderRadius: "2px",
                                }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export function PanelActivity({ activityData }: { activityData: any[] }) {
    return (
        <div className="glass-card-teal rounded-xl p-6" data-cursor="chart">
            <div className="section-label mb-4" style={{ color: "#2EC4B6" }}>
                Physical Activity vs Heart Disease
            </div>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={activityData}>
                    <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="rgba(255,255,255,0.04)"
                    />
                    <XAxis
                        dataKey="status"
                        style={{ fontFamily: "DM Mono", fontSize: 11 }}
                        tick={{ fill: "#64748B" }}
                    />
                    <YAxis tick={{ fill: "#64748B" }} />
                    <Tooltip content={<CustomTooltip />} />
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
            <div className="mt-4 grid grid-cols-2 gap-4">
                {activityData.map((d) => (
                    <div
                        key={d.status}
                        className="glass-card rounded-lg p-4 text-center"
                    >
                        <div
                            style={{
                                fontFamily: "Cormorant Garamond",
                                fontSize: "28px",
                                fontWeight: 700,
                                color:
                                    d.status === "Active"
                                        ? "#2EC4B6"
                                        : "#E63946",
                            }}
                        >
                            {d.rate}%
                        </div>
                        <div
                            style={{
                                fontFamily: "DM Mono",
                                fontSize: "10px",
                                color: "#64748B",
                            }}
                        >
                            {d.status}: HD Rate
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export function PanelGenHealth({ genHealthData }: { genHealthData: any[] }) {
    const GH_COLORS = ["#E63946", "#F4A261", "#F4A261", "#2EC4B6", "#2EC4B6"];
    return (
        <div className="glass-card-red rounded-xl p-6" data-cursor="chart">
            <div className="section-label mb-4">
                General Health Self-Rating vs Heart Disease
            </div>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={genHealthData}>
                    <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="rgba(255,255,255,0.04)"
                    />
                    <XAxis
                        dataKey="health"
                        style={{ fontFamily: "DM Mono", fontSize: 10 }}
                        tick={{ fill: "#64748B" }}
                    />
                    <YAxis
                        tickFormatter={(v) => v + "%"}
                        tick={{ fill: "#64748B" }}
                    />
                    <Tooltip
                        content={<CustomTooltip />}
                        formatter={(v: any) => [v + "%", "HD Rate"]}
                    />
                    <Bar dataKey="rate" name="HD Rate %" radius={[4, 4, 0, 0]}>
                        {genHealthData.map((_, i) => (
                            <Cell
                                key={i}
                                fill={GH_COLORS[i % GH_COLORS.length]}
                            />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
