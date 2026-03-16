import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import PaginaEsperienze from './PaginaEsperienze';
import PaginaProgetti from './PaginaProgetti';
import PaginaContatti from './PaginaContatti';

function App() {
  return (
    <BrowserRouter>
      {/* 1. Usiamo min-h-[100dvh] per gestire correttamente la barra degli indirizzi mobile.
        2. Rimosso overflow-x-hidden (ora deve essere gestito solo in index.css).
        3. Aggiunto w-full per garantire che occupi sempre il 100% dello schermo.
      */}
      <div className="w-full min-h-[100dvh] bg-slate-950 text-slate-200 font-sans flex flex-col relative">

        {/* --- LUCI DI SFONDO ISOLATE (Zero doppio scroll!) --- */}
        <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
          <div className="absolute top-[-5%] left-[-10%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-emerald-500/10 rounded-full blur-[60px] md:blur-[120px] transform-gpu"></div>
          <div className="absolute bottom-[-5%] right-[-10%] w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-blue-600/10 rounded-full blur-[60px] md:blur-[120px] transform-gpu"></div>
        </div>
        {/* NAVBAR ADATTABILE */}
        <nav className="w-full bg-slate-950/80 backdrop-blur-xl border-b border-white/5 sticky top-0 z-50">
          <div className="flex flex-col md:flex-row justify-between items-center p-4 md:p-6 max-w-5xl mx-auto gap-4">
            <Link to="/" className="hover:opacity-80 transition-opacity">
              <h1 className="text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500 tracking-wider">
                Matteo<span className="text-slate-100">.dev</span>
              </h1>
            </Link>

            {/* Navigazione: flex-wrap permette ai link di andare a capo se lo schermo è minuscolo (es. vecchi iPhone) */}
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 md:gap-8 text-[11px] sm:text-xs md:text-sm font-bold uppercase tracking-widest text-slate-400">
              <li><Link to="/" className="hover:text-emerald-400 transition-colors">Chi sono</Link></li>
              <li><Link to="/esperienze" className="hover:text-emerald-400 transition-colors">Esperienze</Link></li>
              <li><Link to="/progetti" className="hover:text-emerald-400 transition-colors">Progetti</Link></li>
              <li><Link to="/contatti" className="hover:text-emerald-400 transition-colors">Contatti</Link></li>
            </ul>
          </div>
        </nav>

        {/* CONTENUTO PAGINE (Padding variabile) */}
        <main className="flex-grow pt-6 md:pt-12 pb-16 md:pb-20 z-10 relative">
          <div className="max-w-5xl mx-auto">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/esperienze" element={<PaginaEsperienze />} />
              <Route path="/progetti" element={<PaginaProgetti />} />
              <Route path="/contatti" element={<PaginaContatti />} />
            </Routes>
          </div>
        </main>

        {/* --- FOOTER ADATTABILE --- */}
        <footer className="z-10 relative py-8 md:py-10 border-t border-white/5 bg-slate-950/80 backdrop-blur-md">
          <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">

            {/* Copyright e Info */}
            <div className="text-center md:text-left order-2 md:order-1">
              <p className="text-slate-200 font-bold text-base">Matteo</p>
              <p className="text-slate-500 text-xs md:text-sm uppercase tracking-tighter">Software Engineer & QA Tester</p>
            </div>

            {/* Link Social Rapidi (Icone più grandi su mobile per il tocco) */}
            <div className="flex flex-wrap justify-center gap-6 order-1 md:order-2">
              <a href="https://www.linkedin.com/in/matteo-dubioso-055725211" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-2 text-sm md:text-base">
                <span className="text-xl">💼</span> LinkedIn
              </a>
              <a href="https://github.com/MatteoDubioso" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-2 text-sm md:text-base">
                <span className="text-xl">🐙</span> GitHub
              </a>
              <a href="mailto:matteo.dubioso02@gmail.com" className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-2 text-sm md:text-base">
                <span className="text-xl">✉️</span> Email
              </a>
            </div>

            <div className="text-slate-600 text-[10px] md:text-xs order-3">
              © {new Date().getFullYear()} — Made with React
            </div>
          </div>
        </footer>

      </div>
    </BrowserRouter>
  );
}

export default App;