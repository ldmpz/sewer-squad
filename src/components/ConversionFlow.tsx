export default function ConversionFlow() {
    return (
        <section className="py-24 border-t border-slate-800 bg-slate-900/50">
            <div className="container mx-auto px-4 lg:px-10">
                <h3 className="text-3xl font-black text-white text-center mb-16">3 Pasos para tu Solución</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
                    <div className="hidden md:block absolute top-10 left-1/4 right-1/4 h-0.5 bg-slate-800 border-t border-dashed border-primary/30"></div>
                    <div className="flex flex-col items-center text-center space-y-4 relative z-10">
                        <div className="size-20 bg-accent-dark border-2 border-primary rounded-full flex items-center justify-center text-white text-3xl font-black shadow-[0_0_20px_rgba(0,127,255,0.2)]">
                            1
                        </div>
                        <h5 className="text-xl font-bold text-white">Llamada o WhatsApp</h5>
                        <p className="text-slate-400">Contáctanos y describe tu problema. Un técnico te dará un presupuesto inicial.</p>
                    </div>
                    <div className="flex flex-col items-center text-center space-y-4 relative z-10">
                        <div className="size-20 bg-accent-dark border-2 border-primary rounded-full flex items-center justify-center text-white text-3xl font-black shadow-[0_0_20px_rgba(0,127,255,0.2)]">
                            2
                        </div>
                        <h5 className="text-xl font-bold text-white">Diagnóstico Pro</h5>
                        <p className="text-slate-400">Llegamos en &lt;60 min y realizamos una inspección técnica con equipo especializado.</p>
                    </div>
                    <div className="flex flex-col items-center text-center space-y-4 relative z-10">
                        <div className="size-20 bg-primary border-2 border-primary rounded-full flex items-center justify-center text-white text-3xl font-black shadow-[0_0_20px_rgba(0,127,255,0.2)]">
                            3
                        </div>
                        <h5 className="text-xl font-bold text-white">Reparación Limpia</h5>
                        <p className="text-slate-400">Solucionamos el problema sin desastres y entregamos tu garantía por escrito.</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
