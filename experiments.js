const flowVideo = document.querySelector('#flow-video');
const velocitySelect = document.querySelector('#flow-velocity');
const waterCutSelect = document.querySelector('#flow-watercut');

function selectFlowCondition() {
  const resume = !flowVideo.paused;
  flowVideo.pause();
  const velocity = velocitySelect.value, waterCut = waterCutSelect.value;
  const stem = `assets/flow-videos/flow-${velocity.replace('.', 'p')}ms-wc${waterCut}`;
  const label = `Mixture velocity ≈ ${velocity} m/s · Water cut ${waterCut}%`;
  flowVideo.poster = `${stem}.webp`;
  flowVideo.src = `${stem}.mp4`;
  flowVideo.setAttribute('aria-label', `Oil–water flow at approximately ${velocity} metres per second and ${waterCut} percent water cut`);
  flowVideo.load();
  document.querySelector('#flow-selected-condition').textContent = label;
  document.querySelector('#flow-selection-status').textContent = `Selected: ${label}`;
  document.querySelector('#flow-video-download').href = `${stem}.mp4`;
  document.querySelector('#flow-video-error').hidden = true;
  if (resume) flowVideo.play().catch(() => { /* The native playback controls remain available. */ });
}
velocitySelect.addEventListener('change', selectFlowCondition);
waterCutSelect.addEventListener('change', selectFlowCondition);
flowVideo.addEventListener('error', () => {
  const error = document.querySelector('#flow-video-error');
  error.textContent = 'The video could not load. Try downloading the selected clip.';
  error.hidden = false;
});

let sceneLoaded = false;
document.querySelector('#sensing-demos').addEventListener('toggle', async event => {
  if (!event.currentTarget.open || sceneLoaded) return;
  sceneLoaded = true;
  try { await import('./scene.js'); }
  catch {
    document.querySelector('#scene-load-status').textContent = 'The 3D illustrations could not load in this browser.';
  }
});
