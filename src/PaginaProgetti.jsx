// File: src/PaginaProgetti.jsx

const mieiProgetti = [
  { 
    titolo: "Prenotazione Campi Sportivi ⚽", 
    descrizione: "Sistema di prenotazione campi sportivi con gestione degli utenti e visualizzazione in tempo reale.", 
    tecnologie: ["Angular", "Firebase", "Bootstrap"], 
    icon: "⚽"
  },
  { 
    titolo: "App Mobile Prenotazione", 
    descrizione: "Sviluppo di un'applicazione web per la prenotazione di campi sportivi, con funzionalità di gestione utenti e visualizzazione in tempo reale.", 
    tecnologie: ["Flutter", "Firebase", "Dart"], 
    icon: "📱"
  }
];

function PaginaProgetti() {
  return (
    // Padding laterale px-4 su mobile, px-6 su PC
    <div className="max-w-5xl mx-auto px-4 md:px-6 py-6">
      <h3 className="text-2xl md:text-3xl font-bold mb-8 md:mb-10 text-white border-b border-white/10 pb-4">
        💻 Portfolio Progetti
      </h3>
      
      {/* Griglia: 1 colonna su mobile, 2 su PC (md:grid-cols-2) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {mieiProgetti.map((progetto, indice) => (
          <div 
            key={indice} 
            // Padding ridotto su mobile (p-6) rispetto a PC (md:p-10)
            className="group relative bg-white/5 backdrop-blur-xl border border-white/10 p-6 md:p-10 rounded-3xl hover:border-blue-500/50 transition-all duration-500 overflow-hidden flex flex-col"
          >
            {/* Effetto luce interna (ridotto su mobile per performance) */}
            <div className="absolute -top-20 -right-20 w-32 md:w-40 h-32 md:h-40 bg-blue-500/10 rounded-full blur-3xl group-hover:bg-blue-500/20 transition-all"></div>
            
            <div className="text-3xl md:text-4xl mb-4 md:mb-6">{progetto.icon}</div>
            
            <h4 className="text-xl md:text-2xl font-bold text-white mb-3 md:mb-4 group-hover:text-blue-400 transition-colors leading-tight">
              {progetto.titolo}
            </h4>
            
            <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-6 md:mb-8 flex-grow">
              {progetto.descrizione}
            </p>
            
            {/* Tecnologie: etichette leggermente più compatte su mobile */}
            <div className="flex flex-wrap gap-2 mt-auto">
              {progetto.tecnologie.map((tech, i) => (
                <span 
                  key={i} 
                  className="bg-white/5 text-slate-300 text-[10px] md:text-xs py-1 px-3 md:py-1.5 md:px-4 rounded-lg border border-white/5"
                >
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