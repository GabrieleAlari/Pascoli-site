function pascoliApp() {
    return {
        activeStanza: null,
        selectedEvent: null,
        timelineEvents: [
            {
                year: "1855",
                title: "La Nascita",
                description: "Nasce il 31 dicembre a San Mauro di Romagna, quarto di dieci figli in una famiglia benestante."
            },
            {
                year: "1867",
                title: "Il Trauma",
                description: "Il 10 agosto viene ucciso il padre Ruggero. È l'inizio della disgregazione del 'nido' familiare."
            },
            {
                year: "1873",
                title: "Bologna",
                description: "Vince una borsa di studio all'Università di Bologna, dove diventa allievo di Giosuè Carducci."
            },
            {
                year: "1891",
                title: "Myricae",
                description: "Pubblica la prima edizione della sua raccolta più celebre, dedicata alle 'piccole cose'."
            },
            {
                year: "1897",
                title: "Il Fanciullino",
                description: "Esce sulla rivista 'Il Marzocco' il saggio che definisce la sua intera poetica."
            },
            {
                year: "1912",
                title: "Il Commiato",
                description: "Muore a Bologna il 6 aprile, lasciando un'eredità letteraria che segnerà il Novecento."
            }
        ],
        poemStanzas: [
            {
                text: "E s'aprono i fiori notturni,\nnell'ora che penso a' miei cari.\nSono apparse in mezzo ai viburni\nle farfalle crepuscolari.",
                explanation: "L'apertura dei fiori (il gelsomino) coincide con il ricordo dei morti. Le farfalle crepuscolari (le sfingi) introducono un'atmosfera di mistero e morte.",
                side: "left"
            },
            {
                text: "Da un pezzo si tacquero i gridi:\nlà sola una casa bisbiglia.\nSotto l'ali dormono i nidi,\ncome gli occhi sotto le ciglia.",
                explanation: "Il silenzio della natura si contrappone al 'bisbiglio' umano nella casa. La similitudine nidi/occhi suggerisce protezione e intimità domestica.",
                side: "right"
            },
            {
                text: "Dai calici aperti si esala\nl'odore di fragole rosse.\nSplende un lume là nella sala.\nNasce l'erba sopra le fosse.",
                explanation: "L'odore di fragole rosse è una sinestesia che allude all'erotismo. Il lume nella sala indica la veglia nuziale, mentre l'erba sulle fosse richiama il legame inscindibile con la morte.",
                side: "left"
            },
            {
                text: "Un'ape tardiva sussurra\ntrovando già prese le celle.\nLa Chioccetta per l'aia azzurra\nva col suo pigolio di stelle.",
                explanation: "L'ape tardiva è esclusa dal nido, come il poeta. La Chioccetta (le Pleiadi) è vista con occhi fanciulleschi come una chioccia in un'aia celeste.",
                side: "right"
            },
            {
                text: "Per tutta la notte s'esala\nl'odore che passa col vento.\nPassa il lume su per la scala;\nbrilla al primo piano: s'è spento...",
                explanation: "Il lume che sale e si spegne indica il culmine dell'atto sessuale/nuziale, visto dal poeta con un senso di esclusione e turbamento.",
                side: "left"
            },
            {
                text: "È l'alba: si chiudono i petali\nun poco gualciti; si cova,\ndentro l'urna molle e segreta,\nnon so che felicità nuova.",
                explanation: "L'alba segna la fine del rito. I petali 'gualciti' alludono alla perdita della verginità. L'urna (l'ovario del fiore) custodisce il segreto della nuova vita (il concepimento).",
                side: "right"
            }
        ],
        init() {
            lucide.createIcons();
            AOS.init({
                duration: 1000,
                once: true,
                offset: 100
            });
        }
    }
}
