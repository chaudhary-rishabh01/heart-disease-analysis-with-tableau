"use client";
import { AGE_ORDER } from "@/lib/dataUtils";

interface FilterSidebarProps {
    filters: {
        sex: string[];
        ageCategory: string[];
        smoking: boolean | null;
        alcohol: boolean | null;
        diabetic: string[];
        physicalActivity: boolean | null;
        bmiCategory: string[];
    };
    onChange: (newFilters: any) => void;
    totalRecords: number;
    filteredCount: number;
}

const NeonToggle = ({
    checked,
    onChange,
    label,
    color = "#E63946",
}: {
    checked: boolean;
    onChange: (v: boolean) => void;
    label: string;
    color?: string;
}) => (
    <label className="flex items-center justify-between cursor-none group">
        <span
            style={{
                fontFamily: "DM Mono, monospace",
                fontSize: "12px",
                color: checked ? "#F1F5F9" : "#64748B",
                transition: "color 0.3s",
            }}
        >
            {label}
        </span>
        <div
            style={{
                position: "relative",
                width: "44px",
                height: "24px",
                flexShrink: 0,
            }}
        >
            <input
                type="checkbox"
                checked={checked}
                onChange={(e) => onChange(e.target.checked)}
                style={{ display: "none" }}
            />
            <div
                onClick={() => onChange(!checked)}
                style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "12px",
                    background: checked
                        ? `rgba(${color === "#E63946" ? "230,57,70" : "46,196,182"},0.2)`
                        : "rgba(255,255,255,0.06)",
                    border: `1px solid ${checked ? color + "80" : "rgba(255,255,255,0.1)"}`,
                    cursor: "none",
                    transition: "all 0.3s",
                    boxShadow: checked ? `0 0 12px ${color}40` : "none",
                }}
            />
            <div
                onClick={() => onChange(!checked)}
                style={{
                    position: "absolute",
                    top: "3px",
                    left: checked ? "23px" : "3px",
                    width: "16px",
                    height: "16px",
                    borderRadius: "50%",
                    background: checked ? color : "rgba(255,255,255,0.3)",
                    boxShadow: checked ? `0 0 8px ${color}` : "none",
                    cursor: "none",
                    transition: "all 0.3s cubic-bezier(0.25,0.46,0.45,0.94)",
                }}
            />
        </div>
    </label>
);

const MultiCheckbox = ({
    options,
    selected,
    onChange,
    color = "#E63946",
}: {
    options: string[];
    selected: string[];
    onChange: (v: string[]) => void;
    color?: string;
}) => (
    <div className="flex flex-col gap-2">
        {options.map((opt) => {
            const isSelected = selected.includes(opt);
            return (
                <label
                    key={opt}
                    className="flex items-center gap-3 cursor-none"
                >
                    <div
                        onClick={() =>
                            onChange(
                                isSelected
                                    ? selected.filter((s) => s !== opt)
                                    : [...selected, opt],
                            )
                        }
                        style={{
                            width: "16px",
                            height: "16px",
                            borderRadius: "3px",
                            border: `1px solid ${isSelected ? color : "rgba(255,255,255,0.15)"}`,
                            background: isSelected
                                ? `${color}25`
                                : "transparent",
                            cursor: "none",
                            transition: "all 0.2s",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                        }}
                    >
                        {isSelected && (
                            <span
                                style={{
                                    color,
                                    fontSize: "10px",
                                    lineHeight: 1,
                                }}
                            >
                                ✓
                            </span>
                        )}
                    </div>
                    <span
                        style={{
                            fontFamily: "DM Mono, monospace",
                            fontSize: "11px",
                            color: isSelected ? "#F1F5F9" : "#64748B",
                            cursor: "none",
                            transition: "color 0.2s",
                        }}
                    >
                        {opt}
                    </span>
                </label>
            );
        })}
    </div>
);

export default function FilterSidebar({
    filters,
    onChange,
    totalRecords,
    filteredCount,
}: FilterSidebarProps) {
    const filterRate = Math.round((filteredCount / totalRecords) * 100);
    const update = (key: string, value: any) =>
        onChange({ ...filters, [key]: value });

    return (
        <aside
            className="glass-card rounded-xl p-6 sticky top-24 h-fit"
            style={{ maxHeight: "calc(100vh - 120px)", overflowY: "auto" }}
        >
            <div className="flex items-center justify-between mb-6">
                <div>
                    <div
                        style={{
                            fontFamily: "Bebas Neue, sans-serif",
                            fontSize: "18px",
                            letterSpacing: "0.15em",
                            color: "#F1F5F9",
                        }}
                    >
                        FILTER DATA
                    </div>
                    <div
                        style={{
                            fontFamily: "DM Mono, monospace",
                            fontSize: "10px",
                            color: "#64748B",
                        }}
                    >
                        {filteredCount.toLocaleString()} /{" "}
                        {totalRecords.toLocaleString()} records ({filterRate}%)
                    </div>
                </div>
                <button
                    onClick={() =>
                        onChange({
                            sex: [],
                            ageCategory: [],
                            smoking: null,
                            alcohol: null,
                            diabetic: [],
                            physicalActivity: null,
                            bmiCategory: [],
                        })
                    }
                    style={{
                        fontFamily: "DM Mono, monospace",
                        fontSize: "10px",
                        color: "#E63946",
                        background: "rgba(230,57,70,0.1)",
                        border: "1px solid rgba(230,57,70,0.3)",
                        borderRadius: "4px",
                        padding: "4px 10px",
                        cursor: "none",
                    }}
                >
                    Reset
                </button>
            </div>

            <div
                style={{
                    height: "3px",
                    background: "rgba(255,255,255,0.05)",
                    borderRadius: "2px",
                    marginBottom: "24px",
                    overflow: "hidden",
                }}
            >
                <div
                    style={{
                        width: `${filterRate}%`,
                        height: "100%",
                        background: "linear-gradient(90deg, #E63946, #7B61FF)",
                        borderRadius: "2px",
                        transition: "width 0.5s",
                    }}
                />
            </div>

            <div className="space-y-6">
                <div>
                    <div className="section-label mb-3">Sex</div>
                    <MultiCheckbox
                        options={["Male", "Female"]}
                        selected={filters.sex}
                        onChange={(v) => update("sex", v)}
                    />
                </div>
                <div>
                    <div className="section-label mb-3">Age Group</div>
                    <MultiCheckbox
                        options={[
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
                        ]}
                        selected={filters.ageCategory}
                        onChange={(v) => update("ageCategory", v)}
                    />
                </div>
                <div>
                    <div className="section-label mb-3">Lifestyle Factors</div>
                    <div className="space-y-3">
                        <NeonToggle
                            label="Smoker"
                            checked={filters.smoking === true}
                            onChange={(v) => update("smoking", v ? true : null)}
                        />
                        <NeonToggle
                            label="Alcohol Drinker"
                            checked={filters.alcohol === true}
                            onChange={(v) => update("alcohol", v ? true : null)}
                            color="#F4A261"
                        />
                        <NeonToggle
                            label="Physically Active"
                            checked={filters.physicalActivity === true}
                            onChange={(v) =>
                                update("physicalActivity", v ? true : null)
                            }
                            color="#2EC4B6"
                        />
                    </div>
                </div>
                <div>
                    <div className="section-label mb-3">Diabetic Status</div>
                    <MultiCheckbox
                        options={["Yes", "No", "Borderline", "Pregnancy"]}
                        selected={filters.diabetic}
                        onChange={(v) => update("diabetic", v)}
                        color="#7B61FF"
                    />
                </div>
                <div>
                    <div className="section-label mb-3">BMI Category</div>
                    <MultiCheckbox
                        options={[
                            "Underweight",
                            "Normal",
                            "Overweight",
                            "Obese",
                        ]}
                        selected={filters.bmiCategory}
                        onChange={(v) => update("bmiCategory", v)}
                        color="#F4A261"
                    />
                    <div
                        style={{
                            fontFamily: "DM Mono, monospace",
                            fontSize: "9px",
                            color: "#475569",
                            marginTop: "8px",
                            lineHeight: 1.6,
                        }}
                    >
                        Underweight: BMI &lt; 18.5
                        <br />
                        Normal: 18.5–25 · Overweight: 25–30
                        <br />
                        Obese: BMI ≥ 30
                    </div>
                </div>
            </div>
        </aside>
    );
}
