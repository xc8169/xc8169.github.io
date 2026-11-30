const projectData = {
  flow: {
    status: 'SPE ATCE 2025 · LABORATORY STUDY', title: 'Oil–water flow monitoring',
    intro: 'Can a fiber wrapped around a pipe help distinguish the oil and water flowing inside it? I investigated how different acoustic frequency bands respond to the two phases.',
    facts: [['Setting', 'HiBay flow loop'], ['Test matrix', '16 flow conditions'], ['Measurements', 'DAS + high-speed video']],
    video: { file: 'flow-0p5ms-wc40.mp4', poster: 'flow-0p5ms-wc40.webp', caption: 'High-speed footage at approximately 0.5 m/s mixture velocity and 40% water cut. Excerpt from the ATCE 2025 presentation, with its playback speed retained.' },
    sections: [
      ['The problem', 'Oil and water have relatively similar physical and acoustic properties. Their changing interfaces and flow regimes make phase-specific flow estimation challenging.'],
      ['My contribution', 'I developed spectral processing and phase-rate estimation workflows, compared DAS observations with synchronized video and independent rate measurements, and investigated which frequency bands contained complementary information about oil and water.'],
      ['What the study showed', 'The 100–500 Hz band was most strongly associated with water rate, while lower-frequency bands were more informative for oil and total rate. The study reported water-rate R² = 0.97 and oil-rate R² = 0.84 for the 16 tested conditions. Water-cut estimation was less accurate (R² = 0.59).']
    ],
    figures: [['flow-experiment.webp', 'Synchronized video, DAS spectrogram, and independently measured flow rates from the HiBay experiment.'], ['phase-rate-validation.webp', 'DAS-derived versus measured water and oil rates. Dashed lines indicate ±20% deviation; these results describe the laboratory test matrix.']],
    note: 'Scope of the evidence: these are laboratory results under the tested installation and operating conditions. They do not establish performance on unseen field installations.',
    links: [['Read SPE conference manuscript', 'assets/Chuang-Xiao-SPE-2025.pdf']]
  },
  icv: {
    status: 'SENSORS 2026 · PEER-REVIEWED', title: 'Inflow monitoring with control valves',
    intro: 'A flow-control valve creates a repeatable acoustic source. I used that connection to investigate how distributed sensing can support inflow diagnostics.',
    facts: [['Test program', '118 stable tests'], ['Sensing sections', '5 fiber sections'], ['Study', 'Controlled flow loop']],
    sections: [
      ['The problem', 'Production monitoring requires knowledge of local inflow. Spectral amplitude alone changes with valve opening, installation geometry, and coupling, which makes interpretation difficult.'],
      ['My contribution', 'I developed a processing workflow for stable test intervals, extracted frequency-band amplitudes, and investigated interpretable models linking DAS response with pressure loss, inflow, and valve geometry.'],
      ['What the study showed', 'Calibrated pressure-drop and rate estimates followed reference measurements across the controlled test range. Most median estimates across the 118 tests were within ±20% of the reference. This is not a universal error bound; low-signal conditions and installation effects remain important. Water-cut prediction remained challenging.']
    ],
    figures: [['icv-setup.webp', 'Intelligent-completion test geometry and the straight and helically wrapped fiber sections.'], ['icv-validation.webp', 'Representative Straight 12 section: estimated versus measured pressure drop and inflow rate.']],
    note: 'Publication: Xiao, Jin & Fan, Sensors 26(12), 3729 (2026). The validation concerns controlled experiments; field deployment requires further calibration and validation.',
    links: [['Read the published article', 'https://doi.org/10.3390/s26123729']]
  },
  inversion: {
    status: 'ONGOING RESEARCH · SYNTHETIC VALIDATION', title: 'Physics-based flow inversion',
    intro: 'Why does the same acoustic amplitude–flow model behave differently across experiments? My current research examines the physical mechanisms behind that variability.',
    facts: [['Framework', 'Source–structure–sensor'], ['Modeling', 'Wall-pressure scaling'], ['Inversion stage', 'Synthetic studies']],
    sections: [
      ['The research question', 'Turbulent wall pressure excites the pipe, structural resonances filter that excitation, and the fiber and interrogator shape the final measurement. A change in any part of this chain can change the apparent amplitude–flow relationship.'],
      ['My approach', 'I use Goody’s wall-pressure spectrum as a reduced-order reference, compare nondimensional spectral trends across flow-loop datasets, and investigate how structural filtering creates narrow peaks from a broadband source. I am also developing constrained zonal-flow inversion with uncertainty analysis.'],
      ['What has been demonstrated so far', 'Structural simulations show spatially varying resonance patterns. Noise-free synthetic recovery checks implementation consistency, while noise tests probe sensitivity. These studies guide model development but do not provide independent evidence of field performance.']
    ],
    figures: [['structural-response.webp', 'Simulated frequency–distance response showing structural modes under broadband excitation.'], ['synthetic-inversion.webp', 'Noise-free recovery in a six-zone synthetic example. This is an implementation check, not field validation.']],
    note: 'Research in progress. Goody’s model is used as a spectral-scaling reference rather than an exact description of internal multiphase pipe flow. Structural transfer and fiber coupling remain calibration and uncertainty questions.',
    links: []
  },
  seafloor: {
    status: 'ONGOING RESEARCH · PRELIMINARY RESULTS', title: 'Seafloor DAS response and coupling',
    intro: 'A dense array is useful only when we understand its response. I investigate how fiber direction, dynamic range, and seabed coupling affect offshore DAS measurements.',
    facts: [['Application', 'Seafloor DAS'], ['Methods', 'Active + passive analysis'], ['Focus', 'Coupling & response']],
    sections: [
      ['The challenge', 'The recorded signal depends on more than the incoming wave. Cable orientation, gauge-length averaging, coupling, and saturation can influence amplitudes and the reliability of interpretation.'],
      ['My contribution', 'I develop shot-gather quality-control workflows and investigate neighboring-channel coherence, travel-time behavior, amplitude variation, and frequency–wavenumber analysis to diagnose the sensing response.'],
      ['Current direction', 'The ongoing work evaluates how active-source observations and passive-wave dispersion can inform coupling assessment and shallow sediment interpretation. The figures shown here are preliminary examples that motivate further validation.']
    ],
    figures: [['seafloor-wavefield.webp', 'Preliminary shot-gather, coherence, and amplitude diagnostics for investigating saturation and response.'], ['seafloor-dispersion.webp', 'Preliminary dispersion example motivating shallow shear-wave velocity inversion and uncertainty analysis.']],
    note: 'Research in progress. These figures illustrate diagnostic and inversion questions under investigation; they are not presented as completed or independently validated monitoring products.',
    links: []
  }
};

const dialog = document.querySelector('#project-dialog');
const content = document.querySelector('#dialog-content');
let lastProjectTrigger;
function openProject(key, trigger) {
  const p = projectData[key];
  if (!p) return;
  document.querySelectorAll('video').forEach(video => video.pause());
  lastProjectTrigger = trigger;
  content.replaceChildren();
  const tag = document.createElement('span'); tag.className = 'status status-outline'; tag.textContent = p.status;
  const title = document.createElement('h2'); title.id = 'dialog-title'; title.textContent = p.title;
  const intro = document.createElement('p'); intro.className = 'dialog-lede'; intro.textContent = p.intro;
  const facts = document.createElement('dl'); facts.className = 'case-facts';
  for (const [label, value] of p.facts) { const item = document.createElement('div'); const dt = document.createElement('dt'); dt.textContent = label; const dd = document.createElement('dd'); dd.textContent = value; item.append(dt, dd); facts.append(item); }
  content.append(tag, title, intro, facts);
  if (p.video) {
    const figure = document.createElement('figure'); figure.className = 'case-figure case-video';
    const video = document.createElement('video'); video.controls = true; video.muted = true; video.playsInline = true; video.loop = true; video.preload = 'none'; video.src = `assets/flow-videos/${p.video.file}`; video.poster = `assets/flow-videos/${p.video.poster}`; video.setAttribute('aria-label', p.video.caption);
    const caption = document.createElement('figcaption'); caption.textContent = p.video.caption;
    const compare = document.createElement('a'); compare.className = 'text-link'; compare.href = 'experiments.html'; compare.textContent = 'Compare all 16 flow conditions'; compare.addEventListener('click', () => dialog.close());
    figure.append(video, caption, compare); content.append(figure);
  }
  for (const [heading, text] of p.sections) { const section = document.createElement('section'); section.className = 'case-section'; const h = document.createElement('h3'); h.textContent = heading; const t = document.createElement('p'); t.textContent = text; section.append(h, t); content.append(section); }
  for (const [file, caption] of p.figures) { const figure = document.createElement('figure'); figure.className = 'case-figure'; const img = document.createElement('img'); img.src = `assets/${file}`; img.alt = caption; const cap = document.createElement('figcaption'); cap.textContent = caption; figure.append(img, cap); content.append(figure); }
  const note = document.createElement('p'); note.className = 'case-note'; note.textContent = p.note; content.append(note);
  const links = document.createElement('div'); links.className = 'case-links';
  for (const [label, url] of p.links) { const a = document.createElement('a'); a.className = 'text-link'; a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = label; links.append(a); }
  content.append(links);
  document.body.classList.add('dialog-open'); dialog.showModal(); dialog.scrollTop = 0;
  document.querySelector('.dialog-close').focus();
}
document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => openProject(button.dataset.project, button)));
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } });
dialog.addEventListener('close', () => { dialog.querySelectorAll('video').forEach(video => video.pause()); document.body.classList.remove('dialog-open'); lastProjectTrigger?.focus(); });

