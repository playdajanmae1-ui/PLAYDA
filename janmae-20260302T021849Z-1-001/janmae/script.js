// =============================================
// CURSOR
// =============================================
const cursor = document.getElementById('cursor');
const cursorRing = document.getElementById('cursor-ring');
document.addEventListener('mousemove', e => {
  cursor.style.left = e.clientX + 'px';
  cursor.style.top = e.clientY + 'px';
  setTimeout(() => {
    cursorRing.style.left = e.clientX + 'px';
    cursorRing.style.top = e.clientY + 'px';
  }, 60);
});
document.querySelectorAll('a,button,label').forEach(el => {
  el.addEventListener('mouseenter', () => cursor.style.transform = 'translate(-50%,-50%) scale(1.8)');
  el.addEventListener('mouseleave', () => cursor.style.transform = 'translate(-50%,-50%) scale(1)');
});

// =============================================
// LOADER
// =============================================
window.addEventListener('load', () => {
  // Restore saved profile image
  const savedImg = localStorage.getItem('profileImage');
  if (savedImg) document.getElementById('profilePreview').src = savedImg;

  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.classList.add('hidden');
    setTimeout(() => loader.remove(), 700);
  }, 1200);
});

// =============================================
// PETALS BACKGROUND
// =============================================
const petalsBg = document.getElementById('petalsBg');
['🌸','🌷','✿','❀','🌺','💮'].forEach((emoji, i) => {
  for (let j = 0; j < 3; j++) {
    const p = document.createElement('span');
    p.className = 'petal';
    p.textContent = emoji;
    p.style.left = Math.random() * 100 + 'vw';
    p.style.animationDuration = (10 + Math.random() * 20) + 's';
    p.style.animationDelay = (Math.random() * 25) + 's';
    p.style.fontSize = (0.8 + Math.random() * 1.2) + 'rem';
    petalsBg.appendChild(p);
  }
});

// =============================================
// DARK MODE — saved to localStorage
// =============================================
const themeBtn = document.getElementById('themeToggle');

// Restore saved theme
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
  themeBtn.textContent = '☀️ Light';
}

themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const isDark = document.body.classList.contains('dark');
  themeBtn.textContent = isDark ? '☀️ Light' : '🌙 Dark';
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
});

// =============================================
// NAVBAR — scroll shrink + active link highlight
// =============================================
const navLinks = document.querySelectorAll('nav a');

window.addEventListener('scroll', () => {
  // Shrink navbar
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 60);

  // Active section highlight
  let current = '';
  document.querySelectorAll('section[id]').forEach(sec => {
    if (pageYOffset >= sec.offsetTop - 220) current = sec.id;
  });
  navLinks.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
});

// Smooth scroll with fade-out transition on nav clicks
navLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const target = this.getAttribute('href');
    document.body.style.transition = 'opacity 0.3s';
    document.body.style.opacity = '0';
    setTimeout(() => {
      window.location.hash = target;
      document.body.style.opacity = '1';
    }, 300);
  });
});

// =============================================
// TYPING EFFECT
// =============================================
const phrases = ['Computer Science Student 📚', 'Full Stack Developer 💻', 'UI Designer 🎨', 'CETA Student ✦', 'AI Enthusiast 🤖'];
let phraseIdx = 0, charIdx = 0, deleting = false;

function typeEffect() {
  const el = document.getElementById('typing');
  const phrase = phrases[phraseIdx];
  if (!deleting) {
    el.textContent = phrase.slice(0, charIdx + 1);
    charIdx++;
    if (charIdx === phrase.length) { deleting = true; setTimeout(typeEffect, 1800); return; }
  } else {
    el.textContent = phrase.slice(0, charIdx - 1);
    charIdx--;
    if (charIdx === 0) { deleting = false; phraseIdx = (phraseIdx + 1) % phrases.length; }
  }
  setTimeout(typeEffect, deleting ? 50 : 90);
}
typeEffect();

// =============================================
// PROFILE UPLOAD / DELETE — saved to localStorage
// =============================================
const uploadInput = document.getElementById('uploadProfile');
const profilePreview = document.getElementById('profilePreview');
const deleteBtn = document.getElementById('deleteProfile');
const DEFAULT_AVATAR = 'https://placehold.co/152x152/fce4ec/c2185b?text=JM';

uploadInput.addEventListener('change', function() {
  const file = this.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    profilePreview.src = e.target.result;
    try { localStorage.setItem('profileImage', e.target.result); } catch(err) {}
  };
  reader.readAsDataURL(file);
  this.value = '';
});

deleteBtn.addEventListener('click', () => {
  profilePreview.src = DEFAULT_AVATAR;
  localStorage.removeItem('profileImage');
  uploadInput.value = '';
});

// Click profile to preview in modal
profilePreview.addEventListener('click', () => openModal(profilePreview.src));
profilePreview.style.cursor = 'none';

// =============================================
// SKILL BARS — animate on scroll into view
// =============================================
const skillObs = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.progress-bar').forEach(bar => {
        bar.style.width = bar.dataset.width + '%';
      });
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('#skills').forEach(s => skillObs.observe(s));

// =============================================
// PROJECT IMAGE UPLOADS
// =============================================
function setupProjectUpload(inputId, containerId) {
  document.getElementById(inputId).addEventListener('change', function() {
    Array.from(this.files).forEach(file => {
      const reader = new FileReader();
      reader.onload = e => {
        const wrapper = document.createElement('div');
        wrapper.className = 'img-wrapper';
        const img = document.createElement('img');
        img.src = e.target.result;
        img.addEventListener('click', () => openModal(e.target.result));
        const del = document.createElement('button');
        del.className = 'del-img'; del.textContent = '✕';
        del.addEventListener('click', ev => { ev.stopPropagation(); wrapper.remove(); });
        wrapper.append(img, del);
        document.getElementById(containerId).appendChild(wrapper);
      };
      reader.readAsDataURL(file);
    });
    this.value = '';
  });
}
setupProjectUpload('uploadSaas', 'saasImages');
setupProjectUpload('uploadWorkout', 'workoutImages');
setupProjectUpload('uploadCert', 'certImages');

// =============================================
// CS GALLERY — arrows, auto-slide, drag & swipe
// =============================================
const galleryTrack = document.getElementById('galleryTrack');
const galleryAddBtn = document.getElementById('galleryAddBtn');
let galleryOffset = 0;
let autoSlideInterval;
let isDragging = false, startX = 0;

function getGalleryImages() {
  return galleryTrack.querySelectorAll('img');
}

function getSlideWidth() {
  return 296; // img width 280 + gap 16
}

function updateGallerySlide(direction) {
  const imgs = getGalleryImages();
  if (!imgs.length) return;
  const maxOffset = Math.max(0, (imgs.length - 1) * getSlideWidth());
  galleryOffset = Math.max(0, Math.min(maxOffset, galleryOffset + direction * getSlideWidth()));
  galleryTrack.style.transform = `translateX(-${galleryOffset}px)`;
}

function resetAutoSlide() {
  clearInterval(autoSlideInterval);
  autoSlideInterval = setInterval(() => {
    const imgs = getGalleryImages();
    if (!imgs.length) return;
    const maxOffset = (imgs.length - 1) * getSlideWidth();
    if (galleryOffset >= maxOffset) galleryOffset = 0;
    else galleryOffset += getSlideWidth();
    galleryTrack.style.transform = `translateX(-${galleryOffset}px)`;
  }, 4000);
}

document.getElementById('galleryNext').addEventListener('click', () => { updateGallerySlide(1); resetAutoSlide(); });
document.getElementById('galleryPrev').addEventListener('click', () => { updateGallerySlide(-1); resetAutoSlide(); });

// Auto-slide
resetAutoSlide();

// Drag to scroll (mouse)
galleryTrack.addEventListener('mousedown', e => { isDragging = true; startX = e.pageX; galleryTrack.style.transition = 'none'; });
galleryTrack.addEventListener('mouseup', e => {
  if (!isDragging) return;
  galleryTrack.style.transition = 'transform 0.5s cubic-bezier(0.25,1,0.5,1)';
  const diff = e.pageX - startX;
  if (Math.abs(diff) > 50) updateGallerySlide(diff < 0 ? 1 : -1);
  isDragging = false;
  resetAutoSlide();
});
galleryTrack.addEventListener('mouseleave', () => { if (isDragging) { isDragging = false; galleryTrack.style.transition = 'transform 0.5s cubic-bezier(0.25,1,0.5,1)'; } });

// Swipe (touch)
galleryTrack.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
galleryTrack.addEventListener('touchend', e => {
  const diff = e.changedTouches[0].clientX - startX;
  if (Math.abs(diff) > 50) updateGallerySlide(diff < 0 ? 1 : -1);
  resetAutoSlide();
});

// Upload gallery images
document.getElementById('galleryUpload').addEventListener('change', function() {
  Array.from(this.files).forEach(file => {
    const reader = new FileReader();
    reader.onload = e => {
      const img = document.createElement('img');
      img.src = e.target.result;
      img.addEventListener('click', () => openModal(e.target.result));
      galleryTrack.insertBefore(img, galleryAddBtn);
    };
    reader.readAsDataURL(file);
  });
  this.value = '';
});

// =============================================
// IMAGE MODAL
// =============================================
function openModal(src) {
  const modal = document.getElementById('imageModal');
  document.getElementById('modalImg').src = src;
  modal.classList.add('open');
}
document.getElementById('modalClose').addEventListener('click', () => {
  document.getElementById('imageModal').classList.remove('open');
});
document.getElementById('imageModal').addEventListener('click', e => {
  if (e.target === document.getElementById('imageModal')) document.getElementById('imageModal').classList.remove('open');
});

// =============================================
// TIMELINE DOTS — toggle checked
// =============================================
document.querySelectorAll('.timeline-dot').forEach(dot => {
  dot.addEventListener('click', () => dot.classList.toggle('checked'));
});

// =============================================
// CHAT — keyword-aware bot replies
// =============================================
const chatBtn = document.getElementById('chatBtn');
const chatBox = document.getElementById('chatBox');
const chatMessages = document.getElementById('chatMessages');
const chatInput = document.getElementById('chatInput');

chatBtn.addEventListener('click', () => chatBox.classList.toggle('open'));

const botReplies = {
  skill:      "Janmae is skilled in JavaScript (85%), Python (75%), HTML/CSS (90%), and AI/ML (70%)! 💻",
  project:    "She's built an AI SaaS Platform, a Workout AI Tracker, and a Certification System! 🌟",
  experience: "Janmae has freelanced as a Frontend Developer since 2025 and interned as a Web Developer in 2024 📌",
  contact:    "You can reach her via LinkedIn, GitHub, or email — scroll to the footer! 📬",
  hello:      "Hello! So lovely to meet you 💕 What would you like to know about Janmae?",
  hi:         "Hi there! 🌸 Ask me anything about her skills, projects, or experience!",
  cs:         "Janmae is a Computer Science student passionate about web dev and AI! 🎓",
  ceta:       "Janmae is a proud CETA member — a community of tech enthusiasts! ✦",
  default:    "Great question! Janmae is a passionate CS student building awesome things. Try asking about her skills, projects, or experience! 🌷"
};

function getBotReply(msg) {
  const m = msg.toLowerCase();
  if (m.includes('skill') || m.includes('tech') || m.includes('know')) return botReplies.skill;
  if (m.includes('project') || m.includes('work') || m.includes('built') || m.includes('saas') || m.includes('workout') || m.includes('cert')) return botReplies.project;
  if (m.includes('experience') || m.includes('job') || m.includes('intern') || m.includes('freelan')) return botReplies.experience;
  if (m.includes('contact') || m.includes('email') || m.includes('reach') || m.includes('social')) return botReplies.contact;
  if (m.includes('ceta')) return botReplies.ceta;
  if (m.includes('cs') || m.includes('computer science') || m.includes('study')) return botReplies.cs;
  if (m.includes('hello') || m.includes('hey') || m.includes('hola')) return botReplies.hello;
  if (m.includes('hi')) return botReplies.hi;
  return botReplies.default;
}

function sendMessage() {
  const val = chatInput.value.trim();
  if (!val) return;
  const userMsg = document.createElement('div');
  userMsg.className = 'msg user';
  userMsg.textContent = val;
  chatMessages.appendChild(userMsg);
  chatInput.value = '';
  chatMessages.scrollTop = chatMessages.scrollHeight;
  // Typing indicator
  const typing = document.createElement('div');
  typing.className = 'msg bot';
  typing.textContent = '...';
  typing.style.opacity = '0.5';
  chatMessages.appendChild(typing);
  chatMessages.scrollTop = chatMessages.scrollHeight;
  setTimeout(() => {
    typing.remove();
    const botMsg = document.createElement('div');
    botMsg.className = 'msg bot';
    botMsg.textContent = getBotReply(val);
    chatMessages.appendChild(botMsg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }, 750);
}

document.getElementById('chatSend').addEventListener('click', sendMessage);
chatInput.addEventListener('keydown', e => { if (e.key === 'Enter') sendMessage(); });

// =============================================
// SCROLL REVEAL
// =============================================
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// =============================================
// DOWNLOAD RESUME
// =============================================
document.getElementById('downloadResume').addEventListener('click', e => {
  e.preventDefault();
  alert('📄 Link your actual resume file here to enable download!');
});