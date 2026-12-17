'use strict';

// element toggle function
const elementToggleFunc = function (elem) { elem.classList.toggle("active"); }

// sidebar variables
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

if (sidebar && sidebarBtn) {
  sidebarBtn.addEventListener("click", function () { elementToggleFunc(sidebar); });
}

// testimonials variables (guarded when testimonials section is omitted)
const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
const modalContainer = document.querySelector("[data-modal-container]");
const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
const overlay = document.querySelector("[data-overlay]");
const modalImg = document.querySelector("[data-modal-img]");
const modalTitle = document.querySelector("[data-modal-title]");
const modalText = document.querySelector("[data-modal-text]");

const testimonialsModalFunc = function () {
  if (!modalContainer || !overlay) return;
  modalContainer.classList.toggle("active");
  overlay.classList.toggle("active");
}

for (let i = 0; i < testimonialsItem.length; i++) {
  testimonialsItem[i].addEventListener("click", function () {
    if (!modalImg || !modalTitle || !modalText) return;
    modalImg.src = this.querySelector("[data-testimonials-avatar]").src;
    modalImg.alt = this.querySelector("[data-testimonials-avatar]").alt;
    modalTitle.innerHTML = this.querySelector("[data-testimonials-title]").innerHTML;
    modalText.innerHTML = this.querySelector("[data-testimonials-text]").innerHTML;
    testimonialsModalFunc();
  });
}

if (modalCloseBtn) modalCloseBtn.addEventListener("click", testimonialsModalFunc);
if (overlay) overlay.addEventListener("click", testimonialsModalFunc);

// custom select variables
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");

if (select) {
  select.addEventListener("click", function () { elementToggleFunc(this); });
}

// filter variables
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {
  for (let i = 0; i < filterItems.length; i++) {
    if (selectedValue === "all") {
      filterItems[i].classList.add("active");
    } else if (selectedValue === filterItems[i].dataset.category) {
      filterItems[i].classList.add("active");
    } else {
      filterItems[i].classList.remove("active");
    }
  }
}

for (let i = 0; i < selectItems.length; i++) {
  selectItems[i].addEventListener("click", function () {
    const selectedValue = this.innerText.trim().toLowerCase();
    if (selectValue) selectValue.innerText = this.innerText.trim();
    if (select) elementToggleFunc(select);
    filterFunc(selectedValue);
  });
}

let lastClickedBtn = filterBtn[0];

for (let i = 0; i < filterBtn.length; i++) {
  filterBtn[i].addEventListener("click", function () {
    const selectedValue = this.innerText.trim().toLowerCase();
    if (selectValue) selectValue.innerText = this.innerText.trim();
    filterFunc(selectedValue);

    if (lastClickedBtn) lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;
  });
}

// copy email quick button
const copyEmailBtn = document.querySelector("[data-copy-email]");
const copyEmailLabel = document.querySelector("[data-copy-label]");
if (copyEmailBtn && copyEmailLabel) {
  const defaultLabel = copyEmailLabel.textContent;
  copyEmailBtn.addEventListener("click", async function () {
    try {
      await navigator.clipboard.writeText("mishra.vaibhavkumar9533@gmail.com");
      copyEmailLabel.textContent = "Email Copied!";
      setTimeout(() => {
        copyEmailLabel.textContent = defaultLabel;
      }, 1800);
    } catch {
      window.location.href = "mailto:mishra.vaibhavkumar9533@gmail.com";
    }
  });
}

// contact form variables
const form = document.querySelector("[data-form]");
const formInputs = document.querySelectorAll("[data-form-input]");
const formBtn = document.querySelector("[data-form-btn]");

for (let i = 0; i < formInputs.length; i++) {
  formInputs[i].addEventListener("input", function () {
    if (form && formBtn) {
      if (form.checkValidity()) {
        formBtn.removeAttribute("disabled");
      } else {
        formBtn.setAttribute("disabled", "");
      }
    }
  });
}

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = form.querySelector('[name="fullname"]')?.value || "";
    const email = form.querySelector('[name="email"]')?.value || "";
    const message = form.querySelector('[name="message"]')?.value || "";
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:mishra.vaibhavkumar9533@gmail.com?subject=${subject}&body=${body}`;
  });
}

// page navigation variables
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

for (let i = 0; i < navigationLinks.length; i++) {
  navigationLinks[i].addEventListener("click", function () {
    for (let j = 0; j < pages.length; j++) {
      if (this.innerHTML.trim().toLowerCase() === pages[j].dataset.page) {
        pages[j].classList.add("active");
        navigationLinks[j].classList.add("active");
        window.scrollTo(0, 0);
      } else {
        pages[j].classList.remove("active");
        navigationLinks[j].classList.remove("active");
      }
    }
  });
}


// live LeetCode profile sync (1 fetch per 24h via localStorage TTL)
const lcCard = document.querySelector("[data-lc-card]");
if (lcCard) {
  const LC_CACHE_KEY = "lc_stats_vaibhavkrmishr_v2";
  const LC_TTL_MS = 24 * 60 * 60 * 1000;
  const LC_ENDPOINTS = [
    "https://leetcode-api-faisalshohag.vercel.app/vaibhavkrmishr",
    "https://alfa-leetcode-api.onrender.com/userProfile/vaibhavkrmishr",
  ];

  const setText = (sel, val) => {
    const el = lcCard.querySelector(sel);
    if (el && val !== undefined && val !== null) el.textContent = val;
  };
  const setBar = (sel, solved, total) => {
    const el = lcCard.querySelector(sel);
    if (el && total > 0) {
      el.style.width = `${Math.min(100, (solved / total) * 100).toFixed(1)}%`;
    }
  };

  const renderLcStats = (data, statusLabel) => {
    if (!data || typeof data.totalSolved !== "number") return false;
    const totalQ = data.totalQuestions || 4143;
    setText("[data-lc-total]", data.totalSolved);
    setText("[data-lc-total-q]", `/ ${totalQ}`);
    setText("[data-lc-easy]", data.easySolved);
    setText("[data-lc-easy-total]", data.totalEasy);
    setText("[data-lc-medium]", data.mediumSolved);
    setText("[data-lc-medium-total]", data.totalMedium);
    setText("[data-lc-hard]", data.hardSolved);
    setText("[data-lc-hard-total]", data.totalHard);
    if (data.ranking) {
      setText("[data-lc-rank]", `#${Number(data.ranking).toLocaleString("en-US")}`);
    }
    setBar("[data-lc-easy-bar]", data.easySolved, data.totalEasy);
    setBar("[data-lc-medium-bar]", data.mediumSolved, data.totalMedium);
    setBar("[data-lc-hard-bar]", data.hardSolved, data.totalHard);

    const ring = lcCard.querySelector("[data-lc-ring]");
    if (ring) {
      const circumference = 263.89;
      const offset = circumference * (1 - Math.min(1, data.totalSolved / totalQ));
      ring.style.strokeDashoffset = offset.toFixed(2);
    }
    setText("[data-lc-status]", statusLabel);
    return true;
  };

  let isFresh = false;
  try {
    const cached = JSON.parse(localStorage.getItem(LC_CACHE_KEY) || "null");
    if (cached && cached.data && typeof cached.fetchedAt === "number") {
      isFresh = Date.now() - cached.fetchedAt < LC_TTL_MS;
      renderLcStats(cached.data, isFresh ? "Synced" : "Updating...");
    }
  } catch {
    // ignore storage errors
  }

  if (!isFresh) {
    (async () => {
      for (let i = 0; i < LC_ENDPOINTS.length; i++) {
        try {
          const res = await fetch(LC_ENDPOINTS[i], { cache: "no-store" });
          if (!res.ok) continue;
          const data = await res.json();
          if (renderLcStats(data, "Live")) {
            try {
              localStorage.setItem(
                LC_CACHE_KEY,
                JSON.stringify({ data, fetchedAt: Date.now() })
              );
            } catch {
              // ignore storage errors
            }
            return;
          }
        } catch {
          // try next endpoint
        }
      }
      setText("[data-lc-status]", "Cached");
    })();
  }
}


// technical notes case-study modal
const noteItems = document.querySelectorAll("[data-note-item]");
const noteModalContainer = document.querySelector("[data-note-modal-container]");
const noteOverlay = document.querySelector("[data-note-overlay]");
const noteCloseBtn = document.querySelector("[data-note-close-btn]");
const noteModalImg = document.querySelector("[data-note-modal-img]");
const noteModalMeta = document.querySelector("[data-note-modal-meta]");
const noteModalTitle = document.querySelector("[data-note-modal-title]");
const noteModalPoints = document.querySelector("[data-note-modal-points]");
const noteModalLink = document.querySelector("[data-note-modal-link]");

const toggleNoteModal = function () {
  if (!noteModalContainer || !noteOverlay) return;
  noteModalContainer.classList.toggle("active");
  noteOverlay.classList.toggle("active");
};

for (let i = 0; i < noteItems.length; i++) {
  noteItems[i].addEventListener("click", function () {
    if (!noteModalTitle || !noteModalPoints) return;
    if (noteModalImg) {
      noteModalImg.src = this.dataset.noteImg || "";
      noteModalImg.alt = this.dataset.noteTitle || "";
    }
    if (noteModalMeta) noteModalMeta.textContent = this.dataset.noteMeta || "";
    noteModalTitle.textContent = this.dataset.noteTitle || "";
    if (noteModalLink) noteModalLink.href = this.dataset.noteUrl || "#";

    noteModalPoints.innerHTML = "";
    const points = (this.dataset.noteBody || "").split("|").filter(Boolean);
    for (let j = 0; j < points.length; j++) {
      const li = document.createElement("li");
      li.textContent = points[j];
      noteModalPoints.appendChild(li);
    }
    toggleNoteModal();
  });
}

if (noteCloseBtn) noteCloseBtn.addEventListener("click", toggleNoteModal);
if (noteOverlay) noteOverlay.addEventListener("click", toggleNoteModal);

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && noteModalContainer && noteModalContainer.classList.contains("active")) {
    toggleNoteModal();
  }
});
