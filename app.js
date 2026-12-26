// ---------- Data ----------
const SAMPLE_CARS = [
  { id: "s13a", make: "Cadillac", model: "CT5-V Blackwing", year: 2026, price: 112900, mileage: 600, body: "Sedan", transmission: "Manual", fuel: "Gasoline", color: "Black", location: "", description: "Latest model year. 6-speed manual. 6.2L supercharged V8 with 668 hp, Magnetic Ride Control, Brembo brakes and electronic limited-slip differential." },
  { id: "s13b", make: "Cadillac", model: "CT5-V Blackwing", year: 2025, price: 104900, mileage: 3900, body: "Sedan", transmission: "Manual", fuel: "Gasoline", color: "Black", location: "", description: "Refreshed styling with the larger 33-inch touchscreen. 6-speed manual. 6.2L supercharged V8 with 668 hp, Magnetic Ride Control, Brembo brakes and electronic limited-slip differential." },
  { id: "s13c", make: "Cadillac", model: "CT5-V Blackwing", year: 2024, price: 94900, mileage: 6100, body: "Sedan", transmission: "Manual", fuel: "Gasoline", color: "Black", location: "", description: "6-speed manual. 6.2L supercharged V8 with 668 hp, Magnetic Ride Control, Brembo brakes and electronic limited-slip differential.", photo: "img/ct5v-blackwing-black.jpg", photoNote: "Representative photo; model year not confirmed.", credit: { by: "Damian B Oh", url: "https://commons.wikimedia.org/wiki/File:Cadillac_CT5-V_Blackwing_6DC79_Black_Raven_(23).jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" } },
  { id: "s13", make: "Cadillac", model: "CT5-V Blackwing", year: 2023, price: 89900, mileage: 8400, body: "Sedan", transmission: "Manual", fuel: "Gasoline", color: "Black", location: "", description: "6-speed manual. 6.2L supercharged V8 with 668 hp, Magnetic Ride Control, Brembo brakes and electronic limited-slip differential." },
  { id: "s13d", make: "Cadillac", model: "CT5-V Blackwing", year: 2022, price: 84900, mileage: 14200, body: "Sedan", transmission: "Manual", fuel: "Gasoline", color: "Dark Emerald Frost", location: "", description: "First model year. 6-speed manual. 6.2L supercharged V8 with 668 hp, Magnetic Ride Control, Brembo brakes and electronic limited-slip differential.", photo: "img/ct5v-blackwing-2022.jpg", credit: { by: "Mr.choppers", url: "https://commons.wikimedia.org/wiki/File:2022_Cadillac_CT5-V_Blackwing_in_Dark_Emerald_Frost,_front_left.jpg", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/" } },
  { id: "s1", make: "Toyota", model: "Camry SE", year: 2021, price: 23900, mileage: 31200, body: "Sedan", transmission: "Automatic", fuel: "Gasoline", color: "Silver", location: "Austin, TX", description: "One owner, clean history, new tires. Apple CarPlay and adaptive cruise." },
  { id: "s2", make: "Honda", model: "CR-V EX", year: 2020, price: 25500, mileage: 42800, body: "SUV", transmission: "Automatic", fuel: "Gasoline", color: "Blue", location: "Denver, CO", description: "AWD, sunroof, heated seats. Dealer-serviced every 5k miles." },
  { id: "s3", make: "Ford", model: "F-150 XLT", year: 2019, price: 31900, mileage: 58100, body: "Truck", transmission: "Automatic", fuel: "Gasoline", color: "Red", location: "Dallas, TX", description: "4x4, towing package, bed liner. Strong V8, no accidents." },
  { id: "s4", make: "Tesla", model: "Model 3 Long Range", year: 2022, price: 34500, mileage: 19400, body: "Sedan", transmission: "Automatic", fuel: "Electric", color: "White", location: "San Jose, CA", description: "Dual motor AWD, 330+ mile range, premium interior. Battery health excellent." },
  { id: "s5", make: "Mazda", model: "MX-5 Miata", year: 2018, price: 21900, mileage: 27600, body: "Coupe", transmission: "Manual", fuel: "Gasoline", color: "Red", location: "Portland, OR", description: "6-speed manual, soft top, garage kept. A joy on back roads." },
  { id: "s6", make: "Subaru", model: "Outback Premium", year: 2021, price: 27200, mileage: 35500, body: "SUV", transmission: "Automatic", fuel: "Gasoline", color: "Green", location: "Seattle, WA", description: "Symmetrical AWD, EyeSight safety suite, roof rails." },
  { id: "s7", make: "Volkswagen", model: "Golf GTI", year: 2020, price: 24800, mileage: 30100, body: "Hatchback", transmission: "Manual", fuel: "Gasoline", color: "Gray", location: "Chicago, IL", description: "Plaid seats, performance pack, recently serviced." },
  { id: "s8", make: "Toyota", model: "RAV4 Hybrid XLE", year: 2022, price: 32900, mileage: 16800, body: "SUV", transmission: "Automatic", fuel: "Hybrid", color: "Black", location: "Phoenix, AZ", description: "40 mpg combined, AWD, factory warranty remaining." },
  { id: "s9", make: "Chrysler", model: "Pacifica Touring", year: 2019, price: 22400, mileage: 49900, body: "Van", transmission: "Automatic", fuel: "Gasoline", color: "White", location: "Atlanta, GA", description: "Seats 8, Stow 'n Go, rear entertainment. Family-ready." },
  { id: "s10", make: "BMW", model: "330i", year: 2019, price: 26900, mileage: 44300, body: "Sedan", transmission: "Automatic", fuel: "Gasoline", color: "Blue", location: "Miami, FL", description: "Sport line, navigation, heated seats. Full service records." },
  { id: "s11", make: "Hyundai", model: "Ioniq 5 SEL", year: 2023, price: 36900, mileage: 9800, body: "SUV", transmission: "Automatic", fuel: "Electric", color: "Gray", location: "Los Angeles, CA", description: "Ultra-fast charging, huge cabin, like new." },
  { id: "s12", make: "Chevrolet", model: "Silverado 1500 LT", year: 2021, price: 38500, mileage: 33700, body: "Truck", transmission: "Automatic", fuel: "Gasoline", color: "Black", location: "Nashville, TN", description: "Crew cab, 4WD, trailering package, spray-in liner." },
];

const STORE_KEY = "drivelot.listings";
const SAVED_KEY = "drivelot.saved";

const load = (k, fallback) => { try { return JSON.parse(localStorage.getItem(k)) ?? fallback; } catch { return fallback; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };

let userCars = load(STORE_KEY, []);
let saved = new Set(load(SAVED_KEY, []));
let showSavedOnly = false;

const allCars = () => [...userCars, ...SAMPLE_CARS];

// ---------- Helpers ----------
const $ = (s) => document.querySelector(s);
const money = (n) => "$" + Number(n).toLocaleString("en-US");
const miles = (n) => Number(n).toLocaleString("en-US") + " mi";
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const COLORS = { silver: "#b8bfc9", white: "#f2f4f7", black: "#23262d", red: "#d63a3a", blue: "#2f62d8", green: "#2f8a5b", gray: "#7a818c", grey: "#7a818c", yellow: "#f2c230", orange: "#f07a2a", brown: "#7b5838", gold: "#c8a24a", beige: "#d8c8a8", purple: "#7a4fc2" };
const colorHex = (name) => COLORS[String(name || "").trim().toLowerCase()] || "#5b6b8c";

// Simple illustrated car so listings always have an image.
function carSVG(car) {
  const c = colorHex(car.color);
  const tall = ["SUV", "Van", "Truck"].includes(car.body);
  const roof = {
    Sedan: "M110 120 L150 82 H245 L290 120 Z",
    Coupe: "M120 120 L170 84 H240 L295 120 Z",
    Hatchback: "M110 120 L150 80 H262 L270 120 Z",
    SUV: "M95 118 L125 70 H275 L292 118 Z",
    Van: "M80 118 L100 62 H300 L302 118 Z",
    Truck: "M100 118 L125 70 H205 L210 118 Z",
  }[car.body] || "M110 120 L150 82 H245 L290 120 Z";
  const bodyTop = tall ? 116 : 118;
  return `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(car.year + " " + car.make + " " + car.model)}">
    <defs><linearGradient id="g${esc(car.id)}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef2f8"/><stop offset="1" stop-color="#d9e0ea"/></linearGradient></defs>
    <rect width="400" height="250" fill="url(#g${esc(car.id)})"/>
    <ellipse cx="200" cy="196" rx="160" ry="10" fill="#000" opacity=".12"/>
    <path d="${roof}" fill="${c}" stroke="#0003"/>
    <path d="${roof}" fill="#bfe0ff" opacity=".55" transform="translate(200 ${bodyTop}) scale(.86) translate(-200 -${bodyTop - 6})"/>
    <rect x="50" y="${bodyTop}" width="${car.body === "Truck" ? 300 : 300}" height="56" rx="20" fill="${c}" stroke="#0003"/>
    ${car.body === "Truck" ? `<rect x="215" y="${bodyTop - 8}" width="135" height="12" rx="3" fill="${c}" stroke="#0003"/>` : ""}
    <rect x="62" y="${bodyTop + 18}" width="20" height="8" rx="3" fill="#ffe08a"/>
    <rect x="320" y="${bodyTop + 18}" width="18" height="8" rx="3" fill="#e5484d"/>
    <circle cx="115" cy="180" r="26" fill="#1d2027"/><circle cx="115" cy="180" r="11" fill="#c5cbd4"/>
    <circle cx="288" cy="180" r="26" fill="#1d2027"/><circle cx="288" cy="180" r="11" fill="#c5cbd4"/>
  </svg>`;
}

const media = (car) => car.photo ? `<img src="${car.photo}" alt="${esc(car.year + " " + car.make + " " + car.model)}" loading="lazy" />` : carSVG(car);

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove("show"), 2600);
}

// ---------- Rendering ----------
function populateMakes() {
  const sel = $("#fMake");
  const current = sel.value;
  const makes = [...new Set(allCars().map((c) => c.make))].sort();
  sel.innerHTML = `<option value="">All makes</option>` + makes.map((m) => `<option>${esc(m)}</option>`).join("");
  sel.value = makes.includes(current) ? current : "";
}

function filtered() {
  const q = $("#fSearch").value.trim().toLowerCase();
  const make = $("#fMake").value;
  const body = $("#fBody").value;
  const maxPrice = Number($("#fMaxPrice").value) || Infinity;
  const minYear = Number($("#fMinYear").value) || 0;
  const sort = $("#fSort").value;

  let list = allCars().filter((c) =>
    (!showSavedOnly || saved.has(c.id)) &&
    (!make || c.make === make) &&
    (!body || c.body === body) &&
    c.price <= maxPrice &&
    c.year >= minYear &&
    (!q || [c.make, c.model, c.description, c.color, c.location, c.fuel, String(c.year)].join(" ").toLowerCase().includes(q))
  );

  const sorters = {
    new: () => 0,
    priceAsc: (a, b) => a.price - b.price,
    priceDesc: (a, b) => b.price - a.price,
    mileage: (a, b) => a.mileage - b.mileage,
    year: (a, b) => b.year - a.year,
  };
  return list.sort(sorters[sort] || sorters.new);
}

function render() {
  const list = filtered();
  $("#grid").innerHTML = list.map((c) => `
    <article class="car" data-id="${esc(c.id)}" tabindex="0">
      <div class="car-media">
        ${media(c)}
        ${c.mine ? `<span class="badge yours">Your listing</span>` : c.year >= 2022 ? `<span class="badge">Like new</span>` : ""}
        <button class="fav ${saved.has(c.id) ? "on" : ""}" data-fav="${esc(c.id)}" aria-label="Save car" type="button">♥</button>
      </div>
      <div class="car-body">
        <div class="car-title">${esc(c.year)} ${esc(c.make)} ${esc(c.model)}</div>
        <div class="car-price">${money(c.price)}</div>
        <div class="muted">${esc(c.location || "—")}</div>
        <div class="specs">
          <span>${miles(c.mileage)}</span><span>${esc(c.transmission)}</span><span>${esc(c.fuel)}</span><span>${esc(c.body)}</span>
        </div>
      </div>
    </article>`).join("");

  $("#empty").hidden = list.length > 0;
  $("#resultCount").textContent = `${list.length} of ${allCars().length} cars${showSavedOnly ? " (saved only)" : ""}`;
  $("#statCount").textContent = allCars().length;
  $("#savedCount").textContent = saved.size;
  $("#savedBtn").classList.toggle("active", showSavedOnly);
}

function monthlyPayment(price, years = 5, apr = 6.9, downPct = 0.1) {
  const principal = price * (1 - downPct);
  const r = apr / 100 / 12, n = years * 12;
  return Math.round((principal * r) / (1 - Math.pow(1 + r, -n)));
}

function openDetail(id) {
  const c = allCars().find((x) => x.id === id);
  if (!c) return;
  $("#carDetail").innerHTML = `
    <div class="detail">
      <div class="detail-media">${media(c)}${c.credit ? `<p class="photo-credit">${c.photoNote ? esc(c.photoNote) + " " : ""}Photo: <a href="${esc(c.credit.url)}" target="_blank" rel="noopener">${esc(c.credit.by)}</a>, <a href="${esc(c.credit.licenseUrl)}" target="_blank" rel="noopener">${esc(c.credit.license)}</a>, resized</p>` : ""}</div>
      <div class="detail-info">
        <h3>${esc(c.year)} ${esc(c.make)} ${esc(c.model)}</h3>
        <div class="car-price">${money(c.price)}</div>
        <div class="monthly">Est. <strong>${money(monthlyPayment(c.price))}/mo</strong> · 60 months, 6.9% APR, 10% down</div>
        <dl class="spec-table">
          <dt>Mileage</dt><dd>${miles(c.mileage)}</dd>
          <dt>Body</dt><dd>${esc(c.body)}</dd>
          <dt>Transmission</dt><dd>${esc(c.transmission)}</dd>
          <dt>Fuel</dt><dd>${esc(c.fuel)}</dd>
          <dt>Color</dt><dd>${esc(c.color || "—")}</dd>
          <dt>Location</dt><dd>${esc(c.location || "—")}</dd>
          ${c.seller ? `<dt>Seller</dt><dd>${esc(c.seller)}</dd><dt>Contact</dt><dd>${esc(c.contact)}</dd>` : ""}
        </dl>
        <p class="muted">${esc(c.description || "No description provided.")}</p>
        <form class="form" id="inquiryForm">
          <input name="email" type="email" required placeholder="Your email" aria-label="Your email" />
          <textarea name="msg" rows="2" aria-label="Message">Hi, is this ${esc(c.year)} ${esc(c.make)} ${esc(c.model)} still available?</textarea>
          <div class="detail-actions">
            <button class="btn btn-primary" type="submit">Contact seller</button>
            <button class="btn btn-ghost" type="button" data-fav="${esc(c.id)}">${saved.has(c.id) ? "♥ Saved" : "♡ Save"}</button>
            ${c.mine ? `<button class="btn btn-ghost" type="button" data-remove="${esc(c.id)}">Remove listing</button>` : ""}
          </div>
        </form>
      </div>
    </div>`;
  $("#inquiryForm").addEventListener("submit", (e) => {
    e.preventDefault();
    $("#carDialog").close();
    toast("Message sent! The seller will reply by email.");
  });
  $("#carDialog").showModal();
}

// ---------- Events ----------
function toggleSaved(id) {
  saved.has(id) ? saved.delete(id) : saved.add(id);
  save(SAVED_KEY, [...saved]);
  render();
}

$("#grid").addEventListener("click", (e) => {
  const fav = e.target.closest("[data-fav]");
  if (fav) { e.stopPropagation(); toggleSaved(fav.dataset.fav); return; }
  const card = e.target.closest(".car");
  if (card) openDetail(card.dataset.id);
});
$("#grid").addEventListener("keydown", (e) => {
  const card = e.target.closest(".car");
  if (card && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openDetail(card.dataset.id); }
});

$("#carDialog").addEventListener("click", (e) => {
  const dlg = $("#carDialog");
  if (e.target === dlg || e.target.closest("[data-close]")) return dlg.close();
  const fav = e.target.closest("[data-fav]");
  if (fav) { toggleSaved(fav.dataset.fav); fav.textContent = saved.has(fav.dataset.fav) ? "♥ Saved" : "♡ Save"; }
  const rm = e.target.closest("[data-remove]");
  if (rm && rm.dataset.armed !== "1") {
    rm.dataset.armed = "1";
    rm.textContent = "Click again to remove";
    return;
  }
  if (rm) {
    userCars = userCars.filter((c) => c.id !== rm.dataset.remove);
    save(STORE_KEY, userCars);
    dlg.close();
    populateMakes();
    render();
    toast("Listing removed.");
  }
});

["#fSearch", "#fMake", "#fBody", "#fMaxPrice", "#fMinYear", "#fSort"].forEach((s) =>
  $(s).addEventListener("input", render)
);
$("#fReset").addEventListener("click", () => {
  $("#filters").reset();
  showSavedOnly = false;
  render();
});
$("#savedBtn").addEventListener("click", () => {
  showSavedOnly = !showSavedOnly;
  render();
  document.getElementById("inventory").scrollIntoView();
});

// Shrink uploaded photos so they fit in localStorage.
function readPhoto(file) {
  return new Promise((resolve) => {
    if (!file || !file.size) return resolve(null);
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, 900 / img.width);
        const canvas = document.createElement("canvas");
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", 0.8));
      };
      img.onerror = () => resolve(null);
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

$("#sellForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const form = e.target;
  const d = Object.fromEntries(new FormData(form));
  const car = {
    id: "u" + Date.now(),
    mine: true,
    make: d.make.trim(),
    model: d.model.trim(),
    year: Number(d.year),
    price: Number(d.price),
    mileage: Number(d.mileage),
    body: d.body,
    transmission: d.transmission,
    fuel: d.fuel,
    color: d.color.trim(),
    location: d.location.trim(),
    description: d.description.trim(),
    seller: d.seller.trim(),
    contact: d.contact.trim(),
    photo: await readPhoto(form.photo.files[0]),
  };
  userCars.unshift(car);
  if (!save(STORE_KEY, userCars)) {
    car.photo = null;
    save(STORE_KEY, userCars);
    toast("Listing published (photo too large to store).");
  } else {
    toast("Your listing is live!");
  }
  form.reset();
  $("#filters").reset();
  showSavedOnly = false;
  populateMakes();
  render();
  document.getElementById("inventory").scrollIntoView();
});

$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  e.target.reset();
  toast("Thanks! We'll get back to you within one business day.");
});

// ---------- Init ----------
$("#year").textContent = new Date().getFullYear();
populateMakes();
render();
