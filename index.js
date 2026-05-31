/* AuraSupport Client Logic & Animations */

const firebaseConfig = {
  apiKey: "AIzaSyCB8O6SQsZ6mcDzfSHhJfTRcYzJonhf87Q",
  authDomain: "ai-customer-support-7e69c.firebaseapp.com",
  projectId: "ai-customer-support-7e69c",
  storageBucket: "ai-customer-support-7e69c.firebasestorage.app",
  messagingSenderId: "498908848812",
  appId: "1:498908848812:web:49cc95c6cb90a3d5017509"
};

// Initialize Firebase using compat SDKs
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // 1. High-Performance Particle Background Canvas
  // ==========================================
  const canvas = document.getElementById('particle-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationFrameId;

    function initParticles() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      particles = [];
      const count = Math.min(60, Math.floor(window.innerWidth / 20)); // scale count to width
      
      for (let i = 0; i < count; i++) {
        // Decide if it's a primary (purple) or secondary (cyan) particle
        const isPrimary = Math.random() > 0.4;
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 2 + 1,
          speedX: Math.random() * 0.4 - 0.2,
          speedY: Math.random() * 0.4 - 0.2,
          opacity: Math.random() * 0.4 + 0.1,
          color: isPrimary ? '124, 58, 237' : '76, 215, 246' // RGB colors
        });
      }
    }

    function animateParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(p => {
        p.x += p.speedX;
        p.y += p.speedY;

        // Boundaries checks
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.fillStyle = `rgba(${p.color}, ${p.opacity})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });
      animationFrameId = requestAnimationFrame(animateParticles);
    }

    window.addEventListener('resize', () => {
      cancelAnimationFrame(animationFrameId);
      initParticles();
      animateParticles();
    });

    initParticles();
    animateParticles();
  }

  // ==========================================
  // 2. Navigation Active Scroll States & Sticky Header
  // ==========================================
  const header = document.getElementById('header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main > section');

  window.addEventListener('scroll', () => {
    // Sticky Header visual elevation
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll Spy active nav class matching
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}` || 
         (link.getAttribute('href') === '#home' && !currentSectionId)) {
        link.classList.add('active');
      }
    });
  });

  // Mobile Navigation toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const navMenu = document.getElementById('nav-menu');
  if (mobileMenuBtn && navMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const icon = mobileMenuBtn.querySelector('.material-symbols-outlined');
      if (icon) {
        icon.textContent = navMenu.classList.contains('open') ? 'close' : 'menu';
      }
    });

    // Close menu when clicking nav link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        const icon = mobileMenuBtn.querySelector('.material-symbols-outlined');
        if (icon) icon.textContent = 'menu';
      });
    });
  }

  // ==========================================
  // 3. Scroll Reveal Animations (Intersection Observer)
  // ==========================================
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && reveals.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          // Once revealed, we don't need to observe it anymore
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -40px 0px'
    });

    reveals.forEach(r => revealObserver.observe(r));
  } else {
    // Fallback if IntersectionObserver isn't supported
    reveals.forEach(r => r.classList.add('active'));
  }

  // ==========================================
  // 4. Subtle 3D Card Tilt Effect
  // ==========================================
  const glassCards = document.querySelectorAll('.glass-card');
  glassCards.forEach(card => {
    // Skip 3D tilt on smaller touch screens to avoid scrolling lag
    if (window.matchMedia('(pointer: coarse)').matches) return;

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x position within card
      const y = e.clientY - rect.top;  // y position within card
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      // Calculate rotation degree (max 8 degrees for clean professional feel)
      const rotateX = (centerY - y) / (centerY / 6);
      const rotateY = (x - centerX) / (centerX / 6);
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    });
  });

  // ==========================================
  // 5. Dark / Light Theme Toggle
  // ==========================================
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  
  // Set default theme from localStorage
  const savedTheme = localStorage.getItem('aura-theme') || 'dark';
  if (savedTheme === 'light') {
    document.documentElement.classList.add('light');
    if (themeIcon) themeIcon.textContent = 'light_mode';
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.documentElement.classList.toggle('light');
      const isLight = document.documentElement.classList.contains('light');
      
      localStorage.setItem('aura-theme', isLight ? 'light' : 'dark');
      if (themeIcon) {
        themeIcon.textContent = isLight ? 'light_mode' : 'dark_mode';
      }
      
      showToast(isLight ? 'Theme switched to Light mode' : 'Theme switched to Dark mode');
    });
  }

  // ==========================================
  // 6. Interactive Dashboard Console Controller
  // ==========================================
  const dashboardTabs = document.querySelectorAll('#dashboard-tabs .metric-mini-card');
  const dashboardScreenshot = document.getElementById('dashboard-screenshot');
  
  if (dashboardTabs.length > 0 && dashboardScreenshot) {
    dashboardTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        // Toggle active metric card state
        dashboardTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        // Apply interactive feedback visual styling (filter animations/rotations)
        const view = tab.getAttribute('data-view');
        
        // Add a temporary processing glow class
        dashboardScreenshot.style.transform = 'scale(0.98)';
        dashboardScreenshot.style.filter = 'brightness(1.2) hue-rotate(30deg) saturate(1.2)';
        
        setTimeout(() => {
          dashboardScreenshot.style.transform = 'scale(1)';
          
          if (view === 'chat') {
            dashboardScreenshot.style.filter = 'none';
            showToast('Active panel: Real-time Live Interactions');
          } else if (view === 'speed') {
            dashboardScreenshot.style.filter = 'hue-rotate(-50deg) saturate(1.4)';
            showToast('Active panel: Speed Analytics Engine');
          } else if (view === 'accuracy') {
            dashboardScreenshot.style.filter = 'hue-rotate(60deg) saturate(1.3) contrast(1.1)';
            showToast('Active panel: Model Accuracy Insights');
          }
        }, 300);
      });
    });
  }

  // Count animations for stats when scrolled into view
  const statNumbers = document.querySelectorAll('.stat-number');
  if ('IntersectionObserver' in window && statNumbers.length > 0) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const targetValue = parseInt(target.getAttribute('data-target'));
          
          // Animate counter
          let start = 0;
          const duration = 1500; // ms
          const stepTime = Math.abs(Math.floor(duration / targetValue)) || 20;
          
          const counter = setInterval(() => {
            if (targetValue === 99 || targetValue === 24) {
              start += 1;
            } else if (targetValue === 10000) {
              start += 250;
            } else {
              start += 25000;
            }
            
            if (start >= targetValue) {
              clearInterval(counter);
              start = targetValue;
            }
            
            if (targetValue === 99) {
              target.textContent = `${start}%`;
            } else if (targetValue === 24) {
              target.textContent = '24/7';
              clearInterval(counter);
            } else if (targetValue === 10000) {
              target.textContent = '10K+';
              clearInterval(counter);
            } else {
              target.textContent = '1M+';
              clearInterval(counter);
            }
          }, stepTime);
          
          statsObserver.unobserve(target);
        }
      });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(num => statsObserver.observe(num));
  }

  // ==========================================
  // 7. Toast Alerts Popup
  // ==========================================
  const alertPopup = document.getElementById('alert-popup');
  const alertMessage = document.getElementById('alert-message');
  let toastTimer;

  function showToast(message) {
    if (!alertPopup || !alertMessage) return;
    
    alertMessage.textContent = message;
    alertPopup.classList.add('show');
    
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      alertPopup.classList.remove('show');
    }, 3000);
  }

  // Connect pricing buttons to Toast confirmation
  const pricingButtons = document.querySelectorAll('.pricing-btn');
  pricingButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const plan = btn.getAttribute('data-plan');
      if (plan === 'Enterprise') {
        showToast('Initiating Enterprise custom setup request...');
        // Smooth scroll to contact section
        const contactSection = document.getElementById('contact');
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: 'smooth' });
        }
      } else {
        showToast(`Plan chosen: AuraSupport ${plan}. Redirecting to billing sandbox...`);
      }
    });
  });

  // ==========================================
  // 8. Contact Form Submissions Mock
  // ==========================================
  const contactForm = document.getElementById('contact-form-el');
  const formSubmitBtn = document.getElementById('form-submit-btn');

  if (contactForm && formSubmitBtn) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      const name = document.getElementById('contact-name').value;
      const email = document.getElementById('contact-email').value;
      const message = document.getElementById('contact-msg').value;
      
      // Submit loading animation state
      formSubmitBtn.disabled = true;
      formSubmitBtn.textContent = 'Sending inquiry...';
      formSubmitBtn.style.opacity = '0.7';
      
      try {
        await db.collection("contacts").add({
          name: name,
          email: email,
          message: message,
          timestamp: new Date()
        });
        
        // Reset state
        formSubmitBtn.disabled = false;
        formSubmitBtn.textContent = 'Send Inquiry';
        formSubmitBtn.style.opacity = '1';
        
        showToast(`Thank you, ${name}! Your request has been dispatched. Our team will contact you soon.`);
        contactForm.reset();
      } catch (error) {
        console.error("Error adding document: ", error);
        formSubmitBtn.disabled = false;
        formSubmitBtn.textContent = 'Send Inquiry';
        formSubmitBtn.style.opacity = '1';
        showToast("An error occurred. Please try again.");
      }
    });
  }

  // ==========================================
  // 9. Interactive Simulated Chatbot widget
  // ==========================================
  const chatbotToggle = document.getElementById('chatbot-toggle');
  const chatbotWidget = document.getElementById('chatbot-widget');
  const chatClose = document.getElementById('chat-close');
  const chatInputForm = document.getElementById('chat-input-form');
  const chatInputText = document.getElementById('chat-input-text');
  const chatMessagesContainer = document.getElementById('chat-messages-container');
  const toggleIcon = document.getElementById('toggle-icon');

  if (chatbotToggle && chatbotWidget) {
    // Open/Close toggle
    chatbotToggle.addEventListener('click', () => {
      chatbotWidget.classList.toggle('open');
      const isOpen = chatbotWidget.classList.contains('open');
      if (toggleIcon) {
        toggleIcon.textContent = isOpen ? 'close' : 'smart_toy';
      }
      
      // Auto scroll to bottom
      if (isOpen) {
        chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
        chatInputText.focus();
      }
    });

    if (chatClose) {
      chatClose.addEventListener('click', () => {
        chatbotWidget.classList.remove('open');
        if (toggleIcon) toggleIcon.textContent = 'smart_toy';
      });
    }

    // AI bot responses configuration based on keywords
    const qaPairs = [
      { keys: ['hello', 'hi', 'hey', 'start'], resp: "Hi there! I'm Aura, your AI assistant. Ask me anything about our support features, scalable pricing, dashboard analytics, or how to get started!" },
      { keys: ['pricing', 'cost', 'plan', 'price'], resp: "AuraSupport pricing plans:\n• **Basic ($49/mo)**: 5,000 messages/mo, 2 AI agents.\n• **Pro ($199/mo)**: Unlimited messages, 10 AI agents, advanced sentiment analytics.\n• **Enterprise (Custom)**: Dedicated clusters, voice & video AI, SLAs.\nWhich plan matches your scale?" },
      { keys: ['feature', 'capabilities', 'what can you do'], resp: "AuraSupport key capabilities include:\n1. **AI Chatbot**: Highly conversational agents that understand customer sentiment.\n2. **Smart Ticket System**: Intelligent categorization and routing to specialists.\n3. **Real-time Analytics**: Live CSAT scores, response speeds.\n4. **Multi-language**: Seamless native chat in 100+ languages." },
      { keys: ['language', 'translate', 'languages'], resp: "We provide multi-language support in 100+ languages! Aura translates and localizes intent in real-time, matching native sentence structures and cultural nuances." },
      { keys: ['dashboard', 'console', 'analytics', 'admin'], resp: "Our Admin Dashboard serves as an operations cockpit. You can review chat logs, verify CSAT scores, and feed new text files or links to train your AI agents in one click." },
      { keys: ['human', 'handover', 'agent', 'routing'], resp: "If complex cases occur or customer frustration is detected, Aura routes the chat instantly to human staff. It even drafts replies beforehand for the human agent's review!" },
      { keys: ['demo', 'try', 'test'], resp: "You can trigger our 'Live Demo' directly by clicking the button in the Hero section or filling out our Contact form for sandboxed workspace access!" }
    ];

    function getBotResponse(userMsg) {
      const cleanMsg = userMsg.toLowerCase().trim();
      
      for (const pair of qaPairs) {
        const matched = pair.keys.some(k => cleanMsg.includes(k));
        if (matched) {
          return pair.resp;
        }
      }
      // Fallback
      return "I can explain our **features**, **pricing details**, **multi-language translations**, **human agent handover**, or how our **admin dashboard** operates. What would you like to know?";
    }

    function appendMessage(sender, text) {
      const bubble = document.createElement('div');
      bubble.classList.add('chat-bubble', sender);
      
      // Formatting basic markdown bullet points or line breaks
      const formattedText = text
        .replace(/\n/g, '<br>')
        .replace(/•\s(.*)/g, '• $1')
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        
      bubble.innerHTML = formattedText;
      chatMessagesContainer.appendChild(bubble);
      
      // Smooth scroll to bottom
      chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
    }

    function showTypingIndicator() {
      const typingIndicator = document.createElement('div');
      typingIndicator.classList.add('chat-typing');
      typingIndicator.id = 'chat-typing-indicator';
      
      for (let i = 0; i < 3; i++) {
        const dot = document.createElement('div');
        dot.classList.add('typing-dot');
        typingIndicator.appendChild(dot);
      }
      
      chatMessagesContainer.appendChild(typingIndicator);
      chatMessagesContainer.scrollTop = chatMessagesContainer.scrollHeight;
    }

    function removeTypingIndicator() {
      const indicator = document.getElementById('chat-typing-indicator');
      if (indicator) {
        indicator.remove();
      }
    }

    if (chatInputForm) {
      chatInputForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const userText = chatInputText.value.trim();
        if (!userText) return;
        
        // Append user chat message
        appendMessage('user', userText);
        chatInputText.value = '';
        
        // Show typing indicator
        showTypingIndicator();
        
        // Simulate bot delay
        setTimeout(() => {
          removeTypingIndicator();
          const botResponse = getBotResponse(userText);
          appendMessage('bot', botResponse);
        }, 1200);
      });
    }
  }

});
