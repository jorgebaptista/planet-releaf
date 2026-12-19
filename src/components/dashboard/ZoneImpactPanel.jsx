"use client";
import { formatCost } from "./mission.mjs";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, TreePine, Leaf, TrendingUp, Euro, X } from "lucide-react";

// Use the browser's focus trap and return focus when the exit animation finishes.
function showDialog(dialog) {
    dialog.showModal();
    return () => dialog.close();
}

export default function ZoneImpactPanel({ visible, onClose, zoneData, onConfirm }) {
    return (
        <AnimatePresence>
            {visible && (
                <motion.dialog
                    ref={showDialog}
                    aria-labelledby="zone-name"
                    onCancel={onClose}
                    className="fixed inset-0 m-0 w-full max-w-none h-full max-h-none flex items-end justify-center bg-black/30 backdrop:bg-transparent md:items-center md:justify-end"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onClose}
                >
                    <motion.div
                        className="bg-white w-full md:w-[400px] max-h-[90dvh] overflow-y-auto rounded-t-xl md:rounded-xl p-6 shadow-lg relative"
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="absolute top-2 left-1/2 -translate-x-1/2 w-10 h-1.5 bg-gray-300 rounded-full" />

                        <button type="button" aria-label="Fechar" className="absolute top-3 right-2 p-3 text-green-800" onClick={onClose}>
                            <X size={20} />
                        </button>
                        <h2 id="zone-name" className="text-xl font-bold text-green-800 mb-4 pr-8">
                            🌿 Missão {zoneData.location}
                        </h2>

                        <div className="space-y-3 text-sm text-gray-700">
                            <StatRow icon={<TreePine />} label="Área a reflorestar" value={`${zoneData.hectares} ha`} />
                            <StatRow icon={<Leaf />} label="Árvores previstas" value={`${zoneData.trees} árvores`} />
                            <StatRow icon={<TrendingUp />} label="CO₂ compensado" value={`${zoneData.co2.toLocaleString("pt-PT")} t`} />
                            <StatRow icon={<Euro />} label="Custo estimado" value={formatCost(zoneData.cost)} />
                        </div>

                        <button
                            className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md flex items-center justify-center gap-2"
                            onClick={() => onConfirm(zoneData)}
                        >
                            <CheckCircle size={20} /> Lançar missão simulada
                        </button>
                    </motion.div>
                </motion.dialog>
            )}
        </AnimatePresence>
    );
}

function StatRow({ icon, label, value }) {
    return (
        <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-green-800 font-medium">
                {icon} <span>{label}</span>
            </div>
            <div className="font-semibold whitespace-nowrap">{value}</div>
        </div>
    );
}
