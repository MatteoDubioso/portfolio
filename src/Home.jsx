// File: src/Home.jsx
import { Link } from 'react-router-dom';

function Home() {
    return (
        <div className="flex flex-col items-center justify-center text-center min-h-[70vh] px-4">

            <img
                src="/me.jpeg" // PERCORSO CORRETTO: Rimosso "public/"
                alt="Avatar di Matteo"
                // CLASSI AGGIUNTE: aspect-square, object-cover, object-center
                className="w-40 h-40 rounded-full aspect-square object-cover object-center border-4 border-emerald-400 mb-6 shadow-lg shadow-emerald-400/20 bg-slate-800"
            />      <h2 className="text-5xl md:text-6xl font-extrabold mb-4">
                Ciao, sono <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">Matteo</span> 👋
            </h2>

            <div className="text-lg md:text-xl text-slate-300 max-w-3xl mb-10 leading-relaxed space-y-6 text-justify">
                <p>
                    Mi chiamo Matteo e sono un laureato in Ingegneria Informatica (L-8) con una votazione di 84/110, con quasi due anni di esperienza nel settore dello sviluppo software.
                </p>
                <p>
                    Nel corso della mia esperienza lavorativa ho avuto modo di ricoprire sia il ruolo di sviluppatore che quello di tester, acquisendo una visione a 360° del ciclo di vita del software. Questa doppia competenza mi ha permesso di sviluppare non solo capacità tecniche di sviluppo, ma anche una forte attenzione alla qualità, all'individuazione di bug e alla verifica funzionale delle applicazioni.
                </p>
                <p>
                    Tra le esperienze più significative, ho preso parte allo sviluppo di due progetti software in ambito sanitario a livello nazionale, contesti in cui la precisione, l'affidabilità e il rispetto dei requisiti rappresentano elementi critici. Queste esperienze mi hanno formato a lavorare in ambienti complessi, con standard elevati e in team strutturati.
                </p>
                <p>
                    Sono una persona motivata, precisa e sempre orientata alla crescita professionale. Sono convinto che le competenze maturate e la mia formazione tecnica possano rappresentare un contributo concreto per la vostra realtà aziendale.
                </p>
            </div>

            <Link to="/contatti" className="bg-emerald-500 hover:bg-emerald-600 text-slate-900 font-bold py-3 px-8 rounded-full text-lg transition-transform hover:scale-105 shadow-lg shadow-emerald-500/30">
                Scrivimi un messaggio
            </Link>
        </div>
    );
}

export default Home;