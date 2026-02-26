export default function TrustBar() {
    return (
        <div className="bg-slate-900 border-y border-slate-800 py-10">
            <div className="container mx-auto px-4 lg:px-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary">history</span>
                        <span className="text-slate-300 font-medium">Respuesta Inmediata</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary">gavel</span>
                        <span className="text-slate-300 font-medium">Garantía por Escrito</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary">badge</span>
                        <span className="text-slate-300 font-medium">Técnicos Certificados</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="material-symbols-outlined text-primary">payments</span>
                        <span className="text-slate-300 font-medium">Precios Justos</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
