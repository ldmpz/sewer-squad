export default function ContactForm() {
    return (
        <section className="py-24 bg-emergency-gradient relative" id="contact">
            <div className="container mx-auto px-4 lg:px-10">
                <div className="max-w-5xl mx-auto bg-background-dark/80 backdrop-blur-md rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row border border-slate-700">
                    <div className="md:w-1/2 p-12 bg-primary/5">
                        <h3 className="text-3xl font-black text-white mb-6">Solicita un Técnico Ahora</h3>
                        <p className="text-slate-400 mb-8">
                            Completa el formulario para una cotización inmediata o despacho prioritario.
                        </p>
                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="bg-primary/20 p-2 rounded-lg text-primary">
                                    <span className="material-symbols-outlined">timer</span>
                                </div>
                                <span className="text-white font-medium">Llegada en 60 minutos o menos</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="bg-primary/20 p-2 rounded-lg text-primary">
                                    <span className="material-symbols-outlined">credit_card</span>
                                </div>
                                <span className="text-white font-medium">Aceptamos todas las tarjetas</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="bg-primary/20 p-2 rounded-lg text-primary">
                                    <span className="material-symbols-outlined">health_and_safety</span>
                                </div>
                                <span className="text-white font-medium">Seguro de daños a terceros</span>
                            </div>
                        </div>
                    </div>
                    <div className="md:w-1/2 p-12 bg-accent-dark/50">
                        <form className="space-y-4">
                            <div>
                                <label className="block text-slate-400 text-sm font-bold mb-2 uppercase tracking-wide">
                                    Nombre Completo
                                </label>
                                <input
                                    className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-all"
                                    placeholder="Juan Pérez"
                                    type="text"
                                />
                            </div>
                            <div>
                                <label className="block text-slate-400 text-sm font-bold mb-2 uppercase tracking-wide">
                                    Teléfono de Contacto
                                </label>
                                <input
                                    className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-all"
                                    placeholder="55 1234 5678"
                                    type="tel"
                                />
                            </div>
                            <div>
                                <label className="block text-slate-400 text-sm font-bold mb-2 uppercase tracking-wide">
                                    Tipo de Servicio
                                </label>
                                <select className="w-full bg-slate-900/50 border border-slate-700 rounded-lg px-4 py-3 text-white focus:border-primary outline-none transition-all">
                                    <option>Drenaje Tapado</option>
                                    <option>Mantenimiento Preventivo</option>
                                    <option>Inspección con Cámara</option>
                                    <option>Reparación de Fuga</option>
                                    <option>Otro</option>
                                </select>
                            </div>
                            <button
                                type="button"
                                className="w-full bg-primary hover:bg-primary/90 text-white font-black py-4 rounded-xl shadow-lg transition-all mt-6"
                            >
                                SOLICITAR AYUDA AHORA
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
