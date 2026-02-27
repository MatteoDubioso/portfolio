import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './Home'; 
import PaginaEsperienze from './PaginaEsperienze';
import PaginaProgetti from './PaginaProgetti';
import PaginaContatti from './PaginaContatti';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-950 text-slate-200 font-sans flex flex-col relative overflow-hidden">
        
        {/* --- LUCI DI SFONDO --- */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald-500/20 rounded-full blur-[120px] pointer-events-none z-0"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] pointer-events-none z-0"></div>

        {/* NAVBAR */}
        <nav className="w-full bg-slate-950/50 backdrop-blur-md border-b border-white/5 sticky top-0 z-50">
          <div className="flex justify-between items-center p-6 max-w-5xl mx-auto">
            <Link to="/">
              <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500 tracking-wider">
                Matteo<span className="text-slate-100">.dev</span>
              </h1>
            </Link>
            <ul className="flex gap-6 text-sm font-semibold text-slate-400">
              <li><Link to="/" className="hover:text-emerald-400 transition-colors">Chi sono</Link></li>
              <li><Link to="/esperienze" className="hover:text-emerald-400 transition-colors">Esperienze</Link></li>
              <li><Link to="/progetti" className="hover:text-emerald-400 transition-colors">Progetti</Link></li>
              <li><Link to="/contatti" className="hover:text-emerald-400 transition-colors">Contatti</Link></li>
            </ul>
          </div>
        </nav>

        {/* CONTENUTO PAGINE */}
        <main className="flex-grow pt-12 pb-20 z-10 relative">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/esperienze" element={<PaginaEsperienze />} />
            <Route path="/progetti" element={<PaginaProgetti />} />
            <Route path="/contatti" element={<PaginaContatti />} />
          </Routes>
        </main>

        {/* --- FOOTER AGGIORNATO CON I CONTATTI --- */}
        <footer className="z-10 relative py-10 border-t border-white/5 bg-slate-950/50 backdrop-blur-md">
          <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
            
            {/* Copyright e Info */}
            <div className="text-center md:text-left">
              <p className="text-slate-200 font-bold">Matteo</p>
              <p className="text-slate-500 text-sm">Software Engineer & QA Tester</p>
            </div>

            {/* Link Social Rapidi */}
            <div className="flex gap-6">
              <a href="www.linkedin.com/in/matteo-dubioso-055725211" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-2">
                <span className="text-lg">💼</span> LinkedIn
              </a>
              <a href="https://github.com/MatteoDubioso" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-2">
                <span className="text-lg">🐙</span> GitHub
              </a>
              <a href="mailto:matteo.dubioso02@gmail.com" className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-2">
                <span className="text-lg">✉️</span> Email
              </a>
            </div>

            <div className="text-slate-600 text-xs">
              © {new Date().getFullYear()} — Made with React
            </div>
          </div>
        </footer>

      </div>
    </BrowserRouter>
  );
}

export default App;