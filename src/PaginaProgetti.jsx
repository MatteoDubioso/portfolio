// File: src/PaginaProgetti.jsx

const mieiProgetti = [
  { 
    titolo: "Registro di Classe 📖", 
    descrizione: "Sistema di gestione studenti avanzato con persistenza dati e feedback visivi dinamici.", 
    tecnologie: ["React", "Local Storage", "Tailwind"], 
    icon: "📚"
  },
  { 
    titolo: "Meteo in Diretta 🌤️", 
    descrizione: "Dashboard meteorologica real-time integrata con OpenWeather API per monitoraggio dati atmosferici.", 
    tecnologie: ["React", "API Fetch", "useEffect"], 
    icon: "⛈️"
  }
];

function PaginaProgetti() {
  return (
    <div className="max-w-5xl mx-auto px-6">
      <h3 className="text-3xl font-bold mb-10 text-white border-b border-white/10 pb-4">💻 Portfolio Progetti</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {mieiProgetti.map((progetto, indice) => (
          <div key={indice} className="group relative bg-white/5 backdrop-blur-xl border border-white/10 p-10 rounded-3xl hover:border-blue-500/50 transition-all duration-500 overflow-hidden">
            {/* Effetto luce interna al passaggio del mouse */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-all"></div>
            
            <div className="text-4xl mb-6">{progetto.icon}</div>
            <h4 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">{progetto.titolo}</h4>
            <p className="text-slate-400 leading-relaxed mb-8">{progetto.descrizione}</p>
            
            <div className="flex flex-wrap gap-2 mt-auto">
              {progetto.tecnologie.map((tech, i) => (
                <span key={i} className="bg-white/5 text-slate-300 text-xs py-1.5 px-3 rounded-lg border border-white/5">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PaginaProgetti;