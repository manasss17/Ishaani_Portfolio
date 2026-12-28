const projects = [
  {title:'Bite Into Bliss', category:'Food advertising', image:1, post:'DeEm758jXOn', description:'A vibrant food poster built around warm amber tones, oversized type and a dramatic melted-cheese visual.'},
  {title:'Pure Sound', category:'Audio advertising', image:2, post:'Dd_sQpajbcv', description:'A headphone campaign design with a deep burgundy palette, product-focused lighting and bold typographic contrast.'},
  {title:'Dark Cocoa', category:'Food advertising', image:3, post:'Dd851BLjUQW', description:'A rich, chocolate-toned donut poster using repeated display lettering and a layered product composition.'},
  {title:'BMW M4', category:'Automotive advertising', image:4, post:'Dd6UYXIDTPp', description:'An electric-blue automotive composition with prominent brand typography and a high-contrast vehicle presentation.'},
  {title:'Dior', category:'Fashion advertising', image:5, post:'Dd35ZEXjcTc', description:'A fashion poster combining sculptural lettering, a neutral palette and a softly lit footwear composition.'},
  {title:'LinkBuds Fit', category:'Audio advertising', image:6, post:'Dd1YIszDe3n', description:'A mint-toned product composition with flowing forms and a clean hierarchy for the audio features.'},
  {title:'Gazelle', category:'Sport advertising', image:7, post:'DdywWx0DRR_', description:'A dark, atmospheric footwear poster with elegant display type and a focused product arrangement.'},
  {title:'Beauty Beyond the Frame', category:'Beauty editorial', image:8, post:'DdwKjCZDSDC', description:'An editorial beauty composition with warm portrait tones, layered framing and expressive typography.'},
  {title:'Taste the Feeling', category:'Beverage advertising', image:9, post:'Ddt2SY5Dbve', description:'A vivid red beverage poster with a chilled product scene and strong editorial lettering.'},
  {title:'Simplify Solutions', category:'Supplied motion reel', reel:true, description:'A supplied motion graphics reel featuring animated business software scenes, dashboards and product illustrations.'}
];
const grid = document.querySelector('#project-grid');
const dialog = document.querySelector('#detail');
let lastTrigger;
projects.forEach((p, i) => {
  const card = document.createElement('button');
  card.className = 'project';
  card.dataset.kind = p.reel ? 'motion' : 'campaign';
  const src = p.reel ? './reel-still.jpg' : './orivus-' + p.image + '.jpg';
  card.innerHTML = '<div class="poster ' + (p.reel ? 'reel-poster' : '') + '"><img loading="lazy" src="' + src + '" alt="">' + (p.reel ? '<span class="play" aria-hidden="true">▶</span>' : '') + '</div><div class="project-caption"><div><small>' + String(i+1).padStart(2,'0') + ' / ' + p.category.toUpperCase() + '</small><h3>' + p.title + '</h3></div><span class="arrow" aria-hidden="true">↗</span></div>';
  card.addEventListener('click', () => {
    lastTrigger = card;
    const visual = document.querySelector('#detail-visual');
    visual.replaceChildren();
    if (p.reel) {
      const video = document.createElement('video');
      video.controls = true;
      video.playsInline = true;
      video.poster = src;
      video.src = './motion-reel.mp4';
      visual.append(video);
    } else {
      const img = document.createElement('img');
      img.src = src;
      img.alt = p.title + ' poster from Orivus Designs';
      visual.append(img);
    }
    document.querySelector('#detail-kicker').textContent = p.category + (p.reel ? '' : ' / Orivus Designs');
    document.querySelector('#detail-title').textContent = p.title;
    const description = document.querySelector('#detail-description');
    description.textContent = p.description;
    if (p.post) {
      const link = document.createElement('a');
      link.className = 'social-link';
      link.href = 'https://www.instagram.com/orivus_designs/p/' + p.post + '/';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = 'View original Instagram post ↗';
      description.append(document.createElement('br'), link);
    }
    dialog.showModal();
  });
  grid.append(card);
});
document.querySelector('.close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => {
  document.querySelector('#detail-visual').replaceChildren();
  if (lastTrigger) lastTrigger.focus();
});
document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(b => {
      b.classList.toggle('active', b === button);
      b.setAttribute('aria-pressed', String(b === button));
    });
    grid.querySelectorAll('.project').forEach(card => {
      card.hidden = button.dataset.filter !== 'all' && card.dataset.kind !== button.dataset.filter;
    });
  });
});
const motionButton = document.querySelector('#motion');
let paused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function updateMotion() {
  document.body.classList.toggle('paused', paused);
  motionButton.setAttribute('aria-pressed', String(paused));
  motionButton.title = paused ? 'Resume animations' : 'Pause animations';
  motionButton.querySelector('.motion-icon').textContent = paused ? '▶' : 'Ⅱ';
  motionButton.querySelector('.motion-label').textContent = paused ? 'Motion off' : 'Motion on';
}
motionButton.addEventListener('click', () => { paused = !paused; updateMotion(); });
updateMotion();
if ('IntersectionObserver' in window && !paused) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('waiting');
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {threshold:0.08});
  grid.querySelectorAll('.project').forEach(card => {
    card.classList.add('waiting');
    observer.observe(card);
  });
  motionButton.addEventListener('click', () => {
    if (paused) {
      grid.querySelectorAll('.waiting').forEach(card => card.classList.remove('waiting'));
      observer.disconnect();
    }
  });
}
