"use client";

export default function AboutSection({ id }) {
    return (
        <section
            id={id}
            className="bg-white py-16 px-4 sm:px-8 text-center text-green-900"
        >
            <div className="max-w-3xl mx-auto">
                <h2 className="text-3xl font-bold mb-4">Sobre o Planet ReLeaf</h2>
                <p className="mb-4 max-w-2xl mx-auto">
                    O Planet ReLeaf nasceu no hackathon TecStorm para explorar a reflorestação com drones em Portugal.
                </p>
                <p className="mb-4 max-w-2xl mx-auto">
                    Escolha uma zona no mapa, simule o voo de um drone e veja no painel da empresa
                    quantas árvores seriam plantadas e quanto CO₂ poderiam compensar.
                </p>
                <p className="max-w-2xl mx-auto">
                    Os dados são fictícios. A demonstração não realiza compras nem emite créditos de carbono.
                </p>
            </div>
        </section>
    );
}
