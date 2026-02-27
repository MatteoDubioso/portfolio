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
    periodo: "Maggio 2025 - Presente", 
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
  // ... Le altre esperienze seguono lo stesso stile
  { ruolo: "Addetto ai Sistemi Informativi", azienda: "L.E.SVI.L", periodo: "2024", descrizione: "Gestione infrastruttura IT." },
  { ruolo: "Tutor Corso GOL", azienda: "Cyber Security & Formazione", periodo: "2024", descrizione: "Tutoraggio informatico regionale." },
  { ruolo: "Addetto alle vendite", azienda: "Skechers USA Italia", periodo: "2021 - 2024", descrizione: "Problem solving e vendita." }
];

function PaginaEsperienze() {
  return (
    <div className="max-w-4xl mx-auto px-6">
      <h3 className="text-3xl font-bold mb-10 text-white border-b border-white/10 pb-4">💼 Esperienze Professionali</h3>
      <div className="flex flex-col gap-8">
        {mieEsperienze.map((esp, indice) => (
          <div key={indice} className="group bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-3xl hover:bg-white/10 hover:border-emerald-500/50 transition-all duration-500 shadow-xl">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
              <div>
                <h4 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-400">{esp.ruolo}</h4>
                <h5 className="text-lg text-slate-300 font-semibold mt-1">🏢 {esp.azienda}</h5>
              </div>
              <span className="text-emerald-400 font-mono text-sm bg-emerald-400/10 px-4 py-1.5 rounded-full mt-4 md:mt-0 border border-emerald-400/20">
                {esp.periodo}
              </span>
            </div>
            
            <p className="text-slate-400 leading-relaxed mb-4">{esp.descrizione}</p>

            {esp.dettagli && (
              <ul className="space-y-2 mb-6">
                {esp.dettagli.map((punto, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-400 text-sm md:text-base">
                    <span className="text-emerald-500 mt-1.5">▹</span> {punto}
                  </li>
                ))}
              </ul>
            )}

            {esp.tecnologie && (
              <div className="flex flex-wrap gap-2 pt-4 border-t border-white/5">
                {esp.tecnologie.map((tech, i) => (
                  <span key={i} className="text-[10px] uppercase tracking-widest font-bold text-slate-500 border border-white/10 px-2 py-1 rounded">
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