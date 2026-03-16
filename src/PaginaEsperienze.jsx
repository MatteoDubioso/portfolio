// File: src/PaginaEsperienze.jsx

const mieEsperienze = [
  { 
    ruolo: "Sviluppatore Software (Telemedicina)", 
    azienda: "Axcent Company", 
    periodo: "Gennaio 2026 - Presente", 
    descrizione: "Sviluppo di un modulo di comunicazione in Java per l'interfacciamento e il monitoraggio in tempo reale di dispositivi per infusione tramite il concentratore Agilia Link+.",
    dettagli: [
      "Integrazione protocollo Agilia Serial Export (Livelli Fisico, Data Link, Sessione e Applicazione).",
      "Sviluppo driver con parsing dinamico e implementazione algoritmi CRC8/CRC16.",
      "Gestione comunicazione socket TCP/IP (Half-Duplex) per sistemi real-time critici."
    ],
    tecnologie: ["Java", "Socket TCP/IP", "RS232", "Wireshark", "Unit Testing"]
  },
  { 
    ruolo: "QA Tester Frontend (Automazione)", 
    azienda: "Axcent Company", 
    periodo: "Maggio 2025 - Dicembre 2025", 
    descrizione: "Sviluppo e manutenzione di test end-to-end (E2E) e di integrazione per applicazioni web moderne in ambienti Agile/Scrum.",
    dettagli: [
      "Scrittura di test con Cypress (comandi custom, fixtures, stubbing, mocking).",
      "Integrazione dei test nel CI/CD (GitHub Actions, Jenkins).",
      "Tracciamento bug su Jira con approccio shift-left testing."
    ],
    tecnologie: ["Cypress", "CI/CD", "Jira", "HTML/JS", "Agile/Scrum"]
  },
  { 
    ruolo: "Sviluppatore Full Stack Java/Spring", 
    azienda: "Axcent Company", 
    periodo: "Novembre 2024 - Maggio 2025", 
    descrizione: "Sviluppo e manutenzione di un sistema enterprise di telemedicina per l'Anatomia Patologica.",
    dettagli: [
      "Sviluppo backend scalabile con REST API, WebSocket e sicurezza JWT.",
      "Deployment con pipeline CI/CD e integrazione servizi cloud."
    ],
    tecnologie: ["Java", "Spring Boot", "REST API", "WebSocket", "JWT"]
  },
  { ruolo: "Addetto ai Sistemi Informativi", azienda: "L.E.SVI.L", periodo: "2024", descrizione: "Gestione infrastruttura IT." },
  { ruolo: "Tutor Corso GOL", azienda: "Cyber Security & Formazione", periodo: "2024", descrizione: "Tutoraggio informatico regionale." },
  { ruolo: "Addetto alle vendite", azienda: "Skechers USA Italia", periodo: "2021 - 2024", descrizione: "Problem solving e vendita." }
];

function PaginaEsperienze() {
  return (
    // Ridotto il padding laterale su mobile (px-4)
    <div className="max-w-4xl mx-auto px-4 md:px-6 py-6">
      <h3 className="text-2xl md:text-3xl font-bold mb-8 md:mb-10 text-white border-b border-white/10 pb-4">
        💼 Esperienze Professionali
      </h3>
      
      <div className="flex flex-col gap-6 md:gap-8">
        {mieEsperienze.map((esp, indice) => (
          <div 
            key={indice} 
            // Padding ridotto su mobile (p-6) rispetto a PC (md:p-8)
            className="group bg-white/5 backdrop-blur-md border border-white/10 p-6 md:p-8 rounded-3xl hover:bg-white/10 hover:border-emerald-500/50 transition-all duration-500 shadow-xl"
          >
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4 gap-4 md:gap-0">
              <div>
                {/* Font ridimensionato per non rompere il layout su schermi piccoli */}
                <h4 className="text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-400 leading-tight">
                  {esp.ruolo}
                </h4>
                <h5 className="text-base md:text-lg text-slate-300 font-semibold mt-1">
                  🏢 {esp.azienda}
                </h5>
              </div>
              
              {/* Badge periodo: allineato a sinistra su mobile, a destra su PC */}
              <span className="inline-block self-start text-emerald-400 font-mono text-[12px] md:text-sm bg-emerald-400/10 px-4 py-1.5 rounded-full border border-emerald-400/20 whitespace-nowrap">
                {esp.periodo}
              </span>
            </div>
            
            <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-4">
              {esp.descrizione}
            </p>

            {esp.dettagli && (
              <ul className="space-y-3 mb-6">
                {esp.dettagli.map((punto, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-400 text-sm md:text-base">
                    <span className="text-emerald-500 mt-1">▹</span> 
                    <span>{punto}</span>
                  </li>
                ))}
              </ul>
            )}

            {esp.tecnologie && (
              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                {esp.tecnologie.map((tech, i) => (
                  <span 
                    key={i} 
                    className="text-[9px] md:text-[10px] uppercase tracking-widest font-bold text-slate-500 border border-white/10 px-2 py-1 rounded bg-white/5"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default PaginaEsperienze;