/* ============================================================
   MANSOUR SROUJI PORTFOLIO — main.js
   Interactions, Animations, Particles, Typed Text, i18n
   ============================================================ */

'use strict';

// ===== I18N / LANGUAGE SYSTEM =====
(function initI18n() {
  const translations = {
    en: {
      nav_about: 'About', nav_education: 'Education', nav_experience: 'Experience',
      nav_projects: 'Projects', nav_skills: 'Skills', nav_contact: 'Contact',
      hero_greeting: 'Welcome!', hero_intro: 'to My', hero_accent: 'AI-Powered', hero_name: 'World',
      hero_desc: 'Motivated AI student with a passion for machine learning, data analysis, and intelligent systems. Building solutions that matter — one algorithm at a time.',
      hero_btn_talk: "Let's Talk", hero_btn_projects: 'View Projects',
      about_tag: '// 01. About',
      about_title: 'Hey, I\'m <span class="highlight">Mansour</span>',
      about_p1: 'A <span class="highlight">motivated, curious, and forward-thinking</span> AI student at Um Al-Qura University with a solid academic foundation in machine learning, data analysis, and programming.',
      about_p2: 'I combine strong <span class="highlight">problem-solving abilities</span> with a passion for innovation and emerging technologies. Known for a disciplined work ethic and a continuous drive to learn and grow in real-world environments.',
      about_p3: 'Actively seeking an internship in <span class="highlight">Artificial Intelligence</span>, Data Science, or related technology fields to apply my knowledge, contribute to impactful projects, and further expand my skills in a professional setting.',
      about_btn_contact: 'Get In Touch', about_interests_title: 'Interests & Passions',
      interest_ai: 'Artificial Intelligence', interest_data: 'Data Science',
      interest_auto: 'Automation', interest_tech: 'Emerging Tech',
      interest_innov: 'Innovation', interest_entre: 'Entrepreneurship',
      edu_tag: '// 02. Education',
      edu_title: 'Academic <span class="highlight">Background</span>',
      edu_degree: 'Bachelor of Science in Artificial Intelligence',
      edu_institution: 'Um Al-Qura University (UQU)',
      edu_college: 'College of Computer and Information Systems',
      edu_courses_title: 'Key Courses',
      course_ml: 'Machine Learning', course_dsa: 'Data Structures & Algorithms',
      course_ai: 'Artificial Intelligence', course_py: 'Python Programming',
      course_db: 'Database Management', course_da: 'Data Analysis',
      course_nlp: 'Natural Language Processing', course_se: 'Software Engineering',
      exp_tag: '// 03. Experience',
      exp_title: 'Work <span class="highlight">Experience</span>',
      exp1_title: 'Customer Service Crew', exp1_company: 'Movie Cinemas, Jeddah',
      exp1_badge: 'Customer Service',
      exp1_b1: 'Assisted customers with ticketing, concessions, and seating in a fast-paced environment',
      exp1_b2: 'Handled customer concerns professionally, ensuring a positive guest experience',
      exp1_b3: 'Developed strong communication and problem-solving skills through daily client interaction',
      exp1_tag1: 'Communication', exp1_tag2: 'Problem Solving',
      exp1_tag3: 'Customer Relations', exp1_tag4: 'Fast-Paced Environments',
      exp2_title: 'Digital Solutions Assistant', exp2_company: 'Jeddah Plastics (Family Business)',
      exp2_badge: 'Business Operations',
      exp2_b1: 'Helped manage sales and customer service in a small plastic goods business',
      exp2_b2: 'Handled client inquiries, order coordination, and basic inventory tasks',
      exp2_b3: 'Gained hands-on experience in retail sales and small business operations',
      exp2_tag1: 'Sales Management', exp2_tag2: 'Inventory Control',
      exp2_tag3: 'Order Coordination', exp2_tag4: 'Business Operations',
      proj_tag: '// 04. Projects',
      proj_title: 'Academic <span class="highlight">Projects</span>',
      proj_featured: 'Featured',
      proj1_title: 'Software Development Tools – Terminal (GitHub)',
      proj1_desc: 'Built a tool to link terminal operations with GitHub for easier version control integration. Streamlines developer workflows by enabling direct GitHub API interactions from the command line.',
      proj1_cat: 'Developer Tools',
      proj2_title: 'Automation Workflow System',
      proj2_desc: 'Developed a comprehensive system to automate multi-step processes, significantly reducing manual work and improving operational efficiency through intelligent task scheduling.',
      proj2_cat: 'Automation',
      proj3_title: 'Mini AI Tool (Hugging Face)',
      proj3_desc: 'Created a simple yet functional AI application using Hugging Face Transformers for Natural Language Processing tasks. Demonstrates practical application of pre-trained models for real-world NLP challenges.',
      proj3_cat: 'Artificial Intelligence',
      skills_tag: '// 05. Skills',
      skills_title: 'Technical <span class="highlight">Skills</span>',
      skills_tech_title: 'Technical Skills', skills_soft_title: 'Soft Skills',
      skills_tools_title: 'Tools & Technologies',
      skill_python: 'Python Programming', skill_ml: 'Machine Learning & AI',
      skill_data: 'Data Analysis & Visualization', skill_nlp: 'Natural Language Processing',
      skill_git: 'Git & GitHub',
      ss1_title: 'Teamwork & Leadership',
      ss1_desc: 'Influence and fit-in teams to achieve desired goals',
      ss2_title: 'Analytical Thinking',
      ss2_desc: 'Interpret data, draw conclusions and present them in understandable graphs',
      ss3_title: 'Problem Solving',
      ss3_desc: 'Generate ideas and combine knowledge to overcome any challenge',
      ss4_title: 'Communication',
      ss4_desc: 'Strong verbal and written communication developed through client-facing roles',
      contact_tag: '// 06. Contact',
      contact_title: 'Let\'s <span class="highlight">Connect</span>',
      contact_subtitle: "Have an internship opportunity or want to collaborate? I'd love to hear from you.",
      contact_email_label: 'Email', contact_phone_label: 'Phone',
      form_name_label: 'Full Name', form_name_ph: 'Your name',
      form_email_label: 'Email Address', form_email_ph: 'your@email.com',
      form_subject_label: 'Subject', form_subject_ph: 'Internship Opportunity / Collaboration',
      form_msg_label: 'Message', form_msg_ph: 'Tell me about the opportunity...',
      form_submit: 'Send Message', form_sending: 'Sending...', form_sent: 'Sent!',
      form_success_msg: "Message sent successfully! I'll get back to you soon.",
      footer_tagline: 'Mansour Srouji — AI & Technology Undergraduate',
      footer_copy: '© 2026 Mansour Srouji. Crafted with <span class="heart">♥</span> and Python.',
      typed_phrases: [
        'AI & Technology Undergraduate', 'Machine Learning Enthusiast',
        'Python Developer', 'NLP Explorer', 'Data Analysis Learner', 'Automation Builder',
      ],
    },
    ar: {
      nav_about: 'عني', nav_education: 'التعليم', nav_experience: 'الخبرة',
      nav_projects: 'المشاريع', nav_skills: 'المهارات', nav_contact: 'تواصل',
      hero_greeting: 'أهلاً وسهلاً!', hero_intro: 'في عالمي',
      hero_accent: 'المدعوم بالذكاء', hero_name: 'الاصطناعي',
      hero_desc: 'طالب ذكاء اصطناعي متحمس يمتلك شغفاً بتعلم الآلة وتحليل البيانات والأنظمة الذكية. نبني حلولاً تُحدث فرقاً — خوارزمية واحدة في كل مرة.',
      hero_btn_talk: 'تحدث معي', hero_btn_projects: 'استعرض المشاريع',
      about_tag: '// 01. عني',
      about_title: 'مرحباً، أنا <span class="highlight">منصور</span>',
      about_p1: 'طالب ذكاء اصطناعي <span class="highlight">متحمس وفضولي وذو تفكير استشرافي</span> في جامعة أم القرى، أمتلك أساساً أكاديمياً متيناً في تعلم الآلة وتحليل البيانات والبرمجة.',
      about_p2: 'أجمع بين <span class="highlight">قدرات قوية في حل المشكلات</span> وشغف بالابتكار والتقنيات الناشئة. معروف بأخلاقيات عمل منضبطة ودافع مستمر للتعلم والنمو في البيئات المهنية.',
      about_p3: 'أبحث بنشاط عن تدريب في مجال <span class="highlight">الذكاء الاصطناعي</span> أو علم البيانات أو المجالات التقنية ذات الصلة لتطبيق معرفتي والمساهمة في مشاريع مؤثرة.',
      about_btn_contact: 'تواصل معي', about_interests_title: 'الاهتمامات والشغف',
      interest_ai: 'الذكاء الاصطناعي', interest_data: 'علم البيانات',
      interest_auto: 'الأتمتة', interest_tech: 'التقنيات الناشئة',
      interest_innov: 'الابتكار', interest_entre: 'ريادة الأعمال',
      edu_tag: '// 02. التعليم',
      edu_title: 'الخلفية <span class="highlight">الأكاديمية</span>',
      edu_degree: 'بكالوريوس علوم في الذكاء الاصطناعي',
      edu_institution: 'جامعة أم القرى',
      edu_college: 'كلية الحاسبات ونظم المعلومات',
      edu_courses_title: 'المواد الرئيسية',
      course_ml: 'تعلم الآلة', course_dsa: 'هياكل البيانات والخوارزميات',
      course_ai: 'الذكاء الاصطناعي', course_py: 'برمجة بايثون',
      course_db: 'إدارة قواعد البيانات', course_da: 'تحليل البيانات',
      course_nlp: 'معالجة اللغة الطبيعية', course_se: 'هندسة البرمجيات',
      exp_tag: '// 03. الخبرة',
      exp_title: 'الخبرة <span class="highlight">العملية</span>',
      exp1_title: 'موظف خدمة عملاء', exp1_company: 'دور السينما، جدة',
      exp1_badge: 'خدمة العملاء',
      exp1_b1: 'مساعدة العملاء في التذاكر والوجبات الخفيفة وتحديد الأماكن في بيئة سريعة الإيقاع',
      exp1_b2: 'التعامل مع استفسارات العملاء باحترافية لضمان تجربة إيجابية',
      exp1_b3: 'تطوير مهارات التواصل وحل المشكلات من خلال التفاعل اليومي مع العملاء',
      exp1_tag1: 'التواصل', exp1_tag2: 'حل المشكلات',
      exp1_tag3: 'علاقات العملاء', exp1_tag4: 'البيئات سريعة الإيقاع',
      exp2_title: 'مساعد حلول رقمية', exp2_company: 'جدة بلاستيك (مشروع عائلي)',
      exp2_badge: 'العمليات التجارية',
      exp2_b1: 'المساعدة في إدارة المبيعات وخدمة العملاء في شركة بضائع بلاستيكية صغيرة',
      exp2_b2: 'التعامل مع استفسارات العملاء وتنسيق الطلبات ومهام المخزون الأساسية',
      exp2_b3: 'اكتساب خبرة عملية في مجال البيع بالتجزئة وعمليات الشركات الصغيرة',
      exp2_tag1: 'إدارة المبيعات', exp2_tag2: 'التحكم بالمخزون',
      exp2_tag3: 'تنسيق الطلبات', exp2_tag4: 'العمليات التجارية',
      proj_tag: '// 04. المشاريع',
      proj_title: 'المشاريع <span class="highlight">الأكاديمية</span>',
      proj_featured: 'مميز',
      proj1_title: 'أدوات تطوير البرمجيات – الطرفية (GitHub)',
      proj1_desc: 'بناء أداة لربط عمليات الطرفية مع GitHub لتكامل أسهل في التحكم بالإصدارات. تبسّط سير عمل المطورين من خلال تمكين التفاعل المباشر مع GitHub API من سطر الأوامر.',
      proj1_cat: 'أدوات المطورين',
      proj2_title: 'نظام سير عمل آلي',
      proj2_desc: 'تطوير نظام شامل لأتمتة العمليات متعددة الخطوات، مما يقلل بشكل ملحوظ من العمل اليدوي ويحسن الكفاءة التشغيلية من خلال جدولة المهام الذكية.',
      proj2_cat: 'الأتمتة',
      proj3_title: 'أداة ذكاء اصطناعي مصغرة (Hugging Face)',
      proj3_desc: 'إنشاء تطبيق ذكاء اصطناعي بسيط وفعّال باستخدام Hugging Face Transformers لمهام معالجة اللغة الطبيعية. يُظهر التطبيق العملي للنماذج المدربة مسبقاً في تحديات NLP الواقعية.',
      proj3_cat: 'الذكاء الاصطناعي',
      skills_tag: '// 05. المهارات',
      skills_title: 'المهارات <span class="highlight">التقنية</span>',
      skills_tech_title: 'المهارات التقنية', skills_soft_title: 'المهارات الناعمة',
      skills_tools_title: 'الأدوات والتقنيات',
      skill_python: 'برمجة بايثون', skill_ml: 'تعلم الآلة والذكاء الاصطناعي',
      skill_data: 'تحليل البيانات والتصور', skill_nlp: 'معالجة اللغة الطبيعية',
      skill_git: 'Git وGitHub',
      ss1_title: 'العمل الجماعي والقيادة',
      ss1_desc: 'التأثير والاندماج في الفرق لتحقيق الأهداف المنشودة',
      ss2_title: 'التفكير التحليلي',
      ss2_desc: 'تفسير البيانات واستخلاص النتائج وتقديمها في رسوم بيانية مفهومة',
      ss3_title: 'حل المشكلات',
      ss3_desc: 'توليد الأفكار ودمج المعرفة للتغلب على أي تحدٍّ',
      ss4_title: 'التواصل',
      ss4_desc: 'تواصل شفهي وكتابي قوي مبني من خلال أدوار التعامل المباشر مع العملاء',
      contact_tag: '// 06. التواصل',
      contact_title: 'لنبقى <span class="highlight">على تواصل</span>',
      contact_subtitle: 'هل لديك فرصة تدريب أو تريد التعاون؟ يسعدني أن أسمع منك.',
      contact_email_label: 'البريد الإلكتروني', contact_phone_label: 'الهاتف',
      form_name_label: 'الاسم الكامل', form_name_ph: 'اسمك',
      form_email_label: 'البريد الإلكتروني', form_email_ph: 'بريدك@مثال.com',
      form_subject_label: 'الموضوع', form_subject_ph: 'فرصة تدريب / تعاون',
      form_msg_label: 'الرسالة', form_msg_ph: 'أخبرني عن الفرصة...',
      form_submit: 'إرسال الرسالة', form_sending: 'جارٍ الإرسال...', form_sent: 'تم الإرسال!',
      form_success_msg: 'تم إرسال رسالتك بنجاح! سأرد عليك قريباً.',
      footer_tagline: 'منصور سروجي — طالب الذكاء الاصطناعي والتقنية',
      footer_copy: '© 2026 منصور سروجي. صُنع بـ <span class="heart">♥</span> وبايثون.',
      typed_phrases: [
        'طالب الذكاء الاصطناعي والتقنية', 'متحمس لتعلم الآلة',
        'مطور بايثون', 'مستكشف معالجة اللغة الطبيعية',
        'متعلم تحليل البيانات', 'منشئ حلول الأتمتة',
      ],
    }
  };

  let currentLang = localStorage.getItem('lang') || 'en';

  function applyTranslations(lang) {
    const t = translations[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (t[key] !== undefined) el.textContent = t[key];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (t[key] !== undefined) el.innerHTML = t[key];
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
      const key = el.getAttribute('data-i18n-ph');
      if (t[key] !== undefined) el.placeholder = t[key];
    });
    const html = document.documentElement;
    html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    html.setAttribute('lang', lang);
    const label = document.querySelector('.lang-label');
    if (label) label.textContent = lang === 'en' ? 'AR' : 'EN';
    document.title = lang === 'ar'
      ? 'منصور سروجي | الذكاء الاصطناعي والتقنية'
      : 'Mansour Srouji | AI & Technology Portfolio';
  }

  function switchLang() {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    localStorage.setItem('lang', currentLang);
    applyTranslations(currentLang);
    if (window.restartTyped) window.restartTyped(translations[currentLang].typed_phrases);
  }

  const btn = document.getElementById('langToggle');
  if (btn) btn.addEventListener('click', switchLang);

  applyTranslations(currentLang);

  window.t = key => translations[currentLang][key];
  window.getTypedPhrases = () => translations[currentLang].typed_phrases;
})();

// ===== LOADER =====
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
  }, 1800);
});

// ===== CUSTOM CURSOR =====
(function initCursor() {
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  let mx = 0, my = 0, rx = 0, ry = 0;

  window.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    dot.style.left  = mx + 'px';
    dot.style.top   = my + 'px';
  });

  function animateRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();
})();

// ===== NAVBAR SCROLL BEHAVIOUR =====
(function initNavbar() {
  const navbar    = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');
  const allLinks  = navLinks ? navLinks.querySelectorAll('a') : [];

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  }, { passive: true });

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('open');
      navLinks.classList.toggle('open');
    });
  }

  allLinks.forEach(link => {
    link.addEventListener('click', () => {
      navToggle && navToggle.classList.remove('open');
      navLinks && navLinks.classList.remove('open');
    });
  });

  const sections = document.querySelectorAll('section[id]');
  function updateActiveLink() {
    const scrollY = window.scrollY;
    sections.forEach(section => {
      const sectionTop    = section.offsetTop - 100;
      const sectionHeight = section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.querySelector(`.nav-link[href="#${id}"]`);
      if (link) {
        link.classList.toggle('active', scrollY >= sectionTop && scrollY < sectionTop + sectionHeight);
      }
    });
  }
  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();
})();

// ===== TYPED TEXT EFFECT =====
(function initTyped() {
  const el = document.getElementById('typedText');
  if (!el) return;

  let phrases = typeof window.getTypedPhrases === 'function'
    ? window.getTypedPhrases()
    : ['AI & Technology Undergraduate', 'Machine Learning Enthusiast', 'Python Developer'];

  let phraseIdx = 0, charIdx = 0, deleting = false;
  let typingTimeout = null;

  function type() {
    const current = phrases[phraseIdx];
    el.textContent = deleting
      ? current.substring(0, charIdx--)
      : current.substring(0, charIdx++);

    let delay = deleting ? 50 : 90;

    if (!deleting && charIdx === current.length + 1) {
      delay = 2200;
      deleting = true;
    } else if (deleting && charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      delay = 400;
    }
    typingTimeout = setTimeout(type, delay);
  }

  typingTimeout = setTimeout(type, 800);

  window.restartTyped = function(newPhrases) {
    clearTimeout(typingTimeout);
    phrases = newPhrases;
    phraseIdx = 0; charIdx = 0; deleting = false;
    el.textContent = '';
    typingTimeout = setTimeout(type, 400);
  };
})();

// ===== PARTICLE CANVAS =====
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;

  const ctx    = canvas.getContext('2d');
  let W, H, particles = [];
  const GREEN  = '#00B67A';
  const NUM    = 60;

  function resize() {
    W = canvas.width  = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  class Particle {
    constructor() { this.reset(true); }
    reset(init = false) {
      this.x = Math.random() * W;
      this.y = init ? Math.random() * H : H + 10;
      this.size = Math.random() * 1.5 + 0.5;
      this.speedY = -(Math.random() * 0.4 + 0.1);
      this.speedX = (Math.random() - 0.5) * 0.2;
      this.opacity = Math.random() * 0.5 + 0.1;
    }
    update() {
      this.y += this.speedY;
      this.x += this.speedX;
      if (this.y < -10) this.reset();
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle   = GREEN;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  for (let i = 0; i < NUM; i++) particles.push(new Particle());

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx   = particles[i].x - particles[j].x;
        const dy   = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 120) {
          ctx.save();
          ctx.globalAlpha = (1 - dist/120) * 0.08;
          ctx.strokeStyle = GREEN;
          ctx.lineWidth   = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
          ctx.restore();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    requestAnimationFrame(animate);
  }
  animate();
})();

// ===== SCROLL ANIMATIONS =====
(function initScrollAnimations() {
  const fadeEls = document.querySelectorAll('.fade-up, .timeline-item, .project-card');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  fadeEls.forEach(el => observer.observe(el));

  document.querySelectorAll('.project-card').forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.12}s`;
  });

  document.querySelectorAll('.timeline-item').forEach((item, i) => {
    item.style.transitionDelay = `${i * 0.18}s`;
  });
})();

// ===== SKILL BARS ANIMATION =====
(function initSkillBars() {
  const bars = document.querySelectorAll('.skill-fill');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar   = entry.target;
        const width = bar.getAttribute('data-width');
        setTimeout(() => {
          bar.style.width = width + '%';
          bar.classList.add('animated');
        }, 200);
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.5 });

  bars.forEach(bar => observer.observe(bar));
})();

// ===== NUMBER COUNTER ANIMATION =====
(function initCounters() {
  const statNumbers = document.querySelectorAll('.stat-number');

  function countUp(el) {
    const text   = el.textContent.trim();
    const match  = text.match(/[\d.]+/);
    if (!match) return;

    const target = parseFloat(match[0]);
    const isFloat = text.includes('.');
    const suffix  = text.replace(/[\d.]+/, '');
    const duration = 1200;
    const startTime = performance.now();

    function update(currentTime) {
      const elapsed  = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3);
      const current  = target * eased;

      el.textContent = (isFloat ? current.toFixed(2) : Math.round(current)) + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        countUp(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.8 });

  statNumbers.forEach(el => observer.observe(el));
})();

// ===== CONTACT FORM =====
(function initContactForm() {
  const form    = document.getElementById('contactForm');
  const btn     = document.getElementById('submitBtn');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name    = form.querySelector('#contactName').value.trim();
    const email   = form.querySelector('#contactEmail').value.trim();
    const message = form.querySelector('#contactMessage').value.trim();

    if (!name || !email || !message) { shakeBtn(btn); return; }
    if (!isValidEmail(email))        { shakeBtn(btn); return; }

    btn.disabled = true;
    btn.innerHTML = `<i class="fas fa-spinner fa-spin"></i> <span>${window.t('form_sending') || 'Sending...'}</span>`;

    await sleep(1800);

    btn.innerHTML = `<i class="fas fa-check"></i> <span>${window.t('form_sent') || 'Sent!'}</span>`;
    btn.style.background = '#00B67A';
    success.classList.add('show');
    form.reset();

    setTimeout(() => {
      btn.disabled = false;
      btn.innerHTML = `<i class="fas fa-paper-plane"></i> <span>${window.t('form_submit') || 'Send Message'}</span>`;
      btn.style.background = '';
      success.classList.remove('show');
    }, 4000);
  });

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function shakeBtn(el) {
    el.style.animation = 'shake 0.4s ease';
    el.addEventListener('animationend', () => { el.style.animation = ''; }, { once: true });
  }

  if (!document.getElementById('shakeStyle')) {
    const style = document.createElement('style');
    style.id = 'shakeStyle';
    style.textContent = `
      @keyframes shake {
        0%,100% { transform: translateX(0); }
        20%      { transform: translateX(-6px); }
        40%      { transform: translateX(6px); }
        60%      { transform: translateX(-4px); }
        80%      { transform: translateX(4px); }
      }
    `;
    document.head.appendChild(style);
  }
})();

// ===== BACK TO TOP =====
(function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

// ===== TILT EFFECT ON CARDS =====
(function initTilt() {
  const cards = document.querySelectorAll('.project-card, .education-card, .timeline-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect    = card.getBoundingClientRect();
      const cx      = rect.left + rect.width  / 2;
      const cy      = rect.top  + rect.height / 2;
      const rx      = ((e.clientY - cy) / (rect.height / 2)) * 5;
      const ry      = -((e.clientX - cx) / (rect.width  / 2)) * 5;
      card.style.transform = `perspective(600px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(6px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'transform 0.4s ease';
    });
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform 0.1s ease';
    });
  });
})();

// ===== SMOOTH SCROLL LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ===== UTILITY =====
function sleep(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }

// ===== ADD GLOW TO SECTION HEADERS ON ENTER =====
(function initSectionGlow() {
  const headers = document.querySelectorAll('.section-header');

  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('fade-up', 'visible');
      }
    });
  }, { threshold: 0.3 });

  headers.forEach(h => {
    h.classList.add('fade-up');
    obs.observe(h);
  });
})();

// ===== ABOUT CARDS STAGGER =====
(function initAboutCards() {
  const cards = document.querySelectorAll('.interest-card, .info-item');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });
  cards.forEach((c, i) => {
    c.classList.add('fade-up');
    c.style.transitionDelay = `${i * 0.07}s`;
    obs.observe(c);
  });
})();

// ===== CONSOLE EASTER EGG =====
console.log(
  '%c 👋 Hey there! \n%c Built with passion by Mansour Srouji \n%c mansoursrouji8@gmail.com',
  'color: #00B67A; font-size: 16px; font-weight: bold;',
  'color: #f0f0f0; font-size: 12px;',
  'color: #a0a0a0; font-size: 11px;'
);
