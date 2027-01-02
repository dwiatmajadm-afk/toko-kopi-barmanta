(() => {
  'use strict';

  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
  const MAPS_URL = 'https://maps.app.goo.gl/W6dpiEuywTRjZaT58';
  const STORAGE_KEY = 'barmanta_web_v4';
  const TAX_RATE = 0.05;
  const MONTHLY_TARGET = 12000000;
  const MONTHS = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  const DAYS_SHORT = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  const CAT_COLORS = ['#2b6b4d', '#8aaa6e', '#e4ac4f', '#c77e5b', '#78909c'];
  const HPP_UNITS = ['g', 'ml', 'buah', 'set', 'porsi', 'saset', 'lembar', 'unit'];

  const PHOTOS = [
    { src: 'assets/maps/maps-photo-09.jpg', caption: 'Papan nama Barmanta menyala saat malam' },
    { src: 'assets/maps/maps-photo-07.jpg', caption: 'Suasana konter saat pelanggan singgah' },
    { src: 'assets/maps/maps-photo-10.jpg', caption: 'Kopi dan camilan di atas meja' },
    { src: 'assets/maps/maps-photo-04.jpg', caption: 'Sudut konter dengan logo Barmanta di dinding' },
    { src: 'assets/maps/maps-photo-01.jpg', caption: 'Lampu-lampu hangat di kedai' },
    { src: 'assets/maps/maps-photo-02.jpg', caption: 'Meja penuh cerita dan camilan' },
    { src: 'assets/maps/maps-photo-03.jpg', caption: 'Malam yang santai di Barmanta' },
    { src: 'assets/maps/maps-photo-05.jpg', caption: 'Papan menu asli yang tampak di Google Maps' },
    { src: 'assets/maps/maps-photo-08.jpg', caption: 'Langit Gianyar menjelang senja' }
  ];

  const REVIEWS = [
    {
      name: 'imbi jiyestha', meta: 'Local Guide · 20 ulasan · 32 foto', time: '5 bulan lalu', rating: 5,
      text: 'Berada di pusat kota gianyar, tempat nongkrong dengan gaya klasik di pinggir jalan. Makanan dan semua minuman enak! Bayu juga staff yg luar biasa😍 Akan kembali lagi dengan teman teman🤭',
      tags: ['Tempat nongkrong', 'Konsep klasik']
    },
    {
      name: 'Mabella Amanda', meta: 'Local Guide · 59 ulasan · 361 foto', time: '6 bulan lalu', rating: 5,
      text: 'Kopi nya enak, rasa manis nya pas, harga nya juga ok-standard. Tempat nya bersih. Cocok buat chilling di sore hari...',
      tags: ['Kopi enak', 'Tempat nongkrong']
    },
    {
      name: 'Engga Candranata', meta: 'Local Guide · 86 ulasan · 95 foto', time: '9 bulan lalu', rating: 5,
      text: 'Tempat ngopi di pusat kota Gianyar, view langsung menghadap pasar Gianyar, Dengan konsep klasik Cocok jadi tempat nongkrong, ataupun tempat singgah ketika berkunjung Gianyar',
      tags: ['Tempat nongkrong', 'Konsep klasik']
    }
  ];

  // Harga berasal dari dua foto papan menu yang diberikan pemilik. Angka di papan
  // ditulis dalam ribuan Rupiah; di aplikasi disimpan sebagai Rupiah penuh.
  const BASE_MENU = [
    ['black-coffee', 'Black Coffee', 18000, 'Classic Coffee'], ['cafe-latte', 'Cafe Latte', 18000, 'Classic Coffee'], ['cappuccino', 'Cappucino', 18000, 'Classic Coffee'], ['mocha', 'Mocha', 18000, 'Classic Coffee'],
    ['butterscotch', 'Butterscotch', 20000, 'Flavour Coffee'], ['banana-coffee', 'Banana', 20000, 'Flavour Coffee'], ['caramel', 'Caramel', 20000, 'Flavour Coffee'], ['dirty-matcha', 'Dirty Matcha', 20000, 'Flavour Coffee'], ['palm-sugar', 'Palm Sugar', 20000, 'Flavour Coffee'], ['pandan', 'Pandan', 20000, 'Flavour Coffee'], ['spanish', 'Spanish', 20000, 'Flavour Coffee'], ['vanilla', 'Vanilla', 20000, 'Flavour Coffee'], ['mayun', 'Mayun', 20000, 'Flavour Coffee'],
    ['creamy-choco', 'Creamy Choco', 20000, 'Choco Series'], ['strawberry-choco', 'Strawberry Choco', 23000, 'Choco Series'], ['banana-choco', 'Banana Choco', 20000, 'Choco Series'],
    ['apple-tea', 'Apple Tea', 15000, 'Tea Series'], ['lemon-tea', 'Lemon Tea', 15000, 'Tea Series'], ['lychee-tea', 'Lychee Tea', 15000, 'Tea Series'], ['milk-tea', 'Milk Tea', 15000, 'Tea Series'],
    ['banana-milk', 'Banana', 15000, 'Milk Series'], ['caramel-milk', 'Caramel', 15000, 'Milk Series'], ['melon-milk', 'Melon', 15000, 'Milk Series'], ['strawberry-milk', 'Strawberry', 15000, 'Milk Series'],
    ['matcha-latte', 'Matcha Latte', 20000, 'Matcha Series'], ['strawberry-matcha', 'Strawberry Matcha', 23000, 'Matcha Series'], ['banana-matcha', 'Banana Matcha', 20000, 'Matcha Series'],
    ['nata-melon', 'Nata de coco Melon', 15000, 'Refreshing Series'], ['nata-orange', 'Nata de coco Orange', 15000, 'Refreshing Series'], ['orange-squash', 'Orange Squash', 15000, 'Refreshing Series'], ['lemon-squash', 'Lemon Squash', 15000, 'Refreshing Series'], ['berry-yakult', 'Berry Yakult', 15000, 'Refreshing Series'], ['orange-yakult', 'Orange Yakult', 15000, 'Refreshing Series'], ['melon-yakult', 'Melon Yakult', 15000, 'Refreshing Series'], ['green-savana', 'Green Savana', 15000, 'Refreshing Series'],
    ['barmanta-platter', 'Barmanta Platter', 20000, 'Snack & Food'], ['dimsum', 'Dimsum (isi 4)', 18000, 'Snack & Food'], ['french-fries', 'French Fries', 15000, 'Snack & Food'], ['loaded-fries', 'Loaded Fries', 20000, 'Snack & Food'], ['pisang-goreng', 'Pisang Goreng', 15000, 'Snack & Food'], ['toast', 'Toast', 15000, 'Snack & Food'], ['mie-goreng', 'Mie Goreng', 15000, 'Snack & Food'], ['mie-kuah', 'Mie Kuah', 15000, 'Snack & Food'], ['mie-nyemek', 'Mie Nyemek', 15000, 'Snack & Food'],
    ['telur', 'Telur', 3000, 'Add On'], ['sosis', 'Sosis', 3000, 'Add On'], ['upsize', 'Upsize', 3000, 'Add On'], ['espresso-shot', 'Espresso shot', 3000, 'Add On'], ['sea-salt-cream', 'Sea salt cream', 3000, 'Add On'], ['oat-milk', 'Oat Milk', 5000, 'Add On'], ['beans-espresso-shot', 'Espresso Shot', 10000, 'Add On'],
    ['special-black', 'Black', 22000, 'Special Beans'], ['special-white', 'White', 23000, 'Special Beans'], ['mont-blanc', 'Mont Blanc', 25000, 'Special Beans'], ['barmanta-beans', 'Barmanta', 23000, 'Special Beans'], ['barmanta-26', "Barmanta 26'", 23000, 'Special Beans'], ['dirty-latte', 'Dirty Latte', 23000, 'Special Beans'], ['apple-coffee', 'Apple Coffee', 23000, 'Special Beans'], ['cranberry-coffee', 'Cranberry Coffee', 23000, 'Special Beans'], ['orange-coffee', 'Orange Coffee', 23000, 'Special Beans'], ['v60', 'V60', 28000, 'Special Beans']
  ].map(([id, name, price, cat], index) => ({ id, name, desc: `${cat} Kopi Barmanta.`, price, cat, tone: index % 3 === 0 ? 'brown' : index % 3 === 1 ? 'gold' : 'green', tag: cat === 'Special Beans' ? 'Special' : cat === 'Add On' ? 'Add on' : '', image: '', featured: ['spanish', 'butterscotch', 'matcha-latte', 'barmanta-platter'].includes(id), available: true, cost: 0, sortOrder: index + 1 }));

  let memoryState = null;
  let state;
  let currentView = 'home';
  let menuQuery = '';
  let activeCategory = 'Semua';
  let activeReviewTag = 'Semua';
  let adminPage = 'cashier';
  let salesPeriod = 'month';
  let salesYear = new Date().getFullYear();
  let salesMonth = new Date().getMonth();
  let adminMonth = new Date().getMonth();
  let adminYear = new Date().getFullYear();
  let supabase = null;
  let remoteReady = false;
  let adminSession = null;
  let orderSubscription = null;
  let photoIndex = 0;
  let reviewTimer = null;
  let cashierCart = {};
  let cashierCategory = 'Semua item';
  let cashierSearch = '';
  let heldBills = [];
  let cashierCustomer = '';
  let cashierOrderType = 'Makan di tempat';
  let cashierDiscount = 0;
  let cashierTable = '';
  let orderPollTimer = null;
  let knownOrderIds = new Set();
  let ordersInitialized = false;
  let audioContext = null;
  let orderAudioUnlocked = false;
  let cashierSessionCode = '';

  const esc = (value = '') => String(value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const rupiah = n => 'Rp ' + new Intl.NumberFormat('id-ID', { maximumFractionDigits: 0 }).format(Math.round(n || 0));
  const compactRupiah = n => n >= 1000000000 ? 'Rp ' + (n / 1000000000).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' M' : n >= 1000000 ? 'Rp ' + (n / 1000000).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' jt' : n >= 1000 ? 'Rp ' + Math.round(n / 1000) + ' rb' : 'Rp ' + Math.round(n);
  const pad = (n, width = 2) => String(n).padStart(width, '0');
  const cloneMenu = () => BASE_MENU.map(item => ({ ...item }));
  const sameMonth = (ts, year, month) => { const d = new Date(ts); return d.getFullYear() === year && d.getMonth() === month; };
  const sameYear = (ts, year) => new Date(ts).getFullYear() === year;
  const dayKey = ts => { const d = new Date(ts); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  const formatTime = ts => new Date(ts).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }).replace('.', ':');
  const formatDateShort = ts => new Date(ts).toLocaleDateString('id-ID', { day: '2-digit', month: 'short' });
  const formatDateLong = ts => new Date(ts).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

  function seededRandom(seed) {
    let t = seed >>> 0;
    return () => {
      t += 0x6D2B79F5;
      let r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }

  function totalsFor(subtotal) {
    const tax = Math.round(subtotal * TAX_RATE);
    return { subtotal, tax, total: subtotal + tax };
  }

  function makeOrderItem(menuItem, qty = 1) {
    if (!menuItem) return null;
    return { id: menuItem.id, name: menuItem.name, price: menuItem.price, cost: Number(menuItem.cost) || 0, qty };
  }

  function createSampleState() {
    const rand = seededRandom(310726);
    const menu = cloneMenu();
    const sellable = menu.filter(item => item.cat !== 'Tambahan');
    const weighted = ['spanish', 'spanish', 'spanish', 'caramel', 'caramel', 'butterscotch', 'butterscotch', 'palm-sugar', 'palm-sugar', 'dirty-matcha', 'dirty-matcha', 'orange-coffee', 'black-coffee', 'black-coffee', 'cafe-latte', 'cafe-latte', 'cappuccino', 'matcha-berry', 'matcha-berry', 'choco-berry', 'matcha-latte', 'matcha-latte', 'matcha-latte', 'creamy-choco', 'berry-milk', 'melon-milk', 'caramel-milk'];
    const payments = ['Tunai', 'QRIS', 'QRIS', 'QRIS', 'Kartu debit'];
    const now = new Date();
    const year = now.getFullYear();
    const lastDay = new Date(year, now.getMonth(), now.getDate());
    const transactions = [];
    let counter = 1000;

    for (let month = 0; month <= now.getMonth(); month++) {
      const lastDate = month === now.getMonth() ? lastDay.getDate() : new Date(year, month + 1, 0).getDate();
      for (let day = 1; day <= lastDate; day++) {
        const date = new Date(year, month, day);
        const weekend = date.getDay() === 0 || date.getDay() === 6;
        const txCount = 3 + Math.floor(rand() * 4) + (weekend ? 2 : 0) + (month === 11 ? 1 : 0);
        for (let t = 0; t < txCount; t++) {
          const itemCount = 1 + Math.floor(rand() * 3);
          const picked = new Set();
          while (picked.size < itemCount) picked.add(weighted[Math.floor(rand() * weighted.length)]);
          const items = [...picked].map(id => {
          const item = sellable.find(x => x.id === id) || menu[0];
            return makeOrderItem(item, rand() > 0.82 ? 2 : 1);
          }).filter(Boolean);
          if (rand() > 0.74) {
            const addon = menu.find(x => x.id === (rand() > 0.5 ? 'oat-milk' : 'extra-espresso'));
            const addonItem = makeOrderItem(addon, 1);
            if (addonItem) items.push(addonItem);
          }
          const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
          const hour = 12 + Math.floor(rand() * 10);
          const minute = Math.floor(rand() * 60);
          const ts = new Date(year, month, day, hour, minute).getTime();
          transactions.push({
            id: 'BM-' + (++counter), ts, ...totalsFor(subtotal), payment: payments[Math.floor(rand() * payments.length)],
            channel: rand() > 0.76 ? 'QR Meja' : 'Kasir', status: 'Selesai', items, sample: true
          });
        }
      }
    }
    transactions.sort((a, b) => b.ts - a.ts);
    const qrItems1 = [makeOrderItem(menu.find(x => x.id === 'spanish'), 1), makeOrderItem(menu.find(x => x.id === 'oat-milk'), 1)];
    const qrItems2 = [makeOrderItem(menu.find(x => x.id === 'matcha-latte'), 2), makeOrderItem(menu.find(x => x.id === 'butterscotch'), 1)];
    const baseOrders = [
      { id: 'QR-006', seq: 6, table: '02', items: qrItems1, ...totalsFor(qrItems1.reduce((s, i) => s + i.price * i.qty, 0)), status: 'Diproses', ts: now.getTime() - 7 * 60000, payment: 'Bayar di kasir', sample: true },
      { id: 'QR-007', seq: 7, table: '04', items: qrItems2, ...totalsFor(qrItems2.reduce((s, i) => s + i.price * i.qty, 0)), status: 'Baru', ts: now.getTime() - 2 * 60000, payment: 'Bayar di kasir', sample: true }
    ];
    return { version: 4, menu, transactions, orders: baseOrders, expenses: [], hpp: { productionVolume: 0, monthlyCosts: { labor: 0, utilities: 0, depreciation: 0, other: 0 }, recipes: {} }, cart: {}, table: '04', lastOrderId: '', orderSeq: 8, saleSeq: 2600, monthlyTarget: MONTHLY_TARGET, sample: true, reviewPromptedAt: 0 };
  }

  function loadState() {
    try {
      let parsed = null;
      const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem('barmanta_web_v3');
      if (raw) parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.menu) && Array.isArray(parsed.transactions) && Array.isArray(parsed.orders)) {
        const menuById = new Map(parsed.menu.map(item => [item.id, item]));
        parsed.menu = cloneMenu().map(item => ({ ...item, ...(menuById.get(item.id) || {}) }));
        parsed.expenses = Array.isArray(parsed.expenses) ? parsed.expenses : [];
        parsed.hpp = typeof normalizeHpp === 'function' ? normalizeHpp(parsed.hpp, parsed.menu) : parsed.hpp;
        // Keep catalog identity and prices aligned with the current board when
        // an older browser cache has stale names/prices, while retaining staff edits.
        const board = new Map(cloneMenu().map(item => [item.id, item]));
        parsed.menu = parsed.menu.map(item => {
          const official = board.get(item.id);
          return official ? { ...official, ...item, name: official.name, price: official.price, cat: official.cat, sortOrder: official.sortOrder, cost: Number(item.cost) || 0 } : item;
        });
        parsed.version = 4;
        if (!parsed.monthlyTarget) parsed.monthlyTarget = MONTHLY_TARGET;
        persist(parsed);
        return parsed;
      }
    } catch (error) { /* Local storage can be unavailable; the session still works in memory. */ }
    const fresh = createSampleState();
    persist(fresh);
    return fresh;
  }

  function normalizeHpp(value, menu = state?.menu || []) {
    const hpp = value && typeof value === 'object' ? value : {};
    const costs = hpp.monthlyCosts && typeof hpp.monthlyCosts === 'object' ? hpp.monthlyCosts : {};
    const recipes = hpp.recipes && typeof hpp.recipes === 'object' ? hpp.recipes : {};
    return {
      productionVolume: Math.max(0, Number(hpp.productionVolume) || 0),
      selectedMenuId: hpp.selectedMenuId || '',
      targetRatio: Number(hpp.targetRatio) > 0 ? Number(hpp.targetRatio) : 0.3,
      monthlyCosts: { labor: Math.max(0, Number(costs.labor) || 0), utilities: Math.max(0, Number(costs.utilities) || 0), depreciation: Math.max(0, Number(costs.depreciation) || 0), other: Math.max(0, Number(costs.other) || 0) },
      recipes: { ...recipes, ...Object.fromEntries(menu.map(item => [item.id, Array.isArray(recipes[item.id]) ? recipes[item.id] : []])) }
    };
  }

  function recipeCost(itemId) {
    const recipe = state.hpp?.recipes?.[itemId] || [];
    let total = 0;
    for (const ingredient of recipe) {
      if (ingredient.purchasePrice === '' || ingredient.packSize === '' || ingredient.amount === '') return null;
      const purchase = Number(ingredient.purchasePrice), pack = Number(ingredient.packSize), amount = Number(ingredient.amount);
      if (!ingredient.name || !ingredient.unit || !(purchase >= 0) || !(pack > 0) || !(amount >= 0)) return null;
      total += (purchase / pack) * amount;
    }
    return total;
  }

  function productionCostPerCup() {
    const costs = state.hpp?.monthlyCosts || {};
    const monthly = ['labor', 'utilities', 'depreciation', 'other'].reduce((sum, key) => sum + Number(costs[key] || 0), 0);
    const volume = Number(state.hpp?.productionVolume) || 0;
    return volume > 0 ? monthly / volume : 0;
  }

  function hppFor(item) {
    const ingredients = recipeCost(item.id);
    if (ingredients === null || !(state.hpp?.recipes?.[item.id] || []).length || !Number(state.hpp?.productionVolume)) return null;
    return ingredients + productionCostPerCup();
  }

  let hppSaveSequence = 0;
  async function saveHppConfig() {
    persist();
    if (!remoteReady || !supabase) return;
    const saveId = ++hppSaveSequence;
    const { error } = await supabase.from('store_settings').upsert({ key: 'hpp_config', value: state.hpp, updated_at: new Date().toISOString(), updated_by: adminSession?.user?.id || null }, { onConflict: 'key' });
    if (saveId !== hppSaveSequence) return;
    if (error) toast(`HPP tersimpan di perangkat, sinkron gagal: ${error.message}`);
  }

  function renderHppPanel() {
    state.hpp = normalizeHpp(state.hpp, state.menu);
    const selectedId = state.hpp.selectedMenuId && state.menu.some(item => item.id === state.hpp.selectedMenuId) ? state.hpp.selectedMenuId : state.menu[0]?.id || '';
    state.hpp.selectedMenuId = selectedId;
    const selectedItem = state.menu.find(item => item.id === selectedId);
    const recipe = selectedItem ? state.hpp.recipes[selectedId] : [];
    const ingredients = selectedItem ? recipeCost(selectedId) : null;
    const computedCost = selectedItem ? hppFor(selectedItem) : null;
    const productionTotal = Object.values(state.hpp.monthlyCosts).reduce((sum, value) => sum + Number(value || 0), 0);
    const allocation = Number(state.hpp.productionVolume) ? productionTotal / Number(state.hpp.productionVolume) : 0;
    const suggestedPrice = computedCost === null ? null : Math.ceil(computedCost / (state.hpp.targetRatio || 0.3));
    const rows = recipe.map((row, index) => `<div class="hpp-row" data-hpp-row="${index}"><input data-hpp-field="name" aria-label="Nama bahan" value="${esc(row.name || '')}" placeholder="Contoh: Biji kopi"><input data-hpp-field="purchasePrice" aria-label="Harga beli" type="number" min="0" value="${row.purchasePrice ?? ''}"><input data-hpp-field="packSize" aria-label="Isi siap pakai" type="number" min="0" step="any" value="${row.packSize ?? ''}"><select data-hpp-field="unit" aria-label="Satuan">${HPP_UNITS.map(unit => `<option ${row.unit === unit ? 'selected' : ''}>${unit}</option>`).join('')}</select><input data-hpp-field="amount" aria-label="Takaran per gelas" type="number" min="0" step="any" value="${row.amount ?? ''}"><button type="button" data-hpp-remove="${index}" aria-label="Hapus bahan"><i class="ph ph-trash" aria-hidden="true"></i></button></div>`).join('');
    return `<section class="hpp-workbench"><header class="hpp-workbench-head"><div><span class="finance-kicker">Kalkulator resep</span><h2>Hitung HPP dari bahan nyata</h2><p>Biaya bahan per gelas ditambah alokasi biaya produksi bulanan.</p></div><i class="ph ph-calculator" aria-hidden="true"></i></header><div class="hpp-grid"><article class="hpp-card"><label>Menu<select data-hpp-menu>${state.menu.map(item => `<option value="${esc(item.id)}" ${item.id === selectedId ? 'selected' : ''}>${esc(item.name)}</option>`).join('')}</select></label><div class="hpp-ingredient-head"><span>Bahan</span><span>Harga beli</span><span>Isi</span><span>Satuan</span><span>Takaran</span><span></span></div><div class="hpp-ingredients">${rows || '<p>Belum ada bahan. Tambahkan bahan resep.</p>'}</div><button type="button" class="hpp-add-row" data-hpp-add><i class="ph ph-plus" aria-hidden="true"></i> Tambah bahan</button><p>Total bahan/gelas <strong>${ingredients === null ? 'Belum lengkap' : rupiah(ingredients)}</strong></p></article><aside class="hpp-card"><h3>Biaya produksi bulanan</h3><label>Produksi normal (gelas/bulan)<input data-hpp-volume type="number" min="0" step="1" value="${state.hpp.productionVolume || ''}"></label><label>Upah barista<input data-hpp-cost="labor" type="number" min="0" step="500" value="${state.hpp.monthlyCosts.labor || ''}"></label><label>Listrik dan air<input data-hpp-cost="utilities" type="number" min="0" step="500" value="${state.hpp.monthlyCosts.utilities || ''}"></label><label>Penyusutan alat<input data-hpp-cost="depreciation" type="number" min="0" step="500" value="${state.hpp.monthlyCosts.depreciation || ''}"></label><label>Biaya lain<input data-hpp-cost="other" type="number" min="0" step="500" value="${state.hpp.monthlyCosts.other || ''}"></label><label>Target HPP terhadap harga jual (%)<input data-hpp-target type="number" min="1" max="100" value="${Math.round(state.hpp.targetRatio * 100)}"></label><p>Alokasi biaya/gelas <strong>${Number(state.hpp.productionVolume) ? rupiah(allocation) : 'Isi volume produksi'}</strong></p></aside></div><div class="hpp-result-strip"><div><span>HPP/gelas</span><strong>${computedCost === null ? 'Belum lengkap' : rupiah(computedCost)}</strong></div><div><span>HPP %</span><strong>${computedCost === null || !selectedItem?.price ? '—' : `${(computedCost / selectedItem.price * 100).toFixed(1)}%`}</strong></div><div><span>Laba kotor</span><strong>${computedCost === null ? '—' : rupiah(selectedItem.price - computedCost)}</strong></div><div><span>Harga minimum</span><strong>${suggestedPrice === null ? '—' : rupiah(suggestedPrice)}</strong></div><button type="button" data-hpp-apply="${esc(selectedId)}" ${computedCost === null ? 'disabled' : ''}>Simpan HPP ke menu</button></div></section>`;
  }

  function updateHppSummaryValue() {
    const panel = $('#adminFinance .hpp-workbench');
    if (!panel) return;
    const item = state.menu.find(row => row.id === state.hpp.selectedMenuId);
    const ingredients = item ? recipeCost(item.id) : null;
    const cost = item ? hppFor(item) : null;
    const allocation = Number(state.hpp.productionVolume) ? Object.values(state.hpp.monthlyCosts).reduce((sum, value) => sum + Number(value || 0), 0) / Number(state.hpp.productionVolume) : 0;
    const targetPrice = cost === null ? null : Math.ceil(cost / (state.hpp.targetRatio || 0.3));
    const values = panel.querySelectorAll('.hpp-card > p strong, .hpp-result-strip > div strong');
    if (values[0]) values[0].textContent = ingredients === null ? 'Belum lengkap' : rupiah(ingredients);
    if (values[1]) values[1].textContent = Number(state.hpp.productionVolume) ? rupiah(allocation) : 'Isi volume produksi';
    if (values[2]) values[2].textContent = cost === null ? 'Belum lengkap' : rupiah(cost);
    if (values[3]) values[3].textContent = cost === null || !item?.price ? '—' : `${(cost / item.price * 100).toFixed(1)}%`;
    if (values[4]) values[4].textContent = cost === null ? '—' : rupiah(item.price - cost);
    if (values[5]) values[5].textContent = targetPrice === null ? '—' : rupiah(targetPrice);
    const apply = panel.querySelector('[data-hpp-apply]');
    if (apply) apply.disabled = cost === null;
  }

  function persist(next = state) {
    memoryState = next;
    try {
      if (document.body.dataset.app === 'customer') {
        const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
        if (stored && Array.isArray(stored.orders)) {
          const storedMenu = new Map((stored.menu || []).map(item => [item.id, item]));
          const storedOrders = new Map(stored.orders.map(order => [order.remoteId || order.id, order]));
          next = {
            ...next,
            menu: next.menu.map(item => ({ ...item, cost: Number(storedMenu.get(item.id)?.cost) || Number(item.cost) || 0 })),
            transactions: Array.isArray(stored.transactions) ? stored.transactions : next.transactions,
            expenses: Array.isArray(stored.expenses) ? stored.expenses : next.expenses,
            monthlyTarget: stored.monthlyTarget || next.monthlyTarget,
            orders: stored.orders.map(order => order)
          };
          next.orders.push(...state.orders.filter(order => !order.sample && !storedOrders.has(order.remoteId || order.id)));
          state = next;
        }
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (error) { /* Keep the in-memory state if storage is unavailable. */ }
  }

  window.addEventListener('storage', event => {
    if (event.key !== STORAGE_KEY || !event.newValue) return;
    try {
      const incoming = JSON.parse(event.newValue);
      if (!incoming || !Array.isArray(incoming.orders)) return;
      if (document.body.dataset.app !== 'admin') {
        const active = state.orders.find(order => order.id === state.lastOrderId);
        const updated = incoming.orders.find(order => (order.remoteId && order.remoteId === active?.remoteId) || order.id === state.lastOrderId);
        if (active && updated && active.status !== updated.status) { active.status = updated.status; active.refundedAt = updated.refundedAt; renderActiveOrder(); }
        return;
      }
      const oldIds = new Set(state.orders.map(order => order.remoteId || order.id));
      const incomingOrders = incoming.orders.filter(order => !order.sample);
      const incomingById = new Map(incomingOrders.map(order => [order.remoteId || order.id, order]));
      const existingOrders = state.orders.filter(order => !order.sample).map(order => ({ ...order, ...(incomingById.get(order.remoteId || order.id) || {}) }));
      existingOrders.push(...incomingOrders.filter(order => !oldIds.has(order.remoteId || order.id)));
      const mergedOrders = [...existingOrders, ...state.orders.filter(order => order.sample)];
      const hasNewOrder = incomingOrders.some(order => !oldIds.has(order.remoteId || order.id));
      // A customer tab writes its own local menu/transactions too. Merge only
      // order state here so it cannot overwrite staff edits or finance records.
      state = { ...state, orders: mergedOrders, cart: state.cart, expenses: state.expenses || [], hpp: incoming.hpp ? normalizeHpp(incoming.hpp, state.menu) : state.hpp };
      if (hasNewOrder) {
        const addedOrders = incomingOrders.filter(order => !oldIds.has(order.remoteId || order.id));
        if (ordersInitialized) notifyNewOrders(addedOrders);
        addedOrders.forEach(order => knownOrderIds.add(order.remoteId || order.id));
      }
      persist();
      renderAdmin();
    } catch (_) { /* Ignore incomplete cross-tab writes. */ }
  });

  function toast(message) {
    const el = $('#toast');
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(toast.timer);
    toast.timer = setTimeout(() => el.classList.remove('show'), 2800);
  }

  function ensureAppDialog(id) {
    let dialog = document.getElementById(id);
    if (!dialog) {
      dialog = document.createElement('dialog');
      dialog.id = id;
      dialog.addEventListener('click', event => {
        if (event.target === dialog || event.target.closest('[data-dialog-close]')) dialog.close();
      });
      document.body.appendChild(dialog);
    }
    return dialog;
  }

  function ensurePrintFrame() {
    let frame = document.getElementById('barmantaPrintFrame');
    if (!frame) {
      frame = document.createElement('iframe');
      frame.id = 'barmantaPrintFrame';
      frame.setAttribute('aria-hidden', 'true');
      frame.style.cssText = 'position:fixed;width:0;height:0;border:0;visibility:hidden';
      document.body.appendChild(frame);
    }
    return frame;
  }

  function playOrderSound() {
    try {
      const Context = window.AudioContext || window.webkitAudioContext;
      if (!Context) return;
      audioContext = audioContext || new Context();
      if (audioContext.state === 'suspended') audioContext.resume().catch(() => {});
      [784, 1047].forEach((frequency, index) => {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        const start = audioContext.currentTime + index * 0.16;
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(frequency, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.18, start + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.24);
        oscillator.connect(gain).connect(audioContext.destination);
        oscillator.start(start);
        oscillator.stop(start + 0.25);
      });
    } catch (_) { /* Suara opsional; pesanan tetap masuk tanpa audio. */ }
  }

  function enableOrderAudio() {
    if (orderAudioUnlocked) return;
    orderAudioUnlocked = true;
    try {
      const Context = window.AudioContext || window.webkitAudioContext;
      if (!Context) return;
      audioContext = audioContext || new Context();
      if (audioContext.state === 'suspended') audioContext.resume().catch(() => {});
    } catch (_) { /* Audio tetap opsional pada browser yang tidak mendukungnya. */ }
  }

  function notifyNewOrders(orders) {
    if (!orders.length) return;
    orders.forEach(() => playOrderSound());
    toast(orders.length === 1 ? 'Pesanan baru masuk.' : `${orders.length} pesanan baru masuk.`);
  }

  function itemArt(item, context = 'menu') {
    const letter = esc(item.name.trim().charAt(0).toUpperCase());
    if (item.image) {
      return context === 'preview'
        ? `<div class="preview-art"><img src="${esc(item.image)}" alt="Ilustrasi sajian dari Barmanta" loading="lazy"></div>`
        : `<div class="menu-art tone-${esc(item.tone)}" data-letter=""><img src="${esc(item.image)}" alt="Ilustrasi minuman ${esc(item.name)}" loading="lazy"></div>`;
    }
    return `<div class="menu-art tone-${esc(item.tone)}" data-letter="${letter}"><span class="cup-glyph" aria-hidden="true"></span></div>`;
  }

  function renderPreviewCards() {
    if (!$('#previewCards')) return;
    const featured = state.menu.filter(item => item.featured && item.cat !== 'Tambahan').slice(0, 4);
    $('#previewCards').innerHTML = featured.map(item => `
      <article class="preview-card">
        ${itemArt(item, 'preview')}
        <div class="preview-body"><span>${esc(item.cat)}</span><h3>${esc(item.name)}</h3><div><b>${rupiah(item.price)}</b><button class="round-add" data-preview-add="${esc(item.id)}" aria-label="Tambah ${esc(item.name)} ke keranjang" ${item.available ? '' : 'disabled'}><i class="ph ph-plus" aria-hidden="true"></i></button></div></div>
      </article>`).join('');
  }

  function renderMiniReviews() {
    if (!$('#miniReviews')) return;
    $('#miniReviews').innerHTML = REVIEWS.slice(0, 2).map(review => `
      <article class="mini-review"><div class="rating-stars" aria-label="${review.rating} bintang">${'<i class="ph-fill ph-star" aria-hidden="true"></i>'.repeat(review.rating)}</div><blockquote>“${esc(review.text)}”</blockquote><footer><b>${esc(review.name)}</b><i></i><span>Ulasan Google Maps</span></footer></article>`).join('');
  }

  function renderPhotos() {
    if (!$('#photoGrid')) return;
    $('#photoGrid').innerHTML = PHOTOS.map((photo, index) => `<button class="photo-tile" data-photo="${index}" aria-label="Perbesar foto: ${esc(photo.caption)}"><img src="${esc(photo.src)}" alt="${esc(photo.caption)}" loading="lazy"><span>${esc(photo.caption)} <i class="ph ph-arrow-up-right" aria-hidden="true"></i></span></button>`).join('');
  }

  function renderReviews() {
    if (!$('#reviewFilters') || !$('#reviewGrid')) return;
    const tags = ['Semua', ...new Set(REVIEWS.flatMap(review => review.tags))];
    $('#reviewFilters').innerHTML = tags.map(tag => `<button class="${activeReviewTag === tag ? 'active' : ''}" data-review-filter="${esc(tag)}">${esc(tag)}</button>`).join('');
    const visible = activeReviewTag === 'Semua' ? REVIEWS : REVIEWS.filter(review => review.tags.includes(activeReviewTag));
    $('#reviewGrid').innerHTML = visible.map(review => `
      <article class="review-card">
        <div class="review-card-top"><div class="rating-stars" aria-label="${review.rating} bintang">${'<i class="ph-fill ph-star" aria-hidden="true"></i>'.repeat(review.rating)}</div><span class="review-origin">Google Maps · ${esc(review.time)}</span></div>
        <blockquote class="review-quote">“${esc(review.text)}”</blockquote>
        <div class="review-author"><span class="review-avatar">${esc(review.name.charAt(0).toUpperCase())}</span><div><strong>${esc(review.name)}</strong><small>${esc(review.meta)}</small></div></div>
      </article>`).join('');
  }

  function categories() {
    return ['Semua', ...new Set(state.menu.map(item => item.cat))];
  }

  function renderMenuBrowser() {
    if (!$('#categoryPills') || !$('#menuGrid')) return;
    $('#categoryPills').innerHTML = categories().map(cat => `<button class="${activeCategory === cat ? 'active' : ''}" data-category="${esc(cat)}">${esc(cat)}</button>`).join('');
    const query = menuQuery.trim().toLowerCase();
    const visible = state.menu.filter(item => item.available).filter(item => {
      const matchesCategory = activeCategory === 'Semua' || item.cat === activeCategory;
      const matchesSearch = !query || `${item.name} ${item.desc} ${item.cat}`.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
    $('#menuGrid').innerHTML = visible.length ? visible.map(item => `
      <article class="menu-item">
        ${itemArt(item)}
        <div class="menu-item-body">
          ${item.tag ? `<span class="menu-tag">${esc(item.tag)}${item.available ? '' : ' · Habis'}</span>` : (!item.available ? '<span class="menu-tag">Habis</span>' : '')}
          <h3>${esc(item.name)}</h3><p>${esc(item.desc)}</p>
          <div class="menu-item-bottom"><b>${rupiah(item.price)}</b><button data-add-item="${esc(item.id)}" ${item.available ? '' : 'disabled'}>${item.available ? '<i class="ph ph-plus" aria-hidden="true"></i> Tambah' : 'Habis'}</button></div>
        </div>
      </article>`).join('') : '<div class="menu-empty">Belum ada menu yang cocok. Coba kata kunci atau kategori lain.</div>';
  }

  function cartDetails() {
    const items = Object.entries(state.cart).map(([id, qty]) => {
      const menuItem = state.menu.find(item => item.id === id);
      return menuItem && qty > 0 ? { ...menuItem, qty } : null;
    }).filter(Boolean);
    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    return { items, count: items.reduce((sum, item) => sum + item.qty, 0), ...totalsFor(subtotal) };
  }

  function renderCart() {
    if (!$('#cartItems')) return;
    const cart = cartDetails();
    $('#cartCount').textContent = cart.count;
    $('#cartItems').innerHTML = cart.items.length ? cart.items.map(item => `
      <div class="cart-row"><div><strong>${esc(item.name)}</strong><small>${rupiah(item.price)} × ${item.qty}</small></div><div class="qty"><button data-cart-change="${esc(item.id)}" data-delta="-1" aria-label="Kurangi ${esc(item.name)}"><i class="ph ph-minus" aria-hidden="true"></i></button><span>${item.qty}</span><button data-cart-change="${esc(item.id)}" data-delta="1" aria-label="Tambah ${esc(item.name)}"><i class="ph ph-plus" aria-hidden="true"></i></button></div></div>`).join('') : '<div class="cart-empty"><i class="ph ph-coffee" aria-hidden="true"></i><p>Keranjangmu masih kosong.<br>Tambahkan satu favorit dulu, yuk.</p></div>';
    $('#cartSubtotal').textContent = rupiah(cart.subtotal);
    $('#cartTax').textContent = rupiah(cart.tax);
    $('#cartTotal').textContent = rupiah(cart.total);
    $('#sendOrder').disabled = cart.count === 0;
    $('#customerName').value = state.customerName || '';
    $('#tableNumber').value = state.table || '';
    $('#customerNote').value = state.customerNote || '';
    renderActiveOrder();
  }

  function addToCart(id, source = 'menu') {
    const item = state.menu.find(x => x.id === id);
    if (!item || !item.available) { toast('Menu ini sedang tidak tersedia.'); return; }
    state.cart[id] = (state.cart[id] || 0) + 1;
    persist();
    renderCart();
    if (source === 'home') toast(`${item.name} ditambahkan ke keranjang.`);
    else toast(`${item.name} masuk keranjang.`);
  }

  function changeCart(id, delta) {
    if (!state.cart[id]) return;
    state.cart[id] += Number(delta);
    if (state.cart[id] <= 0) delete state.cart[id];
    persist();
    renderCart();
  }

  function createTableOrderRpc(table, items, note, sessionCode = '') {
    const oldPayload = { p_table_number: table, p_items: items };
    const customerNote = String(note || '').trim();
    const session = String(sessionCode || '').trim();
    const noteWithSession = session ? `${customerNote}${customerNote ? ' · ' : ''}Sesi QR ${session.slice(0, 8).toUpperCase()}`.slice(0, 160) : customerNote;
    const notePayload = { p_table_number: table, p_items: items, p_customer_note: noteWithSession };
    const sessionPayload = { ...notePayload, p_session_code: session };
    const missingFunction = result => {
      const message = result?.error?.message || '';
      return result?.error && /could not find the function|schema cache/i.test(message);
    };
    const candidates = session ? [sessionPayload, notePayload, oldPayload] : customerNote ? [notePayload, oldPayload] : [oldPayload, notePayload];
    const tryCandidate = index => supabase.rpc('create_table_order', candidates[index]).then(result => {
      if (!missingFunction(result) || index >= candidates.length - 1) return result;
      return tryCandidate(index + 1);
    });
    return tryCandidate(0);
  }

  function sendOrder() {
    const cart = cartDetails();
    if (!cart.count) { toast('Tambahkan menu ke keranjang dulu.'); return; }
    const table = String(state.table || (cashierSessionCode ? '-' : '')).trim();
    if (cashierSessionCode && !table) state.table = '-';
    if (!cashierSessionCode && !/^\d{1,3}$/.test(table)) { toast('Masukkan nomor meja berupa angka, misalnya 04.'); $('#tableNumber').focus(); return; }
    const customerNote = [state.customerName ? `Nama: ${String(state.customerName).trim().slice(0, 40)}` : '', String(state.customerNote || '').trim()].filter(Boolean).join(' · ').slice(0, 160);
    openCustomerOrderDialog(cart, table, customerNote);
  }

  function submitCustomerOrder(cart, table, customerNote, paymentMethod) {
    const nameLine = state.customerName ? `Nama: ${String(state.customerName).trim().slice(0, 40)}` : '';
    const paymentLine = `Pembayaran pilihan: ${paymentMethod} (mockup)`;
    const rawNote = String(state.customerNote || '').trim();
    const remaining = Math.max(0, 160 - [nameLine, paymentLine].filter(Boolean).join(' · ').length - (rawNote ? 3 : 0));
    const note = [nameLine, paymentLine, rawNote.slice(0, remaining)].filter(Boolean).join(' · ');
    if (remoteReady && supabase) {
      const button = $('#sendOrder');
      button.disabled = true;
      createTableOrderRpc(table, cart.items.map(item => ({ menu_id: item.id, quantity: item.qty })), note, cashierSessionCode)
        .then(({ data, error }) => {
          button.disabled = false;
          if (error) { toast(`Pesanan gagal dikirim: ${error.message}`); return; }
          const order = { id: data.order_code, remoteId: data.id, table, customerName: state.customerName || '', note, payment: paymentMethod, sessionCode: cashierSessionCode, items: cart.items.map(item => ({ id: item.id, name: item.name, price: item.price, cost: Number(item.cost) || 0, qty: item.qty })), subtotal: cart.subtotal, tax: cart.tax, total: cart.total, status: data.status || 'Baru', ts: Date.now(), sample: false };
          state.orders = [order, ...state.orders.filter(item => item.id !== order.id)];
          state.lastOrderId = data.order_code;
          state.lastOrderData = data;
          state.cart = {}; state.customerName = ''; state.customerNote = '';
          persist();
          renderCart();
          closeCustomerOrderDialog();
          toast(`Pesanan ${data.order_code} terkirim ke kasir.`);
          if (Date.now() - Number(state.reviewPromptedAt || 0) > 24 * 60 * 60 * 1000) {
            clearTimeout(reviewTimer);
            reviewTimer = setTimeout(() => { if (currentView === 'menu') { state.reviewPromptedAt = Date.now(); persist(); openReviewDialog(); } }, 700);
          }
        }).catch(error => { button.disabled = false; toast(`Koneksi bermasalah: ${error.message}`); });
      return;
    }
    // If the public database is unavailable or still has the old catalog,
    // keep the order usable in this browser. The admin tab receives it through
    // storage events; after the SQL migration, remoteReady becomes true again.
    if (supabase && !remoteReady) toast('Pesanan dicatat di perangkat ini karena menu online belum diperbarui.');
    const seq = state.orderSeq || 8;
    state.orderSeq = seq + 1;
    const order = {
      id: `QR-${pad(seq, 3)}`, seq, table: state.table || '', customerName: state.customerName || '', note, payment: paymentMethod, sessionCode: cashierSessionCode,
      items: cart.items.map(item => ({ id: item.id, name: item.name, price: item.price, cost: Number(item.cost) || 0, qty: item.qty })),
      subtotal: cart.subtotal, tax: cart.tax, total: cart.total,
      status: 'Baru', ts: Date.now(), sample: false
    };
    state.orders.unshift(order);
    state.lastOrderId = order.id;
    state.cart = {}; state.customerName = ''; state.customerNote = '';
    persist();
    renderCart();
    closeCustomerOrderDialog();
    renderAdmin();
    toast(`Pesanan ${order.id} berhasil dikirim ke kasir.`);
    const lastPrompt = Number(state.reviewPromptedAt || 0);
    if (Date.now() - lastPrompt > 24 * 60 * 60 * 1000) {
      clearTimeout(reviewTimer);
      reviewTimer = setTimeout(() => {
        if (currentView !== 'menu') return;
        state.reviewPromptedAt = Date.now();
        persist();
        openReviewDialog();
      }, 700);
    }
  }

  function openCustomerOrderDialog(cart, table, note) {
    const dialog = ensureAppDialog('customerOrderDialog');
    dialog.className = 'admin-dialog customer-order-dialog';
    dialog.innerHTML = `<button type="button" class="dialog-x" data-order-cancel aria-label="Tutup"><i class="ph ph-x" aria-hidden="true"></i></button><p class="eyebrow">Konfirmasi pesanan</p><h2>Sudah yakin kak dengan pesanannya?</h2><div class="confirm-order-summary"><div><span>Nama</span><strong>${esc(state.customerName || 'Belum diisi')}</strong></div><div><span>Nomor meja</span><strong>${esc(table)}</strong></div><div><span>Total</span><strong>${rupiah(cart.total)}</strong></div></div><p>Pilih metode pembayaran untuk simulasi. Pembayaran belum diproses dan tetap dilakukan di kasir.</p><form data-customer-order-form><div class="mock-payment-options"><label><input type="radio" name="mockPayment" value="Cash" checked><span class="mock-payment-icon"><i class="ph ph-money" aria-hidden="true"></i></span><span><strong>Cash</strong><small>Bayar tunai di kasir</small></span></label><label><input type="radio" name="mockPayment" value="QRIS"><span class="mock-payment-icon"><i class="ph ph-qr-code" aria-hidden="true"></i></span><span><strong>QRIS</strong><small>Simulasi, belum terhubung gateway</small></span></label><label><input type="radio" name="mockPayment" value="E-wallet"><span class="mock-payment-icon"><i class="ph ph-wallet" aria-hidden="true"></i></span><span><strong>E-wallet</strong><small>Simulasi, belum terhubung gateway</small></span></label></div><div class="dialog-actions"><button type="button" data-order-cancel>Periksa lagi</button><button class="admin-primary" type="submit">Konfirmasi Pesan</button></div></form>`;
    dialog.querySelectorAll('[data-order-cancel]').forEach(button => button.addEventListener('click', closeCustomerOrderDialog));
    dialog.querySelector('[data-customer-order-form]').addEventListener('submit', event => {
      event.preventDefault();
      const method = dialog.querySelector('input[name="mockPayment"]:checked')?.value || 'Cash';
      submitCustomerOrder(cart, table, note, method);
    });
    dialog.showModal();
  }

  function closeCustomerOrderDialog() {
    const dialog = $('#customerOrderDialog');
    if (dialog?.open) dialog.close();
  }

  function renderActiveOrder() {
    const el = $('#activeOrder');
    if (!el) return;
    const order = state.orders.find(item => item.id === state.lastOrderId);
    if (!order || order.sample) { el.hidden = true; el.innerHTML = ''; return; }
    const copy = {
      'Baru': ['Pesanan sudah masuk antrean kasir.', 'Tim akan segera memprosesnya.'],
      'Diproses': ['Pesananmu sedang dibuat.', 'Tunggu sebentar, sebentar lagi siap.'],
      'Siap': ['Pesanan siap diambil di kasir.', `Sebutkan nomor ${order.id} saat mengambil.`],
      'Selesai': ['Pesanan sudah selesai. Selamat menikmati!', 'Terima kasih sudah mampir ke Barmanta.'],
      'Refund': ['Pesanan direfund.', 'Hubungi kasir jika ada pertanyaan.']
    }[order.status] || ['Status pesanan sedang diperbarui.', ''];
    el.hidden = false;
    el.innerHTML = `<div><strong>${esc(order.id)} · ${esc(copy[0])}</strong><p>Meja ${esc(order.table)} · ${esc(copy[1])} Total ${rupiah(order.total)}</p></div><span class="status ${statusClass(order.status)}">${esc(order.status)}</span>`;
  }

  let photoDialog;
  function ensurePhotoDialog() {
    if (photoDialog) return photoDialog;
    photoDialog = document.createElement('dialog');
    photoDialog.className = 'photo-dialog';
    photoDialog.setAttribute('aria-label', 'Galeri foto Kopi Barmanta');
    document.body.appendChild(photoDialog);
    photoDialog.addEventListener('click', event => {
      if (event.target === photoDialog) { photoDialog.close(); return; }
      if (event.target.closest('[data-photo-nav]')) {
        photoIndex = (photoIndex + Number(event.target.closest('[data-photo-nav]').dataset.photoNav) + PHOTOS.length) % PHOTOS.length;
        showPhoto();
      }
      if (event.target.closest('[data-photo-close]')) photoDialog.close();
    });
    photoDialog.addEventListener('keydown', event => {
      if (event.key === 'ArrowRight') { photoIndex = (photoIndex + 1) % PHOTOS.length; showPhoto(); }
      if (event.key === 'ArrowLeft') { photoIndex = (photoIndex - 1 + PHOTOS.length) % PHOTOS.length; showPhoto(); }
    });
    return photoDialog;
  }

  function showPhoto() {
    const photo = PHOTOS[photoIndex];
    photoDialog.innerHTML = `<img src="${esc(photo.src)}" alt="${esc(photo.caption)}"><footer><span>${photoIndex + 1} / ${PHOTOS.length} · ${esc(photo.caption)} · Sumber: Google Maps</span><div><button data-photo-nav="-1" aria-label="Foto sebelumnya"><i class="ph ph-arrow-left" aria-hidden="true"></i></button> <button data-photo-nav="1" aria-label="Foto berikutnya"><i class="ph ph-arrow-right" aria-hidden="true"></i></button> <button data-photo-close>Tutup <i class="ph ph-x" aria-hidden="true"></i></button></div></footer>`;
  }

  function openPhoto(index) {
    ensurePhotoDialog();
    photoIndex = Number(index);
    showPhoto();
    if (!photoDialog.open) photoDialog.showModal();
  }

  const reviewDialog = $('#reviewDialog');
  function openReviewDialog() { if (reviewDialog && !reviewDialog.open) reviewDialog.showModal(); }
  function closeReviewDialog() { if (reviewDialog?.open) reviewDialog.close(); }
  if (reviewDialog) {
    $('#closeReview')?.addEventListener('click', closeReviewDialog);
    $('#laterReview')?.addEventListener('click', closeReviewDialog);
    $('#goReview')?.addEventListener('click', () => {
      window.open(MAPS_URL, '_blank', 'noopener');
      closeReviewDialog();
      toast('Membuka halaman Kopi Barmanta di Google Maps.');
    });
    reviewDialog.addEventListener('click', event => { if (event.target === reviewDialog) closeReviewDialog(); });
    $('#openReviewBtn')?.addEventListener('click', openReviewDialog);
  }

  function showView() {
    if (document.body.dataset.page === 'menu-only' || document.body.dataset.page === 'qr-menu') { currentView = 'menu'; document.body.dataset.view = 'menu'; document.title = 'Pesan dari QR | Kopi Barmanta'; renderMenuBrowser(); renderCart(); return; }
    clearTimeout(reviewTimer);
    const requested = (location.hash.replace(/^#\/?/, '') || 'home').split('?')[0];
    currentView = ['home', 'menu', 'cerita', 'admin'].includes(requested) ? requested : 'home';
    document.body.dataset.view = currentView;
    $$('[data-view-section]').forEach(section => { section.hidden = section.dataset.viewSection !== currentView; });
    $$('[data-nav]').forEach(link => {
      const active = link.dataset.nav === currentView;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'page'); else link.removeAttribute('aria-current');
    });
    const titles = { home: 'Kopi Barmanta | Teman baik untuk harimu', menu: 'Menu & Pesan | Kopi Barmanta', cerita: 'Foto & Ulasan | Kopi Barmanta', admin: 'Dashboard Penjualan | Kopi Barmanta' };
    document.title = titles[currentView];
    $('#primaryNav')?.classList.remove('open');
    $('#menuToggle')?.setAttribute('aria-expanded', 'false');
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (currentView === 'home') { renderMiniReviews(); }
    if (currentView === 'menu') { renderMenuBrowser(); renderCart(); }
    if (currentView === 'cerita') { renderPhotos(); renderReviews(); }
    if (currentView === 'admin') renderAdmin();
  }

  function setAdminPage(page) {
    adminPage = page;
    $$('[data-admin]').forEach(button => button.classList.toggle('active', button.dataset.admin === page));
    $$('[data-admin-page]').forEach(section => { section.hidden = section.dataset.adminPage !== page; });
    const titles = { overview: 'Ringkasan kedai', cashier: 'Kasir Barmanta', sales: 'Rekap penjualan bulanan', products: 'Menu & produk', orders: 'Pesanan masuk', finance: 'HPP, pengeluaran & laba rugi' };
    $('#adminTitle').textContent = titles[page];
    renderAdmin();
  }

  function relevantTransactions() {
    return state.transactions.filter(item => item.status === 'Selesai');
  }

  function cashierCartDetails() {
    const items = Object.entries(cashierCart).map(([id, qty]) => {
      const item = state.menu.find(menuItem => menuItem.id === id);
      return item && qty > 0 ? { ...item, qty } : null;
    }).filter(Boolean);
    const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    const discountRate = [0, 10, 15, 20].includes(Number(cashierDiscount)) ? Number(cashierDiscount) : 0;
    const discount = Math.round(subtotal * discountRate / 100);
    const totals = totalsFor(subtotal - discount);
    return { items, subtotal, discount, ...totals };
  }

  function renderCashier() {
    const host = $('#adminCashier');
    if (!host) return;
    const categories = ['Semua item', 'Favorit', ...new Set(state.menu.map(item => item.cat))];
    const query = cashierSearch.trim().toLowerCase();
    const visible = state.menu.filter(item => {
      const catOk = cashierCategory === 'Semua item' || (cashierCategory === 'Favorit' ? item.featured : item.cat === cashierCategory);
      return catOk && item.available && (!query || `${item.name} ${item.cat}`.toLowerCase().includes(query));
    });
    const cart = cashierCartDetails();
    const categoryIcon = (name, index) => name === 'Semua item' ? 'ph-squares-four' : name === 'Favorit' ? 'ph-star' : /coffee|kopi/i.test(name) ? 'ph-coffee' : /non coffee|minum|drink/i.test(name) ? 'ph-drop' : /tambahan|addon/i.test(name) ? 'ph-plus-circle' : ['ph-coffee', 'ph-drop', 'ph-cookie', 'ph-plus'][index % 4];
    host.innerHTML = `<div class="pos-shell">
      <section class="pos-catalog" aria-label="Pilih menu">
        <div class="pos-heading"><div><span class="pos-kicker">Kasir Barmanta</span><h2>Mulai pesanan</h2></div><span class="pos-clock">${new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' })}</span></div>
        <div class="pos-tools"><label class="pos-search"><i class="ph ph-magnifying-glass" aria-hidden="true"></i><input id="posSearch" value="${esc(cashierSearch)}" placeholder="Cari menu..." aria-label="Cari menu kasir"></label><button class="pos-customer-trigger" data-pos-customer><i class="ph ph-user" aria-hidden="true"></i> <span>${cashierCustomer ? esc(cashierCustomer) : 'Tambah pelanggan'}</span></button></div>
        <div class="pos-categories" role="group" aria-label="Kategori menu">${categories.map((cat, index) => `<button class="pos-category ${cashierCategory === cat ? 'active' : ''}" data-pos-category="${esc(cat)}"><span><i class="ph ${categoryIcon(cat, index)}" aria-hidden="true"></i></span><small>${esc(cat)}</small></button>`).join('')}</div>
        <div class="pos-products">${visible.length ? visible.map(item => `<button class="pos-product" data-pos-add="${esc(item.id)}">${item.image ? `<img src="${esc(item.image)}" alt="" loading="lazy">` : `<span class="pos-art tone-${esc(item.tone)}"><i>${esc(item.name.charAt(0))}</i></span>`}<span class="pos-product-name">${esc(item.name)}</span><b>${rupiah(item.price)}</b>${cashierCart[item.id] ? `<em>${cashierCart[item.id]}</em>` : ''}</button>`).join('') : '<div class="pos-no-products">Menu tidak ditemukan.</div>'}</div>
      </section>
      <aside class="pos-bill" aria-label="Tagihan">
      <div class="pos-bill-top"><span class="pos-bill-icon"><i class="ph ph-receipt" aria-hidden="true"></i></span><strong>Tagihan baru</strong><button data-pos-held class="pos-held-link">Tagihan tersimpan ${heldBills.length ? `(${heldBills.length})` : ''}</button></div>
           <label class="pos-customer-name" for="posCustomerInline"><span>Nama pelanggan <small>Opsional</small></span><span class="pos-field-control"><i class="ph ph-user" aria-hidden="true"></i><input id="posCustomerInline" type="text" maxlength="40" value="${esc(cashierCustomer)}" placeholder="Contoh: Dika"></span></label>
           <div class="pos-order-details"><label class="pos-order-type" for="posOrderType"><span>Jenis pesanan</span><span class="pos-select-control"><i class="ph ph-caret-down" aria-hidden="true"></i><select id="posOrderType"><option value="Makan di tempat" ${cashierOrderType === 'Makan di tempat' ? 'selected' : ''}>Makan di tempat</option><option value="Bawa pulang" ${cashierOrderType === 'Bawa pulang' ? 'selected' : ''}>Bawa pulang</option></select></span></label>
           <label class="pos-table" for="posTable"><span>Nomor meja</span><input id="posTable" type="text" inputmode="numeric" maxlength="8" value="${esc(cashierTable)}" placeholder="Contoh: 04" ${cashierOrderType === 'Bawa pulang' ? 'disabled' : ''}></label></div>
        <div class="pos-lines">${cart.items.length ? cart.items.map(item => `<div class="pos-line"><div><strong>${esc(item.name)}</strong><small>${item.qty} × ${rupiah(item.price)}</small></div><b>${rupiah(item.qty * item.price)}</b><div class="pos-qty"><button data-pos-qty="${esc(item.id)}" data-delta="-1" aria-label="Kurangi ${esc(item.name)}"><i class="ph ph-minus" aria-hidden="true"></i></button><span>${item.qty}</span><button data-pos-qty="${esc(item.id)}" data-delta="1" aria-label="Tambah ${esc(item.name)}"><i class="ph ph-plus" aria-hidden="true"></i></button></div></div>`).join('') : '<div class="pos-empty"><i class="ph ph-coffee" aria-hidden="true"></i><strong>Belum ada menu</strong><small>Pilih menu untuk mulai membuat tagihan.</small></div>'}</div>
         <label class="pos-discount">Diskon<select id="posDiscount"><option value="0" ${Number(cashierDiscount) === 0 ? 'selected' : ''}>Tanpa diskon</option><option value="10" ${Number(cashierDiscount) === 10 ? 'selected' : ''}>10%</option><option value="15" ${Number(cashierDiscount) === 15 ? 'selected' : ''}>15%</option><option value="20" ${Number(cashierDiscount) === 20 ? 'selected' : ''}>20%</option></select></label>
        <div class="pos-totals"><div><span>Subtotal</span><b>${rupiah(cart.subtotal)}</b></div>${cart.discount ? `<div><span>Diskon</span><b>− ${rupiah(cart.discount)}</b></div>` : ''}<div><span>Layanan & pajak (5%)</span><b>${rupiah(cart.tax)}</b></div><div class="pos-grand"><span>Total</span><strong>${rupiah(cart.total)}</strong></div></div>
        <div class="pos-bill-actions"><button data-pos-hold ${cart.items.length ? '' : 'disabled'}>Simpan tagihan</button><button data-pos-print ${cart.items.length ? '' : 'disabled'}>Cetak nota</button></div>
          <button class="pos-charge" data-pos-charge ${cart.items.length ? '' : 'disabled'}><i class="ph ph-money" aria-hidden="true"></i><strong>Pesan</strong><b>${rupiah(cart.total)}</b></button>
        <button class="pos-clear" data-pos-clear ${cart.items.length ? '' : 'disabled'}>Kosongkan tagihan</button>
      </aside>
    </div>`;
  }

  function makeQrSessionCode() {
    const bytes = new Uint8Array(12);
    if (window.crypto?.getRandomValues) window.crypto.getRandomValues(bytes);
    else for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
    return Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
  }

  function nextQrTableNumber() {
    const key = 'barmanta_next_qr_table';
    let number = 1;
    try { number = Number(localStorage.getItem(key)) || 1; } catch (_) {}
    number = ((Math.max(1, number) - 1) % 12) + 1;
    try { localStorage.setItem(key, String(number % 12 + 1)); } catch (_) {}
    return String(number).padStart(2, '0');
  }

  function openCashierSessionQr() {
    if (typeof window.qrcode !== 'function') { toast('QR belum dapat dibuat. Periksa koneksi internet lalu coba lagi.'); return; }
    const sessionCode = makeQrSessionCode();
    const url = new URL(window.location.href);
    url.pathname = url.pathname.replace(/admin\.html$/i, 'pesan.html');
    url.search = '';
    url.searchParams.set('sesi', sessionCode);
    url.hash = '/menu';
    const typedTable = String(cashierTable || '').trim();
    const table = /^\d{1,3}$/.test(typedTable) ? typedTable : nextQrTableNumber();
    if (cashierOrderType !== 'Bawa pulang') url.searchParams.set('meja', table);
    const qr = window.qrcode(0, 'M');
    qr.addData(url.toString());
    qr.make();
    const count = qr.getModuleCount(), quiet = 4, size = count + quiet * 2;
    const cells = [];
    for (let row = 0; row < count; row++) for (let col = 0; col < count; col++) if (qr.isDark(row, col)) cells.push(`M${col + quiet},${row + quiet}h1v1h-1z`);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${cells.join('')}" fill="#102d20"/></svg>`;
    const dialog = ensureAppDialog('cashierSessionQrDialog');
    dialog.className = 'admin-dialog cashier-qr-dialog';
    dialog.innerHTML = `<button type="button" class="dialog-x" data-dialog-close aria-label="Tutup"><i class="ph ph-x" aria-hidden="true"></i></button><p class="eyebrow">Sesi pesanan baru</p><h2>Scan untuk buka menu</h2><p class="cashier-qr-table">${cashierOrderType !== 'Bawa pulang' ? `Meja <strong>${esc(table)}</strong>` : 'QR ini untuk satu sesi pelanggan'} · kode <code>${sessionCode.slice(0, 8).toUpperCase()}</code></p><img class="cashier-session-qr" alt="QR menu sesi pesanan" src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}"><label class="cashier-qr-url">Tautan sesi<input readonly value="${esc(url.toString())}"></label><div class="dialog-actions"><button type="button" data-dialog-close>Tutup</button><button type="button" class="admin-primary" data-session-print>Cetak QR</button></div><small class="cashier-qr-expiry">Gunakan QR ini untuk satu pelanggan/sesi. Tutup dialog setelah sesi dimulai.</small>`;
    dialog.querySelector('[data-session-print]').onclick = () => printSessionQr(svg, sessionCode, table, url.toString());
    dialog.showModal();
  }

  function printSessionQr(svg, sessionCode, table, url) {
    const frame = ensurePrintFrame();
    frame.onload = () => { try { frame.contentWindow.focus(); frame.contentWindow.print(); } catch (_) { toast('Cetak QR tidak didukung di perangkat ini.'); } };
    frame.srcdoc = `<!doctype html><html><head><meta charset="utf-8"><title>QR Pesanan Barmanta</title><style>body{font:16px Arial,sans-serif;text-align:center;color:#183629;margin:30px}.qr{width:310px;height:310px;margin:20px auto}code{font-size:18px}.url{font-size:11px;overflow-wrap:anywhere;max-width:520px;margin:16px auto}</style></head><body><h1>KOPI BARMANTA</h1><h2>Scan untuk buka menu</h2>${table && cashierOrderType !== 'Bawa pulang' ? `<p>Meja ${esc(table)}</p>` : ''}<img class="qr" src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}"><p>Kode sesi <code>${sessionCode.slice(0, 8).toUpperCase()}</code></p><p class="url">${esc(url)}</p></body></html>`;
  }

  function saveHeldBill() {
    const cart = cashierCartDetails();
    if (!cart.items.length) return;
    heldBills.unshift({ id: Date.now(), cart: { ...cashierCart }, discount: Number(cashierDiscount) || 0, customer: cashierCustomer, table: cashierTable, type: cashierOrderType, created: Date.now() });
    heldBills = heldBills.slice(0, 20);
    try { localStorage.setItem('barmanta_held_bills', JSON.stringify(heldBills)); } catch (_) {}
    cashierCart = {}; cashierCustomer = ''; cashierDiscount = 0;
    renderCashier(); toast('Tagihan disimpan di perangkat ini.');
  }

  function showHeldBills() {
    const dialog = ensureAppDialog('heldBillsDialog');
    dialog.className = 'admin-dialog held-bills-dialog';
    dialog.innerHTML = `<button type="button" class="dialog-x" data-dialog-close aria-label="Tutup"><i class="ph ph-x" aria-hidden="true"></i></button><h2>Tagihan tersimpan</h2><p>Pilih tagihan untuk melanjutkan pesanan.</p>${heldBills.length ? `<div class="held-bill-list">${heldBills.map((bill, i) => `<button type="button" data-open-held="${i}"><span><strong>${esc(bill.customer || 'Tanpa nama')}</strong><small>${new Date(bill.created).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} · ${bill.type || 'Makan di tempat'}</small></span><b>${rupiah(Object.entries(bill.cart).reduce((sum, [id, qty]) => sum + (state.menu.find(item => item.id === id)?.price || 0) * qty, 0))}</b></button>`).join('')}</div><button type="button" class="held-delete" data-clear-held>Hapus semua tagihan tersimpan</button>` : '<div class="empty-state">Belum ada tagihan tersimpan.</div>'}`;
    dialog.onclick = event => {
      if (event.target === dialog || event.target.closest('[data-dialog-close]')) { dialog.close(); return; }
      const held = event.target.closest('[data-open-held]');
      if (held) {
        const bill = heldBills.splice(Number(held.dataset.openHeld), 1)[0];
        if (bill) { cashierCart = bill.cart; cashierCustomer = bill.customer || ''; cashierOrderType = bill.type || 'Makan di tempat'; cashierDiscount = [0, 10, 15, 20].includes(Number(bill.discount)) ? Number(bill.discount) : 0; cashierTable = bill.table || ''; try { localStorage.setItem('barmanta_held_bills', JSON.stringify(heldBills)); } catch (_) {} dialog.close(); renderCashier(); toast('Tagihan dibuka kembali.'); }
      }
      if (event.target.closest('[data-clear-held]')) { heldBills = []; localStorage.removeItem('barmanta_held_bills'); dialog.close(); renderCashier(); toast('Tagihan tersimpan di perangkat dihapus.'); }
    };
    dialog.showModal();
  }

  function receiptBody() {
    const cart = cashierCartDetails();
    if (!cart.items.length) return '';
    const discountLabel = Number(cashierDiscount) ? `Diskon ${cashierDiscount}%` : 'Diskon';
    return `<h1>KASIR BARMANTA</h1><p>${esc(cashierOrderType)}${cashierTable ? ` · Meja ${esc(cashierTable)}` : ''}${cashierCustomer ? ` · ${esc(cashierCustomer)}` : ''}<br>${new Date().toLocaleString('id-ID')}</p>${cart.items.map(item => `<div class="row"><span>${esc(item.name)} × ${item.qty}</span><b>${rupiah(item.price * item.qty)}</b></div>`).join('')}<div class="row"><span>Subtotal</span><b>${rupiah(cart.subtotal)}</b></div>${cart.discount ? `<div class="row"><span>${discountLabel}</span><b>−${rupiah(cart.discount)}</b></div>` : ''}<div class="row"><span>Layanan & pajak</span><b>${rupiah(cart.tax)}</b></div><div class="row total"><span>Total</span><b>${rupiah(cart.total)}</b></div><p class="foot">Terima kasih sudah mampir.</p>`;
  }

  function printCashierBill() {
    const body = receiptBody();
    if (!body) return;
    const dialog = ensureAppDialog('receiptDialog');
    dialog.className = 'admin-dialog receipt-dialog';
    dialog.innerHTML = `<button type="button" class="dialog-x" data-dialog-close aria-label="Tutup"><i class="ph ph-x" aria-hidden="true"></i></button><div class="receipt-preview">${body}</div><div class="dialog-actions"><button type="button" data-dialog-close>Tutup</button><button type="button" class="admin-primary" data-print-now>Cetak nota</button></div>`;
    dialog.querySelector('[data-print-now]').onclick = printNow;
    dialog.showModal();
  }

  function printNow() {
    const body = receiptBody();
    if (!body) return;
    const frame = ensurePrintFrame();
    frame.srcdoc = `<!doctype html><html><head><meta charset="utf-8"><title>Nota Barmanta</title><style>body{font:14px Arial,sans-serif;width:280px;margin:20px auto;color:#241a12}h1{text-align:center;font-size:20px;margin:0}p{text-align:center;margin:4px 0 18px;font-size:12px}.row{display:flex;justify-content:space-between;gap:10px;padding:7px 0;border-bottom:1px dashed #bbb}.total{font-weight:bold;font-size:17px;border-top:1px solid #333;margin-top:8px;padding-top:10px}.foot{text-align:center;margin-top:22px}</style></head><body>${body}</body></html>`;
    frame.onload = () => { try { frame.contentWindow.focus(); frame.contentWindow.print(); } catch (_) { toast('Cetak tidak didukung di perangkat ini.'); } };
  }

  async function chargeCashier() {
    const cart = cashierCartDetails();
    if (!cart.items.length) return;
    const orderType = cashierOrderType;
    const table = cashierTable;
    const customer = cashierCustomer;
    const discountPercent = Number(cashierDiscount) || 0;
    const dialog = ensureAppDialog('paymentDialog');
    dialog.className = 'admin-dialog';
    dialog.innerHTML = `<button type="button" class="dialog-x" data-dialog-close aria-label="Tutup"><i class="ph ph-x" aria-hidden="true"></i></button><h2>Terima pembayaran</h2><p>Total yang harus diterima: <strong>${rupiah(cart.total)}</strong></p><form data-payment-form><div class="form-field"><label for="paymentMethod">Metode pembayaran</label><select id="paymentMethod"><option>Tunai</option><option>QRIS</option><option>Kartu debit</option></select></div><div class="dialog-actions"><button type="button" data-dialog-close>Batal</button><button class="admin-primary" type="submit">Konfirmasi pembayaran</button></div></form>`;
    const method = await new Promise(resolve => {
      let settled = false;
      const finish = value => { if (settled) return; settled = true; resolve(value); };
      dialog.onclick = event => { if (event.target === dialog || event.target.closest('[data-dialog-close]')) { dialog.close(); finish(null); } };
      dialog.onclose = () => finish(null);
      $('[data-payment-form]', dialog).onsubmit = event => { event.preventDefault(); const chosen = $('#paymentMethod', dialog).value; finish(chosen); dialog.close(); };
      if (!dialog.open) dialog.showModal();
    });
    dialog.onclick = null; dialog.onclose = null;
    if (!method || !cart.items.length) return;
    const button = $('[data-pos-charge]'); if (button) button.disabled = true;
    if (remoteReady && supabase) {
      try {
        const { data, error } = await supabase.rpc('create_staff_sale', { p_items: cart.items.map(item => ({ menu_id: item.id, quantity: item.qty })), p_payment_method: method, p_discount_percent: discountPercent });
        if (error) throw error;
        const { data: row } = await supabase.from('sales').select('*,sale_items(*)').eq('id', data.id).single();
        if (row) state.transactions.unshift({ id: row.sale_code, ts: new Date(row.sold_at).getTime(), subtotal: row.subtotal, discount: row.discount_amount || 0, tax: row.tax, total: row.total, payment: row.payment_method, channel: 'Kasir', status: row.status, orderType, table, customerName: customer, sample: false, items: (row.sale_items || []).map(item => ({ id: item.menu_id, name: item.item_name, price: item.unit_price, cost: item.cost || 0, qty: item.quantity })) });
        const orderCode = `BM-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`.toUpperCase();
        let orderWarning = '';
        try {
          const synced = await syncCashierOrder(row || data, orderCode, table, customer, orderType);
          if (!synced.ok) orderWarning = synced.error || 'Pesanan belum dapat disimpan.';
        } catch (syncError) { orderWarning = syncError.message || 'Pesanan belum dapat disimpan.'; }
        cashierCart = {}; cashierCustomer = ''; cashierDiscount = 0; cashierTable = ''; persist(); renderCashier();
        if (!orderWarning) await refreshRemoteOrders();
        toast(orderWarning ? `Pembayaran ${data.sale_code} tersimpan, tetapi pesanan belum masuk daftar: ${orderWarning}` : `Pembayaran ${data.sale_code} tersimpan · ${rupiah(data.total)}.`); return;
      } catch (error) { if (button) button.disabled = false; toast(`Pembayaran gagal disimpan: ${error.message}`); return; }
    }
    state.saleSeq = (state.saleSeq || 2600) + 1;
    const saleId = `BM-${state.saleSeq}`;
    state.orders.unshift({ id: `BM-${Date.now().toString(36).toUpperCase()}`, seq: 0, table: table || '-', customerName: customer || 'Pelanggan kasir', note: orderType, payment: method, orderType, ts: Date.now(), subtotal: cart.subtotal, discount: cart.discount, tax: cart.tax, total: cart.total, status: 'Selesai', sample: false, items: cart.items.map(item => ({ ...item })) });
    state.transactions.unshift({ id: saleId, ts: Date.now(), subtotal: cart.subtotal, discount: cart.discount, tax: cart.tax, total: cart.total, payment: method, channel: 'Kasir', status: 'Selesai', orderType, table, customerName: customer, items: cart.items.map(item => ({ ...item })), sample: false });
    cashierCart = {}; cashierCustomer = ''; cashierDiscount = 0; cashierTable = ''; persist(); renderCashier(); toast(`Pembayaran tersimpan · ${rupiah(cart.total)}.`);
  }

  async function syncCashierOrder(saleRow, orderCode, table, customer, orderType) {
    if (!supabase || !remoteReady) return { ok: false, error: 'Koneksi Supabase belum siap.' };
    if (!saleRow?.id) return { ok: false, error: 'ID transaksi kasir tidak tersedia.' };
    const note = [customer ? `Nama: ${customer}` : '', orderType].filter(Boolean).join(' · ');
    const { data, error } = await supabase.rpc('create_cashier_order', { p_sale_id: saleRow.id, p_order_code: orderCode, p_table_number: table || '-', p_customer_note: note });
    if (error) return { ok: false, error: error.message || 'Fungsi pesanan kasir belum tersedia.' };
    return { ok: true, data };
  }

  function salesIn(transactions) {
    const revenue = transactions.reduce((sum, item) => sum + item.total, 0);
    const count = transactions.length;
    const qty = transactions.reduce((sum, item) => sum + item.items.reduce((s, i) => s + i.qty, 0), 0);
    return { revenue, count, qty, average: count ? revenue / count : 0 };
  }

  function refundTotalForDay(ts) {
    const date = new Date(ts).toDateString();
    return state.transactions.filter(item => item.status === 'Refund' && new Date(item.refundedAt || item.ts).toDateString() === date).reduce((sum, item) => sum + item.total, 0);
  }

  function growth(current, previous) {
    if (!previous) return current ? 100 : 0;
    return ((current - previous) / previous) * 100;
  }

  function growthLabel(value) {
    const up = value >= 0;
    return `<small class="${up ? '' : 'down'}">${up ? '<i class="ph ph-trend-up" aria-hidden="true"></i>' : '<i class="ph ph-trend-down" aria-hidden="true"></i>'} ${Math.abs(value).toLocaleString('id-ID', { maximumFractionDigits: 1 })}% dibanding periode sebelumnya</small>`;
  }

  function transactionsForMonth(year, month) {
    return relevantTransactions().filter(item => sameMonth(item.ts, year, month));
  }

  function transactionsForYear(year) {
    return relevantTransactions().filter(item => sameYear(item.ts, year));
  }

  function dailySeries(year, month) {
    const length = new Date(year, month + 1, 0).getDate();
    const values = Array(length).fill(0);
    transactionsForMonth(year, month).forEach(item => { values[new Date(item.ts).getDate() - 1] += item.total; });
    state.transactions.filter(item => item.status === 'Refund' && sameMonth(item.refundedAt || item.ts, year, month)).forEach(item => { values[new Date(item.refundedAt || item.ts).getDate() - 1] -= item.total; });
    values.forEach((value, index) => { if (value < 0) values[index] = 0; });
    return { labels: values.map((_, i) => String(i + 1)), values };
  }

  function monthlySeries(year) {
    return { labels: MONTHS_SHORT, values: MONTHS.map((_, index) => salesIn(transactionsForMonth(year, index)).revenue) };
  }

  function chartSvg(labels, values, target, title, labelEvery = 1) {
    const width = 720, height = 224, left = 52, right = 13, top = 13, bottom = 29;
    const plotW = width - left - right, plotH = height - top - bottom;
    const max = Math.max(...values, target, 1) * 1.13;
    const x = index => left + (labels.length === 1 ? plotW / 2 : (plotW / (labels.length - 1)) * index);
    const y = value => top + plotH - (Math.max(0, value) / max) * plotH;
    let grid = '';
    for (let i = 0; i <= 4; i++) {
      const val = (max / 4) * i;
      const yy = y(val);
      grid += `<line class="grid-line" x1="${left}" y1="${yy}" x2="${width - right}" y2="${yy}"/><text x="${left - 8}" y="${yy + 3}" text-anchor="end">${val >= 1000000 ? (val / 1000000).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + ' jt' : val >= 1000 ? Math.round(val / 1000) + ' rb' : Math.round(val)}</text>`;
    }
    const step = plotW / labels.length;
    const barWidth = Math.max(4, Math.min(22, step * 0.52));
    const bars = values.map((value, index) => {
      const xx = left + step * index + (step - barWidth) / 2;
      const yy = y(value);
      return `<rect class="bar-actual" x="${xx.toFixed(2)}" y="${yy.toFixed(2)}" width="${barWidth.toFixed(2)}" height="${Math.max(0, y(0) - yy).toFixed(2)}" rx="3"><title>${esc(title)} · ${esc(labels[index])}: ${rupiah(value)}</title></rect>`;
    }).join('');
    const tickLabels = labels.map((label, index) => (index % labelEvery === 0 || index === labels.length - 1) ? `<text x="${x(index).toFixed(1)}" y="${height - 7}" text-anchor="middle">${esc(label)}</text>` : '').join('');
    return `<svg class="sales-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(title)}">${grid}${bars}<line class="trend-line" x1="${left}" y1="${y(target).toFixed(2)}" x2="${width - right}" y2="${y(target).toFixed(2)}" stroke-dasharray="5 4"/>${tickLabels}</svg>`;
  }

  function categorySummary(transactions) {
    const map = new Map();
    transactions.forEach(tx => tx.items.forEach(item => {
      const menuItem = state.menu.find(x => x.id === item.id);
      const cat = menuItem ? menuItem.cat : 'Lainnya';
      map.set(cat, (map.get(cat) || 0) + item.price * item.qty);
    }));
    return [...map.entries()].map(([name, amount]) => ({ name, amount })).sort((a, b) => b.amount - a.amount);
  }

  function donutHtml(transactions) {
    const data = categorySummary(transactions);
    const total = data.reduce((sum, item) => sum + item.amount, 0);
    let cursor = 0;
    const stops = data.map((item, index) => {
      const start = cursor;
      cursor += total ? (item.amount / total) * 360 : 0;
      return `${CAT_COLORS[index % CAT_COLORS.length]} ${start.toFixed(1)}deg ${cursor.toFixed(1)}deg`;
    }).join(', ');
    const background = total ? `conic-gradient(${stops})` : '#e8ede3';
    const legend = data.length ? data.map((item, index) => `<div><i style="background:${CAT_COLORS[index % CAT_COLORS.length]}"></i><span style="margin:0;color:var(--ink-soft)">${esc(item.name)}</span><strong>${total ? Math.round(item.amount / total * 100) : 0}%</strong><span>${rupiah(item.amount)}</span></div>`).join('') : '<div style="display:block;color:var(--muted)">Belum ada penjualan pada periode ini.</div>';
    return `<div class="donut-wrap"><div class="donut" style="background:${background}"><div class="donut-center"><strong>${transactions.reduce((sum, tx) => sum + tx.items.reduce((s, item) => s + item.qty, 0), 0)}</strong><small>item terjual</small></div></div><div class="donut-legend">${legend}</div></div>`;
  }

  function topProductsHtml(transactions) {
    const map = new Map();
    transactions.forEach(tx => tx.items.forEach(item => {
      const existing = map.get(item.id) || { name: item.name, qty: 0, revenue: 0 };
      existing.qty += item.qty; existing.revenue += item.price * item.qty;
      map.set(item.id, existing);
    }));
    const top = [...map.values()].sort((a, b) => b.qty - a.qty).slice(0, 5);
    return top.length ? top.map((item, index) => `<div class="top-product"><span class="top-product-rank">${index + 1}</span><div class="top-product-name"><strong>${esc(item.name)}</strong><small>${item.qty} terjual</small></div><b>${rupiah(item.revenue)}</b></div>`).join('') : '<div class="empty-state">Belum ada produk terjual pada periode ini.</div>';
  }

  function transactionRows(transactions, limit = 8) {
    if (!transactions.length) return '<tr><td colspan="6" style="text-align:center;color:var(--muted);padding:25px">Belum ada transaksi pada periode ini.</td></tr>';
    return [...transactions].sort((a, b) => b.ts - a.ts).slice(0, limit).map(tx => `<tr><td><strong>${esc(tx.id)}</strong></td><td>${formatDateShort(tx.ts)}, ${formatTime(tx.ts)}</td><td>${tx.items.map(item => esc(item.name)).slice(0, 2).join(', ')}${tx.items.length > 2 ? ` +${tx.items.length - 2}` : ''}</td><td>${esc(tx.channel || 'Kasir')}</td><td>${esc(tx.payment)}</td><td><strong>${rupiah(tx.total)}</strong></td></tr>`).join('');
  }

  function sampleNote() {
    return state.transactions.some(tx => tx.sample) ? `<div class="admin-note"><b>Mode contoh.</b> Angka penjualan yang memakai transaksi awal adalah data ilustrasi untuk memperlihatkan cara dashboard membaca laporan. Transaksi yang Anda catat sendiri tidak diberi tanda contoh. <button class="admin-secondary" data-action="clear-sample" style="margin-left:auto;white-space:nowrap">Mulai data nyata</button></div>` : '';
  }

  function renderOverview() {
    const now = new Date();
    adminYear = now.getFullYear(); adminMonth = now.getMonth();
    const current = transactionsForMonth(adminYear, adminMonth);
    const previousDate = new Date(adminYear, adminMonth - 1, 1);
    const previous = transactionsForMonth(previousDate.getFullYear(), previousDate.getMonth());
    const currentStats = salesIn(current);
    const previousStats = salesIn(previous);
    const daily = dailySeries(adminYear, adminMonth);
    const todayRefunds = refundTotalForDay(Date.now());
    const dim = new Date(adminYear, adminMonth + 1, 0).getDate();
    const dailyTarget = (state.monthlyTarget || MONTHLY_TARGET) / dim;
    const progress = Math.min(100, currentStats.revenue / (state.monthlyTarget || MONTHLY_TARGET) * 100);
    const pendingCount = state.orders.filter(order => !['Selesai', 'Refund', 'Batal'].includes(order.status)).length;
    const growthRevenue = growth(currentStats.revenue, previousStats.revenue);
    $('#adminOverview').innerHTML = `
      <div class="admin-kpis">
        <article class="kpi"><div class="kpi-top"><span>Penjualan ${MONTHS[adminMonth]}</span><span class="kpi-icon"><i class="ph ph-arrow-up-right" aria-hidden="true"></i></span></div><strong>${rupiah(currentStats.revenue)}</strong>${todayRefunds ? `<small class="refund-day-note">Refund hari ini: −${rupiah(todayRefunds)}</small>` : ''}${growthLabel(growthRevenue)}</article>
        <article class="kpi"><div class="kpi-top"><span>Jumlah transaksi</span><span class="kpi-icon"><i class="ph ph-receipt" aria-hidden="true"></i></span></div><strong>${currentStats.count}</strong><small>${MONTHS[adminMonth]} ${adminYear}${pendingCount ? ` · ${pendingCount} pesanan antre` : ''}</small></article>
        <article class="kpi"><div class="kpi-top"><span>Rata-rata transaksi</span><span class="kpi-icon"><i class="ph ph-chart-donut" aria-hidden="true"></i></span></div><strong>${rupiah(currentStats.average)}</strong><small>Nilai belanja per pesanan</small></article>
        <article class="kpi"><div class="kpi-top"><span>Item terjual</span><span class="kpi-icon"><i class="ph ph-coffee" aria-hidden="true"></i></span></div><strong>${currentStats.qty}</strong><small>Total gelas &amp; tambahan</small></article>
      </div>
      <div class="admin-grid">
        <article class="admin-card">
          <div class="admin-card-head"><div><h2>Grafik penjualan harian</h2><p>${MONTHS[adminMonth]} ${adminYear} · total per hari</p></div><span class="status">Selesai</span></div>
          <div class="chart-legend"><span><i></i>Penjualan aktual</span><span><i class="line-key"></i>Target harian ${compactRupiah(dailyTarget)}</span></div>
          ${chartSvg(daily.labels, daily.values, dailyTarget, `Penjualan harian ${MONTHS[adminMonth]} ${adminYear}`, 3)}
        </article>
        <div class="admin-side-stack">
          <article class="admin-card">
            <div class="admin-card-head"><div><h3>Target bulanan</h3><p>${MONTHS[adminMonth]} ${adminYear}</p></div><button class="admin-secondary" data-action="edit-target">Ubah</button></div>
            <div class="target-row"><span>${Math.round(progress)}% tercapai</span><strong>${compactRupiah(currentStats.revenue)} / ${compactRupiah(state.monthlyTarget || MONTHLY_TARGET)}</strong></div>
            <div class="target-bar"><span style="width:${progress}%"></span></div>
            <p style="margin:0;color:var(--muted);font-size:9px">Kurang ${rupiah(Math.max(0, (state.monthlyTarget || MONTHLY_TARGET) - currentStats.revenue))} lagi untuk mencapai target.</p>
          </article>
          <article class="admin-card"><div class="admin-card-head"><div><h3>Penjualan per kategori</h3><p>Kontribusi menu ${MONTHS[adminMonth]}</p></div></div>${donutHtml(current)}</article>
        </div>
      </div>
      <div class="admin-grid admin-grid-even">
        <article class="admin-card"><div class="admin-card-head"><div><h2>Menu terlaris</h2><p>Berdasarkan jumlah item terjual bulan ini</p></div></div>${topProductsHtml(current)}</article>
        <article class="admin-card"><div class="admin-card-head"><div><h2>Transaksi terbaru</h2><p>Pembayaran yang sudah tercatat</p></div><button class="admin-secondary" data-goto-admin="sales">Lihat laporan <i class="ph ph-arrow-right" aria-hidden="true"></i></button></div><div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>No. transaksi</th><th>Waktu</th><th>Menu</th><th>Saluran</th><th>Bayar</th><th>Total</th></tr></thead><tbody>${transactionRows(current, 6)}</tbody></table></div></article>
      </div>
      ${sampleNote()}`;
  }

  function renderSales() {
    const years = [...new Set([...state.transactions.map(tx => new Date(tx.ts).getFullYear()), new Date().getFullYear()])].sort((a, b) => b - a);
    if (!years.includes(salesYear)) salesYear = years[0];
    const yearOptions = years.map(year => `<option value="${year}" ${year === salesYear ? 'selected' : ''}>${year}</option>`).join('');
    const monthOptions = MONTHS.map((name, index) => `<option value="${index}" ${index === salesMonth ? 'selected' : ''}>${name}</option>`).join('');
    let periodTransactions, previousTransactions, subtitle, chartTitle, chartLabels, chartValues, chartTarget, labelEvery;
    if (salesPeriod === 'month') {
      periodTransactions = transactionsForMonth(salesYear, salesMonth);
      const prevDate = new Date(salesYear, salesMonth - 1, 1);
      previousTransactions = transactionsForMonth(prevDate.getFullYear(), prevDate.getMonth());
      const daily = dailySeries(salesYear, salesMonth);
      chartLabels = daily.labels; chartValues = daily.values;
      chartTarget = (state.monthlyTarget || MONTHLY_TARGET) / new Date(salesYear, salesMonth + 1, 0).getDate();
      chartTitle = `Penjualan harian ${MONTHS[salesMonth]} ${salesYear}`;
      subtitle = `${MONTHS[salesMonth]} ${salesYear} · ${new Date(salesYear, salesMonth + 1, 0).getDate()} hari`;
      labelEvery = 3;
    } else {
      periodTransactions = transactionsForYear(salesYear);
      const prev = transactionsForYear(salesYear - 1);
      previousTransactions = prev;
      const yearly = monthlySeries(salesYear);
      chartLabels = yearly.labels; chartValues = yearly.values; chartTarget = state.monthlyTarget || MONTHLY_TARGET;
      chartTitle = `Penjualan bulanan ${salesYear}`;
      subtitle = `Tahun ${salesYear} · Januari sampai Desember`;
      labelEvery = 1;
    }
    const current = salesIn(periodTransactions);
    const previous = salesIn(previousTransactions);
    const growthValue = growth(current.revenue, previous.revenue);
    const periodLabel = salesPeriod === 'month' ? `${MONTHS[salesMonth]} ${salesYear}` : `Tahun ${salesYear}`;
    const payments = ['Tunai', 'QRIS', 'Kartu debit'];
    const paymentRows = payments.map(payment => {
      const list = periodTransactions.filter(tx => tx.payment === payment);
      const value = list.reduce((sum, tx) => sum + tx.total, 0);
      const share = current.revenue ? value / current.revenue * 100 : 0;
      return `<div class="target-row"><span>${payment} <small>(${list.length} transaksi)</small></span><strong>${Math.round(share)}% · ${compactRupiah(value)}</strong></div><div class="target-bar"><span style="width:${share}%"></span></div>`;
    }).join('');
    const rows = MONTHS.map((name, index) => {
      const tx = transactionsForMonth(salesYear, index);
      const stats = salesIn(tx);
      const prevDate = new Date(salesYear, index - 1, 1);
      const prevStats = salesIn(transactionsForMonth(prevDate.getFullYear(), prevDate.getMonth()));
      const g = growth(stats.revenue, prevStats.revenue);
      return `<tr class="${salesPeriod === 'month' && index === salesMonth ? 'current-row' : ''}"><td><strong>${name}</strong></td><td>${rupiah(stats.revenue)}</td><td>${stats.count}</td><td>${rupiah(stats.average)}</td><td>${stats.revenue ? `${g >= 0 ? '<i class="ph ph-trend-up" aria-hidden="true"></i>' : '<i class="ph ph-trend-down" aria-hidden="true"></i>'} ${Math.abs(g).toLocaleString('id-ID', { maximumFractionDigits: 1 })}%` : '—'}</td><td>${compactRupiah(stats.qty ? stats.revenue / stats.qty : 0)}</td></tr>`;
    }).join('');
    $('#adminSales').innerHTML = `
      <div class="sales-toolbar">
        <div class="period-tabs" role="group" aria-label="Periode laporan"><button class="${salesPeriod === 'month' ? 'active' : ''}" data-sales-period="month">Bulanan</button><button class="${salesPeriod === 'year' ? 'active' : ''}" data-sales-period="year">Tahunan</button></div>
        <div class="toolbar-actions">
          ${salesPeriod === 'month' ? `<select class="admin-select" id="salesMonth" aria-label="Pilih bulan">${monthOptions}</select>` : ''}
          <select class="admin-select" id="salesYear" aria-label="Pilih tahun">${yearOptions}</select>
          <button class="admin-secondary" id="exportCsv" type="button"><i class="ph ph-download-simple" aria-hidden="true"></i> Ekspor CSV</button>
        </div>
      </div>
      <div class="monthly-summary">
        <div class="monthly-stat"><span>Total penjualan ${periodLabel}</span><strong>${rupiah(current.revenue)}</strong><small>${current.count} transaksi selesai</small></div>
        <div class="monthly-stat"><span>Pertumbuhan omzet</span><strong>${growthValue >= 0 ? '+' : ''}${growthValue.toLocaleString('id-ID', { maximumFractionDigits: 1 })}%</strong><small>Dibanding periode sebelumnya</small></div>
        <div class="monthly-stat"><span>Rata-rata per transaksi</span><strong>${rupiah(current.average)}</strong><small>${current.qty} item terjual</small></div>
      </div>
      <article class="admin-card" style="margin-bottom:14px">
        <div class="admin-card-head"><div><h2>${chartTitle}</h2><p>${subtitle}</p></div><span class="status">${salesPeriod === 'month' ? 'Laporan bulanan' : 'Laporan tahunan'}</span></div>
        <div class="chart-legend"><span><i></i>Penjualan aktual</span><span><i class="line-key"></i>Target ${salesPeriod === 'month' ? 'harian' : 'bulanan'}</span></div>
        ${chartSvg(chartLabels, chartValues, chartTarget, chartTitle, labelEvery)}
      </article>
      <div class="admin-grid admin-grid-even" style="margin-bottom:14px">
        <article class="admin-card"><div class="admin-card-head"><div><h2>Komposisi kategori</h2><p>Kontribusi omzet item pada periode terpilih</p></div></div>${donutHtml(periodTransactions)}</article>
        <article class="admin-card"><div class="admin-card-head"><div><h2>Metode pembayaran</h2><p>Sebaran nilai transaksi ${periodLabel}</p></div></div>${paymentRows}</article>
      </div>
      <div class="admin-grid">
        <article class="admin-card"><div class="admin-card-head"><div><h2>Rekap penjualan bulanan ${salesYear}</h2><p>Total omzet, jumlah transaksi, rata-rata nilai belanja, dan pertumbuhan antarbulan</p></div></div><div class="admin-table-wrap"><table class="admin-table monthly-table"><thead><tr><th>Bulan</th><th>Omzet</th><th>Transaksi</th><th>Rata-rata</th><th>Pertumbuhan</th><th>Rata-rata / item</th></tr></thead><tbody>${rows}</tbody></table></div></article>
        <div class="admin-side-stack"><article class="admin-card"><div class="admin-card-head"><div><h3>Produk teratas</h3><p>${periodLabel}</p></div></div>${topProductsHtml(periodTransactions)}</article><article class="admin-card"><div class="admin-card-head"><div><h3>Transaksi terbaru</h3><p>Ditampilkan maksimal 6 baris</p></div></div>${transactionRows(periodTransactions, 6)}</article></div>
      </div>
      ${sampleNote()}`;
  }

  function renderProductsAdmin() {
     $('#adminProducts').innerHTML = `<article class="admin-card"><div class="admin-card-head"><div><h2>Daftar menu &amp; produk</h2><p>${state.menu.length} item · harga dapat diubah, produk dapat ditandai habis</p></div><span class="status">${remoteReady ? 'Tersinkron ke web pelanggan' : 'Tersimpan di perangkat'}</span></div><div class="product-admin-grid">${state.menu.map(item => `<div class="product-admin-row"><span class="product-admin-thumb">${esc(item.name.charAt(0))}</span><div><strong>${esc(item.name)} ${item.available ? '' : '<span class="status cancelled">Habis</span>'}</strong><small>${esc(item.cat)} · HPP ${Number(item.cost) ? rupiah(item.cost) : 'belum diisi'}</small></div><b>${rupiah(item.price)}</b><button data-edit-product="${esc(item.id)}">Ubah</button></div>`).join('')}</div><div class="admin-note"><b>Menu disalin dari foto papan Barmanta.</b> HPP adalah data internal—isi dari biaya resep sebenarnya agar laba yang dihitung akurat.</div></article>`;
  }

  function renderFinance() {
    const date = new Date(adminYear, adminMonth, 1);
    const monthTx = transactionsForMonth(date.getFullYear(), date.getMonth());
    const monthExpenses = (state.expenses || []).filter(item => sameMonth(item.ts, date.getFullYear(), date.getMonth()));
    const revenue = monthTx.reduce((sum, tx) => sum + tx.subtotal - (tx.discount || 0), 0);
    const itemCount = monthTx.reduce((sum, tx) => sum + tx.items.reduce((part, line) => part + Number(line.qty || 0), 0), 0);
    const cogs = monthTx.reduce((sum, tx) => sum + tx.items.reduce((part, line) => part + (Number(line.cost) || 0) * line.qty, 0), 0);
    const expenseTotal = monthExpenses.reduce((sum, item) => sum + Number(item.amount || 0), 0);
    const known = monthTx.reduce((sum, tx) => sum + tx.items.reduce((part, line) => part + (Number(line.cost) > 0 ? line.qty : 0), 0), 0);
    const grossProfit = revenue - cogs;
    const operatingProfit = grossProfit - expenseTotal;
    const missing = Math.max(0, itemCount - known);
    $('#adminFinance').innerHTML = renderHppPanel() + `<div class="monthly-summary"><div class="monthly-stat"><span>Omzet sebelum pajak · ${MONTHS[date.getMonth()]}</span><strong>${rupiah(revenue)}</strong><small>${monthTx.length} transaksi selesai</small></div><div class="monthly-stat"><span>HPP tercatat</span><strong>${rupiah(cogs)}</strong><small>${known} dari ${itemCount} item terjual punya HPP</small></div><div class="monthly-stat"><span>Pengeluaran operasional</span><strong>${rupiah(expenseTotal)}</strong><small>${monthExpenses.length} catatan · tersimpan di perangkat ini</small></div></div><article class="admin-card"><div class="admin-card-head"><div><h2>Laba rugi operasional</h2><p>${MONTHS[date.getMonth()]} ${date.getFullYear()} · estimasi dari data yang tercatat</p></div><button class="admin-primary" data-add-expense><i class="ph ph-plus" aria-hidden="true"></i> Catat pengeluaran</button></div><div class="finance-lines"><div><span>Omzet (subtotal dikurangi diskon)</span><b>${rupiah(revenue)}</b></div><div><span>HPP tercatat</span><b>− ${rupiah(cogs)}</b></div><div class="finance-net"><span>Laba kotor (sebelum biaya operasional)</span><strong>${rupiah(grossProfit)}</strong></div><div><span>Pengeluaran operasional</span><b>− ${rupiah(expenseTotal)}</b></div><div class="finance-net"><span>Estimasi laba operasional</span><strong>${rupiah(operatingProfit)}</strong></div></div><p class="admin-note"><b>${missing ? `${missing} item belum memiliki HPP.` : 'HPP lengkap untuk item terjual.'}</b> HPP yang kosong dihitung Rp 0 dan laba di atas berpotensi terlalu tinggi. Pajak layanan tidak dihitung sebagai pendapatan; transaksi refund dikecualikan. Angka belum termasuk biaya lain yang tidak dicatat.</p></article><article class="admin-card"><div class="admin-card-head"><div><h2>Pengeluaran ${MONTHS[date.getMonth()]}</h2><p>Catatan pengeluaran pada perangkat ini</p></div></div>${monthExpenses.length ? `<div class="finance-expenses">${monthExpenses.sort((a,b)=>b.ts-a.ts).map(item=>`<div><span><strong>${esc(item.name)}</strong><small>${formatDateShort(item.ts)} · ${esc(item.note || item.category)}</small></span><b>${rupiah(item.amount)}</b><button data-delete-expense="${esc(item.id)}" aria-label="Hapus ${esc(item.name)}">Hapus</button></div>`).join('')}</div>` : '<div class="empty-state">Belum ada pengeluaran pada bulan ini.</div>'}</article>`;
  }

  function addExpense() {
    const dialog = ensureAppDialog('expenseDialog');
    dialog.className = 'admin-dialog';
    dialog.innerHTML = `<button type="button" class="dialog-x" data-dialog-close aria-label="Tutup"><i class="ph ph-x" aria-hidden="true"></i></button><h2>Catat pengeluaran</h2><p>Tambahkan biaya operasional kedai.</p><form data-expense-form><div class="form-field"><label>Nama pengeluaran</label><input name="name" maxlength="60" placeholder="Contoh: Biji kopi" required></div><div class="form-grid"><div class="form-field"><label>Kategori</label><select name="category"><option>Bahan baku</option><option>Operasional</option><option>Gaji</option><option>Sewa</option><option>Lainnya</option></select></div><div class="form-field"><label>Jumlah (Rupiah)</label><input name="amount" type="number" min="1" step="500" required></div></div><div class="form-field"><label>Catatan</label><input name="note" maxlength="120"></div><div class="dialog-actions"><button type="button" data-dialog-close>Batal</button><button class="admin-primary">Simpan pengeluaran</button></div></form>`;
    dialog.showModal();
    $('[data-expense-form]', dialog).onsubmit = event => { event.preventDefault(); const data = new FormData(event.currentTarget); state.expenses ||= []; state.expenses.push({ id: `EXP-${Date.now()}`, name: String(data.get('name')).trim(), category: String(data.get('category')), amount: Number(data.get('amount')), note: String(data.get('note') || '').trim(), ts: Date.now() }); persist(); dialog.close(); renderFinance(); toast('Pengeluaran dicatat.'); };
  }

  function orderCustomerInfo(order) {
    const raw = String(order.note || '');
    let note = raw;
    let name = String(order.customerName || '').trim();
    const nameMatch = raw.match(/(?:^| · )Nama:\s*([^·]+?)(?= · |$)/i);
    if (nameMatch) { if (!name) name = nameMatch[1].trim(); note = note.replace(nameMatch[0], '').replace(/^ · | · $/g, '').trim(); }
    const paymentMatch = note.match(/(?:^| · )Pembayaran pilihan:\s*([^·]+?)(?:\s*\(mockup\))?(?= · |$)/i);
    const paymentChoice = paymentMatch ? paymentMatch[1].trim() : '';
    if (paymentMatch) note = note.replace(paymentMatch[0], '').replace(/^ · | · $/g, '').trim();
    const sessionMatch = note.match(/(?:^| · )Sesi QR [A-F0-9]{8}/i);
    if (sessionMatch) note = note.replace(sessionMatch[0], '').replace(/^ · | · $/g, '').trim();
    return { name, note, paymentChoice };
  }

  function statusClass(status) {
    return status === 'Baru' ? 'pending' : status === 'Diproses' ? 'processing' : status === 'Refund' ? 'refund' : '';
  }

  function renderOrdersAdmin() {
    const orders = [...state.orders].sort((a, b) => b.ts - a.ts);
    const nextLabel = { 'Baru': 'Mulai proses', 'Diproses': 'Tandai siap', 'Siap': 'Selesaikan pesanan' };
    $('#adminOrders').innerHTML = orders.length ? orders.map(order => {
      const info = orderCustomerInfo(order);
      const items = order.items.map(item => `<li><span>${esc(item.name)}</span><b>× ${item.qty}</b></li>`).join('');
      const paymentLine = info.paymentChoice ? `<div class="order-payment-choice"><span>Pilihan pembayaran</span><strong>${esc(info.paymentChoice)} <small>mockup</small></strong></div>` : '';
      return `<article class="order-admin-card ${order.status === 'Refund' ? 'is-refund' : ''}">
        <div class="order-admin-main">
          <div class="order-admin-head"><strong>${esc(order.id)}</strong>${order.sample ? '<span class="order-data-tag">Data contoh</span>' : ''}<small>${formatDateLong(order.ts)} pukul ${formatTime(order.ts)}</small></div>
          <div class="order-info-grid">
            <div class="order-info-cell"><span>Nama customer</span><strong>${esc(info.name || 'Belum diisi')}</strong></div>
            <div class="order-info-cell"><span>Nomor meja</span><strong>${esc(order.table || '-')}</strong></div>
            ${order.sessionCode ? `<div class="order-info-cell"><span>Kode QR</span><strong>${esc(order.sessionCode.slice(0, 8).toUpperCase())}</strong></div>` : ''}
          </div>
          <div class="order-detail-grid">
            <div class="order-items-panel"><span>Rincian pesanan</span><ul>${items}</ul></div>
            <div class="order-note ${info.note ? '' : 'is-empty'}"><span>Keterangan customer</span><p>${esc(info.note || 'Tidak ada keterangan tambahan.')}</p>${paymentLine}</div>
          </div>
        </div>
        <div class="order-admin-side">
          <b>${rupiah(order.total)}</b>
          <span class="status ${statusClass(order.status)}">${esc(order.status)}</span>
          ${order.status === 'Refund' ? '<small class="order-refunded-label">Dana sudah dikembalikan</small>' : `${order.status !== 'Selesai' ? `<button class="order-action-btn" data-advance-order="${esc(order.id)}">${nextLabel[order.status]} <i class="ph ph-arrow-right" aria-hidden="true"></i></button>` : ''}<button class="order-refund-btn" data-refund-order="${esc(order.id)}">Refund</button>`}
        </div>
      </article>`;
    }).join('') : '<div class="empty-state"><strong>Belum ada pesanan masuk.</strong>Pesanan dari halaman Menu pelanggan akan muncul di sini.</div>';
  }

  function renderAdmin() {
    const pill = $('#dataPill');
    if (pill) pill.textContent = remoteReady ? 'Supabase · data nyata' : (state.transactions.some(tx => tx.sample) ? 'Mode contoh · data ilustrasi' : 'Data lokal perangkat');
    const pending = state.orders.filter(order => !['Selesai', 'Refund', 'Batal'].includes(order.status)).length;
    const badge = $('#navOrderCount');
    if (badge) { badge.textContent = pending; badge.style.display = pending ? 'grid' : 'none'; }
    if (currentView !== 'admin') return;
    $$('[data-admin]').forEach(button => button.classList.toggle('active', button.dataset.admin === adminPage));
    $$('[data-admin-page]').forEach(section => { section.hidden = section.dataset.adminPage !== adminPage; });
    if (adminPage === 'overview') renderOverview();
    else if (adminPage === 'cashier') renderCashier();
    else if (adminPage === 'sales') renderSales();
    else if (adminPage === 'products') renderProductsAdmin();
    else if (adminPage === 'orders') renderOrdersAdmin();
    else if (adminPage === 'finance') renderFinance();
  }

  function advanceOrder(id) {
    const order = state.orders.find(item => item.id === id);
    if (!order) return;
    const statuses = ['Baru', 'Diproses', 'Siap', 'Selesai'];
    const index = statuses.indexOf(order.status);
    if (index < 0 || index === statuses.length - 1) return;
    order.status = statuses[index + 1];
    if (remoteReady && order.remoteId) {
      supabase.from('orders').update({ status: order.status, updated_at: new Date().toISOString() }).eq('id', order.remoteId)
        .then(async ({ error }) => { if (error) toast(`Status gagal diperbarui: ${error.message}`); else if (order.status === 'Selesai') { await recordSaleFromOrder(order); await refreshRemoteOrders(); } });
      renderAdmin();
      toast(`${order.id} sekarang berstatus ${order.status}.`);
      return;
    }
    if (order.status === 'Selesai') {
      const duplicate = state.transactions.some(tx => tx.id === `BM-${order.id}`);
      if (!duplicate) state.transactions.unshift({ id: `BM-${order.id}`, ts: Date.now(), subtotal: order.subtotal, tax: order.tax, total: order.total, payment: order.payment === 'Bayar di kasir' ? 'Tunai' : order.payment, channel: 'QR Meja', status: 'Selesai', items: order.items.map(item => ({ ...item })), sample: !!order.sample });
    }
    persist();
    renderAdmin();
    renderActiveOrder();
    toast(order.status === 'Selesai' ? `${order.id} selesai dan masuk ke laporan penjualan.` : `${order.id} sekarang berstatus ${order.status}.`);
  }

  function openRefundDialog(id) {
    const order = state.orders.find(item => item.id === id);
    if (!order || order.status === 'Refund') return;
    const info = orderCustomerInfo(order);
    const dialog = ensureAppDialog('refundOrderDialog');
    dialog.className = 'admin-dialog refund-order-dialog';
    dialog.innerHTML = `<button type="button" class="dialog-x" data-refund-cancel aria-label="Tutup"><i class="ph ph-x" aria-hidden="true"></i></button><p class="eyebrow">Refund pesanan</p><h2>Catat refund untuk ${esc(order.id)}?</h2><div class="confirm-order-summary"><div><span>Customer</span><strong>${esc(info.name || 'Belum diisi')}</strong></div><div><span>Nomor meja</span><strong>${esc(order.table || '-')}</strong></div><div><span>Nominal refund</span><strong>${rupiah(order.total)}</strong></div></div><p class="refund-warning">Pesanan akan ditandai Refund dan nominalnya dikeluarkan dari pendapatan harian. Tindakan ini tidak dapat dibatalkan dari dashboard.</p><div class="dialog-actions"><button type="button" data-refund-cancel>Batal</button><button type="button" class="refund-confirm-btn" data-refund-confirm="${esc(order.id)}">Ya, catat refund</button></div>`;
    dialog.querySelectorAll('[data-refund-cancel]').forEach(button => button.addEventListener('click', () => dialog.close()));
    dialog.querySelector('[data-refund-confirm]').addEventListener('click', async event => {
      const button = event.currentTarget;
      button.disabled = true;
      const ok = await refundOrder(order.id);
      if (ok) dialog.close();
      else button.disabled = false;
    });
    dialog.showModal();
  }

  async function refundOrder(id) {
    const order = state.orders.find(item => item.id === id);
    if (!order || order.status === 'Refund') return false;
    const linkedTx = state.transactions.find(tx => (order.remoteId && tx.orderId === order.remoteId) || tx.id === `BM-${order.id}`);
    if (remoteReady && supabase && order.remoteId) {
      const { error: saleError } = await supabase.rpc('refund_sale', { p_order_id: order.remoteId, p_sale_code: linkedTx?.id || '' });
      if (saleError && /could not find the function|schema cache/i.test(saleError.message || '')) {
        const { error } = await supabase.from('orders').update({ status: 'Refund', updated_at: new Date().toISOString() }).eq('id', order.remoteId);
        if (error) { toast(`Refund gagal dicatat: ${error.message}`); return false; }
        if (linkedTx && !linkedTx.id.startsWith('BM-')) {
          const { error: fallbackError } = await supabase.from('sales').update({ status: 'Refund' }).eq('sale_code', linkedTx.id);
          if (fallbackError) toast(`Status pesanan tersimpan, tetapi refund penjualan perlu dicek: ${fallbackError.message}`);
        }
      } else if (saleError) { toast(`Refund gagal dicatat: ${saleError.message}`); return false; }
    }
    order.status = 'Refund';
    order.refundedAt = Date.now();
    if (linkedTx) { linkedTx.status = 'Refund'; linkedTx.refundedAt = order.refundedAt; }
    persist();
    if (adminPage === 'orders') renderOrdersAdmin(); else renderAdmin();
    renderActiveOrder();
    toast(`${order.id} dicatat refund dan dikeluarkan dari pendapatan.`);
    return true;
  }

  async function recordSaleFromOrder(order) {
      const { error } = await supabase.rpc('record_order_sale', { p_order_id: order.remoteId, p_payment_method: 'Tunai' });
    if (error && /could not find the function|schema cache/i.test(error.message || '')) {
      const fallback = await supabase.rpc('create_staff_sale', { p_items: order.items.map(item => ({ menu_id: item.id, quantity: item.qty })), p_payment_method: 'Tunai' });
      if (fallback.error) { toast(`Pesanan selesai, tetapi pencatatan penjualan gagal: ${fallback.error.message}`); return; }
    } else if (error) { toast(`Pesanan selesai, tetapi pencatatan penjualan gagal: ${error.message}`); return; }
    const [saleResult, orderResult] = await Promise.all([
      supabase.from('sales').select('*,sale_items(*)').order('sold_at', { ascending: false }),
      supabase.from('orders').select('*,order_items(*)').order('created_at', { ascending: false }).limit(200)
    ]);
    if (!saleResult.error) state.transactions = (saleResult.data || []).map(row => ({ id: row.sale_code, orderId: row.order_id, ts: new Date(row.sold_at).getTime(), subtotal: row.subtotal, discount: row.discount_amount || 0, tax: row.tax, total: row.total, payment: row.payment_method, channel: row.channel, status: row.status, sample: false, items: (row.sale_items || []).map(item => ({ id: item.menu_id, name: item.item_name, price: item.unit_price, cost: item.cost || 0, qty: item.quantity })) }));
    if (!orderResult.error) state.orders = (orderResult.data || []).map(row => ({ id: row.order_code, table: row.table_number, note: row.customer_note || '', sessionCode: row.session_code || '', ts: new Date(row.created_at).getTime(), subtotal: row.subtotal, tax: row.tax, total: row.total, payment: row.payment_method, status: row.status, sample: false, remoteId: row.id, items: (row.order_items || []).map(item => ({ id: item.menu_id, name: item.item_name, price: item.unit_price, cost: item.cost || 0, qty: item.quantity })) }));
    persist(); renderAdmin();
  }

  function exportCsv() {
    const rows = [['Bulan', 'Omzet', 'Transaksi', 'Rata-rata', 'Pertumbuhan (%)', 'Rata-rata per item']];
    MONTHS.forEach((name, index) => {
      const stats = salesIn(transactionsForMonth(salesYear, index));
      const prev = new Date(salesYear, index - 1, 1);
      const prevStats = salesIn(transactionsForMonth(prev.getFullYear(), prev.getMonth()));
      rows.push([`${name} ${salesYear}`, Math.round(stats.revenue), stats.count, Math.round(stats.average), stats.revenue ? growth(stats.revenue, prevStats.revenue).toFixed(1) : '', Math.round(stats.qty ? stats.revenue / stats.qty : 0)]);
    });
    const csv = '\uFEFF' + rows.map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(';')).join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `rekap-penjualan-barmanta-${salesYear}${state.transactions.some(tx => tx.sample) ? '-termasuk-contoh' : ''}.csv`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast(`Rekap bulanan ${salesYear} diunduh sebagai CSV.`);
  }

  function clearSampleData() {
    const removedTx = state.transactions.filter(tx => tx.sample).length;
    state.transactions = state.transactions.filter(tx => !tx.sample);
    state.orders = state.orders.filter(order => !order.sample);
    if (state.lastOrderId && !state.orders.some(order => order.id === state.lastOrderId)) state.lastOrderId = '';
    state.sample = false;
    persist();
    renderAdmin();
    renderActiveOrder();
    toast(`${removedTx} transaksi contoh dihapus. Dashboard siap diisi data nyata.`);
  }

  function loadSampleData() {
    const fresh = createSampleState();
    state.transactions = [...state.transactions.filter(tx => !tx.sample), ...fresh.transactions];
    state.orders = [...state.orders.filter(order => !order.sample), ...fresh.orders];
    state.sample = true;
    if (!state.monthlyTarget) state.monthlyTarget = MONTHLY_TARGET;
    persist();
    renderAdmin();
    toast('Data contoh dimuat ulang. Transaksi asli Anda tetap dipertahankan.');
  }

  const saleDialog = document.createElement('dialog');
  saleDialog.className = 'admin-dialog';
  saleDialog.innerHTML = `<h2>Catat penjualan</h2><p>Tambahkan transaksi yang terjadi di kasir. Data langsung masuk ke rekap bulanan.</p><form id="saleForm"><div class="form-grid"><div class="form-field full"><label for="saleProduct">Menu</label><select id="saleProduct" name="product" required></select></div><div class="form-field"><label for="saleQty">Jumlah</label><input id="saleQty" name="qty" type="number" min="1" max="99" value="1" required></div><div class="form-field"><label for="salePayment">Metode pembayaran</label><select id="salePayment" name="payment"><option>Tunai</option><option>QRIS</option><option>Kartu debit</option></select></div></div><div class="dialog-actions"><button type="button" data-close-admin-dialog>Tutup</button><button class="admin-primary" type="submit">Simpan penjualan</button></div></form>`;
  if (document.body.dataset.app === 'admin') document.body.appendChild(saleDialog);
  saleDialog.addEventListener('click', event => { if (event.target === saleDialog || event.target.closest('[data-close-admin-dialog]')) saleDialog.close(); });
  $('#saleForm', saleDialog)?.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const item = state.menu.find(x => x.id === data.get('product'));
    const qty = Math.max(1, Math.min(99, Number(data.get('qty')) || 1));
    if (!item) return;
    const subtotal = item.price * qty;
    if (remoteReady && supabase) {
      supabase.rpc('create_staff_sale', { p_items: [{ menu_id: item.id, quantity: qty }], p_payment_method: data.get('payment') || 'Tunai' })
        .then(async ({ data: sale, error }) => {
          if (error) { toast(`Penjualan gagal disimpan: ${error.message}`); return; }
          const { data: rows } = await supabase.from('sales').select('*,sale_items(*)').eq('id', sale.id).single();
          if (rows) state.transactions.unshift({ id: rows.sale_code, ts: new Date(rows.sold_at).getTime(), subtotal: rows.subtotal, tax: rows.tax, total: rows.total, payment: rows.payment_method, channel: rows.channel, status: rows.status, sample: false, items: (rows.sale_items || []).map(row => ({ id: row.menu_id, name: row.item_name, price: row.unit_price, cost: row.cost || 0, qty: row.quantity })) });
          saleDialog.close(); renderAdmin(); toast(`Penjualan ${sale.sale_code} tersimpan · ${rupiah(sale.total)}.`);
        });
      return;
    }
    state.saleSeq = (state.saleSeq || 2600) + 1;
    const tx = { id: `BM-${state.saleSeq}`, ts: Date.now(), ...totalsFor(subtotal), payment: data.get('payment') || 'Tunai', channel: 'Kasir', status: 'Selesai', items: [makeOrderItem(item, qty)], sample: false };
    state.transactions.unshift(tx);
    persist();
    saleDialog.close();
    renderAdmin();
    toast(`Penjualan ${tx.id} tersimpan · ${rupiah(tx.total)}.`);
  });

  const productDialog = document.createElement('dialog');
  productDialog.className = 'admin-dialog';
  productDialog.innerHTML = `<h2>Ubah menu</h2><p>Perubahan langsung dipakai di halaman menu pelanggan.</p><form id="productForm"><input type="hidden" name="id"><div class="form-grid"><div class="form-field full"><label for="editName">Nama menu</label><input id="editName" name="name" maxlength="50" required></div><div class="form-field"><label for="editPrice">Harga (Rupiah)</label><input id="editPrice" name="price" type="number" min="0" step="500" required></div><div class="form-field"><label for="editCost">HPP per item (Rupiah)</label><input id="editCost" name="cost" type="number" min="0" step="100" value="0"><small>0 berarti belum diketahui.</small></div><div class="form-field"><label for="editCat">Kategori</label><input id="editCat" name="cat" maxlength="40" required></div><div class="form-field full"><label for="editDesc">Deskripsi singkat</label><textarea id="editDesc" name="desc" maxlength="120"></textarea></div><div class="form-field full"><label><input type="checkbox" name="available" style="width:auto;min-height:auto;margin-right:6px">Tersedia untuk dipesan</label></div></div><div class="dialog-actions"><button type="button" data-close-admin-dialog>Tutup</button><button class="admin-primary" type="submit">Simpan perubahan</button></div></form>`;
  if (document.body.dataset.app === 'admin') document.body.appendChild(productDialog);
  productDialog.addEventListener('click', event => { if (event.target === productDialog || event.target.closest('[data-close-admin-dialog]')) productDialog.close(); });
  $('#productForm', productDialog)?.addEventListener('submit', async event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const item = state.menu.find(x => x.id === data.get('id'));
    if (!item) return;
    item.name = String(data.get('name') || item.name).trim().slice(0, 50) || item.name;
    item.price = Math.max(0, Number(data.get('price')) || 0);
    item.cat = data.get('cat') || item.cat;
    item.desc = String(data.get('desc') || '').trim().slice(0, 120);
    item.available = data.get('available') === 'on';
    item.cost = Math.max(0, Number(data.get('cost')) || 0);
    if (remoteReady && supabase) {
      const { error } = await supabase.from('menu_items').update({ name: item.name, price: item.price, category: item.cat, description: item.desc, available: item.available, cost: item.cost, updated_at: new Date().toISOString() }).eq('id', item.id);
      if (error) { toast(`Menu gagal disimpan: ${error.message}`); return; }
    }
    persist();
    productDialog.close();
    renderAdmin();
    renderMenuBrowser();
    renderCart();
    renderPreviewCards();
    toast(`${item.name} berhasil diperbarui.`);
  });

  function openSaleDialog() {
    $('#saleProduct', saleDialog).innerHTML = state.menu.map(item => `<option value="${esc(item.id)}">${esc(item.name)} · ${rupiah(item.price)}${item.available ? '' : ' (habis)'}</option>`).join('');
    $('#saleQty', saleDialog).value = '1';
    saleDialog.showModal();
  }

  function openTargetDialog() {
    const dialog = ensureAppDialog('targetDialog');
    dialog.className = 'admin-dialog';
    dialog.innerHTML = `<button type="button" class="dialog-x" data-dialog-close aria-label="Tutup"><i class="ph ph-x" aria-hidden="true"></i></button><h2>Target bulanan</h2><p>Atur target omzet yang tampil di ringkasan.</p><form data-target-form><div class="form-field"><label for="targetAmount">Target penjualan (Rupiah)</label><input id="targetAmount" type="number" min="1" step="1000" value="${state.monthlyTarget || MONTHLY_TARGET}" required></div><div class="dialog-actions"><button type="button" data-dialog-close>Batal</button><button class="admin-primary" type="submit">Simpan target</button></div></form>`;
    dialog.showModal();
    $('[data-target-form]', dialog).addEventListener('submit', event => {
      event.preventDefault();
      const value = Number($('#targetAmount', dialog).value);
      if (!value || value < 1) { toast('Masukkan target lebih dari nol.'); return; }
      state.monthlyTarget = value;
      persist();
      dialog.close();
      renderAdmin();
      toast(`Target bulanan diperbarui menjadi ${rupiah(value)}.`);
    }, { once: true });
  }

  function openProductDialog(id) {
    const item = state.menu.find(x => x.id === id);
    if (!item) return;
    const form = $('#productForm', productDialog);
    form.elements.id.value = item.id;
    form.elements.name.value = item.name;
    form.elements.price.value = item.price;
    form.elements.cost.value = item.cost || 0;
    form.elements.cat.value = item.cat;
    form.elements.desc.value = item.desc;
    form.elements.available.checked = !!item.available;
    productDialog.showModal();
  }

  function bindEvents() {
    if (document.body.dataset.app === 'admin') {
      if (window.location.hash === '#/admin') adminPage = 'overview';
      bindAdminEvents();
      return;
    }
    $('#menuToggle')?.addEventListener('click', () => {
      const open = $('#primaryNav').classList.toggle('open');
      $('#menuToggle').setAttribute('aria-expanded', String(open));
    });
    window.addEventListener('scroll', () => $('#siteHeader')?.classList.toggle('scrolled', window.scrollY > 16), { passive: true });
    window.addEventListener('hashchange', showView);
    $('#footerYear')?.remove();

    $('#previewCards')?.addEventListener('click', event => {
      const button = event.target.closest('[data-preview-add]');
      if (!button) return;
      addToCart(button.dataset.previewAdd, 'home');
    });
    $('#categoryPills')?.addEventListener('click', event => {
      const button = event.target.closest('[data-category]');
      if (!button) return;
      activeCategory = button.dataset.category;
      renderMenuBrowser();
    });
    $('#menuGrid')?.addEventListener('click', event => {
      const button = event.target.closest('[data-add-item]');
      if (button) addToCart(button.dataset.addItem);
    });
    $('#menuSearch')?.addEventListener('input', event => { menuQuery = event.target.value; renderMenuBrowser(); });
    $('#cartItems')?.addEventListener('click', event => {
      const button = event.target.closest('[data-cart-change]');
      if (button) changeCart(button.dataset.cartChange, button.dataset.delta);
    });
    $('#clearCart')?.addEventListener('click', () => { state.cart = {}; state.customerName = ''; state.customerNote = ''; persist(); renderCart(); toast('Keranjang dikosongkan.'); });
    $('#customerName')?.addEventListener('input', event => { state.customerName = event.target.value.slice(0, 40); persist(); });
    $('#tableNumber')?.addEventListener('input', event => { state.table = event.target.value.trim().slice(0, 8); persist(); });
    $('#customerNote')?.addEventListener('input', event => { state.customerNote = event.target.value.trim().slice(0, 160); persist(); });
    $('#sendOrder')?.addEventListener('click', sendOrder);
    $('#photoGrid')?.addEventListener('click', event => {
      const tile = event.target.closest('[data-photo]');
      if (tile) openPhoto(tile.dataset.photo);
    });
    $('#reviewFilters')?.addEventListener('click', event => {
      const button = event.target.closest('[data-review-filter]');
      if (!button) return;
      activeReviewTag = button.dataset.reviewFilter;
      renderReviews();
    });

  }

  function bindAdminEvents() {
    $$('[data-admin]').forEach(button => button.addEventListener('click', () => setAdminPage(button.dataset.admin)));
    $('#newSaleBtn').addEventListener('click', openSaleDialog);
    $('#demoDataBtn')?.addEventListener('click', loadSampleData);
    $('#adminLogout')?.addEventListener('click', async () => { if (supabase) await supabase.auth.signOut(); window.location.reload(); });
    bindAdminLoginForm();
    $('#adminSales').addEventListener('click', event => {
      if (event.target.closest('[data-sales-period]')) { salesPeriod = event.target.closest('[data-sales-period]').dataset.salesPeriod; renderSales(); }
      if (event.target.closest('#exportCsv')) exportCsv();
      if (event.target.closest('[data-action="clear-sample"]')) clearSampleData();
    });
    $('#adminSales').addEventListener('change', event => {
      if (event.target.id === 'salesYear') { salesYear = Number(event.target.value); renderSales(); }
      if (event.target.id === 'salesMonth') { salesMonth = Number(event.target.value); renderSales(); }
    });
    $('#adminView').addEventListener('click', event => {
      if (event.target.closest('[data-hpp-add]')) {
        const id = state.hpp.selectedMenuId;
        state.hpp.recipes[id] ||= [];
        state.hpp.recipes[id].push({ name: '', purchasePrice: '', packSize: '', unit: 'g', amount: '' });
        saveHppConfig();
        renderFinance();
        return;
      }
      const hppRemove = event.target.closest('[data-hpp-remove]');
      if (hppRemove) {
        state.hpp.recipes[state.hpp.selectedMenuId]?.splice(Number(hppRemove.dataset.hppRemove), 1);
        saveHppConfig();
        renderFinance();
        return;
      }
      const hppApply = event.target.closest('[data-hpp-apply]');
      if (hppApply) {
        const item = state.menu.find(row => row.id === hppApply.dataset.hppApply);
        const cost = item && hppFor(item);
        if (item && cost !== null) {
          const savedCost = Math.ceil(cost);
          const previousCost = item.cost;
          item.cost = savedCost;
          const save = remoteReady && supabase
            ? supabase.from('menu_items').update({ cost: savedCost, updated_at: new Date().toISOString() }).eq('id', item.id)
            : Promise.resolve({ error: null });
          save.then(({ error }) => {
            if (error) {
              item.cost = previousCost;
              toast(`HPP gagal disimpan: ${error.message}`);
              return;
            }
            persist();
            renderFinance();
            toast(`HPP ${item.name} tersimpan: ${rupiah(savedCost)}.`);
          });
        }
        return;
      }
      if (event.target.closest('[data-pos-session-qr]')) { openCashierSessionQr(); return; }
      const category = event.target.closest('[data-pos-category]');
      if (category) { cashierCategory = category.dataset.posCategory; renderCashier(); return; }
      const add = event.target.closest('[data-pos-add]');
      if (add) { cashierCart[add.dataset.posAdd] = (cashierCart[add.dataset.posAdd] || 0) + 1; renderCashier(); return; }
      const quantity = event.target.closest('[data-pos-qty]');
      if (quantity) { const id = quantity.dataset.posQty; cashierCart[id] = (cashierCart[id] || 0) + Number(quantity.dataset.delta); if (cashierCart[id] <= 0) delete cashierCart[id]; renderCashier(); return; }
       if (event.target.closest('[data-pos-customer]')) {
         const dialog = ensureAppDialog('customerDialog');
         dialog.className = 'admin-dialog';
         dialog.innerHTML = `<button type="button" class="dialog-x" data-dialog-close aria-label="Tutup"><i class="ph ph-x" aria-hidden="true"></i></button><h2>Data pelanggan</h2><p>Nama boleh dikosongkan bila pesanan tidak perlu dipanggil.</p><form data-customer-form><div class="form-field"><label for="posCustomerName">Nama pelanggan</label><input id="posCustomerName" maxlength="40" value="${esc(cashierCustomer)}" placeholder="Contoh: Dika"></div><div class="dialog-actions"><button type="button" data-dialog-close>Batal</button><button class="admin-primary" type="submit">Simpan</button></div></form>`;
         dialog.showModal();
         $('[data-customer-form]', dialog).addEventListener('submit', event => { event.preventDefault(); cashierCustomer = $('#posCustomerName', dialog).value.trim().slice(0, 40); dialog.close(); renderCashier(); }, { once: true });
         return;
       }
       const held = event.target.closest('[data-open-held]');
       if (held) {
         const bill = heldBills.splice(Number(held.dataset.openHeld), 1)[0];
         if (bill) { cashierCart = bill.cart; cashierCustomer = bill.customer || ''; cashierOrderType = bill.type || 'Makan di tempat'; cashierDiscount = [0, 10, 15, 20].includes(Number(bill.discount)) ? Number(bill.discount) : 0; cashierTable = bill.table || ''; try { localStorage.setItem('barmanta_held_bills', JSON.stringify(heldBills)); } catch (_) {} ensureAppDialog('heldBillsDialog').close(); renderCashier(); toast('Tagihan dibuka kembali.'); }
         return;
       }
       if (event.target.closest('[data-clear-held]')) { heldBills = []; localStorage.removeItem('barmanta_held_bills'); ensureAppDialog('heldBillsDialog').close(); renderCashier(); toast('Tagihan tersimpan di perangkat dihapus.'); return; }
       if (event.target.closest('[data-pos-hold]')) { saveHeldBill(); return; }
       if (event.target.closest('[data-pos-held]')) { showHeldBills(); return; }
       if (event.target.closest('[data-pos-print]')) { printCashierBill(); return; }
       if (event.target.closest('[data-pos-charge]')) { chargeCashier(); return; }
       const refund = event.target.closest('[data-refund-order]');
       if (refund) { openRefundDialog(refund.dataset.refundOrder); return; }
       if (event.target.closest('[data-pos-clear]')) { cashierCart = {}; cashierCustomer = ''; cashierDiscount = 0; cashierTable = ''; renderCashier(); return; }
      const editProduct = event.target.closest('[data-edit-product]');
      if (editProduct) openProductDialog(editProduct.dataset.editProduct);
      const advance = event.target.closest('[data-advance-order]');
      if (advance) advanceOrder(advance.dataset.advanceOrder);
      if (event.target.closest('[data-goto-admin]')) setAdminPage(event.target.closest('[data-goto-admin]').dataset.gotoAdmin);
      if (event.target.closest('[data-action="clear-sample"]')) clearSampleData();
      if (event.target.closest('[data-action="edit-target"]')) openTargetDialog();
      if (event.target.closest('[data-add-expense]')) addExpense();
      const delExpense = event.target.closest('[data-delete-expense]');
      if (delExpense) { state.expenses = (state.expenses || []).filter(item => item.id !== delExpense.dataset.deleteExpense); persist(); renderFinance(); }
    });
     $('#adminView').addEventListener('input', event => {
      if (event.target.id === 'posSearch') {
        const input = event.target; const start = input.selectionStart;
        cashierSearch = input.value; renderCashier();
        const next = $('#posSearch'); next?.focus(); next?.setSelectionRange(start, start);
      }
       if (event.target.id === 'posTable') cashierTable = event.target.value.trim().slice(0, 8);
       if (event.target.id === 'posCustomerInline') cashierCustomer = event.target.value.slice(0, 40);
      if (event.target.matches('[data-hpp-field], [data-hpp-volume], [data-hpp-cost], [data-hpp-target]')) {
        const row = event.target.closest('[data-hpp-row]');
        const line = state.hpp.recipes[state.hpp.selectedMenuId]?.[Number(row?.dataset.hppRow)];
        if (line) {
          const key = event.target.dataset.hppField;
          line[key] = key === 'name' || key === 'unit' ? event.target.value : event.target.value === '' ? '' : Math.max(0, Number(event.target.value) || 0);
        }
      }
      if (event.target.matches('[data-hpp-volume]')) state.hpp.productionVolume = Math.max(0, Number(event.target.value) || 0);
      if (event.target.matches('[data-hpp-cost]')) state.hpp.monthlyCosts[event.target.dataset.hppCost] = Math.max(0, Number(event.target.value) || 0);
      if (event.target.matches('[data-hpp-target]')) {
        const value = Number(event.target.value);
        if (value >= 1 && value <= 100) state.hpp.targetRatio = value / 100;
      }
      if (event.target.matches('[data-hpp-field], [data-hpp-volume], [data-hpp-cost], [data-hpp-target]')) {
        persist();
        updateHppSummaryValue();
      }
      });
    $('#adminView').addEventListener('change', event => {
       if (event.target.matches('[data-hpp-menu]')) { state.hpp.selectedMenuId = event.target.value; saveHppConfig(); renderFinance(); }
        if (event.target.matches('[data-hpp-volume], [data-hpp-cost], [data-hpp-target]')) {
          saveHppConfig();
        }
        if (event.target.matches('[data-hpp-field]')) saveHppConfig();
       if (event.target.id === 'posOrderType') { cashierOrderType = event.target.value; if (cashierOrderType === 'Bawa pulang') cashierTable = ''; renderCashier(); }
       if (event.target.id === 'posDiscount') { cashierDiscount = Number(event.target.value) || 0; renderCashier(); }
    });
  }

  function bindAdminLoginForm() {
    const form = $('#adminLoginForm');
    if (!form || form.dataset.bound === 'true') return;
    form.dataset.bound = 'true';
    form.addEventListener('submit', async event => {
      event.preventDefault();
      const message = $('#loginMessage');
      const button = $('#adminLoginSubmit');
      button.disabled = true;
      message.textContent = 'Memeriksa akun…';
      try {
        const result = await withTimeout(supabase.auth.signInWithPassword({ email: $('#adminEmail').value.trim(), password: $('#adminPassword').value }), 15000, 'Waktu koneksi habis. Periksa internet lalu coba lagi.');
        button.disabled = false;
        if (result.error) { message.textContent = result.error.message || 'Email atau kata sandi tidak cocok.'; return; }
        await bootAdmin();
      } catch (error) {
        button.disabled = false;
        message.textContent = error.message || 'Login gagal. Coba lagi.';
      }
    });
  }

  function withTimeout(promise, milliseconds, message) {
    let timer;
    const timeout = new Promise((_, reject) => { timer = setTimeout(() => reject(new Error(message)), milliseconds); });
    const operation = Promise.resolve(promise).then(
      value => { clearTimeout(timer); return value; },
      error => { clearTimeout(timer); throw error; }
    );
    return Promise.race([operation, timeout]);
  }

  function showAdminLogin(message = '') {
    $('#adminView').hidden = true;
    $('#adminLoginScreen').hidden = false;
    document.body.classList.remove('admin-auth-loading');
    $('#loginMessage').textContent = message;
    bindAdminLoginForm();
  }

  function showAdminDashboard() {
    $('#adminLoginScreen').hidden = true;
    $('#adminView').hidden = false;
    document.body.classList.remove('admin-auth-loading');
  }

  function mapDbMenu(row) {
    return { id: row.id, name: row.name, desc: row.description || '', price: row.price, cost: row.cost || 0, cat: row.category, tone: row.tone || 'cream', tag: row.tag || '', image: row.image || '', featured: !!row.featured, available: !!row.available };
  }

  async function syncPublicMenu() {
    try {
      const { data, error } = await supabase.from('menu_items').select('id,name,description,price,category,tone,tag,image,featured,available,sort_order').order('sort_order');
      if (error || !data?.length) return;
      const remoteIds = new Set(data.map(row => row.id));
      if (!BASE_MENU.every(item => remoteIds.has(item.id))) {
        remoteReady = false;
        state.menu = cloneMenu();
        persist();
        renderMenuBrowser(); renderCart();
        toast('Daftar menu database belum diperbarui. Pesanan disimpan di perangkat ini saja.');
        return;
      }
      const remoteById = new Map(data.map(row => [row.id, mapDbMenu(row)]));
      state.menu = cloneMenu().map(item => ({ ...item, ...remoteById.get(item.id) }));
      remoteReady = true;
      persist();
      renderMenuBrowser(); renderPreviewCards(); renderCart();
    } catch (error) { /* Local menu remains available if the network is offline. */ }
  }

  async function bootAdmin() {
    document.body.classList.add('admin-auth-loading');
    try {
      const { data: sessionData } = await withTimeout(supabase.auth.getSession(), 15000, 'Waktu memeriksa sesi habis. Coba muat ulang halaman.');
      adminSession = sessionData.session;
      if (!adminSession) { showAdminLogin(); return; }
      const profileResult = await withTimeout(supabase.from('staff_profiles').select('role,active,display_name').eq('user_id', adminSession.user.id).maybeSingle(), 15000, 'Waktu memeriksa profil staf habis.');
      const { data: profile, error: profileError } = profileResult;
      if (profileError || !profile?.active) { await supabase.auth.signOut(); showAdminLogin('Akun ini belum diaktifkan sebagai staf Barmanta.'); return; }
      remoteReady = true;
      currentView = 'admin';
      adminPage = window.location.hash === '#/admin' ? 'overview' : 'cashier';
      showAdminDashboard();
      $('#dataPill').textContent = `Terhubung · ${profile.role.replace('_', ' ')}`;
      const [menuResult, salesResult, orderResult, hppResult] = await Promise.all([
        supabase.rpc('get_staff_menu'),
        supabase.from('sales').select('*,sale_items(*)').order('sold_at', { ascending: false }),
        supabase.from('orders').select('*,order_items(*)').order('created_at', { ascending: false }).limit(200),
        supabase.from('store_settings').select('value').eq('key', 'hpp_config').maybeSingle()
      ]);
      if (menuResult.error || salesResult.error || orderResult.error) throw menuResult.error || salesResult.error || orderResult.error;
      state.menu = (menuResult.data || []).map(mapDbMenu);
      state.hpp = normalizeHpp(!hppResult.error && hppResult.data?.value ? hppResult.data.value : state.hpp, state.menu);
        state.transactions = (salesResult.data || []).map(row => ({ id: row.sale_code, orderId: row.order_id, ts: new Date(row.sold_at).getTime(), subtotal: row.subtotal, discount: row.discount_amount || 0, tax: row.tax, total: row.total, payment: row.payment_method, channel: row.channel, status: row.status, sample: false, items: (row.sale_items || []).map(item => ({ id: item.menu_id, name: item.item_name, price: item.unit_price, cost: item.cost || 0, qty: item.quantity })) }));
     state.orders = (orderResult.data || []).map(row => ({ id: row.order_code, table: row.table_number, note: row.customer_note || '', sessionCode: row.session_code || '', ts: new Date(row.created_at).getTime(), subtotal: row.subtotal, tax: row.tax, total: row.total, payment: row.payment_method, status: row.status, sample: false, remoteId: row.id, items: (row.order_items || []).map(item => ({ id: item.menu_id, name: item.item_name, price: item.unit_price, cost: item.cost || 0, qty: item.quantity })) }));
      state.sample = false;
      persist();
      renderAdmin();
       knownOrderIds = new Set(state.orders.map(order => order.remoteId || order.id));
       ordersInitialized = true;
       orderSubscription = supabase.channel('barmanta-orders').on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, () => refreshRemoteOrders()).subscribe();
       clearInterval(orderPollTimer);
       orderPollTimer = setInterval(refreshRemoteOrders, 15000);
    } catch (error) {
      showAdminLogin(error.message || 'Tidak dapat memverifikasi akun. Pastikan skema Supabase sudah dijalankan.');
    }
  }

  let refreshingOrders = false;
  async function refreshRemoteOrders() {
    if (refreshingOrders) return;
    refreshingOrders = true;
    try {
      const { data, error } = await supabase.from('orders').select('*,order_items(*)').order('created_at', { ascending: false }).limit(200);
      if (error) return;
      const previousIds = knownOrderIds;
      state.orders = (data || []).map(row => ({ id: row.order_code, table: row.table_number, note: row.customer_note || '', sessionCode: row.session_code || '', ts: new Date(row.created_at).getTime(), subtotal: row.subtotal, tax: row.tax, total: row.total, payment: row.payment_method, status: row.status, sample: false, remoteId: row.id, items: (row.order_items || []).map(item => ({ id: item.menu_id, name: item.item_name, price: item.unit_price, cost: item.cost || 0, qty: item.quantity })) }));
      const newOrders = state.orders.filter(order => !previousIds.has(order.remoteId || order.id));
      if (ordersInitialized) notifyNewOrders(newOrders);
      knownOrderIds = new Set(state.orders.map(order => order.remoteId || order.id));
      ordersInitialized = true;
      persist(); renderAdmin();
    } finally { refreshingOrders = false; }
  }

  function init() {
    state = loadState();
    const revealTargets = $$('[data-view-section="home"] .section, [data-view-section="cerita"] .section, .photo-story, .directory-grid > *');
    revealTargets.forEach((element, index) => { element.classList.add('scroll-reveal'); element.style.transitionDelay = `${Math.min(index % 3, 2) * 70}ms`; });
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); }
      }), { threshold: 0.12, rootMargin: '0px 0px -36px 0px' });
      revealTargets.forEach(element => revealObserver.observe(element));
    } else revealTargets.forEach(element => element.classList.add('is-visible'));
    const rawQrTable = new URLSearchParams(window.location.search).get('meja') || '';
    cashierSessionCode = new URLSearchParams(window.location.search).get('sesi') || '';
    const legacySessionTable = /^Q[A-F0-9]{7}$/i.test(rawQrTable.trim());
    const qrSeed = legacySessionTable ? Array.from(cashierSessionCode || rawQrTable).reduce((sum, char) => sum + char.charCodeAt(0), 0) : 0;
    const qrTable = legacySessionTable ? String(qrSeed % 12 + 1).padStart(2, '0') : rawQrTable;
    const validQrTable = qrTable && /^[A-Za-z0-9-]{1,8}$/.test(qrTable.trim()) ? qrTable.trim() : '';
    if (validQrTable) state.table = validQrTable;
    else if (cashierSessionCode) state.table = '-';
    try { heldBills = JSON.parse(localStorage.getItem('barmanta_held_bills') || '[]'); } catch (_) { heldBills = []; }
    $('#year')?.textContent && ($('#year').textContent = new Date().getFullYear());
    const now = new Date();
    adminMonth = now.getMonth(); adminYear = now.getFullYear(); salesMonth = now.getMonth(); salesYear = now.getFullYear();
    if (document.body.dataset.app === 'customer') {
      if (validQrTable && $('#tableNumber')) {
        const tableInput = $('#tableNumber');
        tableInput.readOnly = true;
        tableInput.setAttribute('aria-label', `Nomor meja ${validQrTable}, diisi otomatis dari QR`);
        tableInput.title = 'Nomor meja diisi otomatis dari QR meja';
        const label = tableInput.closest('.customer-details')?.querySelector('label[for="tableNumber"]');
        if (label) label.innerHTML = `Meja dari QR <small>· ${esc(validQrTable)}</small>`;
      } else if (cashierSessionCode && $('#tableNumber')) {
        const tableInput = $('#tableNumber');
        tableInput.readOnly = true;
        tableInput.setAttribute('aria-label', 'Pesanan bawa pulang dari QR kasir');
        tableInput.title = 'QR ini dibuat kasir untuk pesanan bawa pulang';
        const label = tableInput.closest('.customer-details')?.querySelector('label[for="tableNumber"]');
        if (label) label.textContent = 'Nomor meja';
        tableInput.value = '-';
      }
      if (document.body.dataset.page !== 'menu-only' && document.body.dataset.page !== 'qr-menu' && document.body.dataset.page !== 'menu-redirect') { renderPreviewCards(); renderMiniReviews(); renderPhotos(); renderReviews(); }
      if (document.body.dataset.page === 'qr-menu' && !validQrTable && !cashierSessionCode) {
        const layout = $('.order-layout');
        if (layout) layout.hidden = true;
        const message = document.createElement('section');
        message.className = 'redirect-card qr-required-card';
        message.innerHTML = '<i class="ph ph-qr-code" aria-hidden="true"></i><h1>Scan QR dari kasir untuk memesan</h1><p>Halaman pemesanan ini hanya untuk QR sesi atau QR meja yang diberikan kasir.</p><a class="button button-primary" href="index.html">Kembali ke beranda <i class="ph ph-arrow-left" aria-hidden="true"></i></a>';
        $('.view[data-view-section="menu"]')?.prepend(message);
      }
      renderMenuBrowser();
      renderCart();
    }
    if (document.body.dataset.app === 'admin') {
      ['pointerdown', 'keydown', 'touchstart'].forEach(type => document.addEventListener(type, enableOrderAudio, { once: true, capture: true }));
    }
    bindEvents();
    if (document.body.dataset.app === 'customer') showView();
    if (document.body.dataset.app === 'admin') {
      if (!window.supabase || !window.BARMANTA_SUPABASE || /REPLACE_WITH/.test(window.BARMANTA_SUPABASE.url)) {
        showAdminLogin('Konfigurasi Supabase belum tersedia. Periksa assets/supabase-config.js.');
      } else {
        supabase = window.supabase.createClient(window.BARMANTA_SUPABASE.url, window.BARMANTA_SUPABASE.anonKey);
        bootAdmin();
      }
    } else if (window.supabase && window.BARMANTA_SUPABASE && !/REPLACE_WITH/.test(window.BARMANTA_SUPABASE.url)) {
      supabase = window.supabase.createClient(window.BARMANTA_SUPABASE.url, window.BARMANTA_SUPABASE.anonKey);
      syncPublicMenu();
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    try { init(); }
    catch (error) { console.error(error.stack || error); }
  });
})();
