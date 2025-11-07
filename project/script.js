/* ========== Helpers ========== */
const $ = (sel, parent = document) => parent.querySelector(sel);
const $$ = (sel, parent = document) => Array.from(parent.querySelectorAll(sel));

/* ========== Footer Year ========== */
const yearEl = $('#year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ========== Section 1: Yoga Poses Grid ========== */
/**
 * Replace the img values below with your own image URLs.
 * A fallback placeholder will load if an image fails.
 */ 
const POSES = [
  {
    title: 'Cat-Cow (Marjaryasana/Bitilasana)',
    area: 'Spine & Back',
    img: 'marjar.jpg',
    text: 'Mobilizes the spine through gentle flexion and extension; relieves back tension and synchronizes breath with movement.'
  },
  {
    title: "Child's Pose (Balasana)",
    area: 'Lower Back & Hips',
    img: 'balasana.avif',
    text: 'A restorative kneeling pose that gently stretches the lower back, hips, and thighs. Calms the mind and provides grounding.'
  },
  {
    title: 'Downward Dog (Adho Mukha Svanasana)',
    area: 'Shoulders & Hamstrings',
    img: 'downward_dog.webp',
    text: 'An inverted V-shape pose that lengthens the posterior chain, builds shoulder strength, and energizes the body.'
  },
  {
    title: 'Bridge Pose (Setu Bandhasana)',
    area: 'Glutes & Spine',
    img: 'setu.jpg',
    text: 'A backbend performed lying on your back, lifting hips toward the ceiling. Strengthens glutes and back; opens the chest.'
  },
  {
    title: 'Warrior II (Virabhadrasana II)',
    area: 'Legs & Hips',
    img: 'virbha.avif',
    text: 'A standing pose with one leg forward in a lunge and arms extended. Builds strength, opens hips, and improves focus.'
  },
  {
    title: 'Tree Pose (Vrikshasana)',
    area: 'Balance & Core',
    img: 'treee.avif',
    text: 'A one-legged balancing pose that enhances balance, strengthens legs, engages the core, and improves concentration.'
  },
  {
    title: 'Cobra (Bhujangasana)',
    area: 'Back & Chest',
    img: 'cobra.avif',
    text: 'A gentle backbend from prone, lifting the chest. Strengthens the spine and opens the chest and lungs.'
  },
  {
    title: 'Seated Forward Fold (Paschimottanasana)',
    area: 'Hamstrings',
    img: 'pasch.jpg',
    text: 'A seated pose folding forward from the hips. Deep stretch for the back body while calming the mind.'
  },
  {
    title: 'Supine Twist (Jathara Parivartanasana)',
    area: 'Spine & Digestion',
    img: 'supine.jpg',
    text: 'A reclining twist that releases spinal tension, massages abdominal organs, and promotes relaxation.'
  }
];

const posesGrid = $('#posesGrid');
if (posesGrid) {
  posesGrid.innerHTML = POSES.map(p => `
    <article class="pose-card card" role="listitem">
      <div class="pose-media">
        <img
          src="${p.img}"
          alt="${p.title}"
          loading="lazy"
          onerror="this.onerror=null;this.src='https://source.unsplash.com/1200x800/?yoga,pose';"
        />
      </div>
      <div class="pose-body">
        <div class="pose-area">${p.area}</div>
        <h3 class="pose-title">${p.title}</h3>
        <p class="pose-text">${p.text}</p>
      </div>
    </article>
  `).join('');
}

/* ========== Tabs ========== */
const tabs = $$(".nav a[data-tab]");
const panels = $$(".tab-panel");

const activateTab = (name) => {
  tabs.forEach(t => t.classList.toggle('active', t.dataset.tab === name));
  panels.forEach(p => p.classList.toggle('active', p.id === name));
  window.scrollTo({ top: 0, behavior: 'auto' });
};

tabs.forEach(t => t.addEventListener('click', (e) => {
  e.preventDefault();
  activateTab(t.dataset.tab);
}));

// Ensure default active on load
activateTab('poses');

/* ========== Section 2: BMI Calculator ========== */
const bmiForm = $('#bmiForm');
const ageInput = $('#age');
const heightInput = $('#height');
const weightInput = $('#weight');
const genderInput = $('#gender');
const bmiResult = $('#bmiResult');
const bmiValueEl = $('#bmiValue');
const bmiCategoryEl = $('#bmiCategory');
const dietList = $('#dietList');
const ageNote = $('#ageNote');

const classifyBmi = (bmi) => {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
};

const dietPlans = {
  Underweight: [
    'Increase calorie intake with nutrient-dense foods (nuts, seeds, avocado).',
    'Add 20–30 g protein each meal (eggs, legumes, Greek yogurt).',
    'Whole grains and healthy fats to support steady weight gain.',
    '3 meals + 2 snacks; strength training 2–3x/week.'
  ],
  Normal: [
    'Balanced plate: 1/2 veggies, 1/4 protein, 1/4 whole grains.',
    'Hydrate well; limit sugary drinks; prioritize fiber (25–35 g/day).',
    'Protein at each meal (fish, tofu, chicken, lentils).',
    'Stay active 150+ minutes/week; include mobility & yoga.'
  ],
  Overweight: [
    'Create mild calorie deficit; avoid ultra-processed foods.',
    'High-fiber veggies, lean proteins, healthy fats (olive oil, nuts).',
    'Control portions; mindful eating; reduce late-night snacking.',
    'Walk 30–45 min daily; add resistance training 2–3x/week.'
  ],
  Obese: [
    'Consult a healthcare provider for a tailored plan.',
    'Focus on whole foods; reduce refined carbs and sugary beverages.',
    'Increase NEAT (daily movement) and begin low-impact cardio.',
    'Prioritize sleep and stress management (yoga/meditation).'
  ]
};

const toNum = (n) => Number.parseFloat(n);

if (bmiForm) {
  bmiForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const a = Number.parseInt(ageInput.value, 10);
    const h = toNum(heightInput.value);
    const w = toNum(weightInput.value);

    if (!a || a < 5 || a > 120 || !h || !w || h <= 0 || w <= 0) return;

    const meters = h / 100;
    const bmi = w / (meters * meters);
    const bmiRounded = Math.round(bmi * 10) / 10; // one decimal
    const category = classifyBmi(bmiRounded);

    bmiValueEl.textContent = bmiRounded.toFixed(1);
    bmiCategoryEl.textContent = category;

    dietList.innerHTML = dietPlans[category].map(i => `<li>${i}</li>`).join('');
    ageNote.textContent = `Age noted: ${a} years.`;
    bmiResult.classList.remove('hidden');
  });

  $('#resetBmi').addEventListener('click', () => {
    bmiForm.reset();
    bmiResult.classList.add('hidden');
    bmiValueEl.textContent = '-';
    bmiCategoryEl.textContent = '-';
    dietList.innerHTML = '';
    ageNote.textContent = '';
  });
}

/* ========== Section 3: Meditation / Breathing ========== */
const techniqueSelect = $('#technique');
const durationSelect = $('#duration');
const startBtn = $('#startMeditation');
const pauseBtn = $('#pauseMeditation');
const resetBtn = $('#resetMeditation');
const breathStage = $('#breathStage');
const orb = $('#orb');
const timerEl = $('#sessionTimer');

let sessionTotal = Number.parseInt(durationSelect?.value || '300', 10);
let remaining = sessionTotal;
let running = false;
let stageTimer = null;
let sessionTimer = null;
let stageIndex = 0;

const pad = (n) => (n < 10 ? `0${n}` : `${n}`);
const fmt = (s) => `${pad(Math.floor(s/60))}:${pad(Math.floor(s%60))}`;

const TECHNIQUES = {
  box: [
    { name: 'Inhale', seconds: 4, class: 'inhale' },
    { name: 'Hold', seconds: 4, class: 'hold' },
    { name: 'Exhale', seconds: 4, class: 'exhale' },
    { name: 'Hold', seconds: 4, class: 'hold' }
  ],
  '478': [
    { name: 'Inhale', seconds: 4, class: 'inhale' },
    { name: 'Hold', seconds: 7, class: 'hold' },
    { name: 'Exhale', seconds: 8, class: 'exhale' }
  ],
  mindful: [
    { name: 'Inhale', seconds: 5, class: 'inhale' },
    { name: 'Exhale', seconds: 5, class: 'exhale' }
  ]
};

let cycle = TECHNIQUES[techniqueSelect?.value || 'box'];

const updateTimer = () => { if (timerEl) timerEl.textContent = fmt(remaining); };

const setStage = (i) => {
  const s = cycle[i % cycle.length];
  breathStage.textContent = s.name;
  orb.classList.remove('inhale', 'hold', 'exhale');
  if (s.class) orb.classList.add(s.class);
};

const runStage = () => {
  if (!running) return;
  const s = cycle[stageIndex % cycle.length];
  setStage(stageIndex);
  let t = s.seconds;
  clearInterval(stageTimer);
  stageTimer = setInterval(() => {
    if (!running) return;
    t -= 1;
    if (t <= 0) {
      stageIndex += 1;
      clearInterval(stageTimer);
      runStage();
    }
  }, 1000);
};

const stopSession = () => {
  running = false;
  clearInterval(sessionTimer);
  clearInterval(stageTimer);
};

const startSession = () => {
  if (running) return;
  running = true;
  sessionTotal = Number.parseInt(durationSelect.value, 10);
  if (remaining <= 0 || remaining > sessionTotal) remaining = sessionTotal;
  updateTimer();

  runStage();
  clearInterval(sessionTimer);
  sessionTimer = setInterval(() => {
    if (!running) return;
    remaining -= 1;
    updateTimer();
    if (remaining <= 0) {
      stopSession();
      breathStage.textContent = 'Complete';
      orb.classList.remove('inhale', 'hold', 'exhale');
      pauseBtn.textContent = 'Pause';
    }
  }, 1000);
};

const resetSession = () => {
  stopSession();
  stageIndex = 0;
  cycle = TECHNIQUES[techniqueSelect.value];
  remaining = Number.parseInt(durationSelect.value, 10);
  breathStage.textContent = 'Ready';
  orb.classList.remove('inhale', 'hold', 'exhale');
  updateTimer();
  pauseBtn.textContent = 'Pause';
};

if (startBtn && pauseBtn && resetBtn) {
  startBtn.addEventListener('click', startSession);
  pauseBtn.addEventListener('click', () => {
    if (running) {
      stopSession();
      pauseBtn.textContent = 'Resume';
    } else {
      startSession();
      pauseBtn.textContent = 'Pause';
    }
  });
  resetBtn.addEventListener('click', resetSession);
  techniqueSelect.addEventListener('change', () => { cycle = TECHNIQUES[techniqueSelect.value]; stageIndex = 0; });
  durationSelect.addEventListener('change', () => { remaining = Number.parseInt(durationSelect.value, 10); updateTimer(); });
  // Initialize
  resetSession();
}

/* ========== Daily Tip / Motivation Quote ========== */
const TIPS = [
  'Breathe deeply: longer exhales activate your relaxation response.',
  'Consistency beats intensity. 10 minutes daily > 70 minutes weekly.',
  'Hydrate early. A glass of water after waking boosts alertness.',
  'Slow, mindful movements improve balance and reduce injury risk.',
  'Prioritize sleep; it’s the foundation of recovery and weight balance.',
  'Gratitude journaling for 2 minutes can shift your mindset for the day.',
  'Protein at breakfast helps control appetite and energy levels.',
  'Practice nasal breathing during walks for calm, steady focus.',
  'Short posture checks reduce neck and back strain throughout the day.',
  'Remember: progress is non-linear—show up and keep going.'
];

const dailyTipEl = $('#dailyTipText');
if (dailyTipEl) {
  const today = new Date();
  const key = `${today.getFullYear()}-${today.getMonth()+1}-${today.getDate()}`;
  let hash = 0;
  for (let i = 0; i < key.length; i++) hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  const idx = hash % TIPS.length;
  dailyTipEl.textContent = TIPS[idx];
}
