import Link from "next/link";
import MapClientWrapper from "@/components/dashboard/MapClientWrapper";

export default function MapPage() {
    return (
        <div className="p-6 max-w-6xl mx-auto">
            <Link href="/dashboard" className="inline-block mb-3 text-green-700 hover:underline font-semibold">← Painel da empresa</Link>
            <h1 className="text-3xl font-bold text-green-800 mb-4">Escolha uma zona para reflorestar</h1>
            <MapClientWrapper />
        </div>
    );
}
