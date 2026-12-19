"use client";
import { MapContainer, Polygon, Marker, Tooltip } from "react-leaflet";
import OpenStreetMapLayer from "@/components/OpenStreetMapLayer";
import { useEffect, useEffectEvent, useState } from "react";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

const droneIcon = new L.Icon({
    iconUrl: '/images/drone-icon.svg',
    iconSize: [45, 45],
});

const droneLaunchCoords = [39.5, -8];

const zones = [
    {
        id: "zone-1",
        name: "Alentejo",
        location: "no Alentejo",
        coords: [
            [38.5, -8.5],
            [38.6, -8.5],
            [38.6, -8.4],
            [38.5, -8.4],
        ],
    },
    {
        id: "zone-2",
        name: "Serra da Estrela",
        location: "na Serra da Estrela",
        coords: [
            [40.3, -7.7],
            [40.4, -7.7],
            [40.4, -7.6],
            [40.3, -7.6],
        ],
    },
];

export default function MapWithZones({ onZoneSelected, droneTarget, onDroneAnimationEnd }) {
    const [selectedZone, setSelectedZone] = useState(null);
    const [dronePos, setDronePos] = useState(droneLaunchCoords);
    const finishFlight = useEffectEvent(() => onDroneAnimationEnd?.());

    useEffect(() => {
        if (!droneTarget) return;

        const steps = 100;
        let currentStep = 0;
        const latStep = (droneTarget[0] - droneLaunchCoords[0]) / steps;
        const lngStep = (droneTarget[1] - droneLaunchCoords[1]) / steps;

        const interval = setInterval(() => {
            currentStep++;
            setDronePos([
                droneLaunchCoords[0] + latStep * currentStep,
                droneLaunchCoords[1] + lngStep * currentStep,
            ]);

            if (currentStep >= steps) {
                clearInterval(interval);
                finishFlight();
            }
        }, 30);
        return () => clearInterval(interval);
    }, [droneTarget]);

    const handleZoneClick = (zone) => {
        if (droneTarget) return;
        setSelectedZone(zone);
        // Immediately trigger callback to show the impact panel (no drone animation yet)
        onZoneSelected?.(zone);
    };

    return (
        <div className="w-full h-[clamp(360px,65svh,600px)] rounded-xl shadow-lg overflow-hidden">
            <MapContainer center={[39.5, -8]} zoom={7} scrollWheelZoom={true} className="w-full h-full z-0">
                <OpenStreetMapLayer />
                {zones.map((zone) => (
                    <Polygon
                        key={zone.id}
                        pathOptions={{
                            color: selectedZone?.id === zone.id ? "#2e7d32" : "#4caf50",
                            fillOpacity: 0.5,
                        }}
                        positions={zone.coords}
                        eventHandlers={{
                            click: () => handleZoneClick(zone),
                        }}
                    >
                        {!droneTarget && (
                            <Tooltip permanent interactive direction="top" offset={[0, -6]} opacity={1}>
                                <button
                                    type="button"
                                    className="min-h-11 px-2 text-sm font-bold text-green-800 hover:underline cursor-pointer"
                                    onClick={() => handleZoneClick(zone)}
                                >
                                    {zone.name}
                                </button>
                            </Tooltip>
                        )}
                    </Polygon>
                ))}
                {droneTarget && <Marker position={dronePos} icon={droneIcon} alt="Drone em voo" />}
            </MapContainer>
        </div>
    );
}
