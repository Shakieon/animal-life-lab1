const rooms = [
  {
    id: 1,
    badge: '🥚',
    title: 'Room 1: Egg or Live Birth Challenge',
    mission: 'A baby animal is waiting behind the lab door. Choose the animal that gives birth to live young.',
    question: 'Which animal gives birth to live young?',
    options: [
      { text: 'Duck', icon: '🦆' },
      { text: 'Frog', icon: '🐸' },
      { text: 'Cow', icon: '🐄' },
      { text: 'Butterfly', icon: '🦋' }
    ],
    answer: 'Cow',
    fact: 'Cows are viviparous animals. Their babies grow inside the mother and are born alive.'
  },
  {
    id: 2,
    badge: '🧩',
    title: 'Room 2: Sort the Animals',
    mission: 'The animal sorter is broken! Help the lab classify the animal correctly.',
    question: 'Which of these animals is oviparous?',
    options: [
      { text: 'Human', icon: '👶' },
      { text: 'Elephant', icon: '🐘' },
      { text: 'Penguin', icon: '🐧' },
      { text: 'Dog', icon: '🐶' }
    ],
    answer: 'Penguin',
    fact: 'Penguins are birds, and all birds lay eggs.'
  },
  {
    id: 3,
    badge: '🐸',
    title: 'Room 3: Frog Metamorphosis Puzzle',
    mission: 'A frog life cycle machine needs the correct next stage to keep working.',
    question: 'What comes after tadpole in the frog life cycle?',
    options: [
      { text: 'Adult Frog', icon: '🐸' },
      { text: 'Egg', icon: '🥚' },
      { text: 'Young Frog', icon: '🌿' },
      { text: 'Tadpole with Legs', icon: '🦵' }
    ],
    answer: 'Tadpole with Legs',
    fact: 'The frog changes from egg → tadpole → tadpole with legs → young frog → adult frog.'
  },
  {
    id: 4,
    badge: '🦋',
    title: 'Room 4: Butterfly Life Cycle Wheel',
    mission: 'Spin the butterfly cycle wheel by choosing the missing stage.',
    question: 'Which stage comes before adult butterfly?',
    options: [
      { text: 'Larva', icon: '🐛' },
      { text: 'Pupa', icon: '🟤' },
      { text: 'Egg', icon: '🥚' },
      { text: 'Caterpillar', icon: '🐛' }
    ],
    answer: 'Pupa',
    fact: 'A butterfly has complete metamorphosis: egg → larva → pupa → adult.'
  },
  {
    id: 5,
    badge: '🪳',
    title: 'Room 5: Cockroach Stage Match',
    mission: 'Match the cockroach stages to open the insect cabinet.',
    question: 'A cockroach has how many main life cycle stages?',
    options: [
      { text: '2', icon: '2️⃣' },
      { text: '3', icon: '3️⃣' },
      { text: '4', icon: '4️⃣' },
      { text: '5', icon: '5️⃣' }
    ],
    answer: '3',
    fact: 'Cockroaches have incomplete metamorphosis: egg → nymph → adult.'
  },
  {
    id: 6,
    badge: '🔐',
    title: 'Final Quiz Vault',
    mission: 'You have reached the final vault. Answer correctly to earn your Science Champion Badge!',
    question: 'Animals reproduce mainly to...',
    options: [
      { text: 'Find food', icon: '🍎' },
      { text: 'Stay warm', icon: '🔥' },
      { text: 'Make young and continue their species', icon: '👶' },
      { text: 'Fly', icon: '🪽' }
    ],
    answer: 'Make young and continue their species',
    fact: 'Reproduction helps animals make offspring so their species can continue.'
  }
];

let started = false;
let currentRoom = 0;
let score = 0;
let selected = null;
let showResult = false;
let earnedBadges = [];

const app = document.getElementById('app');

function render() {
  if (!started) return renderStart();
  if (currentRoom >= rooms.length) return renderResults();
  return renderGame();
}

function renderStart() {
  const animals = ['🦆', '🐄', '🐸', '🦋', '🪳', '🐧', '🐘', '👶', '🥚'];

  app.innerHTML = `
    <section class="screen">
      <div class="card">
        <div class="start-grid">
          <div class="start-content">
            <div class="hero-icon">🧬</div>
            <h1>Animal Life Lab</h1>
            <p class="subtitle">A Grade 5/6 Science Adventure Game about reproduction in animals.</p>
            <div class="checklist">
              <p>✅ Learn oviparous and viviparous animals</p>
              <p>✅ Solve life cycle puzzles</p>
              <p>✅ Unlock the final quiz vault</p>
              <p>✅ Earn your Science Champion Badge</p>
            </div>
            <button class="primary-btn" onclick="startGame()">Start Mission</button>
          </div>
          <div class="animal-panel">
            ${animals.map(icon => `<div class="animal-tile">${icon}</div>`).join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderGame() {
  const room = rooms[currentRoom];
  const progress = Math.round((currentRoom / rooms.length) * 100);

  app.innerHTML = `
    <section class="screen">
      <div class="game-wrap">
        <div class="topbar">
          <div>
            <h1>Animal Life Lab 🧬</h1>
            <p>Unlock every room by answering the science challenge.</p>
          </div>
          <div class="score-box">
            <span>Score</span>
            <strong>${score} / ${rooms.length}</strong>
          </div>
        </div>

        <div class="progress">
          <div class="progress-fill" style="width: ${progress}%"></div>
        </div>

        <div class="game-grid">
          <aside class="map-card">
            <h3>Lab Room Map</h3>
            ${rooms.map((r, index) => {
              const completed = index < currentRoom;
              const unlocked = index <= currentRoom;
              return `
                <div class="map-item ${index === currentRoom ? 'current' : ''}">
                  <div class="map-icon">${completed ? '✅' : unlocked ? r.badge : '🔒'}</div>
                  <div>
                    <div class="map-title">Room ${r.id}</div>
                    <div class="map-status">${completed ? 'Unlocked' : index === currentRoom ? 'Current Mission' : 'Locked'}</div>
                  </div>
                </div>
              `;
            }).join('')}
          </aside>

          <section class="room-card">
            <div class="room-header">
              <div class="room-badge">${room.badge}</div>
              <h2>${room.title}</h2>
              <p>${room.mission}</p>
            </div>

            <div class="room-body">
              <p class="question">${room.question}</p>

              <div class="options">
                ${room.options.map(option => {
                  let className = '';
                  if (showResult) {
                    if (option.text === room.answer) className = 'correct';
                    else if (option.text === selected) className = 'wrong';
                  }

                  return `
                    <button class="option-btn ${className}" onclick="chooseAnswer('${escapeQuotes(option.text)}')" ${showResult ? 'disabled' : ''}>
                      <div class="option-content">
                        <span class="option-icon">${option.icon}</span>
                        <span class="option-text">${option.text}</span>
                      </div>
                    </button>
                  `;
                }).join('')}
              </div>

              ${showResult ? `
                <div class="feedback">
                  ${selected === room.answer 
                    ? `<div class="feedback-title good">✅ Correct! Room unlocked.</div>` 
                    : `<div class="feedback-title bad">❌ Not quite. Correct answer: ${room.answer}</div>`
                  }
                  <div class="fact-box">⭐ ${room.fact}</div>
                  <button class="primary-btn" onclick="nextRoom()">
                    ${currentRoom === rooms.length - 1 ? 'Open Final Results' : 'Next Room'}
                  </button>
                </div>
              ` : ''}
            </div>
          </section>
        </div>
      </div>
    </section>
  `;
}

function renderResults() {
  const percent = Math.round((score / rooms.length) * 100);
  const achievement = percent >= 80 ? 'Science Champion 🏆' : percent >= 50 ? 'Animal Explorer ⭐' : 'Keep Practicing 🌱';

  app.innerHTML = `
    <section class="result-screen">
      <div class="result-card">
        <div class="trophy">🏆</div>
        <h1>Animal Life Lab Complete!</h1>
        <p class="final-score">Final Score: ${score} / ${rooms.length}</p>
        <p class="achievement">Achievement: ${achievement}</p>
        <div class="badges">
          <strong>Badges Collected</strong>
          <div class="badge-list">${earnedBadges.length ? earnedBadges.join(' ') : 'Try again to collect badges!'}</div>
        </div>
        <p>You reviewed oviparous animals, viviparous animals, metamorphosis, and animal life cycles.</p>
        <button class="primary-btn" onclick="restartGame()">Play Again</button>
      </div>
    </section>
  `;
}

function startGame() {
  started = true;
  render();
}

function chooseAnswer(answer) {
  if (showResult) return;

  selected = answer;
  showResult = true;

  const room = rooms[currentRoom];
  if (answer === room.answer) {
    score += 1;
    earnedBadges.push(room.badge);
  }

  render();
}

function nextRoom() {
  currentRoom += 1;
  selected = null;
  showResult = false;
  render();
}

function restartGame() {
  started = false;
  currentRoom = 0;
  score = 0;
  selected = null;
  showResult = false;
  earnedBadges = [];
  render();
}

function escapeQuotes(text) {
  return text.replace(/'/g, "\\'");
}

render();
