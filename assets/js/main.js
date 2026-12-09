/* ==========================================================================
   Carvinowledge Press — Core Interactive Behavior
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMobileNav();
  initProcessSteps();
  initFaqAccordion();
  initBooksCatalogue();
  initContactForm();
});

/* 1. Mobile Navigation Drawer */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobileMenuToggle');
  const navLinks = document.getElementById('primaryNav');
  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('mobile-open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('mobile-open');
      toggleBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* 2. Interactive 7-Step Publishing Process (Home Page) */
const PUBLISHING_STEPS = [
  {
    num: 'Step 01',
    title: 'Understand Your Idea',
    summary: 'We begin by understanding your book concept, objectives, target audience and publishing expectations.',
    deliverables: [
      'Initial consultation on your manuscript or book concept',
      'Audience, format, and scope assessment',
      'Recommended service roadmap & clear project quotation'
    ]
  },
  {
    num: 'Step 02',
    title: 'Plan and Develop Content',
    summary: 'We assess the manuscript or content requirements and establish the scope of development.',
    deliverables: [
      'Structured chapter outline and book architecture',
      'Content gap identification and sequencing',
      'Academic, professional, or narrative alignment'
    ]
  },
  {
    num: 'Step 03',
    title: 'Edit and Refine',
    summary: 'The content is reviewed, edited and refined according to the agreed requirements.',
    deliverables: [
      'Developmental and substantive structural editing',
      'Language, grammar, and terminology consistency check',
      'Respectful refinement preserving the author’s voice'
    ]
  },
  {
    num: 'Step 04',
    title: 'Design and Typeset',
    summary: 'We work on the cover, interior layout, typography and overall visual presentation.',
    deliverables: [
      'Front, spine, and back cover design',
      'Reader-friendly interior typography, tables, and diagrams',
      'Print-ready PDF preparation for production'
    ]
  },
  {
    num: 'Step 05',
    title: 'Prepare for Publication',
    summary: 'We coordinate applicable ISBN-related requirements and publication documentation.',
    deliverables: [
      'Guidance on ISBN registration & edition metadata',
      'Copyright page & front-matter documentation',
      'Barcode & publication specifications check'
    ]
  },
  {
    num: 'Step 06',
    title: 'Proofread and Approve',
    summary: 'The publication goes through the agreed proofing and approval process.',
    deliverables: [
      'Final typographical and layout proofreading pass',
      'Page numbering, headers, and visual alignment check',
      'Author sign-off on digital or physical pre-press proof'
    ]
  },
  {
    num: 'Step 07',
    title: 'Print and Deliver',
    summary: 'The final publication is produced and delivered according to the agreed specifications.',
    deliverables: [
      'Paperback or hardcover short-run and bulk printing',
      'Quality paper, binding, and cover lamination options',
      'Timely production coordination and delivery'
    ]
  }
];

function initProcessSteps() {
  const buttons = document.querySelectorAll('.process-step-btn');
  const detailNum = document.getElementById('stepDetailNum');
  const detailTitle = document.getElementById('stepDetailTitle');
  const detailSummary = document.getElementById('stepDetailSummary');
  const detailList = document.getElementById('stepDetailDeliverables');

  if (!buttons.length || !detailTitle) return;

  const renderStep = (index) => {
    const step = PUBLISHING_STEPS[index];
    if (!step) return;
    buttons.forEach((b, i) => b.classList.toggle('active', i === index));
    detailNum.textContent = step.num;
    detailTitle.textContent = step.title;
    detailSummary.textContent = step.summary;
    detailList.innerHTML = step.deliverables
      .map(item => `
        <li>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
          <span>${item}</span>
        </li>
      `)
      .join('');
  };

  buttons.forEach((btn, idx) => {
    btn.addEventListener('click', () => renderStep(idx));
  });

  renderStep(0);
}

/* 3. FAQ Accordion */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');
  if (!faqItems.length) return;

  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    if (!btn || !answer) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach(other => {
        other.classList.remove('open');
        const otherAns = other.querySelector('.faq-answer');
        const otherBtn = other.querySelector('.faq-question');
        if (otherAns) otherAns.style.maxHeight = null;
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* 4. Books Catalogue, Filtering & Detail Modal */
function createBookCardHTML(book) {
  const coverMarkup = book.cover
    ? `<img class="book-cover-img" src="${book.cover}" alt="${book.title} cover" loading="lazy">`
    : `<div class="book-cover-typo" style="background: linear-gradient(145deg, ${book.typoColor || '#14284B'} 0%, #0F172A 100%)">
         <span class="typo-badge">${book.category}</span>
         <div class="typo-title">${book.title}</div>
         <div class="typo-author">${book.author}</div>
       </div>`;

  return `
    <article class="book-card" data-book-id="${book.id}">
      <div class="book-cover-stage">
        ${coverMarkup}
      </div>
      <div class="book-body">
        <span class="book-tag">${book.imprintLabel}</span>
        <div class="book-category">${book.category}</div>
        <h3 class="book-title">${book.title}</h3>
        <div class="book-author">By ${book.author}</div>
        <div class="book-meta-row">
          <span>${book.edition}</span>
          <span class="book-isbn">${book.isbn13}</span>
        </div>
        <div class="book-actions">
          <button type="button" class="btn btn-outline btn-sm view-book-btn" data-book-id="${book.id}">
            View Details
          </button>
          <a class="btn btn-primary btn-sm" href="contact.html?book=${encodeURIComponent(book.title)}">
            Enquire
          </a>
        </div>
      </div>
    </article>
  `;
}

function initBooksCatalogue() {
  const books = window.CARVI_BOOKS || [];
  if (!books.length) return;

  // Featured preview on index.html (show 4 highlighted titles)
  const featuredContainer = document.getElementById('featuredBooksGrid');
  if (featuredContainer) {
    const featuredIds = ['fm-mentor-5', 'sm-simplified-5', 'cpt-practice-kit', 'sfm-ca-final'];
    const featured = featuredIds
      .map(id => books.find(b => b.id === id))
      .filter(Boolean);
    featuredContainer.innerHTML = featured.map(createBookCardHTML).join('');
  }

  // Full catalogue on books.html
  const catalogueGrid = document.getElementById('booksCatalogueGrid');
  if (catalogueGrid) {
    const tabBtns = document.querySelectorAll('.filter-tab');
    const categorySelect = document.getElementById('categoryFilter');
    const searchInput = document.getElementById('bookSearchInput');
    const countLabel = document.getElementById('catalogueCount');
    const institutionalSection = document.getElementById('institutionalSection');

    // Read optional ?imprint= from URL
    const params = new URLSearchParams(window.location.search);
    let activeImprint = params.get('imprint') || 'all';
    if (!['all', 'latest', 'cobranded', 'carvinowledge', 'institutional'].includes(activeImprint)) {
      activeImprint = 'all';
    }

    const renderCatalogue = () => {
      tabBtns.forEach(btn => btn.classList.toggle('active', btn.dataset.imprint === activeImprint));

      if (activeImprint === 'institutional') {
        catalogueGrid.style.display = 'none';
        if (countLabel) countLabel.textContent = 'Institutional & Corporate Publishing Solutions';
        if (institutionalSection) institutionalSection.style.display = 'block';
        return;
      }

      catalogueGrid.style.display = 'grid';
      if (institutionalSection) {
        institutionalSection.style.display = activeImprint === 'all' ? 'block' : 'none';
      }

      const categoryVal = categorySelect ? categorySelect.value : 'all';
      const query = searchInput ? searchInput.value.trim().toLowerCase() : '';

      const filtered = books.filter(book => {
        const matchImprint = activeImprint === 'all' || book.imprint === activeImprint;
        const matchCategory = categoryVal === 'all' || book.category === categoryVal;
        const matchSearch = !query ||
          book.title.toLowerCase().includes(query) ||
          book.author.toLowerCase().includes(query) ||
          book.isbn13.toLowerCase().includes(query) ||
          book.category.toLowerCase().includes(query);
        return matchImprint && matchCategory && matchSearch;
      });

      if (countLabel) {
        countLabel.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? 'title' : 'titles'}`;
      }

      if (!filtered.length) {
        catalogueGrid.innerHTML = `
          <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 1rem; background: #fff; border: 1px solid var(--border-hairline); border-radius: 12px;">
            <h3 style="margin-bottom: 0.5rem;">No matching titles found</h3>
            <p style="color: var(--ink-secondary); margin-bottom: 1rem;">Try clearing your search or switching category filters, or explore our full Amazon.in listing.</p>
            <a href="https://www.amazon.in/s?k=Carvinowledge+Press" target="_blank" rel="noopener" class="btn btn-primary btn-sm">Browse on Amazon.in</a>
          </div>
        `;
      } else {
        catalogueGrid.innerHTML = filtered.map(createBookCardHTML).join('');
      }
    };

    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        activeImprint = btn.dataset.imprint;
        renderCatalogue();
      });
    });

    if (categorySelect) categorySelect.addEventListener('change', renderCatalogue);
    if (searchInput) searchInput.addEventListener('input', renderCatalogue);

    renderCatalogue();
  }

  // Modal Setup (works on both index.html and books.html)
  const modal = document.getElementById('bookDetailModal');
  if (!modal) return;

  const closeModal = () => {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.closest('.modal-close')) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.view-book-btn');
    if (!btn) return;
    const book = books.find(b => b.id === btn.dataset.bookId);
    if (!book) return;

    const coverSlot = document.getElementById('modalBookCover');
    coverSlot.innerHTML = book.cover
      ? `<img src="${book.cover}" alt="${book.title}" style="width: 100%; border-radius: 6px; box-shadow: var(--shadow-book);">`
      : `<div class="book-cover-typo" style="width: 100%; height: 310px; background: linear-gradient(145deg, ${book.typoColor || '#14284B'} 0%, #0F172A 100%)">
           <span class="typo-badge">${book.category}</span>
           <div class="typo-title" style="font-size: 1.2rem;">${book.title}</div>
           <div class="typo-author">${book.author}</div>
         </div>`;

    document.getElementById('modalBookImprint').textContent = book.imprintLabel;
    document.getElementById('modalBookTitle').textContent = book.title;
    document.getElementById('modalBookAuthor').textContent = `By ${book.author}`;
    document.getElementById('modalBookDesc').textContent = book.description;
    document.getElementById('modalBookEdition').textContent = book.edition;
    document.getElementById('modalBookLang').textContent = book.language;
    document.getElementById('modalBookBinding').textContent = book.binding;
    document.getElementById('modalBookIsbn').textContent = book.isbn13;
    document.getElementById('modalBookLength').textContent = book.pages;
    document.getElementById('modalBookPrice').textContent = book.price;

    document.getElementById('modalBookHighlights').innerHTML = book.highlights
      .map(h => `<li>${h}</li>`)
      .join('');
    document.getElementById('modalBookContents').innerHTML = book.contents
      .map(c => `<li>${c}</li>`)
      .join('');

    const amazonBtn = document.getElementById('modalAmazonBtn');
    if (amazonBtn) amazonBtn.href = book.amazonUrl;
    const enquireBtn = document.getElementById('modalEnquireBtn');
    if (enquireBtn) enquireBtn.href = `contact.html?book=${encodeURIComponent(book.title)}`;

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
}

/* 5. Contact & Quote Enquiry Form (Single Google Sheet Integration + Fallback) */
const FORM_CONFIG = {
  // Paste your Google Apps Script Web App URL here to save all enquiries into one Google Sheet:
  googleSheetWebhookUrl: 'https://script.google.com/macros/s/AKfycbxC7mPDPU714iA657A_zWNj9wjDuDbtPKgYmdS61WvMB9ZrF6lpyfnvdBUV9GA9TC27/exec'
};

function initContactForm() {
  const form = document.getElementById('enquiryForm');
  if (!form) return;

  const statusEl = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitEnquiryBtn');

  // Pre-fill message if redirected from a specific book or service
  const params = new URLSearchParams(window.location.search);
  const bookParam = params.get('book');
  const serviceParam = params.get('service');
  const messageField = document.getElementById('projectDetails');

  if (bookParam && messageField) {
    messageField.value = `I would like to enquire about "${bookParam}" (availability, bulk/institutional pricing, or edition details).`;
  } else if (serviceParam && messageField) {
    messageField.value = `I am interested in learning more about your ${serviceParam} service.`;
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const services = formData.getAll('services');
    const payload = {
      timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
      name: (formData.get('name') || '').toString().trim(),
      email: (formData.get('email') || '').toString().trim(),
      phone: (formData.get('phone') || '').toString().trim(),
      role: (formData.get('role') || '').toString().trim(),
      services: services.length ? services.join(', ') : 'General Publishing Enquiry',
      copies: (formData.get('copies') || '').toString().trim(),
      details: (formData.get('details') || '').toString().trim()
    };

    if (!payload.name || !payload.email || !payload.phone || !payload.details) {
      statusEl.className = 'form-status error';
      statusEl.textContent = 'Please fill in your Name, Email, Phone/WhatsApp number, and Project Details.';
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending Enquiry...';

    try {
      let sentToSheet = false;

      if (FORM_CONFIG.googleSheetWebhookUrl) {
        await fetch(FORM_CONFIG.googleSheetWebhookUrl, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload)
        });
        sentToSheet = true;
      }

      // Store local backup in browser
      const saved = JSON.parse(localStorage.getItem('carvinowledge_enquiries') || '[]');
      saved.push(payload);
      localStorage.setItem('carvinowledge_enquiries', JSON.stringify(saved));

      statusEl.className = 'form-status success';
      if (sentToSheet) {
        statusEl.innerHTML = `
          <strong>Thank you, ${escapeHtml(payload.name)}!</strong> Your enquiry has been received. Our editorial team will contact you shortly.
        `;
      } else {
        const subject = encodeURIComponent(`Publishing Enquiry from ${payload.name} (${payload.role})`);
        const body = encodeURIComponent(
          `Name: ${payload.name}\nEmail: ${payload.email}\nPhone/WhatsApp: ${payload.phone}\nProfile: ${payload.role}\nServices: ${payload.services}\nEstimated Scope/Copies: ${payload.copies || 'N/A'}\n\nProject Details:\n${payload.details}`
        );
        const waText = encodeURIComponent(
          `Hello Carvinowledge Press, I am ${payload.name} (${payload.role}). Services: ${payload.services}. Details: ${payload.details}`
        );
        statusEl.innerHTML = `
          <strong>Thank you, ${escapeHtml(payload.name)}!</strong> Your enquiry details are ready.<br>
          <span style="display:inline-block; margin-top:6px;">Connect your Google Sheet URL in <code>assets/js/main.js</code> to save automatically, or send right now via:</span>
          <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:10px;">
            <a class="btn btn-primary btn-sm" href="mailto:info@carvinowledge.in?subject=${subject}&body=${body}">Send via Email App</a>
            <a class="btn btn-accent btn-sm" href="https://wa.me/919953922272?text=${waText}" target="_blank" rel="noopener">Send via WhatsApp</a>
          </div>
        `;
      }

      form.reset();
    } catch (err) {
      statusEl.className = 'form-status error';
      statusEl.textContent = 'Could not submit automatically. Please reach us directly on +91-9953922272 or info@carvinowledge.in.';
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Submit Publishing Enquiry';
    }
  });
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[m]));
}
