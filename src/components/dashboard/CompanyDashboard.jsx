"use client";
import { useSearchParams } from "next/navigation";
import { dashboardTotals, formatCost, initialTotals } from "./mission.mjs";
import { TrendingUp, Trees, AreaChart, Euro, Leaf, Award, Users, ArrowUpRight } from "lucide-react";
import CountUp from "react-countup";
import Confetti from "react-confetti";
import Link from "next/link";
import CO2OffsetChart from "@/components/dashboard/CO2OffsetChart";
import TreeSpeciesChart from "@/components/dashboard/TreeSpeciesChart";
import ActivityTimeline from "@/components/dashboard/ActivityTimeline";

export default function CompanyDashboard() {
    const searchParams = useSearchParams();
    const missionSuccess = searchParams.get("missionSuccess");

    const totals = dashboardTotals(missionSuccess);

    return (

        <div className="min-h-screen bg-gradient-to-b from-green-50 to-white p-4 sm:p-8 relative">
            {missionSuccess === "true" && <Confetti recycle={false} numberOfPieces={500} />}
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="flex flex-col gap-4 sm:flex-row sm:justify-between sm:items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-green-800">GreenCorp Ltd.</h1>
                        <p className="text-gray-600">Demonstração com dados fictícios</p>
                    </div>
                    <Link href="/dashboard/map" className="bg-green-700 hover:bg-green-800 text-white py-2 px-4 rounded shadow">
                        Simular uma missão →
                    </Link>
                </div>

                {/* Metrics Section */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    <MetricCard
                        icon={TrendingUp}
                        label="Compensação de CO₂"
                        suffix=" t"
                        value={totals.co2}
                        prevValue={initialTotals.co2}
                        decimals={1}
                    />
                    <MetricCard
                        icon={Trees}
                        label="Árvores Plantadas"
                        value={totals.trees}
                        prevValue={initialTotals.trees}
                    />
                    <MetricCard icon={AreaChart} label="Hectares Restaurados" value={`${totals.hectares} ha`} />
                    <MetricCard icon={Euro} label="Total Investido" value={formatCost(totals.cost)} />
                </div>

                {/* Additional Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                    <MetricCard icon={Leaf} label="Custo por Tonelada de CO₂" value={formatCost(Math.round(totals.cost / totals.co2))} />
                    <MetricCard icon={Award} label="Conclusão de Metas ESG" value="72%" />
                    <MetricCard icon={Users} label="Impacto na Comunidade" value="28 Empregos Apoiados" />
                </div>

                {/* Charts Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                    <div className="min-w-0 bg-white shadow rounded-lg p-4">
                        <h3 className="text-center text-green-800 font-semibold mb-4">
                            Compensação Mensal de CO₂ vs. Meta
                        </h3>
                        <CO2OffsetChart />
                    </div>

                    <div className="min-w-0 bg-white shadow rounded-lg p-4">
                        <h3 className="text-center text-green-800 font-semibold mb-4">
                            Espécies de Árvores Plantadas
                        </h3>
                        <TreeSpeciesChart />
                        {missionSuccess === "true" && (
                            <p className="mt-2 text-sm text-gray-600">As árvores da última missão ainda não têm espécie atribuída.</p>
                        )}
                    </div>
                </div>

                {/* Activity Timeline */}
                <div className="mt-8 bg-white shadow rounded-lg p-6">
                    <ActivityTimeline />
                </div>
            </div>
        </div>
    );
}

function MetricCard({ icon: Icon, label, value, prevValue = value, decimals = 0, suffix = "" }) {
    const isNumber = typeof value === "number";
    const increased = isNumber && value > prevValue;

    return (
        <div
            className={`bg-white rounded-lg shadow p-4 flex flex-col lg:flex-row lg:items-center gap-2 lg:gap-4 ${increased ? "motion-safe:animate-pulse motion-safe:[animation-iteration-count:1]" : ""
                }`}
        >
            <Icon className="text-green-600" size={28} />
            <div className="relative">
                <div className="flex items-center gap-1 text-lg sm:text-xl font-semibold text-green-800">
                    {isNumber ? (
                        <CountUp
                            start={prevValue}
                            end={value}
                            decimals={decimals}
                            duration={2}
                            separator=" "
                            decimal=","
                            suffix={suffix}
                        />

                    ) : (
                        value
                    )}
                    {increased && (
                        <ArrowUpRight size={18} className="text-green-500" />
                    )}
                </div>
                <div className="text-sm text-gray-500">{label}</div>
            </div>
        </div>
    );
}
