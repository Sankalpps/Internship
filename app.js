const equipmentCatalog = [
  {
    id: "tractor-pro",
    name: "FieldMaster Tractor",
    category: "Tractor",
    pricePerDay: 2400,
    available: 6,
    description: "75 HP tractor with multi-gear transmission and trailer support.",
  },
  {
    id: "harvester-max",
    name: "HarvestPro Combine",
    category: "Harvester",
    pricePerDay: 5200,
    available: 3,
    description: "High-capacity combine harvester for wheat and rice crops.",
  },
  {
    id: "plough-x2",
    name: "DeepTill Plough",
    category: "Plough",
    pricePerDay: 1200,
    available: 10,
    description: "Heavy-duty plough for deep soil preparation.",
  },
  {
    id: "seeder-smart",
    name: "SeedSmart Drill",
    category: "Seeder",
    pricePerDay: 1600,
    available: 8,
    description: "Precision seed drill with adjustable spacing.",
  },
  {
    id: "irrigation-pump",
    name: "AquaFlow Pump",
    category: "Irrigation",
    pricePerDay: 900,
    available: 14,
    description: "Portable irrigation pump with fuel-efficient motor.",
  },
  {
    id: "sprayer-air",
    name: "MistGuard Sprayer",
    category: "Protection",
    pricePerDay: 1100,
    available: 9,
    description: "Backpack sprayer with adjustable misting control.",
  },
];

const state = {
  bookings: [
    {
      id: "AG-1042",
      equipment: "FieldMaster Tractor",
      start: "2026-02-10",
      end: "2026-02-12",
      quantity: 2,
      village: "Santoshi Nagar",
      status: "Confirmed",
      total: 14400,
    },
  ],
};

const translations = {
  en: {
    eyebrow: "Farm Equipment Rental",
    languageLabel: "Language",
    heroTitle: "AgriRent: Affordable tools for modern farming",
    heroSubtitle:
      "Rent tractors, harvesters, and essential equipment on demand. Reduce capital costs, increase productivity, and keep your farm flexible.",
    browseBtn: "Browse Equipment",
    viewBookingsBtn: "View Bookings",
    catalogTitle: "Equipment Catalog",
    catalogSubtitle: "Choose what you need and book in minutes.",
    searchLabel: "Search",
    searchPlaceholder: "Tractor, harvester...",
    sortLabel: "Sort by",
    sortName: "Name",
    sortPrice: "Price / day",
    sortAvailability: "Availability",
    bookingTitle: "Book a Rental",
    bookingSubtitle: "Select equipment, dates, and quantity. Pricing updates automatically.",
    equipmentLabel: "Equipment",
    startDateLabel: "Start date",
    endDateLabel: "End date",
    quantityLabel: "Quantity",
    deliveryLabel: "Delivery village",
    deliveryPlaceholder: "e.g., Lakshmi Nagar",
    estimatedTotal: "Estimated total",
    priceMetaDefault: "Select dates to calculate",
    confirmBooking: "Confirm Booking",
    howItWorksTitle: "How it works",
    step1: "Select equipment and dates.",
    step2: "We verify availability instantly.",
    step3: "Pay on delivery or digitally.",
    step4: "Equipment arrives ready to use.",
    helpTitle: "Need help?",
    helpSubtitle: "Call +91 90000 00000 for assisted bookings.",
    insightsTitle: "ML Insights (Basic)",
    insightsSubtitle: "Simple predictions based on recent rental data.",
    demandLabel: "Demand prediction",
    demandMetaDefault: "Select equipment",
    forecastLabel: "Price forecast (next 7 days)",
    forecastMetaDefault: "Based on recent rentals",
    riskLabel: "Availability risk",
    recommendLabel: "Recommended add-ons",
    bookingsTitle: "Recent Bookings",
    bookingsSubtitle: "Track your reservations and equipment allocation.",
    tableRef: "Reference",
    tableEquipment: "Equipment",
    tableDates: "Dates",
    tableQuantity: "Quantity",
    tableVillage: "Village",
    tableStatus: "Status",
    tableTotal: "Total",
    footer: "AgriRent © 2026. Empowering sustainable agriculture.",
  },
  hi: {
    eyebrow: "कृषि उपकरण किराया",
    languageLabel: "भाषा",
    heroTitle: "AgriRent: आधुनिक खेती के लिए किफ़ायती उपकरण",
    heroSubtitle:
      "ट्रैक्टर, हार्वेस्टर और आवश्यक उपकरण ज़रूरत के अनुसार किराए पर लें। निवेश लागत घटाएं और उत्पादकता बढ़ाएं।",
    browseBtn: "उपकरण देखें",
    viewBookingsBtn: "बुकिंग देखें",
    catalogTitle: "उपकरण सूची",
    catalogSubtitle: "ज़रूरत के उपकरण चुनें और तुरंत बुक करें।",
    searchLabel: "खोजें",
    searchPlaceholder: "ट्रैक्टर, हार्वेस्टर...",
    sortLabel: "क्रमबद्ध",
    sortName: "नाम",
    sortPrice: "प्रति दिन कीमत",
    sortAvailability: "उपलब्धता",
    bookingTitle: "किराया बुक करें",
    bookingSubtitle: "उपकरण, तारीखें और मात्रा चुनें। कीमत स्वतः अपडेट होगी।",
    equipmentLabel: "उपकरण",
    startDateLabel: "प्रारंभ तिथि",
    endDateLabel: "समाप्ति तिथि",
    quantityLabel: "मात्रा",
    deliveryLabel: "डिलीवरी गांव",
    deliveryPlaceholder: "जैसे, लक्ष्मी नगर",
    estimatedTotal: "अनुमानित कुल",
    priceMetaDefault: "कीमत जानने के लिए तारीखें चुनें",
    confirmBooking: "बुकिंग पुष्टि करें",
    howItWorksTitle: "यह कैसे काम करता है",
    step1: "उपकरण और तारीखें चुनें।",
    step2: "हम तुरंत उपलब्धता जांचते हैं।",
    step3: "डिलीवरी पर या डिजिटल भुगतान करें।",
    step4: "उपकरण उपयोग के लिए तैयार आता है।",
    helpTitle: "मदद चाहिए?",
    helpSubtitle: "सहायता के लिए +91 90000 00000 पर कॉल करें।",
    insightsTitle: "एमएल इनसाइट्स (बेसिक)",
    insightsSubtitle: "हाल की किराये की जानकारी पर आधारित सरल अनुमान।",
    demandLabel: "मांग का अनुमान",
    demandMetaDefault: "उपकरण चुनें",
    forecastLabel: "कीमत अनुमान (अगले 7 दिन)",
    forecastMetaDefault: "हाल के किराए पर आधारित",
    riskLabel: "उपलब्धता जोखिम",
    recommendLabel: "अनुशंसित उपकरण",
    bookingsTitle: "हाल की बुकिंग",
    bookingsSubtitle: "अपनी बुकिंग और आवंटन ट्रैक करें।",
    tableRef: "संदर्भ",
    tableEquipment: "उपकरण",
    tableDates: "तिथियां",
    tableQuantity: "मात्रा",
    tableVillage: "गांव",
    tableStatus: "स्थिति",
    tableTotal: "कुल",
    footer: "AgriRent © 2026. टिकाऊ कृषि को सशक्त बनाना।",
  },
};

const demandHistory = {
  "tractor-pro": [
    { date: "2025-10-01", rentals: 6, price: 2300 },
    { date: "2025-11-01", rentals: 7, price: 2350 },
    { date: "2025-12-01", rentals: 8, price: 2400 },
    { date: "2026-01-01", rentals: 9, price: 2450 },
    { date: "2026-02-01", rentals: 10, price: 2500 },
  ],
  "harvester-max": [
    { date: "2025-10-01", rentals: 4, price: 5000 },
    { date: "2025-11-01", rentals: 5, price: 5100 },
    { date: "2025-12-01", rentals: 6, price: 5200 },
    { date: "2026-01-01", rentals: 5, price: 5150 },
    { date: "2026-02-01", rentals: 6, price: 5250 },
  ],
  "plough-x2": [
    { date: "2025-10-01", rentals: 5, price: 1100 },
    { date: "2025-11-01", rentals: 6, price: 1150 },
    { date: "2025-12-01", rentals: 6, price: 1200 },
    { date: "2026-01-01", rentals: 5, price: 1180 },
    { date: "2026-02-01", rentals: 6, price: 1220 },
  ],
  "seeder-smart": [
    { date: "2025-10-01", rentals: 3, price: 1500 },
    { date: "2025-11-01", rentals: 4, price: 1550 },
    { date: "2025-12-01", rentals: 5, price: 1600 },
    { date: "2026-01-01", rentals: 6, price: 1650 },
    { date: "2026-02-01", rentals: 6, price: 1680 },
  ],
  "irrigation-pump": [
    { date: "2025-10-01", rentals: 6, price: 850 },
    { date: "2025-11-01", rentals: 7, price: 880 },
    { date: "2025-12-01", rentals: 8, price: 900 },
    { date: "2026-01-01", rentals: 9, price: 920 },
    { date: "2026-02-01", rentals: 9, price: 940 },
  ],
  "sprayer-air": [
    { date: "2025-10-01", rentals: 4, price: 1000 },
    { date: "2025-11-01", rentals: 4, price: 1050 },
    { date: "2025-12-01", rentals: 5, price: 1100 },
    { date: "2026-01-01", rentals: 6, price: 1120 },
    { date: "2026-02-01", rentals: 6, price: 1150 },
  ],
};

const catalogGrid = document.getElementById("catalogGrid");
const equipmentSelect = document.getElementById("equipmentSelect");
const bookingForm = document.getElementById("bookingForm");
const bookingTable = document.getElementById("bookingTable");
const priceOutput = document.getElementById("priceOutput");
const priceMeta = document.getElementById("priceMeta");
const searchInput = document.getElementById("searchInput");
const sortSelect = document.getElementById("sortSelect");
const languageSelect = document.getElementById("languageSelect");
const demandOutput = document.getElementById("demandOutput");
const demandMeta = document.getElementById("demandMeta");
const forecastOutput = document.getElementById("forecastOutput");
const forecastMeta = document.getElementById("forecastMeta");
const riskOutput = document.getElementById("riskOutput");
const riskMeta = document.getElementById("riskMeta");
const recommendList = document.getElementById("recommendList");

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

const formatDateRange = (start, end) => {
  const startDate = new Date(start);
  const endDate = new Date(end);
  return `${startDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  })} - ${endDate.toLocaleDateString("en-IN", { day: "numeric", month: "short" })}`;
};

const applyTranslations = (lang) => {
  const dictionary = translations[lang] || translations.en;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.getAttribute("data-i18n");
    if (dictionary[key]) {
      node.textContent = dictionary[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((node) => {
    const key = node.getAttribute("data-i18n-placeholder");
    if (dictionary[key]) {
      node.setAttribute("placeholder", dictionary[key]);
    }
  });
};

const renderCatalog = (items) => {
  catalogGrid.innerHTML = "";

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card equipment-card";
    card.innerHTML = `
      <span class="badge">${item.category}</span>
      <h3>${item.name}</h3>
      <p class="muted">${item.description}</p>
      <p class="price">${formatCurrency(item.pricePerDay)} / day</p>
      <p class="muted">Available: <strong>${item.available}</strong></p>
    `;
    catalogGrid.appendChild(card);
  });
};

const renderEquipmentOptions = () => {
  equipmentSelect.innerHTML = "";
  equipmentCatalog.forEach((item) => {
    const option = document.createElement("option");
    option.value = item.id;
    option.textContent = `${item.name} (${formatCurrency(item.pricePerDay)}/day)`;
    equipmentSelect.appendChild(option);
  });
};

const renderBookings = () => {
  bookingTable.innerHTML = "";
  state.bookings.forEach((booking) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${booking.id}</td>
      <td>${booking.equipment}</td>
      <td>${formatDateRange(booking.start, booking.end)}</td>
      <td>${booking.quantity}</td>
      <td>${booking.village}</td>
      <td>
        <span class="status ${booking.status === "Confirmed" ? "confirmed" : "pending"}">
          ${booking.status}
        </span>
      </td>
      <td>${formatCurrency(booking.total)}</td>
    `;
    bookingTable.appendChild(row);
  });
};

const getSelectedEquipment = () =>
  equipmentCatalog.find((item) => item.id === equipmentSelect.value);

const calculateDays = (start, end) => {
  if (!start || !end) return 0;
  const startDate = new Date(start);
  const endDate = new Date(end);
  const diffTime = endDate - startDate;
  const days = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
  return days > 0 ? days : 0;
};

const linearRegression = (values) => {
  if (!values || values.length < 2) {
    const last = values && values.length ? values[values.length - 1] : 0;
    return { slope: 0, intercept: last };
  }

  const n = values.length;
  const sumX = values.reduce((acc, val, index) => acc + index, 0);
  const sumY = values.reduce((acc, val) => acc + val, 0);
  const sumXY = values.reduce((acc, val, index) => acc + index * val, 0);
  const sumXX = values.reduce((acc, _, index) => acc + index * index, 0);

  const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX || 1);
  const intercept = (sumY - slope * sumX) / n;
  return { slope, intercept };
};

const getDemandStats = (equipmentId) => {
  const history = demandHistory[equipmentId] || [];
  const avg = history.reduce((acc, item) => acc + item.rentals, 0) / (history.length || 1);
  let level = "Low";
  if (avg >= 7) level = "High";
  else if (avg >= 4) level = "Medium";
  return { avg: Math.round(avg * 10) / 10, level };
};

const getPriceForecast = (equipmentId) => {
  const history = demandHistory[equipmentId] || [];
  const prices = history.map((item) => item.price);
  const { slope, intercept } = linearRegression(prices);
  const lastIndex = prices.length - 1;
  const predictions = Array.from({ length: 7 }, (_, idx) => {
    const value = slope * (lastIndex + idx + 1) + intercept;
    return Math.max(0, Math.round(value));
  });

  if (!predictions.length) return 0;
  const average = predictions.reduce((acc, val) => acc + val, 0) / predictions.length;
  return Math.round(average);
};

const getRecommendations = (selectedId) => {
  const scored = equipmentCatalog
    .filter((item) => item.id !== selectedId)
    .map((item) => {
      const stats = getDemandStats(item.id);
      return { ...item, score: stats.avg, level: stats.level };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  return scored;
};

const updateInsights = () => {
  const equipment = getSelectedEquipment();
  const qty = Number(document.getElementById("quantity").value || 0);

  if (!equipment) {
    demandOutput.textContent = "--";
    demandMeta.textContent = "Select equipment";
    forecastOutput.textContent = "--";
    forecastMeta.textContent = "Based on recent rentals";
    riskOutput.textContent = "--";
    riskMeta.textContent = "--";
    recommendList.innerHTML = "";
    return;
  }

  const demandStats = getDemandStats(equipment.id);
  demandOutput.textContent = `${demandStats.level}`;
  demandMeta.textContent = `Avg rentals: ${demandStats.avg} / month`;

  const forecast = getPriceForecast(equipment.id);
  forecastOutput.textContent = formatCurrency(forecast);
  forecastMeta.textContent = "Avg predicted per day";

  let riskLevel = "Low";
  if (qty > equipment.available) riskLevel = "High";
  else if (qty > equipment.available * 0.7) riskLevel = "Medium";
  riskOutput.textContent = riskLevel;
  riskMeta.textContent = `Available: ${equipment.available} units`;

  const recommendations = getRecommendations(equipment.id);
  recommendList.innerHTML = "";
  recommendations.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.name} · ${item.level} demand`;
    recommendList.appendChild(li);
  });
};

const updatePrice = () => {
  const equipment = getSelectedEquipment();
  const start = document.getElementById("startDate").value;
  const end = document.getElementById("endDate").value;
  const qty = Number(document.getElementById("quantity").value || 0);
  const days = calculateDays(start, end);

  if (!equipment || days === 0 || qty <= 0) {
    priceOutput.textContent = "₹0";
    priceMeta.textContent = "Select dates to calculate";
    return;
  }

  const total = days * qty * equipment.pricePerDay;
  priceOutput.textContent = formatCurrency(total);
  priceMeta.textContent = `${days} day${days > 1 ? "s" : ""} · ${qty} unit${qty > 1 ? "s" : ""}`;
  updateInsights();
};

const addBooking = (event) => {
  event.preventDefault();
  const equipment = getSelectedEquipment();
  const start = document.getElementById("startDate").value;
  const end = document.getElementById("endDate").value;
  const qty = Number(document.getElementById("quantity").value || 0);
  const village = document.getElementById("delivery").value.trim();

  const days = calculateDays(start, end);
  if (!equipment || days === 0 || qty <= 0 || !village) {
    return;
  }

  const total = days * qty * equipment.pricePerDay;
  const booking = {
    id: `AG-${Math.floor(1000 + Math.random() * 9000)}`,
    equipment: equipment.name,
    start,
    end,
    quantity: qty,
    village,
    status: "Pending",
    total,
  };

  state.bookings.unshift(booking);
  renderBookings();
  bookingForm.reset();
  document.getElementById("quantity").value = "1";
  updatePrice();
  updateInsights();
};

const applyFilters = () => {
  const query = searchInput.value.toLowerCase();
  let filtered = equipmentCatalog.filter(
    (item) =>
      item.name.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query)
  );

  const sortBy = sortSelect.value;
  if (sortBy === "price") {
    filtered = filtered.sort((a, b) => a.pricePerDay - b.pricePerDay);
  } else if (sortBy === "availability") {
    filtered = filtered.sort((a, b) => b.available - a.available);
  } else {
    filtered = filtered.sort((a, b) => a.name.localeCompare(b.name));
  }

  renderCatalog(filtered);
};

const scrollToSection = (id) => {
  const section = document.getElementById(id);
  if (section) {
    section.scrollIntoView({ behavior: "smooth" });
  }
};

renderCatalog(equipmentCatalog);
renderEquipmentOptions();
renderBookings();
updatePrice();
updateInsights();
applyTranslations("en");

bookingForm.addEventListener("submit", addBooking);
["startDate", "endDate", "quantity", "equipmentSelect"].forEach((id) => {
  document.getElementById(id).addEventListener("input", () => {
    updatePrice();
    updateInsights();
  });
});
searchInput.addEventListener("input", applyFilters);
sortSelect.addEventListener("change", applyFilters);
languageSelect.addEventListener("change", (event) => {
  applyTranslations(event.target.value);
});

document.getElementById("browseBtn").addEventListener("click", () => {
  scrollToSection("catalog");
});

document.getElementById("viewBookingsBtn").addEventListener("click", () => {
  scrollToSection("bookings");
});
