// File: src/Home.jsx
import { Link } from 'react-router-dom';

function Home() {
    return (
        <div className="flex flex-col items-center justify-center text-center min-h-[80vh] px-4 py-10 md:py-20">

            {/* Avatar: ridimensionato per mobile (w-32) e PC (md:w-40) */}
            <div className="relative mb-8">
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-blue-500 rounded-full blur opacity-30"></div>
                <img
                    src="/me.jpeg"
                    alt="Avatar di Matteo"
                    className="relative w-32 h-32 md:w-40 md:h-40 rounded-full aspect-square object-cover object-center border-4 border-emerald-400 shadow-lg shadow-emerald-400/20 bg-slate-800"
                />
            </div>

            {/* Titolo: text-3xl su mobile per evitare che vada a capo in modo strano */}
            <h2 className="text-3xl md:text-6xl font-extrabold mb-6 leading-tight">
                Ciao, sono <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Matteo</span> 👋
            </h2>

            {/* Pannello Bio: p-6 su mobile, md:p-10 su PC. 
                Rimosso text-justify su mobile (meglio centrato o a sinistra) per evitare spazi vuoti tra le parole */}
            <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-6 md:p-10 rounded-2xl md:rounded-3xl text-sm md:text-lg text-slate-300 max-w-3xl mb-12 leading-relaxed space-y-6 text-left md:text-justify">
                <p>
                    Mi chiamo <strong className="text-white">Matteo</strong> e sono un laureato in Ingegneria Informatica (L-8) con una votazione di 84/110, con quasi due anni di esperienza nel settore dello sviluppo software.
                </p>
                <p>
                    Nel corso della mia esperienza lavorativa ho avuto modo di ricoprire sia il ruolo di sviluppatore che quello di tester, acquisendo una visione a 360° del ciclo di vita del software. Questa doppia competenza mi ha permesso di sviluppare non solo capacità tecniche di sviluppo, ma anche una forte attenzione alla qualità, all'individuazione di bug e alla verifica funzionale delle applicazioni.
                </p>
                <p>
                    Tra le esperienze più significative, ho preso parte allo sviluppo di due progetti software in ambito sanitario a livello nazionale, contesti in cui la precisione, l'affidabilità e il rispetto dei requisiti rappresentano elementi critici.
                </p>
                <p>
                    Sono una persona motivata, precisa e sempre orientata alla crescita professionale.
                </p>
            </div>

            {/* Bottone: w-full su mobile per essere più facile da cliccare */}
            <Link to="/contatti" className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold py-4 px-10 rounded-full text-lg transition-all active:scale-95 md:hover:scale-105 shadow-lg shadow-emerald-500/30">
                Scrivimi un messaggio
            </Link>
        </div>
    );
}

export default Home;