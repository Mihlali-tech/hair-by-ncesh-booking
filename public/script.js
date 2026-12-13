/* ============================================================
   HAIR BY NCESH — Site Behaviour & REST API Integration
   ============================================================ */

const FALLBACK_SERVICES = [
  {
    id: "knotless",
    name: "Knotless Braids",
    category: "braids",
    weekday: false,
    consult_only: false,
    hairpiece_rule: "knotless",
    blurb: "Neat, lightweight knotless braids. Studio hairpiece included — or bring your own hairpiece for R550 (bra length) / R650 (bum length).",
    base_price: 750,
    deposit_rate: 0.3,
    length_options: [
      { label: "Bra length", add: 0, own_price: 550 },
      { label: "Bum length", add: 100, own_price: 650 }
    ]
  },
  {
    id: "french-curl",
    name: "French Curl Braids",
    category: "braids",
    weekday: false,
    consult_only: false,
    hairpiece_rule: "included_only",
    blurb: "Soft, bouncy French curl braids finished cleanly from root to tip. Studio hairpiece included.",
    base_price: 950,
    deposit_rate: 0.3,
    length_options: [
      { label: "Short", add: 0 },
      { label: "Long", add: 50 }
    ]
  },
  {
    id: "fulani",
    name: "Fulani Braids",
    category: "braids",
    weekday: false,
    consult_only: false,
    hairpiece_rule: "cornrow_minus_100",
    blurb: "Detailed Fulani cornrow and braid styling. Studio hairpiece included (R100 off if you bring your own hairpiece).",
    base_price: 750,
    deposit_rate: 0.3,
    length_options: [
      { label: "Short", add: 0 },
      { label: "Long", add: 100 }
    ]
  },
  {
    id: "bohemian",
    name: "Bohemian Braids",
    category: "braids",
    weekday: false,
    consult_only: false,
    hairpiece_rule: "included_only",
    blurb: "Long boho braids with soft, flowing curls — starting from R850 depending on curl fullness.",
    base_price: 850,
    deposit_rate: 0.3,
    length_options: [
      { label: "Long (standard curls)", add: 0 },
      { label: "Long (extra curls)", add: 150 }
    ]
  },
  {
    id: "straight-back",
    name: "Straight Back / Straight Up",
    category: "braids",
    weekday: true,
    consult_only: false,
    hairpiece_rule: "cornrow_minus_100",
    blurb: "Clean, neat cornrows starting from R550 depending on length and size (R100 off if you bring your own hairpiece).",
    base_price: 550,
    deposit_rate: 0.3,
    length_options: [
      { label: "Short / standard", add: 0 },
      { label: "Medium", add: 100 },
      { label: "Long", add: 200 }
    ]
  },
  {
    id: "pondo",
    name: "Pondo",
    category: "braids",
    weekday: true,
    consult_only: false,
    hairpiece_rule: "none",
    blurb: "Traditional, sculpted Pondo styling finished cleanly and comfortably.",
    base_price: 550,
    deposit_rate: 0.3,
    length_options: null
  },
  {
    id: "installation",
    name: "Weave Installation",
    category: "weaves",
    weekday: true,
    consult_only: false,
    hairpiece_rule: "none",
    blurb: "Neat, secure weave installation with a seamless, natural-looking finish.",
    base_price: 550,
    deposit_rate: 0.3,
    length_options: null
  },
  {
    id: "relax",
    name: "Relaxer Treatment",
    category: "maintenance",
    weekday: true,
    consult_only: false,
    hairpiece_rule: "none",
    blurb: "Gentle, even hair relaxing and conditioning care in the comfort of your home.",
    base_price: 350,
    deposit_rate: 0.3,
    length_options: null
  }
];

const WEEKEND_SLOTS = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"];
const WEEKDAY_SLOTS = ["07:00", "08:00", "17:00", "18:00", "19:00"];
const fmtR = (n) => "R" + Math.round(n).toLocaleString("en-ZA");

async function loadServices() {
  try {
    const res = await fetch(`${CONFIG.API_BASE_URL}/services`);
    if (!res.ok) throw new Error("Failed to load services");
    const data = await res.json();
    return data.services || FALLBACK_SERVICES;
  } catch {
    return FALLBACK_SERVICES;
  }
}

/* ---------- 1. NAV ---------- */
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    })
  );
}

/* ---------- 2. SCROLL REVEAL ---------- */
document.querySelectorAll(".section, .hero, .page-hero").forEach((el) => el.classList.add("reveal"));
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add("in");
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

/* ---------- 3. HAIRSTYLES PAGE ---------- */
async function initServicesPage() {
  const servicesGrid = document.getElementById("servicesGrid");
  if (!servicesGrid) return;
  const services = await loadServices();
  servicesGrid.innerHTML = "";
  services.forEach((s) => {
    const card = document.createElement("div");
    card.className = "service-card";
    const customNote =
      s.hairpiece_rule === "knotless"
        ? '<div class="service-custom-note">Studio hairpiece included — or R550 (bra) / R650 (bum) with your own hairpiece.</div>'
        : s.hairpiece_rule === "cornrow_minus_100"
        ? '<div class="service-custom-note">Studio hairpiece included — R100 off if you bring your own hairpiece.</div>'
        : s.length_options
        ? '<div class="service-custom-note">Choose your preferred length when you reserve.</div>'
        : "";
    card.innerHTML = `
      <div class="service-top">
        <h3>${s.name}</h3>
      </div>
      <p style="color:var(--muted); font-size:.9rem; margin:6px 0 0;">${s.blurb}</p>
      ${customNote}
      <div class="service-price">
        <span class="amount">From ${fmtR(s.base_price)}</span>
        <span class="dep" style="font-weight:400; font-size:.82rem; color:var(--muted); margin-left:8px;">deposit from ${fmtR(s.base_price * s.deposit_rate)}</span>
      </div>
      <a href="book.html?style=${s.id}" class="btn">Reserve this hairstyle</a>
    `;
    servicesGrid.appendChild(card);
  });
}
initServicesPage();

/* ---------- 4. GALLERY / PORTFOLIO ---------- */
const galleryGrid = document.getElementById("galleryGrid");
const GALLERY_KEY = "hbn_gallery_v1";

function getGallery() {
  try {
    return JSON.parse(localStorage.getItem(GALLERY_KEY)) || [];
  } catch {
    return [];
  }
}
function saveGallery(items) {
  localStorage.setItem(GALLERY_KEY, JSON.stringify(items));
}

function renderGallery(filter = "all") {
  if (!galleryGrid) return;
  const items = getGallery();
  const shown = filter === "all" ? items : items.filter((i) => i.category === filter);
  galleryGrid.innerHTML = "";

  if (shown.length === 0) {
    galleryGrid.innerHTML = `
      <div class="gallery-empty" style="border:1px dashed var(--blush-line); border-radius:18px; padding:32px 16px; text-align:center; background:var(--panel);">
        <strong style="display:block; color:var(--maroon-dk); margin-bottom:6px;">The portfolio is being updated</strong>
        Add photos of finished hairstyles using "+ Add photo to portfolio" above.
      </div>`;
    return;
  }
  shown.forEach((item) => {
    const el = document.createElement("div");
    el.className = "gallery-item";
    el.style.cssText = "position:relative; border-radius:18px; overflow:hidden; margin-bottom:12px; border:1px solid var(--line);";
    el.innerHTML = `
      <img src="${item.src}" alt="${item.label || "Work by Hair by Ncesh"}">
      <span class="tag" style="position:absolute; left:10px; bottom:10px; background:rgba(43,7,20,.85); color:#fff; font-size:.75rem; padding:5px 10px; border-radius:999px;">${item.label || item.category}</span>
      <button type="button" class="remove" aria-label="Remove photo" style="position:absolute; top:10px; right:10px; width:30px; height:30px; border-radius:50%; background:rgba(43,7,20,.85); border:none; color:#fff; cursor:pointer;">✕</button>
    `;
    el.querySelector("img").addEventListener("click", () => openLightbox(item.src));
    el.querySelector(".remove").addEventListener("click", (ev) => {
      ev.stopPropagation();
      saveGallery(getGallery().filter((g) => g.id !== item.id));
      renderGallery(document.querySelector(".filter-chip.active").dataset.filter);
    });
    galleryGrid.appendChild(el);
  });
}

const galleryUpload = document.getElementById("galleryUpload");
if (galleryUpload) {
  galleryUpload.addEventListener("change", (e) => {
    const files = Array.from(e.target.files);
    if (!files.length) return;
    const category = (prompt("Tag this upload — type one of: braids, weaves, maintenance, bridal", "braids") || "braids").trim().toLowerCase();
    const label = prompt("Optional short label for this photo (e.g. 'Knotless Bum Length')", "") || "";
    let pending = files.length;
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const items = getGallery();
        items.push({ id: "g" + Date.now() + Math.random().toString(16).slice(2), src: ev.target.result, category, label });
        saveGallery(items);
        pending--;
        if (pending === 0) renderGallery(document.querySelector(".filter-chip.active").dataset.filter);
      };
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  });
}

const filterRow = document.getElementById("filterRow");
if (filterRow) {
  filterRow.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-chip");
    if (!btn) return;
    document.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("active"));
    btn.classList.add("active");
    renderGallery(btn.dataset.filter);
  });
}

const lightbox = document.getElementById("lightbox");
if (lightbox) {
  const lightboxImg = document.getElementById("lightboxImg");
  window.openLightbox = (src) => {
    lightboxImg.src = src;
    lightbox.style.display = "flex";
  };
  document.getElementById("lightboxClose").addEventListener("click", () => (lightbox.style.display = "none"));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.style.display = "none";
  });
}
function openLightbox(src) {
  if (window.openLightbox) window.openLightbox(src);
}
renderGallery("all");

/* ---------- 5. BOOKING FLOW (CONNECTED TO REST API) ---------- */
const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {
  let SERVICES = [];
  let booking = {
    style: null,
    lengthIdx: null,
    date: "",
    time: "",
    location: "",
    lat: null,
    lng: null,
    hairpiece: "Studio hairpiece (included)",
    notes: "",
  };

  const styleGrid = document.getElementById("styleGrid");
  const customizePanel = document.getElementById("customizePanel");
  const customizeTitle = document.getElementById("customizeTitle");
  const lengthWrap = document.getElementById("lengthOptionsWrap");
  const lengthRow = document.getElementById("lengthOptionsRow");
  const livePrice = document.getElementById("livePrice");
  const liveDeposit = document.getElementById("liveDeposit");

  function selectStyle(id) {
    booking.style = SERVICES.find((s) => s.id === id);
    if (!booking.style) return;
    booking.lengthIdx = booking.style.length_options ? 0 : null;
    document.querySelectorAll(".style-option").forEach((o) => {
      const active = o.dataset.id === id;
      o.classList.toggle("selected", active);
      o.style.borderColor = active ? "var(--maroon)" : "var(--line)";
      o.style.background = active ? "var(--blush)" : "var(--panel-alt)";
    });
    renderCustomizePanel();
    renderDayNoteAndSlots();
  }

  function renderCustomizePanel() {
    const s = booking.style;
    if (!s) {
      customizePanel.style.display = "none";
      return;
    }
    customizePanel.style.display = "block";
    customizeTitle.textContent = `Refine your ${s.name}`;

    if (s.length_options) {
      lengthWrap.style.display = "block";
      lengthRow.innerHTML = "";
      s.length_options.forEach((opt, idx) => {
        const pill = document.createElement("div");
        const isSelected = idx === booking.lengthIdx;
        pill.className = "option-pill" + (isSelected ? " selected" : "");
        pill.style.cssText = `border:1px solid ${isSelected ? "var(--maroon)" : "var(--line)"}; background:${isSelected ? "var(--maroon)" : "var(--panel-alt)"}; color:${isSelected ? "var(--on-dark)" : "var(--text)"}; padding:10px; border-radius:12px; cursor:pointer; font-size:.84rem; text-align:center; font-weight:600;`;
        pill.innerHTML = `${opt.label}<span style="display:block; font-size:.74rem; opacity:.85; margin-top:2px;">${opt.add > 0 ? "+" + fmtR(opt.add) : "included"}</span>`;
        pill.addEventListener("click", () => {
          booking.lengthIdx = idx;
          renderCustomizePanel();
        });
        lengthRow.appendChild(pill);
      });
    } else {
      lengthWrap.style.display = "none";
    }

    const { total, deposit } = computeTotals();
    livePrice.textContent = fmtR(total);
    liveDeposit.textContent = `deposit due now: ${fmtR(deposit)}`;
  }

  function computeTotals() {
    const s = booking.style;
    if (!s) return { total: 0, deposit: 0 };

    const isOwnHairpiece = booking.hairpiece.toLowerCase().includes("own");
    const chosenLength = s.length_options && booking.lengthIdx !== null ? s.length_options[booking.lengthIdx] : null;

    let total = s.base_price;
    if (chosenLength) total += chosenLength.add;

    // Hairpiece pricing rules for Ncesh
    if (isOwnHairpiece) {
      if (s.hairpiece_rule === "knotless" && chosenLength && chosenLength.own_price) {
        total = chosenLength.own_price;
      } else if (s.hairpiece_rule === "cornrow_minus_100") {
        total = Math.max(0, total - 100);
      }
    }

    const deposit = Math.round((total * (s.deposit_rate || 0.3)) / 10) * 10;
    return { total, deposit };
  }

  const stepLabels = { 1: "lbl1", 2: "lbl2", 3: "lbl3", 4: "lbl4" };
  function goToStep(n) {
    document.querySelectorAll(".step-panel").forEach((p) => {
      const show = +p.dataset.step === n;
      p.classList.toggle("active", show);
      p.style.display = show ? "block" : "none";
    });
    [1, 2, 3, 4].forEach((i) => {
      document.getElementById("segFill" + i).style.width = i <= n ? "100%" : "0%";
      const lbl = document.getElementById(stepLabels[i]);
      lbl.classList.toggle("active", i === n);
      lbl.style.color = i === n ? "var(--maroon)" : "var(--muted)";
    });
    if (n === 4) buildSummary();
    document.querySelector(".booking-card").scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  document.getElementById("toStep2").addEventListener("click", () => {
    if (!booking.style) {
      alert("Please choose a hairstyle first.");
      return;
    }
    booking.notes = document.getElementById("styleNotes").value;
    goToStep(2);
  });
  document.getElementById("toStep3").addEventListener("click", () => {
    if (!booking.date || !booking.time) {
      alert("Please choose an available date and time.");
      return;
    }
    goToStep(3);
  });
  document.getElementById("toStep4").addEventListener("click", () => {
    if (!booking.location) {
      alert("Please enter your address.");
      return;
    }
    goToStep(4);
  });
  document.querySelectorAll("[data-back]").forEach((btn) => {
    btn.addEventListener("click", () => goToStep(+btn.dataset.back));
  });

  const dateInput = document.getElementById("bookingDate");
  const dayNote = document.getElementById("dayNote");
  const timeGrid = document.getElementById("timeGrid");
  const today = new Date();
  dateInput.min = today.toISOString().split("T")[0];

  dateInput.addEventListener("change", () => {
    booking.date = dateInput.value;
    booking.time = "";
    renderDayNoteAndSlots();
  });

  async function renderDayNoteAndSlots() {
    timeGrid.innerHTML = "";
    if (!booking.style) {
      dayNote.textContent = "Choose your hairstyle first to see available days.";
      return;
    }
    if (!booking.date) {
      dayNote.textContent = `${booking.style.name} — choose a date to see available times.`;
      return;
    }

    const day = new Date(booking.date + "T00:00:00").getDay();
    const isWeekend = day === 0 || day === 6;

    if (!isWeekend && !booking.style.weekday) {
      dayNote.textContent = "This hairstyle is reserved for weekends so there's no need to rush. Please choose a Saturday or Sunday.";
      return;
    }

    dayNote.textContent = "Checking live slot availability…";

    const baseSlots = isWeekend ? WEEKEND_SLOTS : WEEKDAY_SLOTS;
    let availableSet = new Set(baseSlots);
    let bookedSet = new Set();

    try {
      const res = await fetch(`${CONFIG.API_BASE_URL}/availability?date=${encodeURIComponent(booking.date)}&service_id=${encodeURIComponent(booking.style.id)}`);
      if (res.ok) {
        const data = await res.json();
        availableSet = new Set(data.available_slots || []);
        bookedSet = new Set(data.booked_slots || []);
      }
    } catch {
      const isToday = booking.date === today.toISOString().split("T")[0];
      const nowHour = today.getHours();
      availableSet = new Set(baseSlots.filter((t) => !(isToday && +t.split(":")[0] <= nowHour)));
    }

    dayNote.textContent = isWeekend
      ? "Weekend availability shown below (already booked or past times are blocked)."
      : "Early-morning and evening availability shown below.";

    baseSlots.forEach((t) => {
      const disabled = !availableSet.has(t) || bookedSet.has(t);
      const el = document.createElement("div");
      el.className = "time-slot" + (disabled ? " disabled" : "");
      el.style.cssText = `border:1px solid var(--line); background:var(--panel-alt); color:var(--text); padding:10px 6px; border-radius:999px; font-size:.84rem; text-align:center; cursor:${disabled ? "not-allowed" : "pointer"}; opacity:${disabled ? "0.38" : "1"};`;
      el.textContent = t;
      if (!disabled) {
        el.addEventListener("click", () => {
          booking.time = t;
          document.querySelectorAll(".time-slot").forEach((s) => {
            s.classList.remove("selected");
            s.style.background = "var(--panel-alt)";
            s.style.color = "var(--text)";
            s.style.borderColor = "var(--line)";
          });
          el.classList.add("selected");
          el.style.background = "var(--maroon)";
          el.style.color = "var(--on-dark)";
          el.style.borderColor = "var(--maroon)";
        });
      }
      timeGrid.appendChild(el);
    });
  }

  document.querySelectorAll('input[name="hairpiece"]').forEach((r) => {
    r.addEventListener("change", () => {
      booking.hairpiece = r.value;
      const isOwn = r.value.toLowerCase().includes("own");
      const p1 = document.getElementById("hpLondiePill");
      const p2 = document.getElementById("hpOwnPill");
      p1.style.background = !isOwn ? "var(--blush)" : "var(--panel-alt)";
      p1.style.borderColor = !isOwn ? "var(--blush-line)" : "var(--line)";
      p2.style.background = isOwn ? "var(--blush)" : "var(--panel-alt)";
      p2.style.borderColor = isOwn ? "var(--blush-line)" : "var(--line)";
      renderCustomizePanel();
    });
  });

  const locationInput = document.getElementById("locationInput");
  const mapBox = document.getElementById("mapBox");
  locationInput.addEventListener("input", () => {
    booking.location = locationInput.value;
  });

  function initMapsFallback() {
    mapBox.innerHTML = "Live map preview uses <code>GOOGLE_MAPS_API_KEY</code> in <code>.env</code>. Your address still works as plain text above.";
  }

  window.CONFIG_READY.then(() => {
    if (!CONFIG.GOOGLE_MAPS_API_KEY) {
      initMapsFallback();
      return;
    }
    window.initAutocomplete = function () {
      mapBox.innerHTML = '<div id="map-canvas" style="width:100%;height:100%;"></div>';
      const map = new google.maps.Map(document.getElementById("map-canvas"), {
        center: { lat: -26.2041, lng: 28.0473 },
        zoom: 11,
        disableDefaultUI: true,
        styles: [{ elementType: "geometry", stylers: [{ color: "#F9ECF0" }] }],
      });
      const marker = new google.maps.Marker({ map });
      const autocomplete = new google.maps.places.Autocomplete(locationInput, {
        componentRestrictions: { country: "za" },
        fields: ["formatted_address", "geometry", "name"],
      });
      autocomplete.addListener("place_changed", () => {
        const place = autocomplete.getPlace();
        if (!place.geometry) return;
        map.setCenter(place.geometry.location);
        map.setZoom(15);
        marker.setPosition(place.geometry.location);
        booking.location = place.formatted_address || locationInput.value;
        booking.lat = place.geometry.location.lat();
        booking.lng = place.geometry.location.lng();
      });
    };
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${CONFIG.GOOGLE_MAPS_API_KEY}&libraries=places&callback=initAutocomplete`;
    script.async = true;
    script.onerror = initMapsFallback;
    document.head.appendChild(script);
  });

  function buildSummary() {
    const box = document.getElementById("summaryBox");
    const s = booking.style;
    const { total, deposit } = computeTotals();
    const lenLabel = s && s.length_options ? s.length_options[booking.lengthIdx].label : null;
    box.innerHTML = `
      <div style="display:flex; justify-content:space-between; padding:6px 0; border-bottom:1px solid var(--line);"><span>HairStyle</span><strong>${s ? s.name : "—"}</strong></div>
      ${lenLabel ? `<div style="display:flex; justify-content:space-between; padding:6px 0; border-bottom:1px solid var(--line);"><span>Length</span><strong>${lenLabel}</strong></div>` : ""}
      <div style="display:flex; justify-content:space-between; padding:6px 0; border-bottom:1px solid var(--line);"><span>Date</span><strong>${booking.date || "—"}</strong></div>
      <div style="display:flex; justify-content:space-between; padding:6px 0; border-bottom:1px solid var(--line);"><span>Time</span><strong>${booking.time || "—"}</strong></div>
      <div style="display:flex; justify-content:space-between; padding:6px 0; border-bottom:1px solid var(--line);"><span>Location</span><strong>${booking.location || "—"}</strong></div>
      <div style="display:flex; justify-content:space-between; padding:6px 0; border-bottom:1px solid var(--line);"><span>Hairpiece</span><strong>${booking.hairpiece}</strong></div>
      <div style="display:flex; justify-content:space-between; padding:6px 0; border-bottom:1px solid var(--line);"><span>Total</span><strong>${fmtR(total)}</strong></div>
      <div style="display:flex; justify-content:space-between; padding:8px 0 0; color:var(--maroon); font-weight:700;"><span>Deposit due now</span><span>${fmtR(deposit)}</span></div>
    `;
  }

  const formMsg = document.getElementById("formMsg");
  const payBtn = document.getElementById("payBtn");

  function showMsg(text, type) {
    formMsg.textContent = text;
    formMsg.style.display = "block";
    formMsg.style.padding = "10px 12px";
    formMsg.style.borderRadius = "12px";
    formMsg.style.background = type === "error" ? "#FDE8EE" : "var(--blush)";
    formMsg.style.color = "var(--maroon)";
  }

  bookingForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("clientName").value.trim();
    const phone = document.getElementById("clientPhone").value.trim();
    const email = document.getElementById("clientEmail").value.trim();

    if (!booking.style || !booking.date || !booking.time || !booking.location) {
      showMsg("Please complete every step before securing your deposit.", "error");
      return;
    }
    if (!name || !phone || !email) {
      showMsg("Please fill in your name, cell number and email.", "error");
      return;
    }

    const s = booking.style;
    const length = s.length_options ? s.length_options[booking.lengthIdx].label : null;

    payBtn.disabled = true;
    showMsg("Locking in your slot with the booking API…", "loading");

    try {
      const apiRes = await fetch(`${CONFIG.API_BASE_URL}/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: s.id,
          fullness: null,
          length,
          date: booking.date,
          time: booking.time,
          location: booking.location,
          hairpiece: booking.hairpiece,
          notes: booking.notes,
          client_name: name,
          client_phone: phone,
          client_email: email,
        }),
      });
      const apiData = await apiRes.json();
      if (!apiRes.ok) {
        showMsg(apiData.error || "Could not create booking.", "error");
        payBtn.disabled = false;
        return;
      }

      const saved = apiData.booking;
      showMsg(`Reserved (${saved.reference})! Redirecting you to PayFast to settle your deposit…`, "ok");

      if (CONFIG.PAYFAST_MERCHANT_ID && CONFIG.PAYFAST_MERCHANT_KEY) {
        setTimeout(() => redirectToPayfast(saved), 900);
      } else {
        payBtn.disabled = false;
      }
    } catch (err) {
      showMsg("Network error connecting to the booking API.", "error");
      payBtn.disabled = false;
    }
  });

  function redirectToPayfast(savedBooking) {
    const s = booking.style;
    const action =
      CONFIG.PAYFAST_MODE === "live"
        ? "https://www.payfast.co.za/eng/process"
        : "https://sandbox.payfast.co.za/eng/process";

    const fields = {
      merchant_id: CONFIG.PAYFAST_MERCHANT_ID,
      merchant_key: CONFIG.PAYFAST_MERCHANT_KEY,
      return_url: CONFIG.PAYFAST_RETURN_URL,
      cancel_url: CONFIG.PAYFAST_CANCEL_URL,
      notify_url: CONFIG.PAYFAST_NOTIFY_URL,
      name_first: savedBooking.client_name,
      email_address: savedBooking.client_email,
      m_payment_id: savedBooking.reference,
      amount: Number(savedBooking.deposit_amount).toFixed(2),
      item_name: `Deposit — ${s.name}`,
      item_description: `Appointment on ${savedBooking.booking_date} at ${savedBooking.booking_time}, ${savedBooking.location}`,
      custom_str1: savedBooking.booking_date,
      custom_str2: savedBooking.booking_time,
      custom_str3: savedBooking.location,
    };

    const payfastForm = document.getElementById("payfastForm");
    payfastForm.innerHTML = "";
    payfastForm.action = action;
    Object.entries(fields).forEach(([k, v]) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = k;
      input.value = v;
      payfastForm.appendChild(input);
    });
    payfastForm.submit();
  }

  (async function initBookingPage() {
    SERVICES = await loadServices();
    styleGrid.innerHTML = "";
    SERVICES.forEach((s) => {
      const opt = document.createElement("div");
      opt.className = "style-option";
      opt.dataset.id = s.id;
      opt.style.cssText = "border:1px solid var(--line); border-radius:14px; padding:12px 14px; cursor:pointer; background:var(--panel-alt);";
      opt.innerHTML = `<div style="font-weight:600; font-size:.94rem; color:var(--maroon-dk);">${s.name}</div><div style="font-size:.8rem; color:var(--maroon-md); font-weight:600; margin-top:2px;">From ${fmtR(s.base_price)}</div>`;
      opt.addEventListener("click", () => selectStyle(s.id));
      styleGrid.appendChild(opt);
    });
    const params = new URLSearchParams(window.location.search);
    const styleId = params.get("style");
    if (styleId && SERVICES.some((s) => s.id === styleId)) {
      selectStyle(styleId);
    }
  })();
}