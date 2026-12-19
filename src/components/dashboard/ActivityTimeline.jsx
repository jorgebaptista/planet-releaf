"use client";
import { MapPin, CalendarCheck, Award } from "lucide-react";

const activities = [
    { date: "01/03/2025", text: "Missão concluída na Serra da Estrela (250 árvores).", icon: MapPin },
    { date: "20/02/2025", text: "Atingida a meta de 30 toneladas de CO₂ compensadas.", icon: CalendarCheck },
    { date: "10/02/2025", text: "Certificação de sustentabilidade de nível ouro obtida.", icon: Award },
];

export default function ActivityTimeline() {
    return (
        <section className="my-8">
            <h3 className="text-xl font-bold text-green-800 mb-4">Atividade recente</h3>
            <div className="space-y-4">
                {activities.map((act, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                        <div className="bg-green-600 text-white rounded-full p-2">
                            <act.icon size={20} />
                        </div>
                        <div>
                            <div className="text-gray-700">{act.text}</div>
                            <div className="text-xs text-gray-500">{act.date}</div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
