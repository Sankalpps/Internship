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
    insightsTitle: "AI/ML Insights",
    insightsSubtitle: "Linear regression and kNN trained on sample rental data.",
    demandLabel: "Demand prediction",
    demandMetaDefault: "Select equipment to run the model",
    forecastLabel: "Price forecast (next 7 days)",
    forecastMetaDefault: "Model forecast from recent rentals",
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
    insightsTitle: "एआई/एमएल इनसाइट्स",
    insightsSubtitle: "सैंपल डेटा पर प्रशिक्षित लीनियर रिग्रेशन और केएनएन।",
    demandLabel: "मांग का अनुमान",
    demandMetaDefault: "मॉडल चलाने के लिए उपकरण चुनें",
    forecastLabel: "कीमत अनुमान (अगले 7 दिन)",
    forecastMetaDefault: "हाल के किराए से मॉडल अनुमान",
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

const rentalDataset = [
  { equipmentId: "tractor-pro", monthIndex: 1, seasonIndex: 10, rentals: 6, price: 2300, availability: 6 },
  { equipmentId: "tractor-pro", monthIndex: 2, seasonIndex: 11, rentals: 7, price: 2350, availability: 6 },
  { equipmentId: "tractor-pro", monthIndex: 3, seasonIndex: 12, rentals: 8, price: 2400, availability: 6 },
  { equipmentId: "tractor-pro", monthIndex: 4, seasonIndex: 1, rentals: 9, price: 2450, availability: 6 },
  { equipmentId: "tractor-pro", monthIndex: 5, seasonIndex: 2, rentals: 10, price: 2500, availability: 6 },
  { equipmentId: "tractor-pro", monthIndex: 6, seasonIndex: 3, rentals: 9, price: 2480, availability: 6 },
  { equipmentId: "harvester-max", monthIndex: 1, seasonIndex: 10, rentals: 4, price: 5000, availability: 3 },
  { equipmentId: "harvester-max", monthIndex: 2, seasonIndex: 11, rentals: 5, price: 5100, availability: 3 },
  { equipmentId: "harvester-max", monthIndex: 3, seasonIndex: 12, rentals: 6, price: 5200, availability: 3 },
  { equipmentId: "harvester-max", monthIndex: 4, seasonIndex: 1, rentals: 5, price: 5150, availability: 3 },
  { equipmentId: "harvester-max", monthIndex: 5, seasonIndex: 2, rentals: 6, price: 5250, availability: 3 },
  { equipmentId: "harvester-max", monthIndex: 6, seasonIndex: 3, rentals: 6, price: 5280, availability: 3 },
  { equipmentId: "plough-x2", monthIndex: 1, seasonIndex: 10, rentals: 5, price: 1100, availability: 10 },
  { equipmentId: "plough-x2", monthIndex: 2, seasonIndex: 11, rentals: 6, price: 1150, availability: 10 },
  { equipmentId: "plough-x2", monthIndex: 3, seasonIndex: 12, rentals: 6, price: 1200, availability: 10 },
  { equipmentId: "plough-x2", monthIndex: 4, seasonIndex: 1, rentals: 5, price: 1180, availability: 10 },
  { equipmentId: "plough-x2", monthIndex: 5, seasonIndex: 2, rentals: 6, price: 1220, availability: 10 },
  { equipmentId: "plough-x2", monthIndex: 6, seasonIndex: 3, rentals: 7, price: 1240, availability: 10 },
  { equipmentId: "seeder-smart", monthIndex: 1, seasonIndex: 10, rentals: 3, price: 1500, availability: 8 },
  { equipmentId: "seeder-smart", monthIndex: 2, seasonIndex: 11, rentals: 4, price: 1550, availability: 8 },
  { equipmentId: "seeder-smart", monthIndex: 3, seasonIndex: 12, rentals: 5, price: 1600, availability: 8 },
  { equipmentId: "seeder-smart", monthIndex: 4, seasonIndex: 1, rentals: 6, price: 1650, availability: 8 },
  { equipmentId: "seeder-smart", monthIndex: 5, seasonIndex: 2, rentals: 6, price: 1680, availability: 8 },
  { equipmentId: "seeder-smart", monthIndex: 6, seasonIndex: 3, rentals: 7, price: 1700, availability: 8 },
  { equipmentId: "irrigation-pump", monthIndex: 1, seasonIndex: 10, rentals: 6, price: 850, availability: 14 },
  { equipmentId: "irrigation-pump", monthIndex: 2, seasonIndex: 11, rentals: 7, price: 880, availability: 14 },
  { equipmentId: "irrigation-pump", monthIndex: 3, seasonIndex: 12, rentals: 8, price: 900, availability: 14 },
  { equipmentId: "irrigation-pump", monthIndex: 4, seasonIndex: 1, rentals: 9, price: 920, availability: 14 },
  { equipmentId: "irrigation-pump", monthIndex: 5, seasonIndex: 2, rentals: 9, price: 940, availability: 14 },
  { equipmentId: "irrigation-pump", monthIndex: 6, seasonIndex: 3, rentals: 10, price: 960, availability: 14 },
  { equipmentId: "sprayer-air", monthIndex: 1, seasonIndex: 10, rentals: 4, price: 1000, availability: 9 },
  { equipmentId: "sprayer-air", monthIndex: 2, seasonIndex: 11, rentals: 4, price: 1050, availability: 9 },
  { equipmentId: "sprayer-air", monthIndex: 3, seasonIndex: 12, rentals: 5, price: 1100, availability: 9 },
  { equipmentId: "sprayer-air", monthIndex: 4, seasonIndex: 1, rentals: 6, price: 1120, availability: 9 },
  { equipmentId: "sprayer-air", monthIndex: 5, seasonIndex: 2, rentals: 6, price: 1150, availability: 9 },
  { equipmentId: "sprayer-air", monthIndex: 6, seasonIndex: 3, rentals: 7, price: 1180, availability: 9 },
];

const modelStore = {
  demand: {},
  price: {},
};

const modelMetrics = {
  demand: {},
  price: {},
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

const getTranslation = (key) => {
  const lang = languageSelect?.value || "en";
  return translations[lang]?.[key] || translations.en[key] || "";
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

const average = (values) =>
  values.length ? values.reduce((acc, val) => acc + val, 0) / values.length : 0;

const normalizeFeatures = (features) => {
  const columns = features[0]?.length || 0;
  const means = Array(columns).fill(0);
  const stds = Array(columns).fill(0);

  features.forEach((row) => {
    row.forEach((value, index) => {
      means[index] += value;
    });
  });

  means.forEach((_, index) => {
    means[index] /= features.length || 1;
  });

  features.forEach((row) => {
    row.forEach((value, index) => {
      const diff = value - means[index];
      stds[index] += diff * diff;
    });
  });

  stds.forEach((_, index) => {
    stds[index] = Math.sqrt(stds[index] / (features.length || 1)) || 1;
  });

  const normalized = features.map((row) =>
    row.map((value, index) => (value - means[index]) / stds[index])
  );

  return { normalized, means, stds };
};

const trainLinearModel = (features, labels, options = {}) => {
  const { learningRate = 0.08, iterations = 450 } = options;
  const { normalized, means, stds } = normalizeFeatures(features);
  const withBias = normalized.map((row) => [1, ...row]);
  let weights = Array(withBias[0]?.length || 0).fill(0);

  for (let step = 0; step < iterations; step += 1) {
    const gradients = Array(weights.length).fill(0);
    withBias.forEach((row, rowIndex) => {
      const prediction = row.reduce((acc, value, idx) => acc + value * weights[idx], 0);
      const error = prediction - labels[rowIndex];
      row.forEach((value, idx) => {
        gradients[idx] += error * value;
      });
    });

    weights = weights.map(
      (value, idx) => value - (learningRate / (labels.length || 1)) * gradients[idx]
    );
  }

  return { weights, means, stds };
};

const predictWithModel = (features, model) => {
  const normalized = features.map(
    (value, index) => (value - model.means[index]) / (model.stds[index] || 1)
  );
  const withBias = [1, ...normalized];
  return withBias.reduce((acc, value, idx) => acc + value * model.weights[idx], 0);
};

const evaluateMse = (features, labels, model) => {
  if (!labels.length) return 0;
  const errors = labels.map((label, index) => {
    const prediction = predictWithModel(features[index], model);
    const diff = prediction - label;
    return diff * diff;
  });
  return average(errors);
};

const getRecordsByEquipment = (equipmentId) =>
  rentalDataset.filter((record) => record.equipmentId === equipmentId);

const getLatestRecord = (equipmentId) => {
  const records = getRecordsByEquipment(equipmentId);
  return records[records.length - 1];
};

const trainModels = () => {
  equipmentCatalog.forEach((item) => {
    const records = getRecordsByEquipment(item.id);
    if (records.length < 2) return;

    const demandFeatures = records.map((record) => [
      record.monthIndex,
      record.seasonIndex,
      record.price,
      record.availability,
    ]);
    const demandLabels = records.map((record) => record.rentals);
    const demandModel = trainLinearModel(demandFeatures, demandLabels);
    modelStore.demand[item.id] = demandModel;
    modelMetrics.demand[item.id] = evaluateMse(demandFeatures, demandLabels, demandModel);

    const priceFeatures = records.map((record) => [
      record.monthIndex,
      record.seasonIndex,
      record.rentals,
      record.availability,
    ]);
    const priceLabels = records.map((record) => record.price);
    const priceModel = trainLinearModel(priceFeatures, priceLabels);
    modelStore.price[item.id] = priceModel;
    modelMetrics.price[item.id] = evaluateMse(priceFeatures, priceLabels, priceModel);
  });
};

const getAverageRentals = (equipmentId) => {
  const records = getRecordsByEquipment(equipmentId);
  return average(records.map((record) => record.rentals));
};

const predictDemand = (equipmentId) => {
  const model = modelStore.demand[equipmentId];
  const record = getLatestRecord(equipmentId);
  const equipment = equipmentCatalog.find((item) => item.id === equipmentId);
  if (!model || !record || !equipment) return 0;

  const nextMonth = record.monthIndex + 1;
  const nextSeason = record.seasonIndex === 12 ? 1 : record.seasonIndex + 1;
  const features = [nextMonth, nextSeason, equipment.pricePerDay, equipment.available];
  return Math.max(0, predictWithModel(features, model));
};

const predictPrice = (equipmentId, expectedRentals) => {
  const model = modelStore.price[equipmentId];
  const record = getLatestRecord(equipmentId);
  const equipment = equipmentCatalog.find((item) => item.id === equipmentId);
  if (!model || !record || !equipment) return equipment?.pricePerDay || 0;

  const nextMonth = record.monthIndex + 1;
  const nextSeason = record.seasonIndex === 12 ? 1 : record.seasonIndex + 1;
  const features = [nextMonth, nextSeason, expectedRentals, equipment.available];
  return Math.max(0, predictWithModel(features, model));
};

const getDemandStats = (equipmentId) => {
  const avg = getAverageRentals(equipmentId);
  const predicted = predictDemand(equipmentId);
  let level = "Low";
  if (predicted >= 7) level = "High";
  else if (predicted >= 4) level = "Medium";

  return {
    avg: Math.round(avg * 10) / 10,
    predicted: Math.round(predicted * 10) / 10,
    level,
    mse: modelMetrics.demand[equipmentId] ?? 0,
  };
};

const getPriceForecast = (equipmentId) => {
  const expectedRentals = predictDemand(equipmentId);
  const predictedPrice = predictPrice(equipmentId, expectedRentals);
  return Math.round(predictedPrice);
};

const getRecommendations = (selectedId) => {
  const baseItem = equipmentCatalog.find((item) => item.id === selectedId);
  if (!baseItem) return [];
  const baseDemand = getAverageRentals(selectedId);
  const baseVector = [baseItem.pricePerDay, baseItem.available, baseDemand];

  const scored = equipmentCatalog
    .filter((item) => item.id !== selectedId)
    .map((item) => {
      const demand = getAverageRentals(item.id);
      const vector = [item.pricePerDay, item.available, demand];
      const distance = Math.sqrt(
        vector.reduce((acc, value, idx) => acc + (value - baseVector[idx]) ** 2, 0)
      );
      const score = demand / (distance + 1);
      const level = getDemandStats(item.id).level;
      return { ...item, score, level };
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
    demandMeta.textContent = getTranslation("demandMetaDefault") || "Select equipment";
    forecastOutput.textContent = "--";
    forecastMeta.textContent =
      getTranslation("forecastMetaDefault") || "Based on recent rentals";
    riskOutput.textContent = "--";
    riskMeta.textContent = "--";
    recommendList.innerHTML = "";
    return;
  }

  const demandStats = getDemandStats(equipment.id);
  demandOutput.textContent = `${demandStats.level}`;
  demandMeta.textContent = `Predicted: ${demandStats.predicted} / month · MSE ${
    Math.round(demandStats.mse * 10) / 10
  }`;

  const forecast = getPriceForecast(equipment.id);
  forecastOutput.textContent = formatCurrency(forecast);
  const priceMse = modelMetrics.price[equipment.id] ?? 0;
  forecastMeta.textContent = `Model MSE: ${Math.round(priceMse)}`;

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

trainModels();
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
