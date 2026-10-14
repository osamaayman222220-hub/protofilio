/**
 * ==========================================================================
 * OSAMA AYMAN - DIGITAL MARKETING PORTFOLIO JAVASCRIPT
 * Author: Senior Front-End Developer & UI/UX Specialist
 * Description: Vanilla JS logic for Theme Switcher, Navigation, Lightbox,
 *              Gallery Filtering, Modal Handlers, Validation, & Animations.
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. Dark / Light Theme Manager
  // --------------------------------------------------------------------------
  const themeToggleBtns = [
    document.getElementById('theme-toggle'),
    document.getElementById('theme-toggle-mobile')
  ].filter(Boolean);
  const htmlElement = document.documentElement;

  /**
   * Determine preferred initial theme:
   * 1. Check localStorage
   * 2. Check system prefers-color-scheme
   * 3. Fallback to 'light'
   */
  const getPreferredTheme = () => {
    const storedTheme = localStorage.getItem('osama_theme_preference');
    if (storedTheme) {
      return storedTheme;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  };

  /**
   * Apply theme to DOM and update toggle icons & ARIA attributes
   */
  const applyTheme = (theme) => {
    htmlElement.setAttribute('data-bs-theme', theme);
    localStorage.setItem('osama_theme_preference', theme);

    themeToggleBtns.forEach((btn) => {
      const icon = btn.querySelector('i');
      if (theme === 'dark') {
        if (icon) icon.className = 'bi bi-sun-fill';
        btn.setAttribute('aria-label', 'Switch to light mode');
        btn.setAttribute('title', 'Switch to light mode');
      } else {
        if (icon) icon.className = 'bi bi-moon-stars-fill';
        btn.setAttribute('aria-label', 'Switch to dark mode');
        btn.setAttribute('title', 'Switch to dark mode');
      }
    });
  };

  // Initialize Theme
  applyTheme(getPreferredTheme());

  // Listen to toggle clicks
  themeToggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const currentTheme = htmlElement.getAttribute('data-bs-theme') || 'light';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme);
    });
  });

  // Listen to system color scheme changes if user hasn't explicitly set one
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('osama_theme_preference')) {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  });

  // --------------------------------------------------------------------------
  // 2. Responsive Mobile Navigation Auto-Close
  // --------------------------------------------------------------------------
  const navbarCollapse = document.getElementById('navbarNav');
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link:not(.dropdown-toggle)');

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (navbarCollapse && navbarCollapse.classList.contains('show')) {
        // Use Bootstrap's collapse API if available, or remove show class
        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
        if (bsCollapse) {
          bsCollapse.hide();
        } else {
          navbarCollapse.classList.remove('show');
        }
      }
    });
  });

  // --------------------------------------------------------------------------
  // 3. Active Nav Link on Scroll (Intersection Observer / ScrollSpy)
  // --------------------------------------------------------------------------
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.navbar-nav .nav-link');

  const highlightNavOnScroll = () => {
    const scrollY = window.pageYOffset + 120; // Offset for navbar

    sections.forEach((current) => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop;
      const sectionId = current.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navItems.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', highlightNavOnScroll, { passive: true });

  // --------------------------------------------------------------------------
  // 4. Back-to-Top Floating Button
  // --------------------------------------------------------------------------
  const backToTopBtn = document.getElementById('backToTopBtn');

  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 350) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    }, { passive: true });

    backToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // --------------------------------------------------------------------------
  // 5. Scroll Reveal & Animated Skill Progress Bars
  // --------------------------------------------------------------------------
  const revealElements = document.querySelectorAll('.reveal-on-scroll');
  const skillBars = document.querySelectorAll('.skill-progress-fill');
  let skillsAnimated = false;

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    threshold: 0.1,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach((el) => revealObserver.observe(el));

  // Animate skill bars when Skills section is visible
  const skillsSection = document.getElementById('skills');
  if (skillsSection) {
    const skillsObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !skillsAnimated) {
          skillsAnimated = true;
          skillBars.forEach((bar) => {
            const targetWidth = bar.getAttribute('data-percentage') || '75';
            bar.style.width = `${targetWidth}%`;
          });
        }
      });
    }, { threshold: 0.2 });

    skillsObserver.observe(skillsSection);
  }

  // --------------------------------------------------------------------------
  // 6. Subtle Desktop Parallax on Hero Image
  // --------------------------------------------------------------------------
  const heroImageContainer = document.querySelector('.hero-image-container');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (heroImageContainer && !prefersReducedMotion && window.innerWidth > 992) {
    const heroSection = document.getElementById('home');
    if (heroSection) {
      heroSection.addEventListener('mousemove', (e) => {
        const { clientX, clientY } = e;
        const centerX = window.innerWidth / 2;
        const centerY = window.innerHeight / 2;
        const moveX = (clientX - centerX) / 50;
        const moveY = (clientY - centerY) / 50;

        heroImageContainer.style.transform = `translate(${moveX}px, ${moveY}px)`;
      });

      heroSection.addEventListener('mouseleave', () => {
        heroImageContainer.style.transform = 'translate(0px, 0px)';
      });
    }
  }

  // --------------------------------------------------------------------------
  // 7. Social Media Portfolio Gallery Filtering (Section 7)
  // --------------------------------------------------------------------------
  const filterButtons = document.querySelectorAll('.gallery-filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      // Toggle active button style
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      galleryItems.forEach((item) => {
        const itemCategory = item.getAttribute('data-category');
        if (filterValue === 'all' || itemCategory === filterValue) {
          item.classList.remove('hidden');
          // Trigger slight fade
          item.style.animation = 'fadeIn 0.4s ease forwards';
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });

  // --------------------------------------------------------------------------
  // 8. Accessible Image Lightbox Modal
  // --------------------------------------------------------------------------
  const lightboxModalEl = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImage');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxCategory = document.getElementById('lightboxCategory');
  const lightboxDescription = document.getElementById('lightboxDescription');
  const lightboxDocLink = document.getElementById('lightboxDocLink');

  if (lightboxModalEl) {
    const bsLightbox = new bootstrap.Modal(lightboxModalEl);

    // Open lightbox when gallery card is clicked
    document.querySelectorAll('.gallery-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        // Prevent clicking inside direct links
        if (e.target.tagName.toLowerCase() === 'a') return;

        const img = card.querySelector('.gallery-thumb-img');
        const title = card.querySelector('.gallery-title')?.textContent || 'Marketing Asset';
        const category = card.querySelector('.gallery-category-tag')?.textContent || 'Social Media Marketing';
        const desc = card.querySelector('.gallery-desc')?.textContent || '';
        const docUrl = card.getAttribute('data-doc-url') || '#';

        if (lightboxImg && img) {
          lightboxImg.src = img.src;
          lightboxImg.alt = img.alt || title;
        }
        if (lightboxTitle) lightboxTitle.textContent = title;
        if (lightboxCategory) lightboxCategory.textContent = category;
        if (lightboxDescription) lightboxDescription.textContent = desc;

        if (lightboxDocLink) {
          if (docUrl && docUrl !== '#') {
            lightboxDocLink.href = docUrl;
            lightboxDocLink.style.display = 'inline-flex';
          } else {
            lightboxDocLink.style.display = 'none';
          }
        }

        bsLightbox.show();
      });
    });
  }

  // --------------------------------------------------------------------------
  // 9. Featured Marketing Project Modal Details Data & Dynamic Populator
  // --------------------------------------------------------------------------
  const projectModalEl = document.getElementById('projectDetailsModal');
  const projectData = {
    'juhayna-classic': {
      title: 'Juhayna Classic',
      category: 'Brand Marketing / Marketing Strategy',
      status: 'Academic & Strategy Project',
      image: 'assets/images/جهينه.png',
      objective: 'Explore strategic brand positioning, audience segmentation, and promotional frameworks to strengthen consumer brand affinity in competitive beverage and dairy categories.',
      audience: 'Primary: Egyptian families, health-conscious urban shoppers, and young adults seeking reliable quality and trusted nutrition.',
      approach: 'Combined competitor benchmarking with emotional brand storytelling. Positioned Juhayna Classic as a staple of heritage and modern daily nutrition.',
      contentIdeas: 'Story-driven carousel campaigns, morning routine short videos, interactive social polls, and nutritional myth-busting content.',
      research: 'Evaluated consumer sentiment around breakfast habits and dairy alternatives, identifying opportunities to emphasize freshness, purity, and heritage.',
      keyTakeaways: 'Consistent visual identity across retail and digital channels increases brand recall; emotional connection outlasts simple price discounting.',
      driveLink: 'https://drive.google.com/file/d/1F-l2rYUsPZqH4NxIUk6-I6db9E8VNepR/view?usp=sharing',
      presentationLink: 'https://drive.google.com/file/d/1F-l2rYUsPZqH4NxIUk6-I6db9E8VNepR/view?usp=sharing'
    },
    'subway-egypt': {
      title: 'Subway Egypt',
      category: 'Social Media Marketing / Brand Communication',
      status: 'Social Media Strategy Project',
      image: 'assets/images/ساب واي.png',
      objective: 'Develop engaging social media communication, youth-oriented content ideas, and promotional opportunities for Subway Egypt across Instagram and TikTok.',
      audience: 'Urban students, young working professionals, and health-conscious foodies looking for fresh, customizable, on-the-go meals.',
      approach: 'Focus on personalization ("Build Your Sub"), fresh ingredients, behind-the-counter visual aesthetic, and relatable humorous meme formats aligned with local pop culture.',
      contentIdeas: '"Choose Your Craving" weekly stories, ingredient spotlight Reels, user-generated sub combos, and university campus combo promotions.',
      research: 'Analyzed fast-food engagement on Egyptian social media; identified high demand for healthy fast-casual alternatives that do not sacrifice flavor.',
      keyTakeaways: 'Interactive stories and relatable creator-style reels deliver 3x higher engagement than static promotional flyers.',
      driveLink: 'YOUR_GOOGLE_DRIVE_LINK_HERE',
      presentationLink: 'YOUR_PRESENTATION_LINK_HERE'
    },
    'mcdonalds-analysis': {
      title: "McDonald's Competitor Analysis",
      category: 'Competitor Analysis / Market Research',
      status: 'Market Intelligence Report',
      image: 'assets/images/mcdonalds-analysis.jpg',
      objective: 'Conduct a thorough competitor analysis examining brand positioning, advertising tone, promotional approaches, and competitive differentiation in the fast-food market.',
      audience: 'Marketing teams, brand strategists, and business stakeholders analyzing QSR (Quick Service Restaurant) competitive landscapes.',
      approach: 'Applied SWOT analysis, marketing mix (4Ps) assessment, and digital communication monitoring across leading fast-food competitors in Egypt.',
      contentIdeas: 'Comparative price-value communication analysis, seasonal promotional calendar review, and digital ordering app engagement comparisons.',
      research: 'Monitored social channels, app promotions, and customer service reply speeds across major fast-food brands to identify gaps in loyalty retention.',
      keyTakeaways: 'Speed and consistency drive foot traffic, but transparent community engagement and loyalty reward programs build long-term retention.',
      driveLink: 'YOUR_GOOGLE_DRIVE_LINK_HERE',
      presentationLink: 'YOUR_PRESENTATION_LINK_HERE'
    },
    'alex-ahalina': {
      title: 'Alex Ahalina — Banking Idea',
      category: 'Marketing Research / Business Idea',
      status: 'Concept & Business Proposal',
      image: 'assets/images/alex-ahalina.jpg',
      objective: 'Explore a banking concept focused on community accessibility, youth financial literacy, and digital banking inclusion for underserved consumer groups.',
      audience: 'University students, first-time account holders, micro-entrepreneurs, and unbanked community segments in Alexandria and regional governorates.',
      approach: 'Designed a localized community outreach strategy paired with simple, non-intimidating educational social content explaining financial basics.',
      contentIdeas: 'Bite-sized financial tip carousels, gamified budgeting challenges for college students, and testimonials on starting small businesses.',
      research: 'Explored central bank financial inclusion goals and analyzed barriers preventing youth from opening formal bank accounts (paperwork complexity, lack of guidance).',
      keyTakeaways: 'Simplifying banking terminology and providing mobile-first onboarding dramatically increases financial confidence among younger audiences.',
      driveLink: 'YOUR_GOOGLE_DRIVE_LINK_HERE',
      presentationLink: 'YOUR_PRESENTATION_LINK_HERE'
    },
    'sweet-balance': {
      title: 'Sweet Balance — Healthy Desserts',
      category: 'Brand Development / Digital Marketing',
      status: 'Brand Concept & Launch Strategy',
      image: 'assets/images/sweet-balance.jpg',
      objective: 'Develop a comprehensive brand concept and digital launch plan for a healthy desserts business, positioning guilt-free indulgence in the Egyptian confectionery market.',
      audience: 'Gym-goers, individuals following low-sugar/keto diets, fitness enthusiasts, and dessert lovers seeking healthier lifestyle alternatives.',
      approach: 'Emphasized premium aesthetic packaging, macro-friendly transparency, and appetizing visual storytelling across Instagram and Facebook.',
      contentIdeas: 'Calorie comparison graphics ("Ordinary Brownie vs Sweet Balance"), mouth-watering recipe videos, influencer tasting reactions, and pop-up booth teasers.',
      research: 'Surveyed fitness community members regarding dessert cravings; identified high willingness to pay for authentic taste without added refined sugar.',
      keyTakeaways: 'Transparency in ingredients and high-end aesthetic presentation transform healthy snacks into aspirational lifestyle products.',
      driveLink: 'YOUR_GOOGLE_DRIVE_LINK_HERE',
      presentationLink: 'YOUR_PRESENTATION_LINK_HERE'
    }
  };

  if (projectModalEl) {
    const bsProjectModal = new bootstrap.Modal(projectModalEl);

    document.querySelectorAll('.btn-view-project-details').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const projectId = btn.getAttribute('data-project-id');
        const data = projectData[projectId];

        if (data) {
          // Fill Modal Fields
          document.getElementById('modalProjectTitle').textContent = data.title;
          document.getElementById('modalProjectCategory').textContent = data.category;
          document.getElementById('modalProjectStatus').textContent = data.status;
          document.getElementById('modalProjectImg').src = data.image;
          document.getElementById('modalProjectObjective').textContent = data.objective;
          document.getElementById('modalProjectAudience').textContent = data.audience;
          document.getElementById('modalProjectApproach').textContent = data.approach;
          document.getElementById('modalProjectContentIdeas').textContent = data.contentIdeas;
          document.getElementById('modalProjectResearch').textContent = data.research;
          document.getElementById('modalProjectTakeaways').textContent = data.keyTakeaways;

          const driveBtn = document.getElementById('modalProjectDriveBtn');
          const presBtn = document.getElementById('modalProjectPresBtn');

          if (driveBtn) driveBtn.href = data.driveLink;
          if (presBtn) presBtn.href = data.presentationLink;

          bsProjectModal.show();
        }
      });
    });
  }

  // --------------------------------------------------------------------------
  // 10. Service Card "Discuss This Service" Action
  // --------------------------------------------------------------------------
  document.querySelectorAll('.btn-service-action').forEach((btn) => {
    btn.addEventListener('click', () => {
      const serviceName = btn.getAttribute('data-service-name') || '';
      const subjectInput = document.getElementById('contactSubject');

      if (subjectInput && serviceName) {
        subjectInput.value = `Inquiry regarding: ${serviceName}`;
      }

      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
        // Focus first field
        setTimeout(() => {
          document.getElementById('contactName')?.focus();
        }, 600);
      }
    });
  });

  // --------------------------------------------------------------------------
  // 11. Accessible Contact Form Validation & Submission Handling
  // --------------------------------------------------------------------------
  const contactForm = document.getElementById('portfolioContactForm');
  const formSuccessModalEl = document.getElementById('contactSuccessModal');

  if (contactForm) {
    const bsSuccessModal = formSuccessModalEl ? new bootstrap.Modal(formSuccessModalEl) : null;

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isValid = true;

      // Inputs
      const nameInput = document.getElementById('contactName');
      const emailInput = document.getElementById('contactEmail');
      const subjectInput = document.getElementById('contactSubject');
      const messageInput = document.getElementById('contactMessage');

      // Helper function to validate
      const validateField = (input, condition) => {
        if (!condition) {
          input.classList.add('is-invalid');
          input.classList.remove('is-valid');
          input.setAttribute('aria-invalid', 'true');
          isValid = false;
        } else {
          input.classList.remove('is-invalid');
          input.classList.add('is-valid');
          input.setAttribute('aria-invalid', 'false');
        }
      };

      // Validation Rules
      validateField(nameInput, nameInput.value.trim().length >= 2);

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      validateField(emailInput, emailRegex.test(emailInput.value.trim()));

      validateField(subjectInput, subjectInput.value.trim().length >= 3);
      validateField(messageInput, messageInput.value.trim().length >= 10);

      if (isValid) {
        // Collect form data (for real integration with Formspree / EmailJS)
        const formData = {
          name: nameInput.value.trim(),
          email: emailInput.value.trim(),
          subject: subjectInput.value.trim(),
          message: messageInput.value.trim()
        };

        console.log('[Portfolio Contact Form] Submitted message:', formData);

        // Show friendly success confirmation modal
        if (bsSuccessModal) {
          bsSuccessModal.show();
        } else {
          alert('Thank you for reaching out, Osama Ayman will get back to you shortly!');
        }

        // Reset form & classes
        contactForm.reset();
        [nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
          input.classList.remove('is-valid');
          input.classList.remove('is-invalid');
          input.removeAttribute('aria-invalid');
        });
      }
    });

    // Clear validation error on input
    ['contactName', 'contactEmail', 'contactSubject', 'contactMessage'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', () => {
          el.classList.remove('is-invalid');
        });
      }
    });
  }

  // --------------------------------------------------------------------------
  // 12. Dynamic Copyright Year
  // --------------------------------------------------------------------------
  const yearElement = document.getElementById('current-year');
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // --------------------------------------------------------------------------
  // 13. Certificate Preview Modal Handler
  // --------------------------------------------------------------------------
  const certModalEl = document.getElementById('certPreviewModal');
  const certModalImg = document.getElementById('certModalImage');
  const certModalTitle = document.getElementById('certModalTitle');
  const certModalIssuer = document.getElementById('certModalIssuer');
  const certModalDate = document.getElementById('certModalDate');

  if (certModalEl) {
    const bsCertModal = new bootstrap.Modal(certModalEl);

    document.querySelectorAll('.btn-view-certificate').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const certImgSrc = btn.getAttribute('data-cert-img');
        const certTitle = btn.getAttribute('data-cert-title');
        const certIssuer = btn.getAttribute('data-cert-issuer');
        const certDate = btn.getAttribute('data-cert-date');

        if (certModalImg) certModalImg.src = certImgSrc;
        if (certModalTitle) certModalTitle.textContent = certTitle;
        if (certModalIssuer) certModalIssuer.textContent = `Issued by: ${certIssuer}`;
        if (certModalDate) certModalDate.textContent = `Completed: ${certDate}`;

        bsCertModal.show();
      });
    });
  }
});
