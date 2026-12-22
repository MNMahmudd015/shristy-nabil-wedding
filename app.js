/**
 * Royal Mughal Digital Wedding Invitation — Interactive Logic
 * Anika Jahan Shristy & Mir Nabil Mahmud · 16 January 2027
 */
(() => {
  "use strict";

  const config = window.WEDDING_CONFIG || {};
  const eventInfo = config.event || {
    title: "Wedding Ceremony of Anika Jahan Shristy & Mir Nabil Mahmud",
    startISO: "2027-01-16T19:00:00+06:00",
    endISO: "2027-01-16T23:00:00+06:00",
    location: "Emmanuelle's Convention Center, Road No. 2, Dhanmondi, Dhaka-1205",
    description:
      "We cordially request the pleasure of your gracious presence and blessings at the Wedding Ceremony of Anika Jahan Shristy & Mir Nabil Mahmud."
  };

  /* ------------------------------------------------------------------------
     1. PERSONALIZED GUEST GREETING (?to=Guest+Name)
     ------------------------------------------------------------------------ */
  function toTitleCase(str) {
    return str
      .trim()
      .toLowerCase()
      .replace(/(^|\s|[.-])([a-z])/g, (_, sep, ch) => sep + ch.toUpperCase());
  }

  function initPersonalization() {
    const params = new URLSearchParams(window.location.search);
    const guestParam = (params.get("to") || params.get("guest") || "").trim();
    if (!guestParam) return;

    const cleanName = toTitleCase(guestParam.replace(/[<>]/g, "").slice(0, 60));
    const envGreeting = document.getElementById("personalizedGreeting");
    const heroBadge = document.getElementById("heroGuestBadge");
    const nameInput = document.getElementById("guestName");

    if (envGreeting) {
      envGreeting.textContent = `Assalamu Alaikum, Dear ${cleanName}`;
    }
    if (heroBadge) {
      heroBadge.innerHTML = `<span>Warmest Greetings, Dear ${cleanName}</span>`;
    }
    if (nameInput && !nameInput.value) {
      nameInput.value = cleanName;
    }
  }

  /* ------------------------------------------------------------------------
     2. GOLDEN DUST PARTICLES CANVAS
     ------------------------------------------------------------------------ */
  function initGoldParticles() {
    const canvas = document.getElementById("goldCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particleCount = Math.min(48, Math.floor(width / 28));
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2 + 0.7,
      speedY: -(Math.random() * 0.28 + 0.08),
      speedX: (Math.random() - 0.5) * 0.2,
      alpha: Math.random() * 0.55 + 0.15,
      phase: Math.random() * Math.PI * 2
    }));

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    function animate() {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.phase) * 0.12;
        p.phase += 0.012;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        const shimmer = p.alpha * (0.65 + 0.35 * Math.sin(p.phase * 2));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(244, 223, 158, ${shimmer.toFixed(3)})`;
        ctx.fill();
      }
      requestAnimationFrame(animate);
    }
    animate();
  }

  /* ------------------------------------------------------------------------
     3. WAX SEAL ENVELOPE OPENING & ROYAL MUSIC
     ------------------------------------------------------------------------ */
  function initEnvelopeAndMusic() {
    const envelopeStage = document.getElementById("envelopeStage");
    const envelopeScene = document.getElementById("envelopeScene");
    const waxSealBtn = document.getElementById("waxSealBtn");
    const invitationMain = document.getElementById("invitationMain");
    const floatingControls = document.getElementById("floatingControls");
    const musicToggleBtn = document.getElementById("musicToggleBtn");
    const musicLabel = document.getElementById("musicLabel");
    const replayEnvelopeBtn = document.getElementById("replayEnvelopeBtn");

    let isOpened = false;

    function updateMusicUI(isPlaying) {
      if (!musicToggleBtn || !musicLabel) return;
      musicToggleBtn.classList.toggle("muted", !isPlaying);
      musicLabel.textContent = isPlaying ? "Music On" : "Music Off";
    }

    function openEnvelope() {
      if (isOpened) return;
      isOpened = true;

      // Play gentle seal chime & start royal ambient music on user gesture
      if (window.royalMusic) {
        window.royalMusic.playSealChime();
        window.royalMusic.start();
        updateMusicUI(true);
      }

      envelopeScene.classList.add("opening");

      // Reveal main invitation after the card rises gracefully
      setTimeout(() => {
        envelopeStage.classList.add("fade-out");
        invitationMain.classList.remove("hidden");
        floatingControls.classList.remove("hidden");
        window.scrollTo({ top: 0, behavior: "instant" });
        triggerScrollReveals();
      }, 1350);

      setTimeout(() => {
        envelopeStage.classList.add("hidden");
      }, 2250);
    }

    if (waxSealBtn) {
      waxSealBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        openEnvelope();
      });
    }

    if (envelopeScene) {
      envelopeScene.addEventListener("click", openEnvelope);
      envelopeScene.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openEnvelope();
        }
      });
    }

    if (musicToggleBtn) {
      musicToggleBtn.addEventListener("click", () => {
        if (!window.royalMusic) return;
        const playing = window.royalMusic.toggleMute();
        updateMusicUI(playing);
      });
    }

    if (replayEnvelopeBtn) {
      replayEnvelopeBtn.addEventListener("click", () => {
        isOpened = false;
        envelopeScene.classList.remove("opening");
        envelopeStage.classList.remove("hidden", "fade-out");
        floatingControls.classList.add("hidden");
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. SCROLL REVEALS & PROGRESS BAR
     ------------------------------------------------------------------------ */
  let revealObserver = null;

  function triggerScrollReveals() {
    const items = document.querySelectorAll(".reveal-up");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("visible"));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
    }

    items.forEach((el) => revealObserver.observe(el));
  }

  function initScrollProgress() {
    const bar = document.getElementById("scrollProgress");
    if (!bar) return;

    window.addEventListener(
      "scroll",
      () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
        bar.style.width = `${pct}%`;
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     5. LIVE COUNTDOWN TIMER (DHAKA TIME: 16 JAN 2027, 7:00 PM)
     ------------------------------------------------------------------------ */
  function initCountdown() {
    const targetMs = new Date(eventInfo.startISO).getTime();
    const dEl = document.getElementById("cdDays");
    const hEl = document.getElementById("cdHours");
    const mEl = document.getElementById("cdMinutes");
    const sEl = document.getElementById("cdSeconds");
    if (!dEl || !hEl || !mEl || !sEl) return;

    const pad = (n) => String(Math.max(0, n)).padStart(2, "0");

    function tick() {
      const diff = targetMs - Date.now();
      if (diff <= 0) {
        dEl.textContent = "00";
        hEl.textContent = "00";
        mEl.textContent = "00";
        sEl.textContent = "00";
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      dEl.textContent = String(days).padStart(2, "0");
      hEl.textContent = pad(hours);
      mEl.textContent = pad(minutes);
      sEl.textContent = pad(seconds);
    }

    tick();
    setInterval(tick, 1000);
  }

  /* ------------------------------------------------------------------------
     6. GOOGLE CALENDAR & .ICS DOWNLOAD
     ------------------------------------------------------------------------ */
  function initCalendarButtons() {
    const toGCalDate = (iso) =>
      new Date(iso).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

    const startUTC = toGCalDate(eventInfo.startISO);
    const endUTC = toGCalDate(eventInfo.endISO);

    const gcalUrl =
      "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      `&text=${encodeURIComponent(eventInfo.title)}` +
      `&dates=${startUTC}/${endUTC}` +
      `&details=${encodeURIComponent(eventInfo.description)}` +
      `&location=${encodeURIComponent(eventInfo.location)}`;

    const googleCalLink = document.getElementById("googleCalLink");
    const heroCalendarBtn = document.getElementById("heroCalendarBtn");
    const downloadIcsBtn = document.getElementById("downloadIcsBtn");

    if (googleCalLink) {
      googleCalLink.href = gcalUrl;
    }

    if (heroCalendarBtn) {
      heroCalendarBtn.addEventListener("click", () => {
        window.open(gcalUrl, "_blank", "noopener,noreferrer");
      });
    }

    if (downloadIcsBtn) {
      downloadIcsBtn.addEventListener("click", () => {
        const icsContent = [
          "BEGIN:VCALENDAR",
          "VERSION:2.0",
          "PRODID:-//Shristy & Nabil Wedding//EN",
          "BEGIN:VEVENT",
          `DTSTART:${startUTC}`,
          `DTEND:${endUTC}`,
          `SUMMARY:${eventInfo.title}`,
          `DESCRIPTION:${eventInfo.description}`,
          `LOCATION:${eventInfo.location}`,
          "END:VEVENT",
          "END:VCALENDAR"
        ].join("\r\n");

        const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "Shristy-and-Nabil-Wedding.ics";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      });
    }
  }

  /* ------------------------------------------------------------------------
     7. PRIVATE RSVP & WISHES FORM
     ------------------------------------------------------------------------ */
  function initRsvpForm() {
    const form = document.getElementById("rsvpForm");
    if (!form) return;

    const statusInputs = form.querySelectorAll('input[name="status"]');
    const guestCountGroup = document.getElementById("guestCountGroup");
    const guestCountInput = document.getElementById("guestCountInput");
    const decreaseBtn = document.getElementById("decreaseGuests");
    const increaseBtn = document.getElementById("increaseGuests");
    const quickButtons = form.querySelectorAll(".quick-count-btn");
    const errorEl = document.getElementById("rsvpError");
    const submitBtn = document.getElementById("rsvpSubmitBtn");
    const btnText = submitBtn.querySelector(".btn-text");
    const btnSpinner = submitBtn.querySelector(".btn-spinner");
    const successBox = document.getElementById("rsvpSuccess");
    const successTitle = document.getElementById("successTitle");
    const successMessage = document.getElementById("successMessage");
    const editRsvpBtn = document.getElementById("editRsvpBtn");

    function setGuestCount(val) {
      const clamped = Math.max(1, Math.min(20, val));
      guestCountInput.value = String(clamped);
      quickButtons.forEach((btn) => {
        btn.classList.toggle("active", Number(btn.dataset.count) === clamped);
      });
    }

    decreaseBtn.addEventListener("click", () => setGuestCount(Number(guestCountInput.value) - 1));
    increaseBtn.addEventListener("click", () => setGuestCount(Number(guestCountInput.value) + 1));

    quickButtons.forEach((btn) => {
      btn.addEventListener("click", () => setGuestCount(Number(btn.dataset.count)));
    });

    function syncGuestFieldVisibility() {
      const selected = form.querySelector('input[name="status"]:checked')?.value;
      const isNotAttending = selected === "Not Attending";
      guestCountGroup.classList.toggle("hidden", isNotAttending);
    }

    statusInputs.forEach((radio) => radio.addEventListener("change", syncGuestFieldVisibility));
    syncGuestFieldVisibility();

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      errorEl.classList.add("hidden");

      const rawName = document.getElementById("guestName").value.trim();
      const name = toTitleCase(rawName);
      const status = form.querySelector('input[name="status"]:checked')?.value || "Attending";
      const guests = status === "Not Attending" ? 0 : Number(guestCountInput.value) || 1;
      const phone = document.getElementById("guestPhone").value.trim();
      const relation = document.getElementById("guestRelation").value.trim();
      const wishes = document.getElementById("guestWishes").value.trim();

      if (!name) {
        errorEl.textContent = "Please enter your name so the hosts know who responded.";
        errorEl.classList.remove("hidden");
        document.getElementById("guestName").focus();
        return;
      }

      const payload = { name, status, guests, phone, relation, wishes };

      // Loading state
      submitBtn.disabled = true;
      btnText.textContent = "Sending Privately...";
      btnSpinner.classList.remove("hidden");

      try {
        const scriptUrl = (config.GOOGLE_SCRIPT_URL || "").trim();
        if (scriptUrl) {
          // Send to private Google Apps Script Web App
          await fetch(scriptUrl, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(payload)
          });
        } else {
          // Local preview mode before Google Sheet URL is configured
          await new Promise((r) => setTimeout(r, 650));
          console.info("[RSVP Preview Mode] Set GOOGLE_SCRIPT_URL in config.js to save to Google Sheets.", payload);
        }

        // Personalized Thank You Message (never reveals other guests' counts)
        if (status === "Attending") {
          successTitle.textContent = `We Can’t Wait to Welcome You, ${name}!`;
          successMessage.textContent = `JazakAllahu Khayran for confirming your attendance (${guests} ${
            guests === 1 ? "guest" : "guests"
          }). Your response and blessings have been privately received by the hosts.`;
        } else if (status === "Maybe") {
          successTitle.textContent = `Thank You, ${name}!`;
          successMessage.textContent =
            "We truly hope you will be able to join us on Saturday, 16 January 2027. Your response and heartfelt Duas have been privately received.";
        } else {
          successTitle.textContent = `You Will Be Missed, ${name}`;
          successMessage.textContent =
            "Thank you for letting us know and for keeping Anika Jahan Shristy & Mir Nabil Mahmud in your Duas. Your message has been privately shared with the hosts.";
        }

        form.classList.add("hidden");
        successBox.classList.remove("hidden");
      } catch (err) {
        errorEl.textContent = "Could not send right now. Please check your internet connection and try again.";
        errorEl.classList.remove("hidden");
      } finally {
        submitBtn.disabled = false;
        btnText.textContent = "Send Private RSVP & Blessings";
        btnSpinner.classList.add("hidden");
      }
    });

    if (editRsvpBtn) {
      editRsvpBtn.addEventListener("click", () => {
        form.reset();
        setGuestCount(1);
        syncGuestFieldVisibility();
        successBox.classList.add("hidden");
        form.classList.remove("hidden");
      });
    }
  }

  /* ------------------------------------------------------------------------
     INITIALIZE ALL MODULES
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    initPersonalization();
    initGoldParticles();
    initEnvelopeAndMusic();
    initScrollProgress();
    initCountdown();
    initCalendarButtons();
    initRsvpForm();
  });
})();
