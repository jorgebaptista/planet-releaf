"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";
import ZoneImpactPanel from "@/components/dashboard/ZoneImpactPanel";
import { missionImpact } from "./mission.mjs";

const resultDuration = 2300;
const MapWithZones = dynamic(() => import("./MapWithZones"), {
    ssr: false,
    loading: () => <p role="status">A carregar as zonas de plantação…</p>,
});

export default function MapClientWrapper() {
    const [selectedZone, setSelectedZone] = useState(null);
    const [showPanel, setShowPanel] = useState(false);
    const [droneTarget, setDroneTarget] = useState(null);
    const [missionComplete, setMissionComplete] = useState(false);
    const router = useRouter();

    // When a zone is clicked on the map, show the impact panel.
    const handleZoneSelected = (zone) => {
        setSelectedZone({ ...zone, ...missionImpact });
        setShowPanel(true);
    };

    // When the user confirms in the panel, start the drone animation.
    const handleConfirm = (zone) => {
        // Compute the center of the zone
        const zoneCenter = [
            zone.coords.reduce((acc, c) => acc + c[0], 0) / zone.coords.length,
            zone.coords.reduce((acc, c) => acc + c[1], 0) / zone.coords.length,
        ];
        // Set the drone target; this triggers the animation in MapWithZones
        setDroneTarget(current => current ?? zoneCenter);
        setShowPanel(false);
    };

    // Keep the result visible briefly before returning to the dashboard.
    const handleDroneAnimationEnd = () => {
        toast.success(`🎉 Missão concluída ${selectedZone.location}!`, {
            duration: resultDuration,
            position: "top-center",
            style: {
                background: "#4caf50",
                color: "#fff",
                fontWeight: "bold",
            },
        });
        setMissionComplete(true);
    };

    useEffect(() => {
        if (!missionComplete) return;
        const redirect = setTimeout(() => {
            router.replace("/dashboard?missionSuccess=true");
        }, resultDuration);
        return () => clearTimeout(redirect);
    }, [missionComplete, router]);

    return (
        <>
            <MapWithZones onZoneSelected={handleZoneSelected} droneTarget={droneTarget} onDroneAnimationEnd={handleDroneAnimationEnd} />
            <ZoneImpactPanel
                visible={showPanel}
                onClose={() => setShowPanel(false)}
                zoneData={selectedZone}
                onConfirm={handleConfirm}
            />
            <Toaster />
        </>
    );
}
