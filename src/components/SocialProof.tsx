export default function SocialProof() {
    return (
        <section className="py-24">
            <div className="container mx-auto px-4 lg:px-10">
                <div className="flex flex-col lg:flex-row gap-16 items-center">
                    <div className="lg:w-1/3">
                        <h3 className="text-4xl font-black text-white mb-6">Confianza Ganada en cada Servicio</h3>
                        <p className="text-slate-400 mb-8">
                            Nuestra reputación se basa en la rapidez, limpieza y honestidad. No cobramos si no solucionamos.
                        </p>
                        <div className="bg-primary/10 p-6 rounded-xl border border-primary/20 inline-block">
                            <span className="text-primary text-4xl font-black">+15,000</span>
                            <p className="text-white font-bold uppercase tracking-widest text-xs mt-2">Hogares Atendidos</p>
                        </div>
                    </div>
                    <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-accent-dark p-6 rounded-xl border border-slate-800">
                            <div className="flex text-yellow-400 mb-4">
                                <span className="material-symbols-outlined fill-1">star</span>
                                <span className="material-symbols-outlined fill-1">star</span>
                                <span className="material-symbols-outlined fill-1">star</span>
                                <span className="material-symbols-outlined fill-1">star</span>
                                <span className="material-symbols-outlined fill-1">star</span>
                            </div>
                            <p className="text-slate-300 italic mb-4">
                                "Tenía el fregadero tapado desde hace días. Vinieron en 40 min y lo arreglaron en un segundo. Super
                                profesionales."
                            </p>
                            <p className="text-white font-bold">— Roberto Méndez</p>
                        </div>
                        <div className="bg-accent-dark p-6 rounded-xl border border-slate-800">
                            <div className="flex text-yellow-400 mb-4">
                                <span className="material-symbols-outlined fill-1">star</span>
                                <span className="material-symbols-outlined fill-1">star</span>
                                <span className="material-symbols-outlined fill-1">star</span>
                                <span className="material-symbols-outlined fill-1">star</span>
                                <span className="material-symbols-outlined fill-1">star</span>
                            </div>
                            <p className="text-slate-300 italic mb-4">
                                "El mejor servicio técnico que he contratado. Limpios, educados y sobre todo rápidos. Recomendados 100%."
                            </p>
                            <p className="text-white font-bold">— Elena García</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
