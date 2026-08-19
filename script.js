const reviews = [
{
    avatar:"MU",
    name:"Muhammad Usman",
    role:"Business Owner",
    review:"Excellent service! My website looks modern and loads much faster now."
},
{
    avatar:"FA",
    name:"Fatima Ahmed",
    role:"Boutique Owner",
    review:"Professional team with great communication. Highly recommended."
},
{
    avatar:"AH",
    name:"Abdul Haseeb",
    role:"Restaurant Owner",
    review:"Our logo and branding turned out exactly how we imagined."
},
{
    avatar:"ZM",
    name:"Zain Malik",
    role:"YouTuber",
    review:"Amazing thumbnail designs. My CTR noticeably improved."
},
{
    avatar:"MA",
    name:"Maryam Ali",
    role:"Online Store",
    review:"Beautiful packaging and social media posts. Very satisfied."
},
{
    avatar:"SA",
    name:"Sana Aslam",
    role:"Fashion Brand",
    review:"Quick delivery, premium quality and very cooperative."
},
{
    avatar:"HU",
    name:"Hassan Umar",
    role:"Startup Founder",
    review:"The website exceeded our expectations. Clean and professional."
},
{
    avatar:"AR",
    name:"Areeba Riaz",
    role:"Content Creator",
    review:"Creative designs and excellent customer support throughout."
}];

const row = document.getElementById("reviewRow");

function card(r){
    return `
        <article class="review-card">

                <div class="stars">★★★★★</div>

                <p>${r.review}</p>
            
        </article>
    `;
}

row.innerHTML =
reviews.map(card).join("") +
reviews.map(card).join("");

document.addEventListener("DOMContentLoaded", () => {
  /* YEAR */
  try {
    const y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
  } catch (e) {}

  /* LOADER */
  try {
    const loader = document.getElementById("loader");
    if (loader) {
      const hide = () => loader.classList.add("done");
      window.addEventListener("load", () => setTimeout(hide, 400));
      setTimeout(hide, 2000);
    }
  } catch (e) {}

  /* REVEAL ON SCROLL */
  try {
    const revealEls = document.querySelectorAll(".reveal-up");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("in");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
      );
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("in"));
    }
    setTimeout(() => revealEls.forEach((el) => el.classList.add("in")), 2800);
  } catch (e) {
    document.querySelectorAll(".reveal-up").forEach((el) => el.classList.add("in"));
  }

  /* THEME TOGGLE */
  try {
    const root = document.documentElement;
    const btn = document.getElementById("themeToggle");
    const saved = localStorage.getItem("apex-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    if (saved === "dark" || (!saved && prefersDark)) {
      root.setAttribute("data-theme", "dark");
    }

    if (btn) {
      btn.addEventListener("click", () => {
        const dark = root.getAttribute("data-theme") === "dark";
        if (dark) {
          root.removeAttribute("data-theme");
          localStorage.setItem("apex-theme", "light");
        } else {
          root.setAttribute("data-theme", "dark");
          localStorage.setItem("apex-theme", "dark");
        }
      });
    }
  } catch (e) {}

  /* HEADER SCROLL */
  try {
    const header = document.getElementById("siteHeader");
    if (header) {
      const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
    }
  } catch (e) {}

  /* MOBILE MENU */
  try {
    const menu = document.getElementById("mobileMenu");
    const toggle = document.getElementById("menuToggle");
    const closeBtn = document.getElementById("menuClose");

    if (menu && toggle && closeBtn) {
      toggle.addEventListener("click", () => {
        menu.classList.add("open");
        toggle.classList.add("open");
        document.body.style.overflow = "hidden";
      });

      closeBtn.addEventListener("click", () => {
        menu.classList.remove("open");
        toggle.classList.remove("open");
        document.body.style.overflow = "";
      });
    }
  } catch (e) {}

  /* CUSTOM CURSOR */
  try {
    const dot = document.getElementById("cursorDot");
    const ring = document.getElementById("cursorRing");
    const isTouch = window.matchMedia("(hover:none),(pointer:coarse)").matches;

    if (dot && ring && !isTouch) {
      let mx = 0,
        my = 0,
        rx = 0,
        ry = 0;

      window.addEventListener("mousemove", (e) => {
        mx = e.clientX;
        my = e.clientY;
        dot.style.left = mx + "px";
        dot.style.top = my + "px";
      });

      const animRing = () => {
        rx += (mx - rx) * 0.16;
        ry += (my - ry) * 0.16;
        ring.style.left = rx + "px";
        ring.style.top = ry + "px";
        requestAnimationFrame(animRing);
      };
      animRing();

      document
        .querySelectorAll("a, button, .service-card, .review-card, .work-card")
        .forEach((el) => {
          el.addEventListener("mouseenter", () => ring.classList.add("hover"));
          el.addEventListener("mouseleave", () => ring.classList.remove("hover"));
        });

      document.querySelectorAll(".magnetic").forEach((btn) => {
        btn.addEventListener("mousemove", (e) => {
          const r = btn.getBoundingClientRect();
          const x = e.clientX - r.left - r.width / 2;
          const y = e.clientY - r.top - r.height / 2;
          btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
        });
        btn.addEventListener("mouseleave", () => {
          btn.style.transform = "";
        });
      });
    }
  } catch (e) {}

  /* WORD SWAP */
  try {
    const swap = document.getElementById("wordSwap");
    if (swap) {
      const words = swap.querySelectorAll(".w");
      let idx = 0;
      if (words.length > 1) {
        setInterval(() => {
          words[idx].classList.remove("active");
          words[idx].classList.add("exit");

          idx = (idx + 1) % words.length;
          words[idx].classList.remove("exit");
          words[idx].classList.add("active");

          setTimeout(() => {
            words.forEach((w, i) => {
              if (i !== idx) w.classList.remove("exit");
            });
          }, 600);
        }, 2400);
      }
    }
  } catch (e) {}

  /* STAT COUNT-UP */
  try {
    const counters = document.querySelectorAll(".stat-num");
    if (counters.length && "IntersectionObserver" in window) {
      const cIo = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            const el = entry.target;
            const target = parseInt(el.dataset.count, 10) || 0;
            const suffix = el.dataset.suffix || "";
            const dur = 1400;
            const start = performance.now();

            const tick = (now) => {
              const p = Math.min((now - start) / dur, 1);
              const eased = 1 - Math.pow(1 - p, 3);
              el.textContent = Math.round(eased * target) + suffix;
              if (p < 1) requestAnimationFrame(tick);
            };

            requestAnimationFrame(tick);
            cIo.unobserve(el);
          });
        },
        { threshold: 0.4 }
      );

      counters.forEach((el) => cIo.observe(el));
    }
  } catch (e) {}

  /* REVIEWS */
  

  /* FAQ */
  try {
    document.querySelectorAll(".faq-item").forEach((item) => {
      const q = item.querySelector(".faq-q");
      const a = item.querySelector(".faq-a");
      if (!q || !a) return;

      q.addEventListener("click", () => {
        const open = item.classList.contains("open");

        document.querySelectorAll(".faq-item.open").forEach((active) => {
          if (active !== item) {
            active.classList.remove("open");
            const aa = active.querySelector(".faq-a");
            if (aa) aa.style.maxHeight = null;
          }
        });

        if (open) {
          item.classList.remove("open");
          a.style.maxHeight = null;
        } else {
          item.classList.add("open");
          a.style.maxHeight = a.scrollHeight + "px";
        }
      });
    });
  } catch (e) {}

  /* GSAP HERO */
  try {
    if (window.gsap) {
      if (window.ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

      const heroLines = document.querySelectorAll(".hero-title .line");
      if (heroLines.length) {
        gsap.from(heroLines, {
          y: 50,
          opacity: 0,
          duration: 1,
          stagger: 0.15,
          ease: "power3.out",
          delay: 0.3
        });
      }
    }
  } catch (e) {}
});

// Add your own image URLs + logo names here
const works = [
  { img: "works/logo-1.png", logo: "LOGO" },
  { img: "works/pack-1.jpg", logo: "PACKAGING" },
  { img: "works/post-1.jpg", logo: "POST" },
  { img: "works/flyer-1.jpg", logo: "FLYER" },
  { img: "works/bussiness-1.jpg", logo: "BUSSINESS CARD" },
  { img: "works/wed-1.avif", logo: "  WEDDING CARD" },
  { img: "works/logo-2.png", logo: "LOGO" },
  { img: "works/pack-2.jpg", logo: "PACKAGING" },
  { img: "works/post-2.jpg", logo: "POST" },
  { img: "works/flyer-2.jpg", logo: "FLYER" },
  { img: "works/bussiness-2.jpg", logo: "BUSSINESS CARD" },
  { img: "works/wed-2.jpg", logo: "  WEDDING CARD" },
  { img: "works/logo-3.jpg", logo: "LOGO" },
  { img: "works/pack-3.png", logo: "PACKAGING" },
  { img: "works/post-3.jpg", logo: "POST" },
  { img: "works/flyer-3.jpg", logo: "FLYER" },
  { img: "works/logo-4.png", logo: "LOGO" },
   { img: "works/pack-4.jpg", logo: "PACKAGING" },
   { img: "works/post-4.jpg", logo: "POST" },
   { img: "works/post-5.jpg", logo: "POST" },
];
 
  const track = document.getElementById("workTrack");
  const marquee = document.querySelector(".work-marquee");
 
  function buildCard(item){
    const card = document.createElement("div");
    card.className = "work-card";
    card.innerHTML = `
      <img src="${item.img}" alt="${item.logo}">
      <div class="work-logo"><span class="dot"></span>${item.logo}</div>
    `;
    return card;
  }
 
  // render list (duplicated for seamless looping)
  const list = [...works, ...works, ...works];
  const cardEls = list.map(item => {
    const el = buildCard(item);
    track.appendChild(el);
    return el;
  });
 
  // ---- curved path animation (single dome-shaped arc) ----
  const GAP      = 22;
  const SPEED    = 0.045;          // px per ms, movement speed
 
  const MOBILE_BREAKPOINT = 500;
 
  function isMobile(){
    return window.innerWidth < MOBILE_BREAKPOINT;
  }
 
  // these change depending on screen size
  function getCardWidth(){
    return isMobile() ? 160 : 260;
  }
  function getAmp(){
    return isMobile() ? 0 : 70;   // 0 = perfectly straight line on mobile
  }
  function getTilt(){
    return isMobile() ? 0 : 10;   // no tilt on mobile
  }
 
  let offset = 0;
  let paused = false;
  let lastTime = null;
 
  marquee.addEventListener("mouseenter", () => paused = true);
  marquee.addEventListener("mouseleave", () => paused = false);
 
  function positionCards(){
    const container   = marquee.clientWidth;
    const marqueeH    = marquee.clientHeight;
    const CARD_W      = getCardWidth();
    const STEP        = CARD_W + GAP;
    const AMP         = getAmp();
    const TILT        = getTilt();
    const fullLen     = STEP * list.length;
 
    // measure the real rendered card height (image aspect-ratio + logo bar)
    // so cards are always fully visible inside the marquee, whatever the CSS says
    const cardHeight = cardEls[0].offsetHeight || (CARD_W * 1.25 + 56);
    const BASE = Math.max(AMP, (marqueeH - cardHeight) / 2);
 
    cardEls.forEach((el, i) => {
      // keep card element width in sync with current breakpoint
      el.style.width = CARD_W + "px";
 
      // wrap position so cards loop seamlessly
      let x = i * STEP - offset;
      x = ((x % fullLen) + fullLen) % fullLen;
      x -= STEP; // small lead-in so cards enter smoothly from the left
 
      // normalized horizontal position across the visible container (0 = left edge, 1 = right edge)
      const t = (x + CARD_W / 2) / container;
      const clamped = Math.max(-0.15, Math.min(1.15, t));
 
      // single dome/arc shape: center rises up, edges sit low (AMP=0 → straight line on mobile)
      const curveT = (clamped - 0.5) * 2;      // -1 at left, 0 at center, 1 at right
      const y = AMP * (curveT * curveT - 1);   // -AMP at center (rises), 0 at edges
      const rotate = curveT * TILT;            // tilts outward toward the edges
      const scale = 1 - Math.abs(curveT) * 0.12; // slightly smaller near the edges
 
      el.style.transform = `translate(${x}px, ${BASE + y}px) rotate(${rotate}deg) scale(${scale})`;
      el.style.zIndex = Math.round((1 - Math.abs(curveT)) * 100);
      el.style.opacity = clamped < -0.05 || clamped > 1.05 ? 0 : 1;
    });
  }
 
  function tick(time){
    if (lastTime === null) lastTime = time;
    const dt = time - lastTime;
    lastTime = time;
 
    // recompute step size each frame so offset stays consistent across breakpoint changes
    if (!paused){
      offset += SPEED * dt;
    }
 
    positionCards();
    requestAnimationFrame(tick);
  }
 
  requestAnimationFrame(tick);
  window.addEventListener("resize", positionCards);

  function buildCard(item) {
  const card = document.createElement("div");
  card.className = "work-card";

  card.innerHTML = `
    <img src="${item.img}" alt="${item.logo}">
    <div class="work-logo"><span class="dot"></span>${item.logo}</div>
  `;

  // Open image in a new tab when clicked
  const img = card.querySelector("img");
  img.addEventListener("click", () => {
    window.open(item.img, "_blank");
  });

  return card;
}