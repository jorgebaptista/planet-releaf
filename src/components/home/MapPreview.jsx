"use client";
import Link from "next/link";
import { MapContainer } from "react-leaflet";
import OpenStreetMapLayer from "@/components/OpenStreetMapLayer";
import "leaflet/dist/leaflet.css";

export default function MapPreview() {
    return (
        <section className="py-12 px-4 sm:px-8 bg-gradient-to-b from-green-50 to-white">
            <h2 className="text-3xl font-bold text-green-800 text-center mb-8">
                Mapa Interativo
            </h2>

            <div className="relative max-w-3xl mx-auto rounded-xl overflow-hidden shadow-xl">
                <div className="z-0">
                    <MapContainer
                        center={[39.5, -8]}
                        zoom={6.5}
                        scrollWheelZoom={false}
                        dragging={false}
                        doubleClickZoom={false}
                        zoomControl={false}
                        className="w-full h-[400px] z-0"
                    >
                        <OpenStreetMapLayer />
                    </MapContainer>
                </div>

                <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
                    <Link href="/map" className="pointer-events-auto bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-lg shadow-lg">
                        Explorar Mapa →
                    </Link>
                </div>
            </div>
        </section>
    );
}
