export default function Services() {
    return (
        <section className="py-24 bg-background-dark">
            <div className="container mx-auto px-4 lg:px-10">
                <div className="text-center mb-16 space-y-4">
                    <h2 className="text-primary font-bold uppercase tracking-widest text-sm">Servicios Premium</h2>
                    <h3 className="text-4xl lg:text-5xl font-black text-white">Soluciones Maestras</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="bg-accent-dark/50 border border-slate-800 p-8 rounded-2xl hover:border-primary/50 transition-colors group">
                        <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                            <span className="material-symbols-outlined text-3xl">water_damage</span>
                        </div>
                        <h4 className="text-xl font-bold text-white mb-3">Destape de Tuberías</h4>
                        <p className="text-slate-400 leading-relaxed mb-6">
                            Limpieza profunda con equipo hidrocinético de alta presión para eliminar obstrucciones severas.
                        </p>
                        <button className="text-primary font-bold flex items-center gap-2 group-hover:translate-x-2 transition-transform">
                            Saber más <span className="material-symbols-outlined">arrow_forward</span>
                        </button>
                    </div>
                    <div className="bg-accent-dark/50 border border-slate-800 p-8 rounded-2xl hover:border-primary/50 transition-colors group">
                        <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                            <span className="material-symbols-outlined text-3xl">bathroom</span>
                        </div>
                        <h4 className="text-xl font-bold text-white mb-3">WC y Lavabos</h4>
                        <p className="text-slate-400 leading-relaxed mb-6">
                            Desobstrucción rápida y limpia de muebles sanitarios sin dañar la porcelana o tuberías.
                        </p>
                        <button className="text-primary font-bold flex items-center gap-2 group-hover:translate-x-2 transition-transform">
                            Saber más <span className="material-symbols-outlined">arrow_forward</span>
                        </button>
                    </div>
                    <div className="bg-accent-dark/50 border border-slate-800 p-8 rounded-2xl hover:border-primary/50 transition-colors group">
                        <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                            <span className="material-symbols-outlined text-3xl">shower</span>
                        </div>
                        <h4 className="text-xl font-bold text-white mb-3">Regaderas y Coladeras</h4>
                        <p className="text-slate-400 leading-relaxed mb-6">
                            Eliminación de sarro, cabellos y sedimentos orgánicos que ralentizan el flujo del agua.
                        </p>
                        <button className="text-primary font-bold flex items-center gap-2 group-hover:translate-x-2 transition-transform">
                            Saber más <span className="material-symbols-outlined">arrow_forward</span>
                        </button>
                    </div>
                    <div className="bg-accent-dark/50 border border-slate-800 p-8 rounded-2xl hover:border-primary/50 transition-colors group">
                        <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                            <span className="material-symbols-outlined text-3xl">shield</span>
                        </div>
                        <h4 className="text-xl font-bold text-white mb-3">Mantenimiento Preventivo</h4>
                        <p className="text-slate-400 leading-relaxed mb-6">
                            Inspección con cámara y limpieza periódica para evitar emergencias costosas en el futuro.
                        </p>
                        <button className="text-primary font-bold flex items-center gap-2 group-hover:translate-x-2 transition-transform">
                            Saber más <span className="material-symbols-outlined">arrow_forward</span>
                        </button>
                    </div>
                    <div className="bg-accent-dark/50 border border-slate-800 p-8 rounded-2xl hover:border-primary/50 transition-colors group">
                        <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-all">
                            <span className="material-symbols-outlined text-3xl">apartment</span>
                        </div>
                        <h4 className="text-xl font-bold text-white mb-3">Servicio Industrial</h4>
                        <p className="text-slate-400 leading-relaxed mb-6">
                            Capacidad total para naves industriales, restaurantes, hoteles y plazas comerciales.
                        </p>
                        <button className="text-primary font-bold flex items-center gap-2 group-hover:translate-x-2 transition-transform">
                            Saber más <span className="material-symbols-outlined">arrow_forward</span>
                        </button>
                    </div>
                    <div className="bg-primary p-8 rounded-2xl flex flex-col justify-between items-start">
                        <div className="space-y-4">
                            <h4 className="text-2xl font-black text-white leading-tight">¿Tienes una emergencia real ahora mismo?</h4>
                            <p className="text-white/80">Despachamos una unidad inmediata a tu ubicación.</p>
                        </div>
                        <button className="w-full bg-white text-primary py-3 rounded-lg font-black mt-6">PRIORIDAD MÁXIMA</button>
                    </div>
                </div>
            </div>
        </section>
    );
}
