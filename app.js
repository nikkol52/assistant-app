// ===== Категории (19 групп из вашего списка) =====
const CATEGORIES = {
  "Продукты питания": ["Хлеб и выпечка","Молочные продукты","Мясо и птица","Рыба и морепродукты","Овощи и фрукты","Бакалея","Консервы","Снеки и чипсы","Кондитерские изделия","Замороженные продукты","Полуфабрикаты","Соусы, специи, приправы","Детское питание","Диетическое питание"],
  "Напитки": ["Вода","Соки и нектары","Газированные напитки","Чай","Кофе","Энергетики","Пиво","Вино","Крепкий алкоголь","Безалкогольные коктейли"],
  "Бытовая химия и уборка": ["Стиральные порошки и гели","Средства для посуды","Чистящие средства","Средства для ванной и туалета","Освежители воздуха","Салфетки, губки, тряпки","Мусорные пакеты","Перчатки хозяйственные"],
  "Гигиена и красота": ["Шампуни и кондиционеры","Гели для душа","Мыло","Зубные пасты и щётки","Дезодоранты","Бритвенные принадлежности","Прокладки и тампоны","Косметика","Парфюмерия","Уход за кожей","Уход за волосами","Маникюр и педикюр"],
  "Здоровье и аптека": ["Витамины и БАДы","Обезболивающие","Противопростудные средства","Перевязочные материалы","Медицинские приборы","Ортопедические изделия","Контактные линзы и растворы"],
  "Товары для дома": ["Посуда","Кухонные принадлежности","Столовые приборы","Текстиль","Шторы и ковры","Декор","Организация хранения","Вешалки и сушилки","Бытовые мелочи"],
  "Электроника и техника": ["Смартфоны и аксессуары","Ноутбуки и ПК","Телевизоры и мониторы","Аудиотехника","Наушники","Бытовая техника","Кухонная техника","Климатическая техника","Зарядные устройства и кабели","Батарейки и аккумуляторы"],
  "Одежда и обувь": ["Верхняя одежда","Футболки, рубашки","Брюки, джинсы","Платья, юбки","Домашняя одежда","Нижнее бельё","Носки, колготки","Обувь","Головные уборы","Аксессуары"],
  "Детские товары": ["Подгузники","Детская одежда","Детская обувь","Игрушки","Развивающие игры","Детское питание","Коляски и автокресла","Товары для школы","Товары для новорождённых"],
  "Товары для животных": ["Корм","Лакомства","Наполнители","Миски и поилки","Игрушки","Ошейники и поводки","Средства ухода","Аквариумистика"],
  "Автотовары": ["Моторные масла","Автохимия","Аксессуары в салон","Щётки и дворники","Лампы","Автоэлектроника","Инструменты для авто","Шины и диски"],
  "Строительство и ремонт": ["Стройматериалы","Сухие смеси","Краски и лаки","Крепёж","Сантехника","Электрика","Освещение","Двери и окна","Напольные покрытия","Обои","Инструменты"],
  "Сад и огород": ["Семена","Грунты и удобрения","Садовый инвентарь","Горшки и кашпо","Средства защиты растений","Поливочные системы","Товары для дачи"],
  "Спорт и отдых": ["Спортивная одежда","Спортивная обувь","Тренажёры","Мячи","Велосипеды и аксессуары","Рыбалка","Туризм и кемпинг","Плавание","Зимний спорт"],
  "Канцелярия и книги": ["Бумага","Ручки и карандаши","Тетради и блокноты","Папки и файлы","Офисные принадлежности","Книги","Учебники","Художественные товары"],
  "Мебель и интерьер": ["Корпусная мебель","Мягкая мебель","Столы и стулья","Кровати и матрасы","Мебель для хранения","Освещение интерьера","Зеркала"],
  "Ювелирные изделия и аксессуары": ["Украшения","Бижутерия","Часы","Ремни и кошельки","Очки","Зонты"],
  "Сезонные товары": ["Новогодние товары","Праздничный декор","Товары для пикника","Летние товары","Зимние товары"],
  "Разное / без категории": ["Подарочные сертификаты","Упаковка","Одноразовая посуда","Хозяйственные мелочи","Прочие товары"]
};

// ===== IndexedDB =====
let db;
const DB_NAME = "pyaterochka_db";
const STORE = "products";

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = e => {
      db = e.target.result;
      if (!db.objectStoreNames.contains(STORE)) {
        const store = db.createObjectStore(STORE, { keyPath: "id", autoIncrement: true });
        store.createIndex("barcode", "barcode", { unique: false });
        store.createIndex("group", "group", { unique: false });
      }
    };
    req.onsuccess = e => { db = e.target.result; resolve(); };
    req.onerror = e => reject(e);
  });
}

function dbAdd(product) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).add(product).onsuccess = e => resolve(e.target.result);
    tx.onerror = e => reject(e);
  });
}

function dbGetAll() {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readonly");
    tx.objectStore(STORE).getAll().onsuccess = e => resolve(e.target.result);
    tx.onerror = e => reject(e);
  });
}

function dbDelete(id) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).delete(id).onsuccess = () => resolve();
    tx.onerror = e => reject(e);
  });
}

function dbClear() {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, "readwrite");
    tx.objectStore(STORE).clear().onsuccess = () => resolve();
    tx.onerror = e => reject(e);
  });
}

// ===== Навигация =====
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.getElementById(id).classList.add("active");
  if (id === "lists") renderList();
  if (id === "settings") updateStats();
  if (id === "add") {
    document.getElementById("barcode-preview").style.display = "none";
  }
}

// ===== Заполнение категорий =====
function fillGroups() {
  const groupSelect = document.getElementById("group");
  groupSelect.innerHTML = Object.keys(CATEGORIES)
    .map(g => `<option value="${g}">${g}</option>`).join("");
  fillSubcategories();
}

function fillSubcategories() {
  const group = document.getElementById("group").value;
  const subSelect = document.getElementById("subcategory");
  subSelect.innerHTML = (CATEGORIES[group] || [])
    .map(s => `<option value="${s}">${s}</option>`).join("");
}

// ===== Сканер =====
let html5QrCode;
let scannerRunning = false;

function startScanner() {
  if (scannerRunning) return;
  html5QrCode = new Html5Qrcode("reader");
  html5QrCode.start(
    { facingMode: "environment" },
    {
      fps: 20,
      qrbox: { width: 300, height: 100 },   // вытянутая зона под линейный штрихкод
      aspectRatio: 1.0,
      disableFlip: false,
      experimentalFeatures: {
        useBarCodeDetectorIfSupported: true  // использует встроенный детектор Chrome (лучше для EAN-13)
      }
    },
    onScanSuccess,
    () => {}
  ).then(() => { scannerRunning = true; });
}

function onScanSuccess(decodedText) {
  document.getElementById("scan-result").textContent = "Штрихкод: " + decodedText;
  stopScanner();
  document.getElementById("barcode").value = decodedText;
  showScreen("add");
  document.getElementById("form-title").textContent = "Новый товар (штрихкод " + decodedText + ")";
}

function stopScanner() {
  if (html5QrCode && scannerRunning) {
    html5QrCode.stop().then(() => { scannerRunning = false; });
  }
}

// ===== Фото =====
let photoData = null;
document.getElementById("photo").addEventListener("change", e => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => {
    photoData = ev.target.result;
    const img = document.getElementById("photo-preview");
    img.src = photoData;
    img.style.display = "block";
  };
  reader.readAsDataURL(file);
});

// ===== Сохранение товара =====
async function saveProduct() {
  const barcode = document.getElementById("barcode").value.trim();
  const name = document.getElementById("name").value.trim();
  const group = document.getElementById("group").value;
  const subcategory = document.getElementById("subcategory").value;

  if (!barcode || !name) {
    alert("Введите штрихкод и название");
    return;
  }

  // Проверка на дубликат
  const all = await dbGetAll();
  const exists = all.find(p => p.barcode === barcode);
  if (exists) {
    alert("Товар с таким штрихкодом уже есть: " + exists.name);
    return;
  }

  await dbAdd({ barcode, name, group, subcategory, photo: photoData, createdAt: Date.now() });
  alert("Товар сохранён ✅");

  // Показать штрихкод для ТСД
  showBarcodePreview(barcode);

  document.getElementById("barcode").value = "";
  document.getElementById("name").value = "";
  photoData = null;
  document.getElementById("photo-preview").style.display = "none";
  document.getElementById("photo").value = "";
}

// ===== Показ сгенерированного штрихкода =====
function showBarcodePreview(code) {
  const wrap = document.getElementById("barcode-preview");
  const svg = document.getElementById("barcode-svg");
  const text = document.getElementById("barcode-text");

  if (typeof JsBarcode === "undefined") {
    alert("Библиотека штрихкодов не загрузилась (нужен интернет при первом запуске)");
    return;
  }

  try {
    JsBarcode(svg, code, {
      format: "EAN13",
      width: 2,
      height: 80,
      displayValue: false,
      margin: 10
    });
    text.textContent = code;
    wrap.style.display = "block";
  } catch (e) {
    // Если штрихкод не 13 цифр — пробуем CODE128
    try {
      JsBarcode(svg, code, {
        format: "CODE128",
        width: 2,
        height: 80,
        displayValue: false,
        margin: 10
      });
      text.textContent = code;
      wrap.style.display = "block";
    } catch (err) {
      alert("Не удалось сгенерировать штрихкод: " + err.message);
    }
  }
}

// ===== Списки =====
async function renderList() {
  const filterGroup = document.getElementById("filter-group").value;
  const search = (document.getElementById("search")?.value || "").toLowerCase().trim();
  const all = await dbGetAll();

  let filtered = all;
  if (filterGroup) filtered = filtered.filter(p => p.group === filterGroup);
  if (search) {
    filtered = filtered.filter(p =>
      p.name.toLowerCase().includes(search) ||
      p.barcode.includes(search)
    );
  }

  const container = document.getElementById("product-list");
  if (filtered.length === 0) {
    container.innerHTML = "<p style='color:#666'>Ничего не найдено</p>";
    return;
  }

  container.innerHTML = filtered.map(p => `
    <div class="item" style="flex-direction:column; align-items:flex-start;">
      <div style="display:flex; gap:12px; align-items:center; width:100%;">
        ${p.photo
          ? `<img src="${p.photo}" alt="" onclick="openPhoto('${p.photo}')" style="cursor:pointer;">`
          : `<div style="width:64px;height:64px;background:#eee;border-radius:8px;display:flex;align-items:center;justify-content:center;">📦</div>`}
        <div class="info" style="flex:1;">
          <b>${p.name}</b>
          <small>${p.group} → ${p.subcategory}</small>
        </div>
        <button onclick="deleteProduct(${p.id})">🗑</button>
      </div>
      <div style="margin-top:8px; text-align:center; width:100%;">
        <svg class="barcode-svg" data-code="${p.barcode}"></svg>
        <p style="letter-spacing:2px; margin-top:2px;">${p.barcode}</p>
      </div>
    </div>
  `).join("");

  // Отрисовать штрихкоды
   document.querySelectorAll(".barcode-svg").forEach(svg => {
    const code = svg.getAttribute("data-code");
    if (typeof JsBarcode !== "undefined") {
      try {
        JsBarcode(svg, code, {
          format: code.length === 13 ? "EAN13" : "CODE128",
          width: 2,
          height: 60,
          displayValue: false,
          margin: 8,
          responsive: true
        });
        // Принудительно вписываем в ширину карточки
        svg.style.width = "100%";
        svg.style.height = "auto";
        svg.style.maxWidth = "100%";
        svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
      } catch (e) {
        console.warn("Не удалось сгенерировать штрихкод:", code, e);
      }
    }
  });

function fillFilterGroups() {
  const select = document.getElementById("filter-group");
  select.innerHTML = `<option value="">Все группы</option>` +
    Object.keys(CATEGORIES).map(g => `<option value="${g}">${g}</option>`).join("");
}

// ===== Настройки =====
async function updateStats() {
  const all = await dbGetAll();
  document.getElementById("stats").textContent = `Всего товаров: ${all.length}`;
}

async function exportData() {
  const all = await dbGetAll();
  const blob = new Blob([JSON.stringify(all, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "pyaterochka-backup-" + new Date().toISOString().slice(0,10) + ".json";
  a.click();
  URL.revokeObjectURL(url);
}

async function importData(event) {
  const file = event.target.files[0];
  if (!file) return;
  const text = await file.text();
  const items = JSON.parse(text);
  for (const item of items) {
    delete item.id;
    await dbAdd(item);
  }
  alert("Импортировано: " + items.length);
  updateStats();
}

async function clearAll() {
  if (!confirm("Удалить все товары?")) return;
  await dbClear();
  updateStats();
}

// ===== Запуск =====
async function init() {
  await openDB();
  fillGroups();
  fillFilterGroups();
  updateStats();
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("sw.js").catch(console.error);
  }
}
init();
