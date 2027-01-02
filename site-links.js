/* External links & lightweight UI interactions */
window.SITE_LINKS = {
  portrait: "",
  paper_moe: "papers/moe_scheduling.pdf",
  github_profile: "https://github.com/X-maker568",
  email: "mailto:hzk090608@outlook.com",
  repo_scheduler: "",
  repo_cluster: "https://github.com/X-maker568/campus-cluster",
  repo_gpt2: "https://github.com/X-maker568/oi-to-gpt2",
  repo_njulab: "",
  repo_threadpool: "https://github.com/X-maker568/mit-6.5840-notes",
  repo_drone: ""
};

(function () {
  "use strict";

  var links = window.SITE_LINKS || {};

  if (links.portrait && links.portrait.trim()) {
    var portraitEl = document.getElementById("portrait-img");
    if (portraitEl) {
      portraitEl.src = links.portrait.trim();
      portraitEl.alt = "Portrait of Zekai Huang";
    }
  }

  document.querySelectorAll("[data-link-key]").forEach(function (el) {
    var key = el.getAttribute("data-link-key");
    var url = links[key];
    if (url && typeof url === "string" && url.trim().length > 0) {
      el.setAttribute("href", url.trim());
      el.removeAttribute("data-zoom-src");
      if (url.trim().indexOf("mailto:") !== 0) {
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      }
      var liveLabel = el.getAttribute("data-live-label");
      var labelSpan = el.querySelector(".link-text");
      if (liveLabel && labelSpan) {
        labelSpan.textContent = liveLabel;
      }
    }
  });

  document.querySelectorAll("[data-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      var panel = document.getElementById(btn.getAttribute("data-toggle"));
      if (!panel) return;
      e.preventDefault();
      var open = panel.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  var copyBtn = document.getElementById("copy-bibtex");
  var bibPre = document.getElementById("bibtex-content");
  if (copyBtn && bibPre) {
    copyBtn.addEventListener("click", function () {
      var text = bibPre.textContent || "";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          copyBtn.textContent = "Copied";
          setTimeout(function () { copyBtn.textContent = "Copy"; }, 1500);
        });
      }
    });
  }

  var lightbox = document.getElementById("lightbox");
  function openLightbox(src, caption) {
    if (!lightbox || !src) return;
    lightbox.innerHTML = "";
    var img = document.createElement("img");
    img.src = src;
    img.alt = caption || "Project figure";
    lightbox.appendChild(img);
    if (caption) {
      var cap = document.createElement("div");
      cap.className = "lightbox-cap";
      cap.textContent = caption;
      lightbox.appendChild(cap);
    }
    lightbox.classList.add("is-open");
  }

  if (lightbox) {
    document.querySelectorAll(".entry-media img, .photo-card img").forEach(function (img) {
      img.addEventListener("click", function () {
        openLightbox(img.src, img.getAttribute("data-caption") || img.alt);
      });
    });
    document.querySelectorAll("[data-zoom-src]").forEach(function (el) {
      el.addEventListener("click", function (e) {
        var src = el.getAttribute("data-zoom-src");
        if (!src) return;
        e.preventDefault();
        openLightbox(src, el.getAttribute("data-zoom-cap") || "");
      });
    });
    lightbox.addEventListener("click", function () {
      lightbox.classList.remove("is-open");
      lightbox.innerHTML = "";
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        lightbox.classList.remove("is-open");
        lightbox.innerHTML = "";
      }
    });
  }

  var themeBtn = document.getElementById("theme-toggle");
  var root = document.documentElement;
  try {
    var saved = localStorage.getItem("zekai-theme");
    if (saved === "dark" || saved === "light") root.setAttribute("data-theme", saved);
  } catch (err) {}

  function syncLabel() {
    if (themeBtn) {
      var isDark = root.getAttribute("data-theme") === "dark";
      themeBtn.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
      themeBtn.setAttribute("title", isDark ? "Switch to light theme" : "Switch to dark theme");
    }
  }
  syncLabel();

  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("zekai-theme", next); } catch (err) {}
      syncLabel();
    });
  }
})();
