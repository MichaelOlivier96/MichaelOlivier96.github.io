"use strict";

(() => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Accessible HUD Project Switcher Tabs + URL hash deep-linking
  const tabs = Array.from(document.querySelectorAll(".project-tab[data-project]"));
  const panels = new Map(
    tabs.map((tab) => {
      const panelId = tab.getAttribute("aria-controls");
      return [tab.dataset.project, panelId ? document.getElementById(panelId) : null];
    })
  );

  function activateProject(projectKey, moveFocus = false, updateHash = false) {
    if (!panels.has(projectKey)) {
      return;
    }

    tabs.forEach((tab) => {
      const selected = tab.dataset.project === projectKey;
      tab.setAttribute("aria-selected", selected ? "true" : "false");
      tab.tabIndex = selected ? 0 : -1;
      const panel = panels.get(tab.dataset.project);
      if (panel) {
        panel.hidden = !selected;
      }
      if (selected && moveFocus) {
        tab.focus();
      }
    });

    if (updateHash) {
      const targetHash = `#project-${projectKey}`;
      if (window.location.hash !== targetHash && history.replaceState) {
        history.replaceState(null, "", targetHash);
      }
    }
  }

  function applyHashRoute() {
    const hash = window.location.hash;
    if (hash.startsWith("#project-")) {
      const key = hash.slice("#project-".length);
      if (panels.has(key)) {
        activateProject(key, false, false);
        const targetEl = document.getElementById("featured-project");
        if (targetEl) {
          targetEl.scrollIntoView();
        }
      }
    }
  }

  if (tabs.length > 0) {
    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => {
        activateProject(tab.dataset.project, false, true);
      });

      tab.addEventListener("keydown", (event) => {
        let nextIndex = null;
        if (event.key === "ArrowRight") {
          nextIndex = (index + 1) % tabs.length;
        } else if (event.key === "ArrowLeft") {
          nextIndex = (index - 1 + tabs.length) % tabs.length;
        } else if (event.key === "Home") {
          nextIndex = 0;
        } else if (event.key === "End") {
          nextIndex = tabs.length - 1;
        }

        if (nextIndex !== null) {
          event.preventDefault();
          activateProject(tabs[nextIndex].dataset.project, true, true);
        }
      });
    });

    applyHashRoute();
    window.addEventListener("hashchange", applyHashRoute);
  }

  // Click-to-load YouTube facade
  document.querySelectorAll(".video-facade[data-video-id]").forEach((button) => {
    button.addEventListener("click", () => {
      const videoId = button.dataset.videoId;
      if (!videoId || videoId === "YOUR_YOUTUBE_VIDEO_ID") {
        return;
      }

      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`;
      iframe.title = button.dataset.videoTitle || "Project walkthrough video";
      iframe.loading = "lazy";
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;

      const wrapper = button.parentElement;
      if (wrapper) {
        wrapper.replaceChildren(iframe);
      }
    });
  });

  // Accessible Lightbox scoped per project's proof gallery
  const proofCards = Array.from(document.querySelectorAll(".proof-card"));
  const lightbox = document.getElementById("lightbox");
  if (!lightbox || proofCards.length === 0) {
    return;
  }

  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxStep = document.getElementById("lightbox-step");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDesc = document.getElementById("lightbox-desc");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");

  let activeGallery = [];
  let activeIndex = 0;
  let lastTrigger = null;

  function renderSlide(index) {
    if (activeGallery.length === 0) {
      return;
    }
    activeIndex = (index + activeGallery.length) % activeGallery.length;
    const card = activeGallery[activeIndex];
    const img = card.querySelector("img");
    const step = card.querySelector(".proof-step");
    const title = card.querySelector(".proof-title");
    const caption = card.querySelector(".proof-caption");

    if (lightboxImg && img) {
      lightboxImg.src = img.getAttribute("src") || "";
      lightboxImg.alt = img.getAttribute("alt") || "";
    }
    if (lightboxStep) {
      lightboxStep.textContent = step ? step.textContent : "";
    }
    if (lightboxTitle) {
      lightboxTitle.textContent = title ? title.textContent : "";
    }
    if (lightboxDesc) {
      lightboxDesc.textContent = caption ? caption.textContent : "";
    }
  }

  function openLightbox(gallery, index, trigger) {
    activeGallery = gallery;
    lastTrigger = trigger;
    renderSlide(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (closeBtn) {
      closeBtn.focus();
    }
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger instanceof HTMLElement) {
      lastTrigger.focus();
    }
  }

  document.querySelectorAll(".proof-grid").forEach((grid) => {
    const gallery = Array.from(grid.querySelectorAll(".proof-card"));
    gallery.forEach((card, index) => {
      card.addEventListener("click", () => openLightbox(gallery, index, card));
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeLightbox);
  }
  if (prevBtn) {
    prevBtn.addEventListener("click", () => renderSlide(activeIndex - 1));
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => renderSlide(activeIndex + 1));
  }

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (lightbox.hidden) {
      return;
    }
    if (event.key === "Escape") {
      closeLightbox();
    } else if (event.key === "ArrowLeft") {
      renderSlide(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      renderSlide(activeIndex + 1);
    }
  });
})();
