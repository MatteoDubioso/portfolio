import { useState } from 'react';
import emailjs from '@emailjs/browser'; // Importiamo la libreria

function PaginaContatti() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [messaggio, setMessaggio] = useState("");
  const [inviato, setInviato] = useState(false);
  const [caricamento, setCaricamento] = useState(false); // Per il tasto "Inviando..."

  const gestisciInvio = (e) => {
    e.preventDefault();
    setCaricamento(true);

    // I parametri che abbiamo definito nel template di EmailJS
    const templateParams = {
      from_name: nome,
      from_email: email,
      message: messaggio,
    };

    // LA CHIAMATA VERA E PROPRIA
    emailjs.send(
      'service_ak8u0b7',   // Sostituisci con il tuo Service ID
      'template_9397b7p',  // Sostituisci con il tuo Template ID
      templateParams,
      'itIJ-UfnYwvVZl1xu'    // Sostituisci con la tua Public Key
    )
    .then((response) => {
       console.log('SUCCESSO!', response.status, response.text);
       setInviato(true);
       setCaricamento(false);
       setNome(""); setEmail(""); setMessaggio("");
    }, (err) => {
       console.log('ERRORE...', err);
       alert("Ops! Qualcosa è andato storto, riprova.");
       setCaricamento(false);
    });
  };

  return (
    <div className="max-w-3xl mx-auto px-6 text-center">
      <h3 className="text-4xl font-bold mb-6 text-white mt-10">Rimaniamo in contatto 📬</h3>
      
      <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-2xl max-w-xl mx-auto text-left">
        {inviato ? (
          <div className="text-center py-10 animate-pulse">
            <h4 className="text-2xl font-bold text-emerald-400 mb-2">Messaggio Recapitato!</h4>
            <p className="text-slate-300">Controlla la tua casella email, mi è appena arrivato.</p>
            <button onClick={() => setInviato(false)} className="mt-6 text-emerald-500 underline">Invia un altro</button>
          </div>
        ) : (
          <form onSubmit={gestisciInvio} className="flex flex-col gap-5">
            <div>
              <label className="block text-emerald-400 font-semibold mb-2 text-sm uppercase tracking-widest">Nome</label>
              <input type="text" required value={nome} onChange={(e) => setNome(e.target.value)}
                className="w-full p-4 rounded-2xl bg-slate-900/50 border border-white/10 text-white focus:border-emerald-500 outline-none transition-all" />
            </div>

            <div>
              <label className="block text-emerald-400 font-semibold mb-2 text-sm uppercase tracking-widest">Email</label>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                className="w-full p-4 rounded-2xl bg-slate-900/50 border border-white/10 text-white focus:border-emerald-500 outline-none transition-all" />
            </div>

            <div>
              <label className="block text-emerald-400 font-semibold mb-2 text-sm uppercase tracking-widest">Messaggio</label>
              <textarea required rows="4" value={messaggio} onChange={(e) => setMessaggio(e.target.value)}
                className="w-full p-4 rounded-2xl bg-slate-900/50 border border-white/10 text-white focus:border-emerald-500 outline-none transition-all resize-none"></textarea>
            </div>

            <button type="submit" disabled={caricamento}
              className="mt-4 bg-gradient-to-r from-emerald-500 to-emerald-600 text-slate-950 font-bold py-4 rounded-2xl text-lg hover:scale-[1.02] transition-all disabled:opacity-50">
              {caricamento ? "Inviando..." : "Invia Messaggio 🚀"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default PaginaContatti;