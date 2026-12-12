"use client";
import { useState } from "react";
import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { forestTileUrl } from "./forestTiles.mjs";
import OpenStreetMapLayer from "./OpenStreetMapLayer";
import MapLegend from "./MapLegend";

export default function MapComponent() {
    const [showDeforestation, setShowDeforestation] = useState(true);
    const overlayUrl = forestTileUrl(process.env.NEXT_PUBLIC_GFW_API_KEY);
    const overlayVisible = overlayUrl && showDeforestation;

    return (
        <div className="relative">
            {overlayUrl && (
                <button
                    onClick={() => setShowDeforestation(prev => !prev)}
                    className="absolute top-2 right-2 z-[1000] bg-white py-1 px-3 text-sm rounded shadow"
                >
                    {showDeforestation ? "Ocultar" : "Mostrar"} desflorestação
                </button>
            )}

            <MapContainer
                center={[39.5, -8]}
                zoom={7}
                scrollWheelZoom
                className="w-full h-[600px] rounded-lg shadow-lg"
            >
                <OpenStreetMapLayer />

                {overlayVisible && (
                    <TileLayer
                        url={overlayUrl}
                        opacity={0.4}
                        attribution="© Global Forest Watch"
                    />
                )}
            </MapContainer>
            {overlayVisible && <MapLegend />}
        </div>
    );
}
