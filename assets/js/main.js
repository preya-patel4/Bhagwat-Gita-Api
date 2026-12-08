/**
 * Bhagavad Gita Official Interactive Engine
 * Handles navigation, interactive search, theme toggling, audio chanting, and dynamic UI
 */

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbarDropdown();
  initGlobalSearch();
  initProblemSolver();
  initAudioSynthesizer();
  initNewsletterToast();
  initBookmarkSystem();
});

// THEME TOGGLE
function initTheme() {
  const savedTheme = localStorage.getItem('gita_theme') || 'light';
  document.documentElement.setAttribute('data-theme', savedTheme);
  document.documentElement.setAttribute('data-bs-theme', savedTheme);
  updateThemeIcons(savedTheme);

  const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');
  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const current = document.documentElement.getAttribute('data-theme') || 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      document.documentElement.setAttribute('data-bs-theme', next);
      localStorage.setItem('gita_theme', next);
      updateThemeIcons(next);
      showToast(next === 'dark' ? 'Dark Mode Activated 🌙' : 'Light Mode Activated ☀️');
    });
  });
}

function updateThemeIcons(theme) {
  const themeIcons = document.querySelectorAll('.theme-toggle-icon');
  themeIcons.forEach(icon => {
    if (theme === 'dark') {
      icon.className = 'bi bi-sun-fill theme-toggle-icon text-warning';
    } else {
      icon.className = 'bi bi-moon-stars-fill theme-toggle-icon';
    }
  });
}

// NAVBAR CHAPTERS DROPDOWN
function initNavbarDropdown() {
  const dropdownContainers = document.querySelectorAll('.navbar-chapters-dropdown');
  if (!dropdownContainers.length || !window.GITA_DATA) return;

  dropdownContainers.forEach(container => {
    container.innerHTML = '';
    window.GITA_DATA.chapters.forEach(ch => {
      const li = document.createElement('li');
      li.innerHTML = `
        <a class="dropdown-item d-flex justify-content-between align-items-center py-2" href="${ch.slug}">
          <div>
            <strong>Chapter ${ch.number}</strong>
            <div class="small text-muted">${ch.name}</div>
          </div>
          <span class="badge bg-light text-dark border ms-2">${ch.verses_count}v</span>
        </a>
      `;
      container.appendChild(li);
    });
  });
}

// GLOBAL SEARCH MODAL & INSTANT FILTER
function initGlobalSearch() {
  const searchInputs = document.querySelectorAll('.global-search-input');
  const searchModalEl = document.getElementById('searchModal');
  const searchResultsContainer = document.getElementById('searchResultsList');

  if (!searchInputs.length) return;

  searchInputs.forEach(input => {
    input.addEventListener('focus', () => {
      if (searchModalEl && window.bootstrap) {
        const modal = new bootstrap.Modal(searchModalEl);
        modal.show();
        setTimeout(() => {
          const modalInput = document.getElementById('modalSearchField');
          if (modalInput) modalInput.focus();
        }, 400);
      }
    });
  });

  const modalSearchField = document.getElementById('modalSearchField');
  if (modalSearchField && searchResultsContainer && window.GITA_DATA) {
    modalSearchField.addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      if (!q) {
        searchResultsContainer.innerHTML = `
          <div class="text-center py-4 text-muted">
            <i class="bi bi-search display-6 d-block mb-2"></i>
            Type keywords like <em>Karma</em>, <em>Arjuna</em>, <em>Yoga</em>, <em>Bhakti</em>, or chapter number...
          </div>
        `;
        return;
      }

      // Filter chapters & verses
      const matchedChapters = window.GITA_DATA.chapters.filter(ch => 
        ch.name.toLowerCase().includes(q) ||
        ch.sanskrit.toLowerCase().includes(q) ||
        ch.translation.toLowerCase().includes(q) ||
        ch.summary.toLowerCase().includes(q) ||
        `chapter ${ch.number}`.includes(q)
      );

      const matchedVerses = window.GITA_DATA.verses.filter(v =>
        v.translation.toLowerCase().includes(q) ||
        v.ref.toLowerCase().includes(q) ||
        v.sanskrit.toLowerCase().includes(q) ||
        v.commentary.toLowerCase().includes(q)
      );

      let html = '';
      if (matchedChapters.length > 0) {
        html += `<h6 class="text-uppercase text-orange fw-bold px-2 mb-2">Chapters (${matchedChapters.length})</h6>`;
        matchedChapters.forEach(ch => {
          html += `
            <a href="${ch.slug}" class="list-group-item list-group-item-action d-flex justify-content-between align-items-center rounded mb-2 border">
              <div>
                <strong class="text-orange">Chapter ${ch.number}: ${ch.name}</strong> (${ch.sanskrit})
                <p class="small text-muted mb-0">${ch.translation} • ${ch.verses_count} Verses</p>
              </div>
              <i class="bi bi-arrow-right-circle fs-5 text-orange"></i>
            </a>
          `;
        });
      }

      if (matchedVerses.length > 0) {
        html += `<h6 class="text-uppercase text-orange fw-bold px-2 mt-3 mb-2">Verses (${matchedVerses.length})</h6>`;
        matchedVerses.forEach(v => {
          html += `
            <div class="list-group-item rounded mb-2 border">
              <div class="d-flex justify-content-between align-items-center mb-1">
                <span class="badge bg-warning text-dark fw-bold">${v.ref}</span>
                <button class="btn btn-sm btn-outline-secondary" onclick="speakText('${v.translation.replace(/'/g, "\\'")}')">
                  <i class="bi bi-volume-up"></i> Listen
                </button>
              </div>
              <p class="fst-italic text-dark mb-1">"${v.translation}"</p>
              <div class="small text-muted">${v.commentary.substring(0, 120)}...</div>
            </div>
          `;
        });
      }

      if (!matchedChapters.length && !matchedVerses.length) {
        html = `
          <div class="text-center py-4 text-muted">
            <i class="bi bi-emoji-neutral display-6 d-block mb-2"></i>
            No results found for "<strong>${q}</strong>". Try searching for <em>Karma</em>, <em>Soul</em>, <em>Death</em>, or <em>Mind</em>.
          </div>
        `;
      }

      searchResultsContainer.innerHTML = html;
    });
  }
}

// INTERACTIVE PROBLEM SOLVER (HOME PAGE)
function initProblemSolver() {
  const moodButtons = document.querySelectorAll('.mood-chip-btn');
  const resultContainer = document.getElementById('dilemmaResultBox');
  if (!moodButtons.length || !resultContainer || !window.GITA_DATA) return;

  moodButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      moodButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const dilemmaId = btn.getAttribute('data-dilemma');
      const item = window.GITA_DATA.dilemmas.find(d => d.id === dilemmaId);
      if (!item) return;

      resultContainer.innerHTML = `
        <div class="guidance-result-card shadow-sm">
          <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-3">
            <div class="d-flex align-items-center gap-2">
              <span class="badge bg-warning text-dark fs-6 px-3 py-2"><i class="bi ${item.icon} me-1"></i> ${item.title}</span>
              <span class="badge bg-secondary fs-6 px-3 py-2">${item.verse_ref}</span>
            </div>
            <button class="btn btn-sm btn-outline-dark" onclick="speakText('${item.advice.replace(/'/g, "\\'")}')">
              <i class="bi bi-volume-up me-1"></i> Listen Counsel
            </button>
          </div>
          <p class="sanskrit-verse-quote text-center my-3">${item.sanskrit_excerpt}</p>
          <div class="fs-6 mb-3 lh-lg text-dark"><strong>Krishna's Guidance:</strong> ${item.advice}</div>
          <div class="p-3 bg-white border rounded d-flex align-items-center gap-3">
            <i class="bi bi-check-circle-fill text-success fs-3"></i>
            <div>
              <strong class="text-success">Actionable Prescription:</strong>
              <div class="small text-muted">${item.action_step}</div>
            </div>
          </div>
        </div>
      `;
    });
  });
}

// AUDIO SYNTHESIZER (SpeechSynthesis + Web Audio Om sound)
let audioCtx = null;
let droneOscillator = null;
let isMeditationPlaying = false;

function initAudioSynthesizer() {
  // Meditation music toggle
  const ambientBtns = document.querySelectorAll('.ambient-sound-toggle');
  ambientBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      toggleMeditationDrone(btn);
    });
  });
}

function toggleMeditationDrone(btn) {
  if (isMeditationPlaying) {
    if (droneOscillator) {
      droneOscillator.stop();
      droneOscillator.disconnect();
      droneOscillator = null;
    }
    isMeditationPlaying = false;
    btn.innerHTML = '<i class="bi bi-music-note-beamed"></i> Play Om Drone';
    btn.classList.remove('btn-warning');
    btn.classList.add('btn-outline-warning');
    showToast('Ambient Meditation Drone Stopped');
  } else {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (!audioCtx) audioCtx = new AudioContext();
      if (audioCtx.state === 'suspended') audioCtx.resume();

      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      // 136.1 Hz is the sacred cosmic frequency of OM (Sadhana / Earth year frequency)
      osc.type = 'sine';
      osc.frequency.setValueAtTime(136.1, audioCtx.currentTime);

      gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime); // gentle soothing volume

      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      osc.start();

      droneOscillator = osc;
      isMeditationPlaying = true;
      btn.innerHTML = '<i class="bi bi-pause-fill"></i> Pause Om Drone';
      btn.classList.remove('btn-outline-warning');
      btn.classList.add('btn-warning');
      showToast('Playing 136.1 Hz Cosmic Om Drone 🧘');
    } catch (e) {
      console.warn('Audio not supported', e);
      showToast('Audio playback could not be started');
    }
  }
}

// Text to speech helper
function speakText(text) {
  if (!('speechSynthesis' in window)) {
    showToast('Speech synthesis not supported on this device');
    return;
  }
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.95;
  utterance.pitch = 1.0;
  window.speechSynthesis.speak(utterance);
  showToast('Reading out shloka wisdom 🔊');
}

// TOAST NOTIFIER
function showToast(message) {
  let toastEl = document.getElementById('gitaGlobalToast');
  if (!toastEl) {
    toastEl = document.createElement('div');
    toastEl.id = 'gitaGlobalToast';
    toastEl.className = 'gita-toast';
    document.body.appendChild(toastEl);
  }
  toastEl.innerHTML = `<i class="bi bi-bell-fill text-warning"></i> <span>${message}</span>`;
  toastEl.classList.add('show');
  setTimeout(() => {
    toastEl.classList.remove('show');
  }, 3200);
}

// NEWSLETTER SUBSCRIPTION FEEDBACK
function initNewsletterToast() {
  const forms = document.querySelectorAll('.newsletter-sub-form');
  forms.forEach(f => {
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = f.querySelector('input[type="email"]');
      if (emailInput && emailInput.value) {
        showToast(`Blessed! Shloka of the Day subscribed for ${emailInput.value} 🕊️`);
        emailInput.value = '';
      }
    });
  });
}

// BOOKMARK SYSTEM
function initBookmarkSystem() {
  window.toggleBookmark = function(ref, title) {
    let bookmarks = JSON.parse(localStorage.getItem('gita_bookmarks') || '[]');
    const exists = bookmarks.some(b => b.ref === ref);
    if (exists) {
      bookmarks = bookmarks.filter(b => b.ref !== ref);
      localStorage.setItem('gita_bookmarks', JSON.stringify(bookmarks));
      showToast(`Removed ${ref} from bookmarks`);
    } else {
      bookmarks.push({ ref, title, date: new Date().toLocaleDateString() });
      localStorage.setItem('gita_bookmarks', JSON.stringify(bookmarks));
      showToast(`Saved ${ref} to your bookmarks! 🔖`);
    }
  };
}

// SHARE HELPER
function shareVerse(title, text) {
  if (navigator.share) {
    navigator.share({
      title: title,
      text: text,
      url: window.location.href
    }).catch(() => {});
  } else {
    navigator.clipboard.writeText(`${title}\n\n${text}\n\nRead more at Bhagavad Gita Online`);
    showToast('Verse copied to clipboard! Share anywhere 📋');
  }
}

// Expose globally
window.speakText = speakText;
window.showToast = showToast;
window.shareVerse = shareVerse;
