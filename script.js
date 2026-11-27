/* ==========================================================================
   Namburi Teja Portfolio - JavaScript
   Handles theme toggle, mobile menu, typing effect, scrollspy, fade-in,
   project case-study modal, back-to-top button, and contact form mailto.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- 1. DARK / LIGHT THEME SWITCH (REMEMBERS CHOICE) ---------- */
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
    const isLight = theme === "light";
    themeToggle.setAttribute("aria-pressed", String(isLight));
    themeToggle.setAttribute("aria-label", isLight ? "Switch to dark mode" : "Switch to light mode");
  }

  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  applyTheme(savedTheme);

  themeToggle.addEventListener("click", () => {
    const nextTheme = htmlEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
  });

  /* ---------- 2. MOBILE HAMBURGER MENU ---------- */
  const hamburger = document.getElementById("hamburger");
  const navLinksContainer = document.getElementById("nav-links");
  const navLinks = document.querySelectorAll(".nav-link");

  function closeMobileMenu() {
    hamburger.classList.remove("is-open");
    navLinksContainer.classList.remove("is-open");
    hamburger.setAttribute("aria-expanded", "false");
    hamburger.setAttribute("aria-label", "Open navigation menu");
  }

  hamburger.addEventListener("click", () => {
    const isOpen = navLinksContainer.classList.toggle("is-open");
    hamburger.classList.toggle("is-open", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
    hamburger.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  });

  // Close mobile menu automatically when any link is clicked
  navLinks.forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  /* ---------- 3. TYPING ANIMATION FOR ROLE ---------- */
  const typedRoleEl = document.getElementById("typed-role");
  const roles = [
    "Digital Marketing Specialist",
    "E-Commerce & Amazon Ads Analyst",
    "SEO & Keyword Research Enthusiast",
    "Content & Social Media Marketer"
  ];

  if (!prefersReducedMotion && typedRoleEl) {
    let roleIndex = 0;
    let charIndex = roles[0].length;
    let isDeleting = true;

    function typeLoop() {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        charIndex--;
        typedRoleEl.textContent = currentRole.slice(0, charIndex);
      } else {
        charIndex++;
        typedRoleEl.textContent = currentRole.slice(0, charIndex);
      }

      let delay = isDeleting ? 45 : 85;

      if (!isDeleting && charIndex === currentRole.length) {
        delay = 1800;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        delay = 400;
      }

      setTimeout(typeLoop, delay);
    }

    setTimeout(typeLoop, 1800);
  }

  /* ---------- 4. ACTIVE NAVIGATION HIGHLIGHT ON SCROLL ---------- */
  const sections = document.querySelectorAll("main section[id]");

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const activeId = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const isMatch = link.getAttribute("href") === `#${activeId}`;
            link.classList.toggle("active", isMatch);
          });
        }
      });
    },
    {
      rootMargin: "-40% 0px -50% 0px",
      threshold: 0
    }
  );

  sections.forEach((section) => navObserver.observe(section));

  /* ---------- 5. STAGGERED FADE-IN ANIMATIONS ON SCROLL ---------- */
  const fadeElements = document.querySelectorAll(".fade-in");

  if (prefersReducedMotion) {
    fadeElements.forEach((el) => el.classList.add("is-visible"));
  } else {
    // Stagger reveal delays for cards inside grids & timeline
    document.querySelectorAll(".skills-grid, .projects-grid, .timeline, .about-grid").forEach((group) => {
      group.querySelectorAll(".fade-in").forEach((item, index) => {
        item.style.transitionDelay = `${Math.min(index * 90, 360)}ms`;
      });
    });

    const fadeObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    fadeElements.forEach((el) => fadeObserver.observe(el));
  }

  /* ---------- 6. SCROLL PROGRESS, BACK-TO-TOP & FOOTER YEAR ---------- */
  const backToTopBtn = document.getElementById("back-to-top");
  const scrollProgressBar = document.getElementById("scroll-progress");
  const yearEl = document.getElementById("current-year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function updateScrollEffects() {
    if (window.scrollY > 380) {
      backToTopBtn.classList.add("visible");
    } else {
      backToTopBtn.classList.remove("visible");
    }

    if (scrollProgressBar) {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollHeight > 0 ? Math.min(window.scrollY / scrollHeight, 1) : 0;
      scrollProgressBar.style.transform = `scaleX(${progress})`;
    }
  }

  window.addEventListener("scroll", updateScrollEffects, { passive: true });
  updateScrollEffects();

  // Interactive spotlight inside cards following cursor
  if (!prefersReducedMotion && window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".card").forEach((card) => {
      card.addEventListener("mousemove", (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${event.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${event.clientY - rect.top}px`);
      });
    });
  }

  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth"
    });
  });

  /* ---------- 7. AUTOMATIC PROJECT CASE STUDY VIEWER (MODAL) ---------- */
  const projectModal = document.getElementById("project-modal");
  const modalTag = document.getElementById("modal-tag");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalCloseBtn = document.getElementById("modal-close");
  let lastFocusedElement = null;

  // Complete verified project data from your attached documents & resume
  const projectDetails = {
    "amazon-ppc": {
      tag: "Amazon India • Sponsored Products (Automatic Targeting)",
      title: "Amazon PPC Campaign Management & Product-Level Optimization",
      html: `
        <p class="modal-summary">
          Managed and analyzed the live <strong>FOOD PRODUCTS</strong> Sponsored Products campaign on Amazon India through Amazon Seller Central and Amazon Ads (Jan 3, 2024 – Oct 5, 2026) with a <strong>₹200 daily budget</strong>, dynamic bidding (up and down), and 41 targets.
        </p>

        <div class="kpi-grid">
          <div class="kpi-box"><span class="kpi-label">Impressions</span><span class="kpi-value">91.84 Lakh</span></div>
          <div class="kpi-box"><span class="kpi-label">Clicks (1.24% CTR)</span><span class="kpi-value">1.14 Lakh</span></div>
          <div class="kpi-box"><span class="kpi-label">Purchases (0.99% CVR)</span><span class="kpi-value">1,128</span></div>
          <div class="kpi-box"><span class="kpi-label">Attributed Sales</span><span class="kpi-value">₹2,40,780.41</span></div>
          <div class="kpi-box"><span class="kpi-label">Ad Spend (₹1.24 CPC)</span><span class="kpi-value">₹1,41,362.72</span></div>
          <div class="kpi-box"><span class="kpi-label">ROAS / ACOS</span><span class="kpi-value">1.70X / 58.71%</span></div>
        </div>

        <div id="modal-metrics-section">
          <h3 class="modal-section-title">Placement Performance Breakdown</h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Placement</th>
                  <th>Impressions</th>
                  <th>Clicks</th>
                  <th>CTR</th>
                  <th>Spend</th>
                  <th>Orders</th>
                  <th>Sales</th>
                  <th>ACOS</th>
                  <th>ROAS</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Top of Search</strong></td>
                  <td>1,32,407</td>
                  <td>12,163</td>
                  <td>9.19%</td>
                  <td>₹18,894.82</td>
                  <td>352</td>
                  <td>₹75,847.79</td>
                  <td><strong>24.91%</strong></td>
                  <td><strong>4.01X</strong></td>
                </tr>
                <tr>
                  <td><strong>Rest of Search</strong></td>
                  <td>21,68,428</td>
                  <td>38,013</td>
                  <td>1.75%</td>
                  <td>₹45,773.02</td>
                  <td>186</td>
                  <td>₹36,543.33</td>
                  <td>125.26%</td>
                  <td>0.80X</td>
                </tr>
                <tr>
                  <td><strong>Product Pages</strong></td>
                  <td>68,73,678</td>
                  <td>63,486</td>
                  <td>0.92%</td>
                  <td>₹76,455.03</td>
                  <td>433</td>
                  <td>₹95,898.14</td>
                  <td>79.73%</td>
                  <td>1.25X</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h3 class="modal-section-title">Product-Level Performance (Meaningful Spend)</h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Ad Spend</th>
                  <th>Orders</th>
                  <th>Ad Sales</th>
                  <th>ROAS</th>
                  <th>ACOS</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Kamadhenu Sai Rainbow Junnu Powder</td>
                  <td>₹19,673.26</td>
                  <td>422</td>
                  <td>₹95,247.03</td>
                  <td><strong>4.84X</strong></td>
                  <td>20.7%</td>
                  <td>Strong</td>
                </tr>
                <tr>
                  <td>Sai Rainbow Loose Packed Natural Shells</td>
                  <td>₹1,515.23</td>
                  <td>33</td>
                  <td>₹7,844.79</td>
                  <td><strong>5.18X</strong></td>
                  <td>19.3%</td>
                  <td>Strong</td>
                </tr>
                <tr>
                  <td>Sai Rainbow Black Colored Telephone Wire Elastic</td>
                  <td>₹2,740.91</td>
                  <td>40</td>
                  <td>₹5,607.09</td>
                  <td>2.05X</td>
                  <td>48.9%</td>
                  <td>Positive</td>
                </tr>
                <tr>
                  <td>Sai Rainbow Off-White Single Color Jasmine</td>
                  <td>₹7,849.73</td>
                  <td>101</td>
                  <td>₹14,811.50</td>
                  <td>1.89X</td>
                  <td>53.0%</td>
                  <td>Positive</td>
                </tr>
                <tr>
                  <td>Sai Rainbow Lakshmi Pooja Pasupu (Haldi)</td>
                  <td>₹4,669.49</td>
                  <td>29</td>
                  <td>₹8,639.74</td>
                  <td>1.85X</td>
                  <td>54.0%</td>
                  <td>Positive</td>
                </tr>
                <tr>
                  <td>Sai Rainbow Black Glass Bangles for Babies</td>
                  <td>₹25,179.64</td>
                  <td>140</td>
                  <td>₹21,370.30</td>
                  <td>0.85X</td>
                  <td>117.8%</td>
                  <td>Needs optimisation</td>
                </tr>
                <tr>
                  <td>Sai Rainbow Handmade Bag Shape with Pasupu</td>
                  <td>₹31,036.36</td>
                  <td>54</td>
                  <td>₹12,754.01</td>
                  <td>0.41X</td>
                  <td>243.3%</td>
                  <td>Needs major optimisation</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h3 class="modal-section-title">Key Findings &amp; Optimization Recommendations</h3>
          <ul class="modal-list">
            <li><strong>Top of Search outperformed:</strong> Generated 36.4% of sales from just 13.4% of spend (24.91% ACOS, 4.01X ROAS). Recommended raising Top of Search placement bid adjustments incrementally.</li>
            <li><strong>Eliminate wasted spend:</strong> Two underperforming products (&lt;1X ROAS) consumed 60.7% of the analysed 7-product spend; recommended bid caps, negative keywords, and listing audits.</li>
            <li><strong>Restructure by category:</strong> Split food, pooja/craft, and jewellery products into dedicated campaigns so high-ROAS winners like Junnu Powder (4.84X) are not budget-starved.</li>
            <li><strong>Graduate winning search terms:</strong> Promote converting search terms from automatic targeting into manual exact/phrase campaigns for tighter bid control.</li>
          </ul>
        </div>
      `
    },

    "ecommerce-listings": {
      tag: "Amazon & Flipkart • E-Commerce SEO",
      title: "E-Commerce Product Listing & Marketplace Optimization",
      html: `
        <p class="modal-summary">
          Created and optimized <strong>25+ documented product listings</strong> (30+ total Amazon listings) across Amazon and Flipkart using Helium 10, Google Keyword Planner, ChatGPT, Canva, and MS Excel to improve search ranking, click-through rate, and conversions.
        </p>

        <div class="kpi-grid">
          <div class="kpi-box"><span class="kpi-label">Documented Products</span><span class="kpi-value">25 Listings</span></div>
          <div class="kpi-box"><span class="kpi-label">Total Amazon Optimized</span><span class="kpi-value">30+ Listings</span></div>
          <div class="kpi-box"><span class="kpi-label">Marketplaces</span><span class="kpi-value">Amazon &amp; Flipkart</span></div>
          <div class="kpi-box"><span class="kpi-label">Workflow</span><span class="kpi-value">7 Seller Steps</span></div>
        </div>

        <div>
          <h3 class="modal-section-title">7-Step Amazon Seller Central Listing Workflow</h3>
          <ol class="modal-list" style="list-style: decimal;">
            <li><strong>List Your Product:</strong> Select catalog listing entry method in Amazon Seller Central.</li>
            <li><strong>Product Identity:</strong> Add SEO product title, browse category/product type, and brand name.</li>
            <li><strong>Description &amp; Visuals:</strong> Craft structured product descriptions, 5 benefit-driven bullet points, and upload compliant product images.</li>
            <li><strong>Product Details &amp; Keywords:</strong> Enter manufacturer details, generic/backend search keywords, item package quantity, weight, and nutritional info.</li>
            <li><strong>Offer, Pricing &amp; Inventory:</strong> Set SKU, FBA/FBM fulfillment channel, selling price, MRP, and tax/shipping rules.</li>
            <li><strong>Safety &amp; Compliance:</strong> Complete country of origin (India), dangerous goods declarations, and regulatory compliance details.</li>
            <li><strong>Manage All Inventory:</strong> Publish active listings and track SKU performance, pricing, and fees.</li>
          </ol>
        </div>

        <div>
          <h3 class="modal-section-title">Sample SEO Optimization Structure (Product 1: MVR HMT Rice 5kg)</h3>
          <ul class="modal-list">
            <li><strong>SEO Title:</strong> MVR HMT Rice 5kg | Premium Whole Grain Rice Hygienically Processed with Satake Technology | Long Grain Daily Cooking Rice | Soft, Non-Sticky Rice for Everyday Meals</li>
            <li><strong>Bullet Points:</strong> Highlighted farm-fresh sourcing, non-sticky cooking texture, Satake processing hygiene, and multi-recipe versatility (pulao, lemon rice, curd rice, daily meals).</li>
            <li><strong>Backend &amp; Generic Keywords:</strong> Targeted high-intent terms such as <em>hmt rice, whole grain rice, daily cooking rice, 5kg rice, rice for pulao, rice for family</em>.</li>
          </ul>
        </div>

        <div>
          <h3 class="modal-section-title">25 Live Product Listings Created / Optimized</h3>
          <div class="product-link-grid">
            <a class="product-link-chip" href="https://www.amazon.in/dp/B0H8PX99H9" target="_blank" rel="noopener noreferrer">1. MVR HMT Rice 5kg <span>View &rarr;</span></a>
            <a class="product-link-chip" href="https://www.amazon.in/dp/B0H8Q4Z37M" target="_blank" rel="noopener noreferrer">2. MVR Brown Rice 5kg <span>View &rarr;</span></a>
            <a class="product-link-chip" href="https://www.amazon.in/dp/B0H5DNXN4G" target="_blank" rel="noopener noreferrer">3. Panchavati Dhoop Sticks <span>View &rarr;</span></a>
            <a class="product-link-chip" href="https://www.amazon.in/dp/B0HCLSKPGB" target="_blank" rel="noopener noreferrer">4. Anvi Bhringaraj Powder <span>View &rarr;</span></a>
            <a class="product-link-chip" href="https://link.amazon/B04kqC9Zw" target="_blank" rel="noopener noreferrer">5. Aishwarya Hand Pound Rice <span>View &rarr;</span></a>
            <a class="product-link-chip" href="https://www.amazon.in/dp/B0FGWMS4QD" target="_blank" rel="noopener noreferrer">6. Grocery Hub Idly Ravva 5kg <span>View &rarr;</span></a>
            <a class="product-link-chip" href="https://www.amazon.in/dp/B0FQ3THHRF" target="_blank" rel="noopener noreferrer">7. Grocery Hub Whole Wheat 1kg <span>View &rarr;</span></a>
            <a class="product-link-chip" href="https://www.amazon.in/dp/B0H8PB4GSV" target="_blank" rel="noopener noreferrer">8. Aanvi Tulsi Leaves Powder <span>View &rarr;</span></a>
            <a class="product-link-chip" href="https://www.amazon.in/dp/B0HCYHDW13" target="_blank" rel="noopener noreferrer">9. Grocery Hub Bajra 1kg <span>View &rarr;</span></a>
            <a class="product-link-chip" href="https://www.amazon.in/dp/B0HD14G4LC" target="_blank" rel="noopener noreferrer">10. Aanvi Amla Powder 100g <span>View &rarr;</span></a>
            <a class="product-link-chip" href="https://www.amazon.in/dp/B0F7Z8XTVL" target="_blank" rel="noopener noreferrer">11. Split Moong Dal 500g <span>View &rarr;</span></a>
            <a class="product-link-chip" href="https://www.amazon.in/dp/B0FNX5BXMM" target="_blank" rel="noopener noreferrer">12. Ragi Flour 500g <span>View &rarr;</span></a>
            <a class="product-link-chip" href="https://www.amazon.in/dp/B0F27PZVLP" target="_blank" rel="noopener noreferrer">13. Rice Flour 500g <span>View &rarr;</span></a>
            <a class="product-link-chip" href="https://www.amazon.in/dp/B0GS6PYRM6" target="_blank" rel="noopener noreferrer">14. Pickle Chilli Powder 500g <span>View &rarr;</span></a>
            <a class="product-link-chip" href="https://www.amazon.in/dp/B0H7Q8372B" target="_blank" rel="noopener noreferrer">15. Popcorn Kernels 1kg <span>View &rarr;</span></a>
            <a class="product-link-chip" href="https://www.amazon.in/dp/B0F7FBMYFG" target="_blank" rel="noopener noreferrer">16. Wheat Rava 500g <span>View &rarr;</span></a>
            <a class="product-link-chip" href="https://www.amazon.in/dp/B0H3CFDQHG" target="_blank" rel="noopener noreferrer">17. Raw Peanuts 1kg <span>View &rarr;</span></a>
            <a class="product-link-chip" href="https://www.amazon.in/dp/B0F8C5LRQ3" target="_blank" rel="noopener noreferrer">18. Chana Dal 500g <span>View &rarr;</span></a>
            <a class="product-link-chip" href="https://www.amazon.in/dp/B0855Z77RV" target="_blank" rel="noopener noreferrer">19. VIVI Honey 1kg <span>View &rarr;</span></a>
            <a class="product-link-chip" href="https://www.amazon.in/dp/B0DX7GYDYF" target="_blank" rel="noopener noreferrer">20. Try Mi Chilli Pappad 500g <span>View &rarr;</span></a>
            <a class="product-link-chip" href="https://www.amazon.in/dp/B0DTHHFG2Q" target="_blank" rel="noopener noreferrer">21. MathA Ginger Pickle 400g <span>View &rarr;</span></a>
            <a class="product-link-chip" href="https://www.amazon.in/dp/B0H8ZGDG43" target="_blank" rel="noopener noreferrer">22. MVR Idli Rava 1kg <span>View &rarr;</span></a>
            <a class="product-link-chip" href="https://www.amazon.in/dp/B0GPN797VP" target="_blank" rel="noopener noreferrer">23. Hasini Short Vermicelli <span>View &rarr;</span></a>
            <a class="product-link-chip" href="https://www.amazon.in/dp/B0FTG9X3K8" target="_blank" rel="noopener noreferrer">24. Shri Johita Brown Rice <span>View &rarr;</span></a>
            <a class="product-link-chip" href="https://www.amazon.in/dp/B0GYJBBJ5K" target="_blank" rel="noopener noreferrer">25. Pattabhi Sona Rice 10kg <span>View &rarr;</span></a>
          </div>
        </div>
      `
    },

    "competitor-analysis": {
      tag: "Competitor & Brand Analysis • Indian Audio & Wearables",
      title: "Competitor & Brand Analysis: boAt vs Noise vs Boult",
      html: `
        <p class="modal-summary">
          Comprehensive competitive benchmarking of India's top three consumer audio and wearable brands — <strong>boAt</strong>, <strong>Noise</strong>, and <strong>Boult</strong> — covering brand positioning, product portfolio, pricing, target audience, SEO, social media, ad campaigns, and e-commerce marketplaces.
        </p>

        <div class="kpi-grid">
          <div class="kpi-box"><span class="kpi-label">boAt Reach &amp; Reviews</span><span class="kpi-value">1M IG &bull; 10L+ Amz</span></div>
          <div class="kpi-box"><span class="kpi-label">Noise Reach &amp; Reviews</span><span class="kpi-value">912K IG &bull; 5L+ Amz</span></div>
          <div class="kpi-box"><span class="kpi-label">Boult Reach &amp; Reviews</span><span class="kpi-value">255K IG &bull; 3L+ Amz</span></div>
          <div class="kpi-box"><span class="kpi-label">Marketplace Ratings</span><span class="kpi-value">4.0–4.3 / 5</span></div>
        </div>

        <div>
          <h3 class="modal-section-title">Brand Overview &amp; Positioning</h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Parameter</th>
                  <th>boAt</th>
                  <th>Noise</th>
                  <th>Boult</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Parent Company</strong></td>
                  <td>Imagine Marketing Limited</td>
                  <td>Nexxbase Marketing Pvt. Ltd.</td>
                  <td>Exotic Mile</td>
                </tr>
                <tr>
                  <td><strong>Headquarters</strong></td>
                  <td>Mumbai, India</td>
                  <td>Gurugram, India</td>
                  <td>New Delhi, India</td>
                </tr>
                <tr>
                  <td><strong>Founders</strong></td>
                  <td>Aman Gupta &amp; Sameer Mehta</td>
                  <td>Amit Khatri &amp; Gaurav Khatri</td>
                  <td>Varun Gupta</td>
                </tr>
                <tr>
                  <td><strong>Tagline</strong></td>
                  <td>“Plug Into Nirvana”</td>
                  <td>“Make Noise”</td>
                  <td>“Sound Without Limits”</td>
                </tr>
                <tr>
                  <td><strong>Positioning</strong></td>
                  <td>Stylish, affordable, youth-focused lifestyle &amp; audio</td>
                  <td>Smart, innovative, fitness-focused tech &amp; wearables</td>
                  <td>Affordable, stylish, feature-rich audio &amp; gaming</td>
                </tr>
                <tr>
                  <td><strong>Best-Selling Product</strong></td>
                  <td>boAt Airdopes 141</td>
                  <td>Noise ColorFit Pulse 2 Max</td>
                  <td>Boult Z20</td>
                </tr>
                <tr>
                  <td><strong>Website</strong></td>
                  <td>boat-lifestyle.com</td>
                  <td>gonoise.com</td>
                  <td>goboult.co.in</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h3 class="modal-section-title">Product Portfolio &amp; Pricing Tiers</h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Metric</th>
                  <th>boAt</th>
                  <th>Noise</th>
                  <th>Boult</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Entry-Level Range</strong></td>
                  <td>₹999 – ₹1,499</td>
                  <td>₹999 – ₹1,499</td>
                  <td>₹799 – ₹1,299</td>
                </tr>
                <tr>
                  <td><strong>Mid-Range</strong></td>
                  <td>₹1,500 – ₹4,000</td>
                  <td>₹1,500 – ₹4,000</td>
                  <td>₹1,300 – ₹3,500</td>
                </tr>
                <tr>
                  <td><strong>Average Price</strong></td>
                  <td>₹2,000 – ₹3,500</td>
                  <td>₹2,000 – ₹4,000</td>
                  <td>₹1,500 – ₹3,000</td>
                </tr>
                <tr>
                  <td><strong>Lowest / Highest Price</strong></td>
                  <td>₹299–₹399 / ₹8,000–₹10,000+</td>
                  <td>₹899–₹1,099 / ₹8,000–₹10,000+</td>
                  <td>₹299–₹399 / ₹5,000–₹8,000+</td>
                </tr>
                <tr>
                  <td><strong>Key Series</strong></td>
                  <td>Airdopes, Rockerz, Wave/Storm, Stone, Aavante</td>
                  <td>ColorFit, Pro, Icon, Twist, Smart Rings &amp; Audio</td>
                  <td>Z20/Z40, Q series, Curve/ProBass, Crown/Drift, BassBox</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div id="modal-metrics-section">
          <h3 class="modal-section-title">Digital Marketing, Social Media &amp; Marketplace Comparison</h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Channel / Metric</th>
                  <th>boAt</th>
                  <th>Noise</th>
                  <th>Boult</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Instagram Followers</strong></td>
                  <td>1 Million</td>
                  <td>912K</td>
                  <td>255K</td>
                </tr>
                <tr>
                  <td><strong>YouTube Subscribers</strong></td>
                  <td>235K</td>
                  <td>109K</td>
                  <td>19.7K</td>
                </tr>
                <tr>
                  <td><strong>SEO Focus Keywords</strong></td>
                  <td>boAt earbuds, Airdopes, best earbuds under 2000</td>
                  <td>Noise smartwatch, smart ring, best smartwatch under 3000</td>
                  <td>Boult TWS, gaming earbuds, best earbuds under 1500</td>
                </tr>
                <tr>
                  <td><strong>Major Campaigns</strong></td>
                  <td>#DoWhatFloatsYourBoat, #Boatheads, IPL &amp; cricket</td>
                  <td>NoiseFit &amp; ColorFit fitness/tech launches</td>
                  <td>#UnplugYourself, gaming &amp; audio launch campaigns</td>
                </tr>
                <tr>
                  <td><strong>Amazon Reviews / Rating</strong></td>
                  <td>10,00,000+ (4.0–4.3 / 5)</td>
                  <td>5,00,000+ (4.0–4.3 / 5)</td>
                  <td>3,00,000+ (4.0–4.3 / 5)</td>
                </tr>
                <tr>
                  <td><strong>Flipkart Rating</strong></td>
                  <td>4.2 / 5</td>
                  <td>4.2 / 5</td>
                  <td>4.1 / 5</td>
                </tr>
                <tr>
                  <td><strong>Marketplaces</strong></td>
                  <td>Amazon, Flipkart, Meesho, Myntra, Croma, Reliance Digital</td>
                  <td>Amazon, Flipkart, Meesho, Myntra, Croma, Reliance Digital</td>
                  <td>Amazon, Flipkart, Meesho, Myntra, Croma, Reliance Digital</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <h3 class="modal-section-title">Target Audience &amp; Customer Sentiment Takeaways</h3>
          <ul class="modal-list">
            <li><strong>boAt (16–35 yrs):</strong> Strongest youth &amp; celebrity-driven brand recall; praised for bass, design, and affordability, with occasional customer complaints around long-term durability.</li>
            <li><strong>Noise (18–40 yrs):</strong> Positioned around smart tech, fitness tracking, and connected wearables (smartwatches &amp; smart rings); praised for display and value, with feedback on app/battery performance.</li>
            <li><strong>Boult (16–35 yrs):</strong> Aggressive budget pricing (₹799–₹1,299 entry) and gaming/audio focus; praised for bass and battery life, with areas to improve in after-sales service and premium perception.</li>
          </ul>
        </div>
      `
    }
  };

  function openProjectModal(projectId, focusTab) {
    const data = projectDetails[projectId];
    if (!data) return;

    lastFocusedElement = document.activeElement;
    modalTag.textContent = data.tag;
    modalTitle.textContent = data.title;
    modalBody.innerHTML = data.html;
    projectModal.hidden = false;
    document.body.style.overflow = "hidden";

    // Update URL hash so sharing a link opens this project automatically
    history.replaceState(null, "", `#project-${projectId}`);

    if (focusTab === "metrics") {
      const metricsSection = document.getElementById("modal-metrics-section");
      if (metricsSection) {
        metricsSection.scrollIntoView({ behavior: "auto" });
      }
    } else {
      modalBody.scrollTop = 0;
    }

    modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (projectModal.hidden) return;
    projectModal.hidden = true;
    document.body.style.overflow = "";
    history.replaceState(null, "", "#projects");
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  // Click listeners for all project buttons & card previews
  document.querySelectorAll("[data-open-project]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const projectId = trigger.getAttribute("data-open-project");
      const focusTab = trigger.getAttribute("data-focus-tab");
      openProjectModal(projectId, focusTab);
    });
  });

  modalCloseBtn.addEventListener("click", closeProjectModal);

  projectModal.addEventListener("click", (event) => {
    if (event.target === projectModal) {
      closeProjectModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMobileMenu();
      closeProjectModal();
    }
  });

  // Automatically show a project if the URL hash points to #project-<id>
  function checkProjectHash() {
    const hash = window.location.hash;
    if (hash.startsWith("#project-")) {
      const id = hash.replace("#project-", "");
      if (projectDetails[id]) {
        openProjectModal(id);
      }
    }
  }

  checkProjectHash();
  window.addEventListener("hashchange", checkProjectHash);

  /* ---------- 8. CONTACT FORM VALIDATION & MAILTO LAUNCH ---------- */
  const contactForm = document.getElementById("contact-form");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const subjectInput = document.getElementById("subject");
  const messageInput = document.getElementById("message");
  const formStatus = document.getElementById("form-status");

  function setError(input, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (message) {
      input.classList.add("input-error");
      errorEl.textContent = message;
    } else {
      input.classList.remove("input-error");
      errorEl.textContent = "";
    }
  }

  function validateForm() {
    let isValid = true;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nameInput.value.trim().length < 2) {
      setError(nameInput, "name-error", "Please enter your name (at least 2 characters).");
      isValid = false;
    } else {
      setError(nameInput, "name-error", "");
    }

    if (!emailPattern.test(emailInput.value.trim())) {
      setError(emailInput, "email-error", "Please enter a valid email address.");
      isValid = false;
    } else {
      setError(emailInput, "email-error", "");
    }

    if (subjectInput.value.trim().length < 3) {
      setError(subjectInput, "subject-error", "Please add a short subject (at least 3 characters).");
      isValid = false;
    } else {
      setError(subjectInput, "subject-error", "");
    }

    if (messageInput.value.trim().length < 10) {
      setError(messageInput, "message-error", "Please write a message of at least 10 characters.");
      isValid = false;
    } else {
      setError(messageInput, "message-error", "");
    }

    return isValid;
  }

  // Clear field errors as the user types
  [
    [nameInput, "name-error"],
    [emailInput, "email-error"],
    [subjectInput, "subject-error"],
    [messageInput, "message-error"]
  ].forEach(([input, errorId]) => {
    input.addEventListener("input", () => {
      if (input.classList.contains("input-error")) {
        setError(input, errorId, "");
      }
      formStatus.textContent = "";
    });
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formStatus.textContent = "";

    if (!validateForm()) {
      formStatus.textContent = "Please fix the highlighted fields above.";
      return;
    }

    const senderName = nameInput.value.trim();
    const senderEmail = emailInput.value.trim();
    const subjectText = subjectInput.value.trim();
    const messageText = messageInput.value.trim();

    const mailSubject = encodeURIComponent(subjectText);
    const mailBody = encodeURIComponent(
      `Hi Namburi Teja,\n\n${messageText}\n\nBest regards,\n${senderName}\n(${senderEmail})`
    );

    // Opens the visitor's default email app with the message filled in
    window.location.href = `mailto:namburiteja2003@gmail.com?subject=${mailSubject}&body=${mailBody}`;

    // Honest status note: do not claim the message was already sent
    formStatus.textContent =
      "Your default email app should open with your message pre-filled. Please review and send it from your email app.";
  });

  /* ---------- 9. MOUSE CURSOR TRAILING ANIMATION ---------- */
  const cursorRing = document.getElementById("cursor-ring");
  const cursorDot = document.getElementById("cursor-dot");
  const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (!prefersReducedMotion && hasFinePointer && cursorRing && cursorDot) {
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isCursorVisible = false;

    function animateCursor() {
      // Smooth trailing easing for the outer ring
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      cursorRing.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;

      requestAnimationFrame(animateCursor);
    }

    document.addEventListener("mousemove", (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;

      if (!isCursorVisible) {
        ringX = mouseX;
        ringY = mouseY;
        isCursorVisible = true;
        cursorRing.classList.add("is-visible");
        cursorDot.classList.add("is-visible");
      }

      const isInteractive = Boolean(
        event.target.closest("a, button, input, textarea, .card")
      );
      cursorRing.classList.toggle("is-hover", isInteractive);
    });

    document.addEventListener("mousedown", () => {
      cursorRing.classList.add("is-click");
    });

    document.addEventListener("mouseup", () => {
      cursorRing.classList.remove("is-click");
    });

    document.addEventListener("mouseleave", () => {
      isCursorVisible = false;
      cursorRing.classList.remove("is-visible", "is-hover", "is-click");
      cursorDot.classList.remove("is-visible");
    });

    requestAnimationFrame(animateCursor);
  }

  /* ---------- 10. 3D CARD TILT, HERO PARALLAX, RIPPLE & TIMELINE FILL ---------- */
  if (!prefersReducedMotion) {
    // Scroll-driven vertical line fill in Education & Experience timeline
    const timelineEl = document.querySelector(".timeline");
    function updateTimelineProgress() {
      if (!timelineEl) return;
      const rect = timelineEl.getBoundingClientRect();
      const viewportMid = window.innerHeight * 0.72;
      const progress = Math.min(Math.max((viewportMid - rect.top) / rect.height, 0), 1);
      timelineEl.style.setProperty("--timeline-progress", progress.toFixed(3));
    }

    window.addEventListener("scroll", updateTimelineProgress, { passive: true });
    updateTimelineProgress();

    // Button click ripple wave
    document.querySelectorAll(".btn").forEach((button) => {
      button.addEventListener("click", (event) => {
        const rect = button.getBoundingClientRect();
        const ripple = document.createElement("span");
        const size = Math.max(rect.width, rect.height);
        ripple.className = "btn-ripple";
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
        ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
        button.appendChild(ripple);
        ripple.addEventListener("animationend", () => ripple.remove());
      });
    });

    // Subtle 3D perspective tilt on cards & hero parallax on fine pointer devices
    if (hasFinePointer) {
      document.querySelectorAll(".skill-card, .project-card, .about-card").forEach((card) => {
        card.addEventListener("mousemove", (event) => {
          const rect = card.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          card.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-6px)`;
        });

        card.addEventListener("mouseleave", () => {
          card.style.transform = "";
        });
      });

      const heroSection = document.getElementById("hero");
      const heroPhotoWrap = document.querySelector(".hero-photo-wrap");
      if (heroSection && heroPhotoWrap) {
        heroSection.addEventListener("mousemove", (event) => {
          const rect = heroSection.getBoundingClientRect();
          const x = (event.clientX - rect.left) / rect.width - 0.5;
          const y = (event.clientY - rect.top) / rect.height - 0.5;
          heroPhotoWrap.style.transform = `translate3d(${(x * 16).toFixed(1)}px, ${(y * 12).toFixed(1)}px, 0)`;
        });

        heroSection.addEventListener("mouseleave", () => {
          heroPhotoWrap.style.transform = "";
        });
      }
    }
  }
});
