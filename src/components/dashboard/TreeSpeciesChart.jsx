"use client";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend, Cell } from 'recharts';

const data = [
    { species: 'Sobreiro', planted: 1200, area: 'Alentejo', color: '#4caf50' },
    { species: 'Pinheiro', planted: 800, area: 'Serra da Estrela', color: '#2e7d32' },
    { species: 'Carvalho', planted: 450, area: 'Trás-os-Montes', color: '#81c784' },
];

export default function TreeSpeciesChart() {
    return (
        <ResponsiveContainer width="100%" height={250}>
            <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="species" tick={{ fontSize: 12 }} />
                <YAxis width={42} />
                <Tooltip
                    cursor={{ fill: 'rgba(200, 230, 201, 0.3)' }}
                    content={<CustomTooltip />}
                />
                <Legend content={renderLegend} />

                <Bar dataKey="planted" name="Árvores Plantadas">
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                </Bar>
            </BarChart>
        </ResponsiveContainer>
    );
}

const renderLegend = () => {
    return (
        <ul className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-sm text-gray-800 mt-2">
            {data.map(({ species, color }) => (
                <li key={species} className="flex items-center gap-1">
                    <span className="w-3 h-3 rounded-sm" style={{ backgroundColor: color }} /> {species}
                </li>
            ))}
        </ul>
    );
};

function CustomTooltip({ active, payload, label }) {
    if (active && payload && payload.length) {
        const data = payload[0].payload;
        return (
            <div className="bg-white border rounded-lg shadow p-3 text-sm text-gray-800">
                <p className="font-semibold text-green-800 mb-1">{label}</p>
                <p><strong>Árvores Plantadas:</strong> {data.planted}</p>
                <p><strong>Localização:</strong> {data.area}</p>
            </div>
        );
    }
    return null;
}
