import Link from "next/link";
import SimpleNavBar from "@/components/layout/SimpleNavBar";
import MapClient from "@/components/MapClient";

export default function MapPage() {
    return (
        <div className="w-full h-screen flex flex-col">
            <SimpleNavBar />
            <div className="p-4 bg-white shadow flex flex-wrap items-center justify-between gap-2">
                <h1 className="text-2xl font-semibold text-green-700">Mapa de Portugal</h1>
                <Link href="/dashboard/map" className="text-green-700 hover:underline font-semibold">Simular uma missão →</Link>
            </div>
            <div className="flex-grow">
                <MapClient />
            </div>
        </div>
    );
}
