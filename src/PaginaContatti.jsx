import { useState } from 'react';
import emailjs from '@emailjs/browser';

function PaginaContatti() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [messaggio, setMessaggio] = useState("");
  const [inviato, setInviato] = useState(false);
  const [caricamento, setCaricamento] = useState(false);

  const gestisciInvio = (e) => {
    e.preventDefault();
    setCaricamento(true);

    const templateParams = {
      from_name: nome,
      from_email: email,
      message: messaggio,
    };

    emailjs.send(
      'service_ak8u0b7',
      'template_9397b7p',
      templateParams,
      'itIJ-UfnYwvVZl1xu'
    )
    .then(() => {
       setInviato(true);
       setCaricamento(false);
       setNome(""); setEmail(""); setMessaggio("");
    }, () => {
       alert("Ops! Qualcosa è andato storto, riprova.");
       setCaricamento(false);
    });
  };

  return (
    // Padding orizzontale ridotto su mobile (px-4) e margine superiore dinamico
    <div className="max-w-3xl mx-auto px-4 md:px-6 text-center py-6 md:py-10">
      <h3 className="text-3xl md:text-4xl font-bold mb-6 text-white">Rimaniamo in contatto 📬</h3>
      
      {/* Box contatti: p-6 su mobile per non sprecare spazio */}
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 md:p-8 rounded-2xl md:rounded-3xl shadow-2xl max-w-xl mx-auto text-left">
        {inviato ? (
          <div className="text-center py-8 md:py-10 animate-pulse">
            <h4 className="text-xl md:text-2xl font-bold text-emerald-400 mb-2">Messaggio Recapitato!</h4>
            <p className="text-slate-300 text-sm md:text-base">Controlla la tua casella email, mi è appena arrivato.</p>
            <button onClick={() => setInviato(false)} className="mt-6 text-emerald-500 underline text-sm">Invia un altro</button>
          </div>
        ) : (
          <form onSubmit={gestisciInvio} className="flex flex-col gap-4 md:gap-5">
            <div>
              <label className="block text-emerald-400 font-semibold mb-1.5 text-[10px] md:text-xs uppercase tracking-widest">Nome</label>
              <input 
                type="text" 
                required 
                value={nome} 
                onChange={(e) => setNome(e.target.value)}
                className="w-full p-3.5 md:p-4 rounded-xl md:rounded-2xl bg-slate-900/50 border border-white/10 text-white text-sm md:text-base focus:border-emerald-500 outline-none transition-all" 
              />
            </div>

            <div>
              <label className="block text-emerald-400 font-semibold mb-1.5 text-[10px] md:text-xs uppercase tracking-widest">Email</label>
              <input 
                type="email" 
                inputMode="email" // Ottimizza la tastiera mobile
                required 
                value={email} 
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3.5 md:p-4 rounded-xl md:rounded-2xl bg-slate-900/50 border border-white/10 text-white text-sm md:text-base focus:border-emerald-500 outline-none transition-all" 
              />
            </div>

            <div>
              <label className="block text-emerald-400 font-semibold mb-1.5 text-[10px] md:text-xs uppercase tracking-widest">Messaggio</label>
              <textarea 
                required 
                rows="4" 
                value={messaggio} 
                onChange={(e) => setMessaggio(e.target.value)}
                className="w-full p-3.5 md:p-4 rounded-xl md:rounded-2xl bg-slate-900/50 border border-white/10 text-white text-sm md:text-base focus:border-emerald-500 outline-none transition-all resize-none"
              ></textarea>
            </div>

            <button 
              type="submit" 
              disabled={caricamento}
              className="mt-2 md:mt-4 bg-gradient-to-r from-emerald-500 to-emerald-600 text-slate-950 font-bold py-3.5 md:py-4 rounded-xl md:rounded-2xl text-base md:text-lg active:scale-95 md:hover:scale-[1.02] transition-all disabled:opacity-50"
            >
              {caricamento ? "Inviando..." : "Invia Messaggio 🚀"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default PaginaContatti;