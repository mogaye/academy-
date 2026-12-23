import type { LanguageCode } from './types';

export interface WorldChapterCopy {
  title: string;
  body: string;
}

export interface WorldSectionExtra {
  chapters: WorldChapterCopy[];
  signatureLine: string;
  signatureSub: string;
  prevLabel: string;
  nextLabel: string;
  pauseLabel: string;
  playLabel: string;
}

export const WORLD_CHAPTERS_A: Record<'fr' | 'en' | 'es' | 'de' | 'it', WorldSectionExtra> = {
  fr: {
    signatureLine: 'ACADEMY ELEVATE — Élevez votre potentiel.',
    signatureSub: 'Learn. Grow. Elevate.',
    prevLabel: 'Chapitre précédent',
    nextLabel: 'Chapitre suivant',
    pauseLabel: 'Mettre en pause',
    playLabel: 'Reprendre la lecture',
    chapters: [
      {
        title: 'LE SAVOIR CHANGE TOUT.',
        body: "Le monde évolue constamment. Les technologies transforment nos habitudes, les métiers se réinventent et de nouvelles opportunités apparaissent chaque jour. Dans cet environnement en mouvement, apprendre n'est plus simplement un moyen d'acquérir des connaissances : c'est une manière de comprendre le monde et de prendre part à sa transformation.",
      },
      {
        title: 'LE MONDE N’ATTEND PAS.',
        body: "Chaque jour apporte son lot de changements. De nouvelles compétences deviennent essentielles, de nouvelles professions émergent et les anciennes méthodes ne suffisent plus toujours. Ceux qui choisissent d'apprendre aujourd'hui se donnent les moyens de mieux comprendre les possibilités de demain.",
      },
      {
        title: 'APPRENDRE, C’EST ÉVOLUER.',
        body: "L'apprentissage ne devrait jamais être limité à une salle de classe, à un diplôme ou à un parcours prédéfini. Il commence avec une curiosité, se développe avec la pratique et se construit tout au long de la vie. Chaque connaissance acquise peut devenir le point de départ d'une nouvelle ambition.",
      },
      {
        title: 'UN MONDE DE POSSIBILITÉS.',
        body: "Le numérique, l'intelligence artificielle, le commerce, la finance, la communication et la création ouvrent des horizons toujours plus vastes. Chaque domaine possède ses propres outils, ses propres méthodes et ses propres opportunités. Il suffit parfois d'une nouvelle compétence pour découvrir une direction que l'on n'avait jamais envisagée.",
      },
      {
        title: 'UNE AUTRE FAÇON D’APPRENDRE.',
        body: 'Nous imaginons un environnement dans lequel chaque domaine possède son identité, son univers et sa manière de transmettre le savoir. Des expériences structurées, des contenus accessibles et des parcours conçus pour rendre les connaissances plus faciles à comprendre, à explorer et à appliquer.',
      },
      {
        title: 'LA CONNAISSANCE À VOTRE RYTHME.',
        body: "Chacun possède sa propre manière d'apprendre. Certains préfèrent explorer librement, d'autres suivre un parcours organisé, observer des exemples ou expérimenter directement. L'essentiel est de pouvoir avancer à son rythme, revenir sur une notion et progresser sans pression inutile.",
      },
      {
        title: 'DES COMPÉTENCES POUR AGIR.',
        body: "Comprendre une idée est une première étape. Savoir l'utiliser, résoudre un problème et transformer ses connaissances en résultats en est une autre. Notre ambition est de rapprocher l'apprentissage de la réalité, en donnant une place importante aux explications, aux exemples et à la pratique.",
      },
      {
        title: 'SIX UNIVERS. UNE MÊME AMBITION.',
        body: "Chaque académie représente un territoire de connaissances à découvrir. La technologie, le business, le design, le numérique, la bureautique et la création deviennent des espaces d'apprentissage distincts, réunis dans une même plateforme. Chaque univers conserve sa personnalité tout en participant à une vision commune.",
      },
      {
        title: 'EXPLOREZ SANS FRONTIÈRES.',
        body: "Il n'existe pas une seule manière de construire son avenir. Vous pouvez approfondir un domaine, découvrir une nouvelle discipline ou associer plusieurs compétences pour développer votre propre profil. L'apprentissage devient un espace d'exploration où chaque découverte peut conduire à une autre.",
      },
      {
        title: 'TRANSFORMEZ VOTRE CURIOSITÉ.',
        body: "Une question peut devenir une passion. Une passion peut devenir une compétence. Une compétence peut devenir un projet, une activité ou une nouvelle opportunité professionnelle. Tout commence par la volonté de découvrir quelque chose que l'on ne connaissait pas encore.",
      },
      {
        title: 'LE FUTUR SE CONSTRUIT MAINTENANT.',
        body: "Les opportunités de demain se préparent avec les connaissances d'aujourd'hui. Développer sa compréhension du numérique, maîtriser de nouveaux outils et apprendre à s'adapter sont autant de moyens de prendre une place active dans un monde qui ne cesse de changer.",
      },
      {
        title: 'VOTRE PROCHAINE ÉTAPE COMMENCE ICI.',
        body: "Il n'est pas nécessaire de tout savoir pour commencer. Il suffit de choisir une direction, de faire le premier pas et de rester ouvert à ce que l'on peut découvrir. Chaque parcours est différent, chaque ambition est particulière et chaque nouvelle connaissance peut ouvrir une porte.",
      },
    ],
  },
  en: {
    signatureLine: 'ACADEMY ELEVATE — Elevate your potential.',
    signatureSub: 'Learn. Grow. Elevate.',
    prevLabel: 'Previous',
    nextLabel: 'Next',
    pauseLabel: 'Pause',
    playLabel: 'Resume',
    chapters: [
      {
        title: 'KNOWLEDGE CHANGES EVERYTHING.',
        body: 'The world evolves constantly. Technology transforms our habits, professions reinvent themselves, and new opportunities appear every day. In this moving environment, learning is no longer simply a way to acquire knowledge: it is a way to understand the world and take part in its transformation.',
      },
      {
        title: 'THE WORLD DOES NOT WAIT.',
        body: 'Every day brings its share of change. New skills become essential, new professions emerge, and old methods are not always enough. Those who choose to learn today give themselves the means to better understand tomorrow’s possibilities.',
      },
      {
        title: 'TO LEARN IS TO EVOLVE.',
        body: 'Learning should never be confined to a classroom, a degree, or a predefined path. It begins with curiosity, grows through practice, and unfolds across a lifetime. Every piece of knowledge gained can become the starting point of a new ambition.',
      },
      {
        title: 'A WORLD OF POSSIBILITIES.',
        body: 'Digital media, artificial intelligence, business, finance, communication, and creation open ever-wider horizons. Each field has its own tools, methods, and opportunities. Sometimes a single new skill reveals a direction never imagined before.',
      },
      {
        title: 'ANOTHER WAY TO LEARN.',
        body: 'We imagine an environment where every discipline holds its own identity, universe, and way of sharing knowledge. Structured experiences, accessible content, and pathways designed to make ideas easier to understand, explore, and apply.',
      },
      {
        title: 'KNOWLEDGE AT YOUR PACE.',
        body: 'Everyone learns differently. Some prefer exploring freely, others follow an organized path, study examples, or experiment directly. What matters is moving at your own rhythm, revisiting a concept, and progressing without unnecessary pressure.',
      },
      {
        title: 'SKILLS TO ACT.',
        body: 'Understanding an idea is the first step. Knowing how to use it, solve a problem, and turn knowledge into results is another. Our ambition is to bring learning closer to reality by placing real weight on explanations, examples, and practice.',
      },
      {
        title: 'SIX UNIVERSES. ONE AMBITION.',
        body: 'Each academy represents a territory of knowledge waiting to be explored. Technology, business, design, digital media, office productivity, and creation become distinct learning spaces united within one platform. Each keeps its personality while serving a shared vision.',
      },
      {
        title: 'EXPLORE WITHOUT BORDERS.',
        body: 'There is no single way to build your future. You can deepen one discipline, explore a new field, or combine multiple skills to shape your own profile. Learning becomes a space of exploration where one discovery leads naturally to another.',
      },
      {
        title: 'TRANSFORM YOUR CURIOSITY.',
        body: 'A question can become a passion. A passion can become a skill. A skill can become a project, a venture, or a new career opportunity. Everything starts with the willingness to discover something you did not know yet.',
      },
      {
        title: 'THE FUTURE IS BUILT NOW.',
        body: 'Tomorrow’s opportunities are prepared with today’s knowledge. Deepening digital fluency, mastering new tools, and learning to adapt are ways to take an active role in a world that never stops changing.',
      },
      {
        title: 'YOUR NEXT STEP STARTS HERE.',
        body: 'You do not need to know everything to begin. Simply choose a direction, take the first step, and remain open to what you can discover. Every path is different, every ambition unique, and every new insight can open a door.',
      },
    ],
  },
  es: {
    signatureLine: 'ACADEMY ELEVATE — Eleva tu potencial.',
    signatureSub: 'Learn. Grow. Elevate.',
    prevLabel: 'Anterior',
    nextLabel: 'Siguiente',
    pauseLabel: 'Pausar',
    playLabel: 'Reanudar',
    chapters: [
      {
        title: 'EL SABER LO CAMBIA TODO.',
        body: 'El mundo evoluciona constantemente. Las tecnologías transforman nuestros hábitos, los oficios se reinventan y cada día surgen nuevas oportunidades. Aprender ya no es solo adquirir datos: es comprender el mundo y participar en su transformación.',
      },
      {
        title: 'EL MUNDO NO ESPERA.',
        body: 'Cada día trae nuevos cambios. Surgen competencias esenciales y profesiones distintas, y los viejos métodos no siempre bastan. Quien decide aprender hoy se prepara para entender mejor las posibilidades del mañana.',
      },
      {
        title: 'APRENDER ES EVOLUCIONAR.',
        body: 'El aprendizaje nunca debería limitarse a un aula, un título o un camino prefijado. Nace de la curiosidad, crece con la práctica y se construye durante toda la vida.',
      },
      {
        title: 'UN MUNDO DE POSIBILIDADES.',
        body: 'Lo digital, la inteligencia artificial, el comercio, las finanzas, la comunicación y la creación abren horizontes cada vez más amplios. A veces basta una nueva habilidad para descubrir una dirección inesperada.',
      },
      {
        title: 'OTRA FORMA DE APRENDER.',
        body: 'Imaginamos un entorno donde cada campo posee su identidad, universo y modo de transmitir el conocimiento. Experiencias estructuradas y accesibles para comprender, explorar y aplicar con facilidad.',
      },
      {
        title: 'CONOCIMIENTO A TU RITMO.',
        body: 'Cada persona aprende a su manera: explorando libremente, siguiendo un recorrido claro o experimentando directamente. Lo esencial es avanzar a tu propio ritmo y progresar sin presión innecesaria.',
      },
      {
        title: 'HABILIDADES PARA ACTUAR.',
        body: 'Comprender una idea es el primer paso; saber aplicarla y resolver problemas es el siguiente. Acercamos el aprendizaje a la realidad con explicaciones claras, ejemplos y práctica.',
      },
      {
        title: 'SEIS UNIVERSOS. UNA AMBICIÓN.',
        body: 'Tecnología, negocios, diseño, digital, oficina y creación se convierten en espacios distintos reunidos en una misma plataforma. Cada universo conserva su personalidad dentro de una visión común.',
      },
      {
        title: 'EXPLORA SIN FRONTERAS.',
        body: 'No existe un único camino para construir tu futuro. Puedes profundizar un área o combinar varias habilidades para crear tu propio perfil en constante descubrimiento.',
      },
      {
        title: 'TRANSFORMA TU CURIOSIDAD.',
        body: 'Una pregunta puede volverse pasión; una pasión, habilidad; y una habilidad, un proyecto u oportunidad profesional. Todo empieza con las ganas de descubrir algo nuevo.',
      },
      {
        title: 'EL FUTURO SE CONSTRUYE AHORA.',
        body: 'Las oportunidades de mañana se preparan con el saber de hoy. Comprender lo digital, dominar nuevas herramientas y saber adaptarse te permite actuar en un mundo cambiante.',
      },
      {
        title: 'TU PRÓXIMO PASO EMPIEZA AQUÍ.',
        body: 'No hace falta saberlo todo para comenzar. Basta elegir una dirección, dar el primer paso y mantenerse abierto a lo que puedes descubrir. Cada saber nuevo puede abrir una puerta.',
      },
    ],
  },
  de: {
    signatureLine: 'ACADEMY ELEVATE — Entfalte dein Potenzial.',
    signatureSub: 'Learn. Grow. Elevate.',
    prevLabel: 'Zurück',
    nextLabel: 'Weiter',
    pauseLabel: 'Pausieren',
    playLabel: 'Fortsetzen',
    chapters: [
      {
        title: 'WISSEN VERÄNDERT ALLES.',
        body: 'Die Welt entwickelt sich ständig weiter. Technologie verändert unsere Gewohnheiten, Berufe erfinden sich neu und täglich entstehen neue Chancen. Lernen heißt heute, die Welt zu verstehen und ihren Wandel mitzugestalten.',
      },
      {
        title: 'DIE WELT WARTET NICHT.',
        body: 'Jeder Tag bringt Veränderung. Neue Kompetenzen werden entscheidend, neue Berufe entstehen und alte Wege reichen nicht immer aus. Wer heute lernt, versteht die Möglichkeiten von morgen.',
      },
      {
        title: 'LERNEN HEISST WACHSEN.',
        body: 'Lernen gehört nicht nur in ein Klassenzimmer oder an ein Diplom gebunden. Es beginnt mit Neugier, wächst durch Praxis und begleitet uns das ganze Leben.',
      },
      {
        title: 'EINE WELT VOLLER MÖGLICHKEITEN.',
        body: 'Digitales, KI, Handel, Finanzen, Kommunikation und Kreation öffnen immer weitere Horizonte. Manchmal zeigt schon eine einzige neue Fähigkeit eine ganz neue Richtung.',
      },
      {
        title: 'EINE ANDERE ART ZU LERNEN.',
        body: 'Wir denken Lernen als Umgebung, in der jedes Fach seine eigene Identität und Wissenswelt besitzt — strukturiert, zugänglich und leicht anwendbar.',
      },
      {
        title: 'WISSEN IN DEINEM TEMPO.',
        body: 'Jeder lernt anders: frei erkunden, strukturiert folgen oder direkt ausprobieren. Entscheidend ist, im eigenen Rhythmus und ohne unnötigen Druck voranzukommen.',
      },
      {
        title: 'KOMPETENZEN ZUM HANDELN.',
        body: 'Eine Idee zu verstehen ist der erste Schritt; sie anzuwenden und Probleme zu lösen der zweite. Deshalb verbinden wir klare Erklärungen mit Beispielen und Praxis.',
      },
      {
        title: 'SECHS WELTEN. EIN ZIEL.',
        body: 'Technologie, Business, Design, Digital, Office und Kreation bilden eigenständige Lernräume auf einer gemeinsamen Plattform — jeder mit eigener Persönlichkeit.',
      },
      {
        title: 'ENTDECKE OHNE GRENZEN.',
        body: 'Es gibt nicht nur einen Weg in die Zukunft. Vertiefe ein Thema oder verbinde mehrere Fähigkeiten zu deinem ganz eigenen Profil.',
      },
      {
        title: 'VERWANDLE DEINE NEUGIER.',
        body: 'Aus einer Frage wird Leidenschaft, daraus eine Fähigkeit, daraus ein Projekt oder eine neue Chance. Alles beginnt mit der Lust am Entdecken.',
      },
      {
        title: 'DIE ZUKUNFT ENTSTEHT JETZT.',
        body: 'Die Chancen von morgen entstehen aus dem Wissen von heute. Digitale Kompetenz, neue Werkzeuge und Anpassungsfähigkeit machen dich handlungsfähig.',
      },
      {
        title: 'DEIN NÄCHSTER SCHRITT BEGINNT HIER.',
        body: 'Du musst nicht alles wissen, um anzufangen. Wähle eine Richtung, mach den ersten Schritt und bleib offen — jedes neue Wissen kann eine Tür öffnen.',
      },
    ],
  },
  it: {
    signatureLine: 'ACADEMY ELEVATE — Eleva il tuo potenziale.',
    signatureSub: 'Learn. Grow. Elevate.',
    prevLabel: 'Precedente',
    nextLabel: 'Successivo',
    pauseLabel: 'Pausa',
    playLabel: 'Riprendi',
    chapters: [
      {
        title: 'IL SAPERE CAMBIA TUTTO.',
        body: 'Il mondo evolve continuamente. La tecnologia trasforma le abitudini, i mestieri si reinventano e ogni giorno nascono nuove opportunità. Imparare significa comprendere il mondo e prendere parte al suo cambiamento.',
      },
      {
        title: 'IL MONDO NON ASPETTA.',
        body: 'Ogni giorno porta nuovi mutamenti. Nuove competenze diventano essenziali e i vecchi metodi non bastano più. Chi sceglie di imparare oggi prepara il proprio domani.',
      },
      {
        title: 'IMPARARE È EVOLVERE.',
        body: 'L’apprendimento non dovrebbe mai fermarsi a un’aula o a un diploma. Nasce dalla curiosità, cresce con la pratica e accompagna tutta la vita.',
      },
      {
        title: 'UN MONDO DI POSSIBILITÀ.',
        body: 'Digitale, intelligenza artificiale, commercio, finanza, comunicazione e creazione aprono orizzonti sempre più ampi. A volte basta una nuova competenza per scoprire una direzione inattesa.',
      },
      {
        title: 'UN ALTRO MODO DI IMPARARE.',
        body: 'Immaginiamo uno spazio in cui ogni ambito ha identità, universo e modo propri di trasmettere il sapere, rendendo i concetti chiari, accessibili e concreti.',
      },
      {
        title: 'CONOSCENZA AL TUO RITMO.',
        body: 'Ognuno impara a modo suo: esplorando liberamente, seguendo un percorso ordinato o sperimentando subito. L’importante è avanzare senza pressioni inutili.',
      },
      {
        title: 'COMPETENZE PER AGIRE.',
        body: 'Capire un’idea è il primo passo; usarla per risolvere problemi e ottenere risultati è il secondo. Avviciniamo la formazione alla realtà con spiegazioni, esempi e pratica.',
      },
      {
        title: 'SEI UNIVERSI. UN’AMBIZIONE.',
        body: 'Tecnologia, business, design, digitale, ufficio e creazione diventano spazi distinti uniti nella stessa piattaforma, ognuno con la propria personalità.',
      },
      {
        title: 'ESPLORA SENZA CONFINI.',
        body: 'Non esiste un solo modo per costruire il futuro. Puoi approfondire un ambito o unire più competenze per disegnare il tuo profilo unico.',
      },
      {
        title: 'TRASFORMA LA CURIOSITÀ.',
        body: 'Una domanda può diventare passione, una passione competenza, una competenza un progetto o una nuova opportunità. Tutto nasce dal desiderio di scoprire.',
      },
      {
        title: 'IL FUTURO SI COSTRUISCE ORA.',
        body: 'Le opportunità di domani si preparano con le conoscenze di oggi. Comprendere il digitale e adattarsi permette di restare protagonisti del cambiamento.',
      },
      {
        title: 'IL TUO PROSSIMO PASSO INIZIA QUI.',
        body: 'Non serve sapere tutto per iniziare. Basta scegliere una direzione, fare il primo passo e restare aperti: ogni nuova conoscenza può aprire una porta.',
      },
    ],
  },
};

export type WorldChaptersMap = Record<LanguageCode, WorldSectionExtra>;
