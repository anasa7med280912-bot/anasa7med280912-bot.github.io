/* ==========================================================================
   NILEHUB SHARED JAVASCRIPT - Mobile Nav, Search Filter, Clipboard Helper
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }

  // 2. Highlight Active Navigation Link Automatically
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach((link) => {
    if (link.getAttribute("href") === currentPath) {
      link.classList.add("active");
    }
  });

  // 3. Universal Live Search Filter (for index.html and games-hub.html)
  const searchInput = document.getElementById("siteSearchInput");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const query = e.target.value.toLowerCase().trim();
      const searchableCards = document.querySelectorAll(".searchable-item");
      let visibleCount = 0;

      searchableCards.forEach((card) => {
        const text = card.textContent.toLowerCase();
        const keywords = (card.getAttribute("data-keywords") || "").toLowerCase();
        if (text.includes(query) || keywords.includes(query)) {
          card.style.display = "";
          visibleCount++;
        } else {
          card.style.display = "none";
        }
      });

      const emptyMsg = document.getElementById("noResultsMsg");
      if (emptyMsg) {
        emptyMsg.style.display = visibleCount === 0 ? "block" : "none";
      }
    });
  }
});

// 4. One-Click Copy Helper for Game Codes
function copyGameCode(codeText, buttonEl) {
  if (!navigator.clipboard) {
    const tempInput = document.createElement("input");
    tempInput.value = codeText;
    document.body.appendChild(tempInput);
    tempInput.select();
    document.execCommand("copy");
    document.body.removeChild(tempInput);
  } else {
    navigator.clipboard.writeText(codeText);
  }

  const originalText = buttonEl.textContent;
  buttonEl.textContent = "Copied!";
  buttonEl.classList.add("btn-accent");
  setTimeout(() => {
    buttonEl.textContent = originalText;
    buttonEl.classList.remove("btn-accent");
  }, 1800);
}