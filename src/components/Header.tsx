export default function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b border-slate-800 bg-background-dark/95 backdrop-blur-sm">
            <div className="container mx-auto px-4 lg:px-10 h-20 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-primary text-4xl">plumbing</span>
                    <span className="text-2xl font-black tracking-tighter text-white uppercase">
                        Sewer <span className="text-primary">Squad</span>
                    </span>
                </div>
                <div className="hidden md:flex items-center gap-6">
                    <div className="flex flex-col items-end">
                        <span className="text-[10px] uppercase tracking-widest text-primary font-bold animate-pulse">
                            Servicio de Emergencia 24/7
                        </span>
                        <a className="text-xl font-black text-white hover:text-primary transition-colors" href="tel:+1234567890">
                            800-PLOMERO
                        </a>
                    </div>
                    <button className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-lg font-bold flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(0,127,255,0.3)]">
                        <span className="material-symbols-outlined">phone_in_talk</span>
                        Llamar Ahora
                    </button>
                </div>
            </div>
        </header>
    );
}
