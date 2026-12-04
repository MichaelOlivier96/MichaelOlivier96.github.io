"use strict";

(() => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Click-to-load YouTube facade (activated when the walkthrough block is uncommented in index.html)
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

  // Accessible Lightbox for the Verified Live Proof gallery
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

  let activeIndex = 0;
  let lastTrigger = null;

  function renderSlide(index) {
    activeIndex = (index + proofCards.length) % proofCards.length;
    const card = proofCards[activeIndex];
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

  function openLightbox(index, trigger) {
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

  proofCards.forEach((card, index) => {
    card.addEventListener("click", () => openLightbox(index, card));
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
