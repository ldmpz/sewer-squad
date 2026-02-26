export default function HeroSection() {
    return (
        <section className="relative overflow-hidden pt-12 pb-20 lg:pt-24 lg:pb-32 bg-emergency-gradient">
            <div className="container mx-auto px-4 lg:px-10 flex flex-col lg:flex-row items-center gap-12">
                <div className="flex-1 space-y-8 z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold uppercase tracking-wider">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
                        </span>
                        Técnicos Disponibles en tu zona
                    </div>
                    <h1 className="text-5xl lg:text-7xl font-black text-white leading-[1.1] tracking-tight">
                        ¿Drenajes Tapados? <br />
                        <span className="text-primary">Solución Inmediata 24/7</span>
                    </h1>
                    <p className="text-xl text-slate-400 max-w-2xl leading-relaxed">
                        Servicio Premium de Destape y Mantenimiento Industrial y Residencial.
                        <span className="text-white font-semibold"> Llegamos en menos de 60 minutos</span> con equipo de alta tecnología.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <button className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-xl text-lg font-black flex items-center justify-center gap-3 transition-all shadow-[0_0_30px_rgba(0,127,255,0.4)]">
                            <span className="material-symbols-outlined">phone_forwarded</span>
                            LLAMAR AHORA
                        </button>
                        <button className="bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-xl text-lg font-black flex items-center justify-center gap-3 transition-all">
                            <span className="material-symbols-outlined">chat</span>
                            WHATSAPP
                        </button>
                    </div>
                    <div className="flex items-center gap-8 pt-4">
                        <div className="flex flex-col">
                            <span className="text-2xl font-bold text-white">5.0</span>
                            <div className="flex text-yellow-400">
                                <span className="material-symbols-outlined fill-1">star</span>
                                <span className="material-symbols-outlined fill-1">star</span>
                                <span className="material-symbols-outlined fill-1">star</span>
                                <span className="material-symbols-outlined fill-1">star</span>
                                <span className="material-symbols-outlined fill-1">star</span>
                            </div>
                            <span className="text-xs text-slate-500 mt-1 uppercase">Google Reviews</span>
                        </div>
                        <div className="h-12 w-px bg-slate-800"></div>
                        <div className="flex flex-col">
                            <span className="text-2xl font-bold text-white">+500</span>
                            <span className="text-sm text-slate-400">Servicios este mes</span>
                        </div>
                    </div>
                </div>
                <div className="flex-1 relative">
                    <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-700 aspect-square lg:aspect-video bg-slate-900 group">
                        <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent z-10"></div>
                        <div
                            className="w-full h-full bg-center bg-cover transform group-hover:scale-105 transition-transform duration-700"
                            title="Technical plumber working with specialized industrial drainage cleaning equipment"
                            style={{
                                backgroundImage:
                                    "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCRnZi2pMf8HHmYnlUpkrO7MVPPI0mdaAez8Q74ukL3SfkEZQg-vIbmXFtzLK9HcOqi2irpiHpztS1h-a-F0i6u-FE7CZxzBLSUKYHzVZZKqrja0tgDN6OwsA3AyJZfIQBHe-lL_9lSqelzThldeLPtjweys-lONjc4xHNII7nMu9EbpRn5atX6XSP592LlJP35AMhb7n8uD71DX-fTzHyaHzCAi3Ex0E8KOrWDEhwcK6myaA_FMb8gDfLjpbeLkrfzPPTfMs7FFnc')",
                            }}
                        ></div>
                        <div className="absolute bottom-6 left-6 z-20 flex items-center gap-4">
                            <div className="bg-primary p-3 rounded-lg text-white">
                                <span className="material-symbols-outlined text-3xl">verified_user</span>
                            </div>
                            <div>
                                <p className="text-white font-bold leading-none">Certificación ISO</p>
                                <p className="text-slate-400 text-xs mt-1 uppercase tracking-widest">Calidad Garantizada</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
