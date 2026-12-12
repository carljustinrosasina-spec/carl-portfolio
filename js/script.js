document.addEventListener("DOMContentLoaded", () => {
  // Theme Toggle with localStorage
  const themeToggle = document.getElementById("theme-toggle");
  const savedTheme = localStorage.getItem("theme");

  const applyTheme = (isLight) => {
    document.body.classList.toggle("light-mode", isLight);
    if (themeToggle) {
      themeToggle.textContent = isLight ? "Dark Mode" : "Light Mode";
    }
  };

  applyTheme(savedTheme === "light");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isLightNow = !document.body.classList.contains("light-mode");
      applyTheme(isLightNow);
      localStorage.setItem("theme", isLightNow ? "light" : "dark");
    });
  }

  // Mobile Navigation Menu Toggle
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("active");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Contact Form Validation & Submission
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const message = contactForm.message.value.trim();

      if (!name || !email || !message) {
        formStatus.textContent = "Please fill in all fields before submitting.";
        return;
      }

      try {
        const response = await fetch(contactForm.action, {
          method: contactForm.method || "POST",
          body: new FormData(contactForm),
          headers: { Accept: "application/json" },
        });

        if (response.ok) {
          formStatus.textContent = "Message sent successfully!";
          contactForm.reset();
        } else {
          formStatus.textContent = "There was a problem sending your message. Please try again.";
        }
      } catch (err) {
        formStatus.textContent = "Network error while sending message.";
      }
    });
  }

  // Image Preview Lightbox
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  const previewImages = document.querySelectorAll(".project-img, .certificate-preview");
  let activePreviewList = [];
  let activePreviewIndex = 0;

  const showPreview = (preview) => {
    if (!lightbox || !lightboxImg || !lightboxCaption) return;
    const img = preview.tagName === "IMG" ? preview : preview.querySelector("img");
    if (!img) return;

    activePreviewIndex = activePreviewList.indexOf(preview);
    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = img.alt;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  };

  const showAdjacentPreview = (offset) => {
    if (activePreviewList.length < 2) return;
    activePreviewIndex = (activePreviewIndex + offset + activePreviewList.length) % activePreviewList.length;
    showPreview(activePreviewList[activePreviewIndex]);
  };

  const closeLightbox = () => {
    if (!lightbox || !lightboxImg) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
    activePreviewList = [];
    activePreviewIndex = 0;
  };

  previewImages.forEach((preview) => {
    preview.addEventListener("click", () => {
      const isCertificate = preview.hasAttribute("data-certificate");
      activePreviewList = Array.from(
        isCertificate
          ? document.querySelectorAll(".certificate-preview")
          : document.querySelectorAll(".project-img")
      );
      showPreview(preview);

      const showNavigation = isCertificate && activePreviewList.length > 1;
      if (lightboxPrev) lightboxPrev.disabled = !showNavigation;
      if (lightboxNext) lightboxNext.disabled = !showNavigation;
    });
  });

  if (lightboxPrev) {
    lightboxPrev.addEventListener("click", () => showAdjacentPreview(-1));
  }

  if (lightboxNext) {
    lightboxNext.addEventListener("click", () => showAdjacentPreview(1));
  }

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox && lightbox.classList.contains("open")) {
      closeLightbox();
    }
    if (lightbox && lightbox.classList.contains("open") && e.key === "ArrowLeft") {
      showAdjacentPreview(-1);
    }
    if (lightbox && lightbox.classList.contains("open") && e.key === "ArrowRight") {
      showAdjacentPreview(1);
    }
  });
});