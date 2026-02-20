/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { 
  BookOpen, 
  History, 
  Globe, 
  Users, 
  Baby, 
  Flower2, 
  ChevronDown,
  ArrowRight,
  Info
} from "lucide-react";
import { Section, FadeIn } from "./components/Layout";

const POEM_STANZAS = [
  {
    text: "E s'aprono i fiori notturni,\nnell'ora che penso a' miei cari.\nSono apparse in mezzo ai viburni\nle farfalle crepuscolari.",
    explanation: "L'apertura dei fiori (il gelsomino) coincide con il ricordo dei morti. Le farfalle crepuscolari (le sfingi) introducono un'atmosfera di mistero e morte.",
    side: "left" as const
  },
  {
    text: "Da un pezzo si tacquero i gridi:\nlà sola una casa bisbiglia.\nSotto l'ali dormono i nidi,\ncome gli occhi sotto le ciglia.",
    explanation: "Il silenzio della natura si contrappone al 'bisbiglio' umano nella casa. La similitudine nidi/occhi suggerisce protezione e intimità domestica.",
    side: "right" as const
  },
  {
    text: "Dai calici aperti si esala\nl'odore di fragole rosse.\nSplende un lume là nella sala.\nNasce l'erba sopra le fosse.",
    explanation: "L'odore di fragole rosse è una sinestesia che allude all'erotismo. Il lume nella sala indica la veglia nuziale, mentre l'erba sulle fosse richiama il legame inscindibile con la morte.",
    side: "left" as const
  },
  {
    text: "Un'ape tardiva sussurra\ntrovando già prese le celle.\nLa Chioccetta per l'aia azzurra\nva col suo pigolio di stelle.",
    explanation: "L'ape tardiva è esclusa dal nido, come il poeta. La Chioccetta (le Pleiadi) è vista con occhi fanciulleschi come una chioccia in un'aia celeste.",
    side: "right" as const
  },
  {
    text: "Per tutta la notte s'esala\nl'odore che passa col vento.\nPassa il lume su per la scala;\nbrilla al primo piano: s'è spento...",
    explanation: "Il lume che sale e si spegne indica il culmine dell'atto sessuale/nuziale, visto dal poeta con un senso di esclusione e turbamento.",
    side: "left" as const
  },
  {
    text: "È l'alba: si chiudono i petali\nun poco gualciti; si cova,\ndentro l'urna molle e segreta,\nnon so che felicità nuova.",
    explanation: "L'alba segna la fine del rito. I petali 'gualciti' alludono alla perdita della verginità. L'urna (l'ovario del fiore) custodisce il segreto della nuova vita (il concepimento).",
    side: "right" as const
  }
];

const TIMELINE_EVENTS = [
  {
    year: "1855",
    title: "La Nascita",
    description: "Nasce il 31 dicembre a San Mauro di Romagna, quarto di dieci figli in una famiglia benestante.",
    icon: <Baby className="w-5 h-5" />
  },
  {
    year: "1867",
    title: "Il Trauma",
    description: "Il 10 agosto viene ucciso il padre Ruggero. È l'inizio della disgregazione del 'nido' familiare.",
    icon: <History className="w-5 h-5" />
  },
  {
    year: "1873",
    title: "Bologna",
    description: "Vince una borsa di studio all'Università di Bologna, dove diventa allievo di Giosuè Carducci.",
    icon: <BookOpen className="w-5 h-5" />
  },
  {
    year: "1891",
    title: "Myricae",
    description: "Pubblica la prima edizione della sua raccolta più celebre, dedicata alle 'piccole cose'.",
    icon: <Flower2 className="w-5 h-5" />
  },
  {
    year: "1897",
    title: "Il Fanciullino",
    description: "Esce sulla rivista 'Il Marzocco' il saggio che definisce la sua intera poetica.",
    icon: <Info className="w-5 h-5" />
  },
  {
    year: "1912",
    title: "Il Commiato",
    description: "Muore a Bologna il 6 aprile, lasciando un'eredità letteraria che segnerà il Novecento.",
    icon: <ArrowRight className="w-5 h-5" />
  }
];

export default function App() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const [activeStanza, setActiveStanza] = useState<number | null>(null);
  const [selectedEvent, setSelectedEvent] = useState<number | null>(null);

  return (
    <div ref={containerRef} className="relative min-h-screen overflow-x-hidden">
      {/* Background Light Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-sage/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-terracotta/5 blur-[150px] rounded-full" />
      </div>

      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8, ease: "circOut" }}
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50 px-8 py-3 flex gap-8 items-center glass rounded-full shadow-2xl border-white/40"
      >
        <motion.span 
          whileHover={{ scale: 1.05 }}
          className="font-display text-xl font-black text-moss border-r border-moss/20 pr-6 mr-2"
        >
          Pascoli
        </motion.span>
        <div className="hidden md:flex gap-6 text-[10px] uppercase tracking-[0.2em] font-sans font-bold">
          {['vita', 'visione', 'politica', 'fanciullino', 'poesia'].map((item) => (
            <motion.a 
              key={item}
              href={`#${item}`} 
              whileHover={{ y: -2, color: '#B36A5E' }}
              className="hover:text-terracotta transition-colors"
            >
              {item === 'poesia' ? 'Gelsomino' : item}
            </motion.a>
          ))}
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        <motion.div
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.3 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://www.lavoce.it/wp-content/uploads/2019/07/Giovanni_Pascoli.jpg" 
            alt="Giovanni Pascoli" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-cream/0 via-cream/50 to-cream" />
        </motion.div>
        
        <div className="z-10 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            <span className="text-terracotta font-sans font-bold uppercase tracking-[0.5em] mb-6 block text-xs">Il poeta del nido e dell'infinito</span>
            <h1 className="text-7xl md:text-[10rem] mb-8 leading-[0.85] font-black tracking-tighter">
              Giovanni <br />
              <span className="text-moss italic font-light">Pascoli</span>
            </h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="text-xl md:text-2xl text-earth/60 font-serif italic max-w-2xl mx-auto leading-relaxed"
            >
              "C'è un fanciullino in ognuno di noi..."
            </motion.p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="mt-12"
          >
            <a href="#vita" className="inline-flex items-center gap-2 px-8 py-4 bg-moss text-cream rounded-full hover:bg-terracotta transition-all group">
              Inizia il viaggio <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-moss/50"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </section>

      {/* Vita Section */}
      <Section id="vita" className="grid md:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <motion.div 
            style={{ rotate: -2 }}
            className="aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-8 border-white"
          >
            <img 
              src="https://picsum.photos/seed/pascoli-portrait/800/1200" 
              alt="Giovanni Pascoli" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
          </motion.div>
          <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-terracotta rounded-full flex items-center justify-center text-cream font-display text-4xl shadow-lg">
            1855
          </div>
        </div>
        
        <div>
          <div className="flex items-center gap-3 text-terracotta mb-4">
            <History className="w-6 h-6" />
            <span className="font-sans font-bold uppercase tracking-widest text-sm">La Vita</span>
          </div>
          <h2 className="text-5xl mb-8">Un'esistenza segnata dal lutto</h2>
          <div className="space-y-6 text-lg text-earth/90 leading-relaxed">
            <p>
              Nato a San Mauro di Romagna, la sua vita fu sconvolta il <strong>10 agosto 1867</strong> dall'assassinio del padre Ruggero, un evento che distrusse per sempre l'idillio familiare.
            </p>
            <p>
              Seguirono anni di povertà e ulteriori lutti (la madre, tre fratelli), che alimentarono in lui l'ossessione per il <strong>"nido"</strong>: la famiglia come unico rifugio sicuro contro un mondo esterno ostile e violento.
            </p>
            <p>
              Nonostante le difficoltà, si laureò a Bologna sotto la guida di Carducci, diventando poi uno dei massimi poeti italiani e succedendo al suo maestro nella cattedra universitaria.
            </p>
          </div>
        </div>
      </Section>

      {/* Interactive Timeline */}
      <section className="py-32 bg-moss/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="font-sans font-bold uppercase tracking-[0.4em] text-[10px] text-moss"
            >
              Cronologia Esistenziale
            </motion.span>
            <h2 className="text-6xl mt-4">I frammenti di una vita</h2>
          </div>

          <div className="relative min-h-[400px]">
            {/* Horizontal Line (Desktop) */}
            <div className="hidden md:block absolute top-24 left-0 w-full h-px bg-moss/10" />
            
            <div className="grid grid-cols-1 md:grid-cols-6 gap-12 relative z-10">
              {TIMELINE_EVENTS.map((event, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="relative flex flex-col items-center"
                >
                  {/* Year Bubble */}
                  <motion.button
                    onClick={() => setSelectedEvent(selectedEvent === idx ? null : idx)}
                    whileHover={{ 
                      scale: 1.2, 
                      rotate: [0, -5, 5, 0],
                      boxShadow: "0px 0px 20px rgba(125, 140, 113, 0.4)"
                    }}
                    whileTap={{ scale: 0.9 }}
                    className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-8 transition-all duration-500 shadow-2xl border-2 cursor-none md:cursor-pointer ${
                      selectedEvent === idx 
                        ? 'bg-terracotta text-cream border-terracotta rotate-12' 
                        : 'bg-white text-moss border-moss/5 hover:border-sage'
                    }`}
                  >
                    <span className="font-display font-black text-xl">{event.year.slice(-2)}</span>
                  </motion.button>

                  <div className="w-full text-center">
                    <h4 className="font-display text-xl font-bold mb-2 text-moss">{event.title}</h4>
                    <span className="text-[10px] font-sans font-black text-terracotta uppercase tracking-widest">{event.year}</span>
                    
                    <motion.div
                      initial={false}
                      animate={{ 
                        height: selectedEvent === idx ? 'auto' : 0,
                        opacity: selectedEvent === idx ? 1 : 0,
                        scale: selectedEvent === idx ? 1 : 0.95
                      }}
                      className="overflow-hidden"
                    >
                      <div className="mt-6 p-6 bg-white rounded-2xl shadow-2xl border border-moss/5 text-sm text-earth/80 leading-relaxed relative z-50">
                        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45 border-t border-l border-moss/5" />
                        {event.description}
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Visione del Mondo */}
      <Section id="visione" className="bg-sage/5 rounded-[3rem] py-20 px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex justify-center items-center gap-3 text-moss mb-4">
            <Globe className="w-6 h-6" />
            <span className="font-sans font-bold uppercase tracking-widest text-sm">Visione del Mondo</span>
          </div>
          <h2 className="text-5xl mb-6">Il mistero e l'ignoto</h2>
          <p className="text-xl text-earth/80 leading-relaxed">
            Per Pascoli, la realtà non è spiegabile razionalmente. Sotto la superficie delle cose si cela un <strong>mistero profondo</strong>: il mondo è una "foresta di simboli" dove ogni oggetto rimanda a qualcos'altro. Il poeta è un <strong>veggente</strong> che coglie i legami segreti tra le cose.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Oltre il Visibile",
              desc: "La scienza fallisce nel dare risposte. Solo l'intuizione poetica può squarciare il velo dell'ignoto.",
              icon: <Globe className="w-8 h-8" />
            },
            {
              title: "Simbolismo",
              desc: "Gli oggetti quotidiani (un fiore, un rintocco) diventano simboli di verità assolute o traumi personali.",
              icon: <Info className="w-8 h-8" />
            },
            {
              title: "Il Nido Sacro",
              desc: "Il nido è l'unico spazio dove il mistero non è minaccioso, ma protettivo e familiare.",
              icon: <Users className="w-8 h-8" />
            }
          ].map((item, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-3xl shadow-sm border border-sage/10"
            >
              <div className="text-terracotta mb-6">{item.icon}</div>
              <h3 className="text-2xl mb-4">{item.title}</h3>
              <p className="text-earth/70 leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Visione Politica */}
      <Section id="politica" className="flex flex-col md:flex-row gap-16 items-center">
        <div className="md:w-1/2 order-2 md:order-1">
          <div className="flex items-center gap-3 text-moss mb-4">
            <Users className="w-6 h-6" />
            <span className="font-sans font-bold uppercase tracking-widest text-sm">Visione Politica</span>
          </div>
          <h2 className="text-5xl mb-8">Una Politica del Sentimento</h2>
          <div className="grid gap-8">
            <motion.div 
              whileHover={{ x: 10 }}
              className="bg-white/50 p-8 rounded-3xl border-l-8 border-moss shadow-sm"
            >
              <h3 className="text-2xl font-display font-bold mb-4 text-moss">Socialismo Umanitario</h3>
              <p className="text-lg text-earth/90 leading-relaxed">
                Dopo il carcere e il fallimento del socialismo rivoluzionario, Pascoli approda a una visione basata sulla <strong>fratellanza universale</strong>. Il suo socialismo non è lotta di classe, ma un invito alla solidarietà tra gli uomini per alleviare il dolore comune dell'esistenza.
              </p>
            </motion.div>
            
            <motion.div 
              whileHover={{ x: 10 }}
              className="bg-white/50 p-8 rounded-3xl border-l-8 border-terracotta shadow-sm"
            >
              <h3 className="text-2xl font-display font-bold mb-4 text-terracotta">Nazionalismo Proletario</h3>
              <p className="text-lg text-earth/90 leading-relaxed">
                Celebre è il discorso <em>"La Grande Proletaria si è mossa"</em>. Pascoli vede l'Italia come una nazione povera (proletaria) i cui figli sono costretti a emigrare. Il colonialismo diventa quindi una necessità morale per dare terra e dignità ai lavoratori italiani, evitando loro l'umiliazione dell'esilio.
              </p>
            </motion.div>
          </div>
        </div>
        <div className="md:w-1/2 order-1 md:order-2">
          <motion.div 
            whileHover={{ scale: 1.02 }}
            className="rounded-[2rem] overflow-hidden shadow-2xl"
          >
            <img 
              src="https://picsum.photos/seed/politics/800/600" 
              alt="Politica" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </Section>

      {/* Poetica del Fanciullino */}
      <section id="fanciullino" className="relative py-32 bg-earth text-cream overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sage rounded-full blur-[100px]" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-terracotta rounded-full blur-[100px]" />
        </div>
        
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <motion.div 
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", stiffness: 100 }}
              className="flex justify-center items-center gap-3 text-sage mb-4"
            >
              <Baby className="w-8 h-8" />
              <span className="font-sans font-bold uppercase tracking-widest text-sm">La Poetica</span>
            </motion.div>
            <motion.h2 
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="text-6xl mb-8"
            >
              Il Fanciullino
            </motion.h2>
            <motion.div
              whileHover={{ scale: 1.05, rotate: -1 }}
              className="cursor-pointer"
            >
              <p className="text-2xl font-serif italic text-cream/80 max-w-3xl mx-auto bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-sm">
                "C'è un fanciullino in ognuno di noi, che vede le cose con meraviglia, come se fosse la prima volta."
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div 
              initial={{ x: -100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="border-l-4 border-terracotta pl-6">
                <h4 className="text-2xl mb-2">Stupore e Meraviglia</h4>
                <p className="text-cream/70">Il poeta non inventa, ma scopre. Guarda il mondo con gli occhi puri di un bambino, cogliendo analogie che sfuggono alla logica adulta.</p>
              </div>
              <div className="border-l-4 border-sage pl-6">
                <h4 className="text-2xl mb-2">Il Linguaggio</h4>
                <p className="text-cream/70">Uso di onomatopee (suoni della natura), termini tecnici precisi (nomi di fiori e uccelli) e una sintassi spezzata che riflette l'emozione improvvisa.</p>
              </div>
            </motion.div>
            <motion.div 
              initial={{ x: 100, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="bg-white/5 p-8 rounded-3xl backdrop-blur-sm border border-white/10 flex items-center"
            >
              <p className="text-lg leading-relaxed italic">
                "Il poeta è colui che sa vedere il grande nel piccolo e il piccolo nel grande. Non ha bisogno di argomenti elevati: una siepe, un rintocco di campana, il volo di una rondine sono sufficienti per evocare l'infinito."
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Il Gelsomino Notturno Section */}
      <Section id="poesia" className="min-h-screen py-32">
        <div className="text-center mb-24">
          <div className="flex justify-center items-center gap-3 text-terracotta mb-4">
            <Flower2 className="w-8 h-8" />
            <span className="font-sans font-bold uppercase tracking-widest text-sm">Analisi Poetica</span>
          </div>
          <h2 className="text-6xl mb-6">Il Gelsomino Notturno</h2>
          <p className="text-xl text-earth/70 max-w-2xl mx-auto">
            Scritta per le nozze dell'amico Gabriele Briganti, la poesia è un capolavoro di simbolismo e allusioni eretiche.
            <br />
            <span className="text-sm font-sans font-bold text-moss mt-4 block">CLICCA SULLE STROFE PER L'ANALISI</span>
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {POEM_STANZAS.map((stanza, idx) => (
            <div 
              key={idx} 
              className={`flex flex-col md:flex-row items-center gap-8 mb-16 transition-all duration-500 ${activeStanza === idx ? 'scale-105' : 'opacity-80'}`}
              onClick={() => setActiveStanza(idx === activeStanza ? null : idx)}
            >
              {/* Explanation Left */}
              <div className="hidden md:block w-1/3">
                {stanza.side === 'left' && (
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: activeStanza === idx ? 1 : 0, x: activeStanza === idx ? 0 : -20 }}
                    className="bg-sage/10 p-6 rounded-2xl border-l-4 border-sage text-sm italic leading-relaxed"
                  >
                    {stanza.explanation}
                  </motion.div>
                )}
              </div>

              {/* Stanza Text */}
              <div className="w-full md:w-1/3 text-center cursor-pointer group">
                <div className={`p-8 rounded-3xl transition-all duration-500 ${activeStanza === idx ? 'bg-white shadow-xl ring-1 ring-terracotta/20' : 'hover:bg-white/50'}`}>
                  <pre className="font-serif text-lg md:text-xl leading-loose whitespace-pre-wrap text-earth">
                    {stanza.text}
                  </pre>
                </div>
                {/* Mobile Explanation */}
                <motion.div 
                  initial={false}
                  animate={{ height: activeStanza === idx ? 'auto' : 0, opacity: activeStanza === idx ? 1 : 0 }}
                  className="md:hidden overflow-hidden text-left mt-4 px-4"
                >
                  <p className="bg-sage/10 p-4 rounded-xl text-sm italic border-l-4 border-sage">
                    {stanza.explanation}
                  </p>
                </motion.div>
              </div>

              {/* Explanation Right */}
              <div className="hidden md:block w-1/3">
                {stanza.side === 'right' && (
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: activeStanza === idx ? 1 : 0, x: activeStanza === idx ? 0 : 20 }}
                    className="bg-terracotta/10 p-6 rounded-2xl border-r-4 border-terracotta text-sm italic leading-relaxed text-right"
                  >
                    {stanza.explanation}
                  </motion.div>
                )}
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Footer */}
      <footer className="bg-moss text-cream py-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl mb-8">"Il mondo è piccolo per chi lo guarda con amore."</h2>
          <div className="w-24 h-1 bg-terracotta mx-auto mb-8" />
          <p className="font-sans text-sm uppercase tracking-[0.4em] opacity-50">
            Progetto Didattico su Giovanni Pascoli
          </p>
        </div>
      </footer>

      {/* Progress Bar */}
      <motion.div 
        className="fixed bottom-0 left-0 right-0 h-1 bg-terracotta origin-left z-[60]"
        style={{ scaleX: scrollYProgress }}
      />
    </div>
  );
}
