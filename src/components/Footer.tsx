export default function Footer() {
    return (
        <footer className="bg-background-dark pt-20 pb-10 border-t border-slate-800">
            <div className="container mx-auto px-4 lg:px-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-primary text-3xl">plumbing</span>
                            <span className="text-xl font-black text-white uppercase tracking-tighter">
                                Sewer <span className="text-primary">Squad</span>
                            </span>
                        </div>
                        <p className="text-slate-500">Líderes en soluciones hidráulicas industriales y residenciales 24/7.</p>
                        <div className="flex gap-4">
                            <a className="text-slate-500 hover:text-primary transition-colors" href="#">
                                <svg className="size-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"></path>
                                </svg>
                            </a>
                            <a className="text-slate-500 hover:text-primary transition-colors" href="#">
                                <svg className="size-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12.31 3.02c3.12 0 3.49.01 4.72.07 1.14.05 1.76.24 2.18.4a3.61 3.61 0 0 1 1.32.85c.37.38.62.77.85 1.32.16.42.35 1.04.4 2.18.06 1.23.07 1.6.07 4.72s-.01 3.49-.07 4.72c-.05 1.14-.24 1.76-.4 2.18-.23.55-.48.94-.85 1.32-.38.37-.77.62-1.32.85-.42.16-1.04.35-2.18.4-1.23.06-1.6.07-4.72.07s-3.49-.01-4.72-.07c-1.14-.05-1.76-.24-2.18-.4a3.61 3.61 0 0 1-1.32-.85c-.37-.38-.62-.77-.85-1.32-.16-.42-.35-1.04-.4-2.18-.06-1.23-.07-1.6-.07-4.72s.01-3.49.07-4.72c.05-1.14.24-1.76.4-2.18.23-.55.48-.94.85-1.32.38-.37.77-.62 1.32-.85.42-.16 1.04-.35 2.18-.4 1.23-.06 1.6-.07 4.72-.07m0-2.02c-3.17 0-3.57.01-4.82.07-1.24.06-2.09.25-2.84.54a5.61 5.61 0 0 0-2.03 1.32 5.61 5.61 0 0 0-1.32 2.03c-.29.74-.48 1.59-.54 2.84-.06 1.25-.07 1.65-.07 4.82s.01 3.57.07 4.82c.06 1.24.25 2.09.54 2.84a5.61 5.61 0 0 0 1.32 2.03 5.61 5.61 0 0 0 2.03 1.32c.74.29 1.59.48 2.84.54 1.25.06 1.65.07 4.82.07s3.57-.01 4.82-.07c1.24-.06 2.09-.25 2.84-.54a5.61 5.61 0 0 0 2.03-1.32 5.61 5.61 0 0 0 1.32-2.03c.29-.74.48-1.59.54-2.84.06-1.25.07-1.65.07-4.82s-.01-3.57-.07-4.82c-.06-1.24-.25-2.09-.54-2.84a5.61 5.61 0 0 0-1.32-2.03 5.61 5.61 0 0 0-2.03-1.32c-.74-.29-1.59-.48-2.84-.54-1.25-.06-1.65-.07-4.82-.07z"></path>
                                    <path d="M12 5.84a6.16 6.16 0 1 0 6.16 6.16A6.16 6.16 0 0 0 12 5.84zm0 10.16a4 4 0 1 1 4-4 4 4 0 0 1-4 4z"></path>
                                    <path d="M18.41 4.41a1.44 1.44 0 1 0 1.44 1.44 1.44 1.44 0 0 0-1.44-1.44z"></path>
                                </svg>
                            </a>
                        </div>
                    </div>
                    <div>
                        <h6 className="text-white font-bold mb-6">Servicios</h6>
                        <ul className="space-y-3 text-slate-500">
                            <li>
                                <a className="hover:text-primary transition-colors" href="#">
                                    Destape Residencial
                                </a>
                            </li>
                            <li>
                                <a className="hover:text-primary transition-colors" href="#">
                                    Plomería Industrial
                                </a>
                            </li>
                            <li>
                                <a className="hover:text-primary transition-colors" href="#">
                                    Limpieza de Trampas
                                </a>
                            </li>
                            <li>
                                <a className="hover:text-primary transition-colors" href="#">
                                    Desazolve
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h6 className="text-white font-bold mb-6">Cobertura</h6>
                        <ul className="space-y-3 text-slate-500">
                            <li>Ciudad de México</li>
                            <li>Estado de México</li>
                            <li>Monterrey</li>
                            <li>Guadalajara</li>
                            <li>Querétaro</li>
                        </ul>
                    </div>
                    <div>
                        <h6 className="text-white font-bold mb-6">Contacto Directo</h6>
                        <div className="space-y-4">
                            <div className="flex items-start gap-3 text-slate-500">
                                <span className="material-symbols-outlined text-primary">phone</span>
                                <div>
                                    <p className="text-white font-bold">800-756-6376</p>
                                    <p className="text-xs">Llamada sin costo</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 text-slate-500">
                                <span className="material-symbols-outlined text-primary">mail</span>
                                <p>ayuda@sewersquad.pro</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-600">
                    <p>© 2024 Sewer Squad Premium Services. Todos los derechos reservados.</p>
                    <div className="flex gap-6">
                        <a className="hover:text-primary" href="#">
                            Aviso de Privacidad
                        </a>
                        <a className="hover:text-primary" href="#">
                            Términos del Servicio
                        </a>
                    </div>
                </div>
            </div>
            <a
                className="fixed bottom-6 right-6 z-50 bg-emerald-500 text-white size-16 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform animate-bounce hover:animate-none"
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noreferrer"
            >
                <svg className="size-8" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.417-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.305 1.652zm6.599-3.835c1.544.917 3.327 1.399 5.143 1.4h.006c5.563 0 10.09-4.526 10.092-10.093 0-2.697-1.05-5.232-2.956-7.139-1.906-1.906-4.44-2.956-7.137-2.956-5.564 0-10.09 4.527-10.093 10.095-.001 1.816.48 3.595 1.393 5.139l-1.011 3.693 3.763-.987zm11.367-7.635c-.31-.155-1.837-.906-2.12-.91-.285-.003-.49.155-.7.46-.208.307-.807.91-1.008 1.14-.176.202-.343.235-.652.08-.31-.155-1.307-.481-2.49-1.536-.919-.82-1.54-1.832-1.72-2.14-.18-.306-.018-.472.137-.625.14-.139.31-.361.464-.541.155-.18.206-.307.31-.51.103-.206.052-.386-.026-.541-.077-.155-.7-1.686-.96-2.31-.252-.61-.51-.527-.7-.537l-.596-.007c-.205 0-.537.077-.82.386-.282.307-1.08 1.055-1.08 2.571s1.103 2.986 1.258 3.193c.155.206 2.17 3.313 5.258 4.646.734.316 1.308.505 1.755.648.738.234 1.41.201 1.94.122.592-.088 1.837-.751 2.096-1.478.258-.728.258-1.352.182-1.477-.077-.126-.283-.206-.593-.361z"></path>
                </svg>
            </a>
        </footer>
    );
}
