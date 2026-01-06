const sections = {
  intro: {
    title: 'Introduzione',
    status: 'Statement e principi',
    description: 'Visione generale del portfolio, manifesto e approccio progettuale.',
    highlights: ['Principi guida e valori di design', 'Esperienze più significative', 'Obiettivi per i progetti futuri'],
    note: 'Mantieni questa sezione concisa e orientata al valore che puoi offrire.',
    tags: ['Manifesto', 'Metodo', 'Valori'],
  },
  'case-studies': {
    title: 'Case Studies',
    status: 'UX, UI, prototipi',
    description: 'Esempi di progetti con insight sul processo, sulle sfide e sui risultati.',
    highlights: ['Brief, obiettivi e metriche di successo', 'Strumenti usati e flussi di lavoro', 'Impatto per utenti e business'],
    note: 'Aggiungi link a prototipi o video demo per un valore extra.',
    tags: ['Processo', 'Test utenti', 'Design system'],
  },
  visuals: {
    title: 'Visuals',
    status: 'Illustrazioni e layout',
    description: 'Selezione di composizioni visive, layout editoriali e branding.',
    highlights: ['Moodboard e palette di riferimento', 'Declinazioni responsive e accessibili', 'Animazioni micro e transizioni'],
    note: 'Inserisci immagini ad alta risoluzione ottimizzate per il web.',
    tags: ['Poster', 'Stile', 'Palette'],
  },
  about: {
    title: 'About',
    status: 'Profilo e contatti',
    description: 'Profilo personale, collaborazioni e canali di contatto preferiti.',
    highlights: ['Competenze chiave e tool', 'Collaborazioni, clienti o premi', 'Disponibilità e call-to-action'],
    note: 'Aggiungi un link a calendly o email per semplificare il contatto.',
    tags: ['Bio', 'Collaborazioni', 'Contatti'],
  },
};

const tocItems = document.querySelectorAll('.toc__item');
const pageStatus = document.getElementById('page-status');
const pageTitle = document.getElementById('page-title');
const pageDescription = document.getElementById('page-description');
const pageHighlights = document.getElementById('page-highlights');
const pageNote = document.getElementById('page-note');
const pageTags = document.getElementById('page-tags');

function updatePage(targetKey) {
  const nextSection = sections[targetKey];
  if (!nextSection) return;

  tocItems.forEach((item) => {
    const isActive = item.dataset.target === targetKey;
    item.classList.toggle('is-active', isActive);
    const button = item.querySelector('button');
    if (button) {
      button.setAttribute('aria-pressed', String(isActive));

      if (isActive) {
        button.setAttribute('aria-current', 'true');
        button.setAttribute('aria-describedby', 'page-description');
      } else {
        button.removeAttribute('aria-current');
        button.removeAttribute('aria-describedby');
      }
    }
  });

  pageStatus.textContent = `${nextSection.title} · ${nextSection.status}`;
  pageTitle.textContent = nextSection.title;
  pageDescription.textContent = nextSection.description;
  pageNote.textContent = nextSection.note;
  pageHighlights.replaceChildren(
    ...nextSection.highlights.map((point) => {
      const li = document.createElement('li');
      li.textContent = point;
      return li;
    })
  );

  pageTags.replaceChildren(
    ...nextSection.tags.map((tag) => {
      const span = document.createElement('span');
      span.className = 'tag';
      span.textContent = tag;
      return span;
    })
  );
}

tocItems.forEach((item) => {
  item.addEventListener('click', () => updatePage(item.dataset.target));
});

updatePage('intro');
