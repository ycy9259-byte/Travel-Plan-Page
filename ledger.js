(() => {
  "use strict";

  const STORAGE_VERSION = 1;
  const DEFAULT_SETTINGS = Object.freeze({
    baseCurrency: "CNY",
    commonCurrencies: ["EUR", "CHF", "HKD"],
    lastCurrency: "CNY"
  });
  const CATEGORIES = Object.freeze(["餐饮", "交通", "住宿", "门票", "购物", "其他"]);
  const AVATAR_COLORS = Object.freeze([
    "#D96C42", "#217D91", "#5C8E62", "#8B6AA8", "#C58B32",
    "#4F72A2", "#B85F76", "#4E8F86", "#9A6B4F", "#68798E"
  ]);

  // The picker searches every field, so the complete catalog can stay out of view
  // until a traveler asks for a particular currency.
  const SEEDED_CURRENCY_CATALOG = Object.freeze([
    ["CNY", "人民币", "Chinese Yuan", "¥", "中国 大陆 人民币 rmb yuan renminbi"],
    ["HKD", "港币", "Hong Kong Dollar", "HK$", "香港 港元 hongkong"],
    ["MOP", "澳门元", "Macanese Pataca", "MOP$", "澳门 澳币 macau pataca"],
    ["TWD", "新台币", "New Taiwan Dollar", "NT$", "台湾 台币 taiwan"],
    ["EUR", "欧元", "Euro", "€", "欧盟 欧洲 eurozone europe"],
    ["CHF", "瑞士法郎", "Swiss Franc", "CHF", "瑞士 列支敦士登 switzerland liechtenstein"],
    ["USD", "美元", "US Dollar", "$", "美国 美金 united states america usa"],
    ["GBP", "英镑", "British Pound", "£", "英国 联合王国 britain uk sterling"],
    ["JPY", "日元", "Japanese Yen", "¥", "日本 japan yen"],
    ["KRW", "韩元", "South Korean Won", "₩", "韩国 korea won"],
    ["SGD", "新加坡元", "Singapore Dollar", "S$", "新加坡 singapore 新币"],
    ["MYR", "马来西亚林吉特", "Malaysian Ringgit", "RM", "马来西亚 malaysia 马币"],
    ["THB", "泰铢", "Thai Baht", "฿", "泰国 thailand baht"],
    ["IDR", "印度尼西亚盾", "Indonesian Rupiah", "Rp", "印度尼西亚 印尼 indonesia rupiah"],
    ["PHP", "菲律宾比索", "Philippine Peso", "₱", "菲律宾 philippines peso"],
    ["VND", "越南盾", "Vietnamese Dong", "₫", "越南 vietnam dong"],
    ["KHR", "柬埔寨瑞尔", "Cambodian Riel", "៛", "柬埔寨 cambodia riel"],
    ["LAK", "老挝基普", "Lao Kip", "₭", "老挝 laos kip"],
    ["MMK", "缅甸元", "Myanmar Kyat", "K", "缅甸 myanmar burma kyat"],
    ["BND", "文莱元", "Brunei Dollar", "B$", "文莱 brunei"],
    ["INR", "印度卢比", "Indian Rupee", "₹", "印度 india rupee"],
    ["PKR", "巴基斯坦卢比", "Pakistani Rupee", "₨", "巴基斯坦 pakistan rupee"],
    ["BDT", "孟加拉塔卡", "Bangladeshi Taka", "৳", "孟加拉国 bangladesh taka"],
    ["LKR", "斯里兰卡卢比", "Sri Lankan Rupee", "Rs", "斯里兰卡 sri lanka rupee"],
    ["NPR", "尼泊尔卢比", "Nepalese Rupee", "रू", "尼泊尔 nepal rupee"],
    ["MVR", "马尔代夫拉菲亚", "Maldivian Rufiyaa", "Rf", "马尔代夫 maldives rufiyaa"],
    ["AED", "阿联酋迪拉姆", "UAE Dirham", "د.إ", "阿联酋 迪拜 dubai united arab emirates"],
    ["SAR", "沙特里亚尔", "Saudi Riyal", "﷼", "沙特阿拉伯 saudi arabia riyal"],
    ["QAR", "卡塔尔里亚尔", "Qatari Riyal", "﷼", "卡塔尔 qatar riyal"],
    ["KWD", "科威特第纳尔", "Kuwaiti Dinar", "د.ك", "科威特 kuwait dinar"],
    ["BHD", "巴林第纳尔", "Bahraini Dinar", ".د.ب", "巴林 bahrain dinar"],
    ["OMR", "阿曼里亚尔", "Omani Rial", "﷼", "阿曼 oman rial"],
    ["JOD", "约旦第纳尔", "Jordanian Dinar", "د.ا", "约旦 jordan dinar"],
    ["ILS", "以色列新谢克尔", "Israeli New Shekel", "₪", "以色列 israel shekel"],
    ["TRY", "土耳其里拉", "Turkish Lira", "₺", "土耳其 türkiye turkey lira"],
    ["GEL", "格鲁吉亚拉里", "Georgian Lari", "₾", "格鲁吉亚 georgia lari"],
    ["AMD", "亚美尼亚德拉姆", "Armenian Dram", "֏", "亚美尼亚 armenia dram"],
    ["AZN", "阿塞拜疆马纳特", "Azerbaijani Manat", "₼", "阿塞拜疆 azerbaijan manat"],
    ["KZT", "哈萨克斯坦坚戈", "Kazakhstani Tenge", "₸", "哈萨克斯坦 kazakhstan tenge"],
    ["UZS", "乌兹别克斯坦苏姆", "Uzbekistani Som", "soʻm", "乌兹别克斯坦 uzbekistan som"],
    ["RUB", "俄罗斯卢布", "Russian Ruble", "₽", "俄罗斯 russian russia ruble"],
    ["UAH", "乌克兰格里夫纳", "Ukrainian Hryvnia", "₴", "乌克兰 ukraine hryvnia"],
    ["PLN", "波兰兹罗提", "Polish Zloty", "zł", "波兰 poland zloty"],
    ["CZK", "捷克克朗", "Czech Koruna", "Kč", "捷克 czechia czech koruna"],
    ["HUF", "匈牙利福林", "Hungarian Forint", "Ft", "匈牙利 hungary forint"],
    ["RON", "罗马尼亚列伊", "Romanian Leu", "lei", "罗马尼亚 romania leu"],
    ["BGN", "保加利亚列弗", "Bulgarian Lev", "лв", "保加利亚 bulgaria lev"],
    ["RSD", "塞尔维亚第纳尔", "Serbian Dinar", "дин", "塞尔维亚 serbia dinar"],
    ["SEK", "瑞典克朗", "Swedish Krona", "kr", "瑞典 sweden krona"],
    ["NOK", "挪威克朗", "Norwegian Krone", "kr", "挪威 norway krone"],
    ["DKK", "丹麦克朗", "Danish Krone", "kr", "丹麦 denmark krone"],
    ["ISK", "冰岛克朗", "Icelandic Krona", "kr", "冰岛 iceland krona"],
    ["CAD", "加拿大元", "Canadian Dollar", "C$", "加拿大 canada 加元"],
    ["AUD", "澳大利亚元", "Australian Dollar", "A$", "澳大利亚 澳洲 australia 澳元"],
    ["NZD", "新西兰元", "New Zealand Dollar", "NZ$", "新西兰 new zealand 纽币"],
    ["MXN", "墨西哥比索", "Mexican Peso", "Mex$", "墨西哥 mexico peso"],
    ["BRL", "巴西雷亚尔", "Brazilian Real", "R$", "巴西 brazil real"],
    ["ARS", "阿根廷比索", "Argentine Peso", "AR$", "阿根廷 argentina peso"],
    ["CLP", "智利比索", "Chilean Peso", "CLP$", "智利 chile peso"],
    ["COP", "哥伦比亚比索", "Colombian Peso", "COL$", "哥伦比亚 colombia peso"],
    ["PEN", "秘鲁索尔", "Peruvian Sol", "S/", "秘鲁 peru sol"],
    ["UYU", "乌拉圭比索", "Uruguayan Peso", "$U", "乌拉圭 uruguay peso"],
    ["BOB", "玻利维亚诺", "Bolivian Boliviano", "Bs", "玻利维亚 bolivia boliviano"],
    ["ZAR", "南非兰特", "South African Rand", "R", "南非 south africa rand"],
    ["EGP", "埃及镑", "Egyptian Pound", "E£", "埃及 egypt pound"],
    ["MAD", "摩洛哥迪拉姆", "Moroccan Dirham", "د.م.", "摩洛哥 morocco dirham"],
    ["KES", "肯尼亚先令", "Kenyan Shilling", "KSh", "肯尼亚 kenya shilling"],
    ["TZS", "坦桑尼亚先令", "Tanzanian Shilling", "TSh", "坦桑尼亚 tanzania shilling"],
    ["NGN", "尼日利亚奈拉", "Nigerian Naira", "₦", "尼日利亚 nigeria naira"],
    ["GHS", "加纳塞地", "Ghanaian Cedi", "₵", "加纳 ghana cedi"],
    ["ETB", "埃塞俄比亚比尔", "Ethiopian Birr", "Br", "埃塞俄比亚 ethiopia birr"],
    ["MUR", "毛里求斯卢比", "Mauritian Rupee", "₨", "毛里求斯 mauritius rupee"],
    ["FJD", "斐济元", "Fijian Dollar", "FJ$", "斐济 fiji"],
    ["XPF", "太平洋法郎", "CFP Franc", "₣", "法属波利尼西亚 新喀里多尼亚 tahiti cfp"],
    ["XCD", "东加勒比元", "East Caribbean Dollar", "EC$", "东加勒比 caribbean"],
    ["JMD", "牙买加元", "Jamaican Dollar", "J$", "牙买加 jamaica"],
    ["DOP", "多米尼加比索", "Dominican Peso", "RD$", "多米尼加 dominican peso"],
    ["CRC", "哥斯达黎加科朗", "Costa Rican Colon", "₡", "哥斯达黎加 costa rica colon"],
    ["PAB", "巴拿马巴波亚", "Panamanian Balboa", "B/.", "巴拿马 panama balboa"],
    ["MNT", "蒙古图格里克", "Mongolian Tugrik", "₮", "蒙古 mongolia tugrik"]
  ].map(([code, nameZh, nameEn, symbol, aliases]) => ({ code, nameZh, nameEn, symbol, aliases })));

  function buildCurrencyCatalog(seed) {
    const byCode = new Map(seed.map((currency) => [currency.code, currency]));
    if (typeof Intl.supportedValuesOf !== "function" || typeof Intl.DisplayNames !== "function") {
      return Object.freeze([...byCode.values()]);
    }
    try {
      const namesZh = new Intl.DisplayNames(["zh-CN"], { type: "currency" });
      const namesEn = new Intl.DisplayNames(["en"], { type: "currency" });
      Intl.supportedValuesOf("currency").forEach((code) => {
        if (byCode.has(code)) return;
        const symbolPart = new Intl.NumberFormat("en", {
          style: "currency",
          currency: code,
          currencyDisplay: "narrowSymbol"
        }).formatToParts(0).find((part) => part.type === "currency");
        byCode.set(code, {
          code,
          nameZh: namesZh.of(code) || code,
          nameEn: namesEn.of(code) || code,
          symbol: symbolPart?.value || code,
          aliases: ""
        });
      });
    } catch {
      return Object.freeze([...byCode.values()]);
    }
    return Object.freeze([...byCode.values()].sort((first, second) => first.code.localeCompare(second.code)));
  }

  const CURRENCY_CATALOG = buildCurrencyCatalog(SEEDED_CURRENCY_CATALOG);

  const CURRENCY_BY_CODE = new Map(CURRENCY_CATALOG.map((currency) => [currency.code, currency]));
  const currencySearchText = new Map(CURRENCY_CATALOG.map((currency) => [
    currency.code,
    normalizeSearch([currency.code, currency.nameZh, currency.nameEn, currency.symbol, currency.aliases].join(" "))
  ]));

  let ledgerRoot = null;
  let ledgerTripId = "";
  let ledgerAdapter = null;
  let ledgerPersistenceMode = "local";
  let ledgerData = null;
  let initialized = false;
  let familyGroups = [];
  let familyFilter = "all";
  let recordedOrders = [];
  let transferDrafts = [null, null];
  let activeTab = "entry";
  let editingBillId = null;
  let openDialogName = null;
  let currencyPickerMode = "common";
  let currencyQuery = "";
  let notice = "";
  let billDraft = null;
  let editingMemberId = null;
  let editingNoteBillId = null;
  let pendingNoteSave = null;
  let noteOpenRequest = 0;
  let mutationQueue = Promise.resolve();

  function normalizeSearch(value) {
    return String(value || "")
      .normalize("NFKD")
      .toLocaleLowerCase()
      .replace(/[\s._/-]+/g, "");
  }

  function escapeHtml(value = "") {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;",
      "'": "&#39;"
    })[character]);
  }

  function escapeAttribute(value = "") {
    return escapeHtml(value).replace(/`/g, "&#96;");
  }

  function deepClone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function makeId(prefix) {
    if (globalThis.crypto && typeof globalThis.crypto.randomUUID === "function") {
      return `${prefix}-${globalThis.crypto.randomUUID()}`;
    }
    return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }

  function avatarInitial(name) {
    const characters = Array.from(String(name || "").trim());
    if (!characters.length) return "?";
    const firstHanIndex = characters.findIndex((character) => /\p{Script=Han}/u.test(character));
    if (firstHanIndex >= 0) {
      const firstHan = characters[firstHanIndex];
      if (["小", "阿", "老"].includes(firstHan)) {
        const nextHan = characters.slice(firstHanIndex + 1).find((character) => /\p{Script=Han}/u.test(character));
        if (nextHan) return nextHan;
      }
      return firstHan;
    }
    const latin = characters.find((character) => /[A-Za-z]/.test(character));
    return latin ? latin.toUpperCase() : characters[0].toUpperCase();
  }

  function nextAvatarColor(travelers) {
    const used = new Set(travelers.map((traveler) => traveler.color.toUpperCase()));
    return AVATAR_COLORS.find((color) => !used.has(color.toUpperCase()))
      || AVATAR_COLORS[travelers.length % AVATAR_COLORS.length];
  }

  function isValidColor(value) {
    return /^#[0-9a-f]{6}$/i.test(String(value || ""));
  }

  function toCents(value) {
    const normalized = String(value ?? "").trim().replace(/,/g, "");
    if (!/^(?:\d+|\d*\.\d{1,2})$/.test(normalized)) return null;
    const [whole = "0", fraction = ""] = normalized.split(".");
    const cents = Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
    return Number.isSafeInteger(cents) ? cents : null;
  }

  function centsToInput(cents) {
    if (!Number.isSafeInteger(cents)) return "";
    return (cents / 100).toFixed(2);
  }

  function formatMoney(cents, currencyCode) {
    const amount = Number(cents || 0) / 100;
    try {
      return new Intl.NumberFormat("zh-CN", {
        style: "currency",
        currency: currencyCode,
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }).format(amount);
    } catch {
      return `${currencyCode} ${amount.toFixed(2)}`;
    }
  }

  function defaultData() {
    return {
      version: STORAGE_VERSION,
      settings: { ...deepClone(DEFAULT_SETTINGS), settlement: normalizeSettlement(), settledTransfers: [] },
      travelers: [],
      bills: [],
      updatedAt: new Date().toISOString()
    };
  }

  function normalizeSettlement(raw) {
    const defaults = ["朱芬", "厉昊帛", "李柏谕"];
    const names = [0, 1, 2].map((index) => String(raw?.names?.[index] ?? defaults[index]).trim().slice(0, 30));
    const amounts = (key) => [0, 1].map((index) => {
      const cents = raw?.[key]?.[index];
      return Number.isSafeInteger(cents) && cents > 0 ? cents : 0;
    });
    return {
      names,
      billId: typeof raw?.billId === "string" ? raw.billId : "",
      amounts: amounts("amounts"),
      paid: amounts("paid")
    };
  }

  function normalizeData(raw) {
    const fallback = defaultData();
    if (!raw || typeof raw !== "object") return fallback;
    const rawTravelers = Array.isArray(raw.travelers) ? raw.travelers : [];
    const usedIds = new Set();
    const travelers = rawTravelers.flatMap((traveler, index) => {
      const name = String(traveler?.name || "").trim().slice(0, 30);
      let id = String(traveler?.id || "").trim();
      if (!name) return [];
      if (!id || usedIds.has(id)) id = makeId("person");
      usedIds.add(id);
      const color = isValidColor(traveler?.color)
        ? traveler.color.toUpperCase()
        : AVATAR_COLORS[index % AVATAR_COLORS.length];
      return [{ ...traveler, id, name, initial: avatarInitial(name), color, family: String(traveler.family || "").trim().slice(0, 30) }];
    });
    const travelerIds = new Set(travelers.map((traveler) => traveler.id));
    const requestedBase = String(raw.settings?.baseCurrency || DEFAULT_SETTINGS.baseCurrency).toUpperCase();
    const baseCurrency = CURRENCY_BY_CODE.has(requestedBase) ? requestedBase : DEFAULT_SETTINGS.baseCurrency;
    const commonCurrencies = [...new Set(
      (Array.isArray(raw.settings?.commonCurrencies) ? raw.settings.commonCurrencies : DEFAULT_SETTINGS.commonCurrencies)
        .map((code) => String(code).toUpperCase())
        .filter((code) => CURRENCY_BY_CODE.has(code) && code !== baseCurrency)
    )];
    const availableCurrencies = new Set([baseCurrency, ...commonCurrencies]);
    const requestedLast = String(raw.settings?.lastCurrency || baseCurrency).toUpperCase();
    const lastCurrency = availableCurrencies.has(requestedLast) ? requestedLast : baseCurrency;
    const bills = (Array.isArray(raw.bills) ? raw.bills : []).flatMap((bill) => {
      const originalAmountCents = Number(bill?.originalAmountCents);
      const baseAmountCents = Number(bill?.baseAmountCents);
      const currency = String(bill?.currency || baseCurrency).toUpperCase();
      const payerId = String(bill?.payerId || "");
      const participantIds = [...new Set(Array.isArray(bill?.participantIds) ? bill.participantIds.map(String) : [])]
        .filter((id) => travelerIds.has(id));
      if (!Number.isSafeInteger(originalAmountCents) || originalAmountCents <= 0) return [];
      if (!Number.isSafeInteger(baseAmountCents) || baseAmountCents <= 0) return [];
      if (!CURRENCY_BY_CODE.has(currency)) return [];
      const category = CATEGORIES.includes(bill?.category) ? bill.category : "其他";
      return [{
        ...bill,
        paymentStatus: ["paid", "estimated", "unpaid"].includes(bill.paymentStatus) ? bill.paymentStatus : "paid",
        familyScope: ["家庭A", "家庭B", "shared", "pending"].includes(bill.familyScope) ? bill.familyScope : undefined,
        id: String(bill.id || makeId("bill")),
        originalAmountCents,
        baseAmountCents,
        currency,
        category,
        note: typeof bill.note === "string" ? bill.note.trim().slice(0, 160) : "",
        orderedAt: typeof bill.orderedAt === "string" ? bill.orderedAt : "",
        payerId,
        participantIds,
        createdAt: typeof bill.createdAt === "string" ? bill.createdAt : new Date().toISOString(),
        updatedAt: typeof bill.updatedAt === "string" ? bill.updatedAt : new Date().toISOString()
      }];
    });
    return {
      version: STORAGE_VERSION,
      settings: {
        baseCurrency, commonCurrencies, lastCurrency,
        settlement: normalizeSettlement(raw.settings?.settlement),
        settledTransfers: (Array.isArray(raw.settings?.settledTransfers) ? raw.settings.settledTransfers : []).filter((transfer) => (
          transfer && typeof transfer.id === "string" && travelerIds.has(transfer.fromId) && travelerIds.has(transfer.toId) &&
          transfer.fromId !== transfer.toId && Number.isSafeInteger(transfer.amountCents) && transfer.amountCents > 0
        )),
        ...(raw.settings?.initialMembersInitialized ? { initialMembersInitialized: true } : {})
      },
      travelers,
      bills,
      updatedAt: typeof raw.updatedAt === "string" ? raw.updatedAt : fallback.updatedAt
    };
  }

  function createLocalStorageAdapter(tripId, options = {}) {
    const runtimeStorage = globalThis.TravelRuntimeStorage;
    if (runtimeStorage?.createAdapter) {
      return runtimeStorage.createAdapter({
        ...options,
        mode: "local",
        tripId,
        collections: ["settings", "travelers", "bills"]
      });
    }

    const storageKey = options.storageKey
      || `travel-plan:runtime:v1:${encodeURIComponent(String(tripId || "default-trip"))}`;
    let memorySnapshot = null;
    let storage = options.storage;
    if (!storage) {
      try {
        storage = globalThis.localStorage || null;
      } catch {
        storage = null;
      }
    }

    function readSnapshot() {
      if (!storage) return memorySnapshot ? deepClone(memorySnapshot) : null;
      try {
        const serialized = storage.getItem(storageKey);
        if (!serialized) return memorySnapshot ? deepClone(memorySnapshot) : null;
        const parsed = JSON.parse(serialized);
        memorySnapshot = parsed && typeof parsed === "object" ? parsed : null;
        return memorySnapshot ? deepClone(memorySnapshot) : null;
      } catch (error) {
        console.warn("TravelLedger could not read localStorage; using memory for this tab.", error);
        storage = null;
        return memorySnapshot ? deepClone(memorySnapshot) : null;
      }
    }

    function writeSnapshot(next) {
      const previous = readSnapshot() || {};
      const snapshot = {
        ...previous,
        version: STORAGE_VERSION,
        settings: deepClone(next.settings),
        travelers: deepClone(next.travelers),
        bills: deepClone(next.bills),
        updatedAt: next.updatedAt
      };
      memorySnapshot = snapshot;
      if (storage) {
        try {
          storage.setItem(storageKey, JSON.stringify(snapshot));
        } catch (error) {
          console.warn("TravelLedger could not write localStorage; using memory for this tab.", error);
          storage = null;
        }
      }
      Object.assign(next, deepClone(snapshot));
      return deepClone(snapshot);
    }

    return {
      mode: "local",
      tripId,
      storageKey,
      async load() {
        return readSnapshot();
      },
      async save(next) {
        return writeSnapshot(next);
      }
    };
  }

  function createD1Adapter(tripId, options = {}) {
    const runtimeStorage = globalThis.TravelRuntimeStorage;
    if (runtimeStorage?.createAdapter) {
      return runtimeStorage.createAdapter({
        ...options,
        mode: "d1",
        tripId,
        collections: ["settings", "travelers", "bills"]
      });
    }
    let previous = null;
    const collections = ["bills", "travelers"];
    const rawApiBase = String(options.apiBase || "/api/trip").trim();
    if (!/^\/(?!\/)/.test(rawApiBase) || rawApiBase.includes("\\") || /[?#]/.test(rawApiBase)) {
      throw new Error("D1 apiBase must be a same-origin absolute path");
    }
    const apiBase = rawApiBase.replace(/\/+$/, "") || "/";
    const endpoint = `${apiBase}/${encodeURIComponent(tripId)}?collections=bills%2Ctravelers`;
    return {
      mode: "d1",
      async load() {
        const response = await fetch(endpoint, { cache: "no-store" });
        if (!response.ok) throw new Error(`API ${response.status}`);
        previous = await response.json();
        return previous;
      },
      async save(next) {
        const changes = [];
        for (const collection of collections) {
          const before = new Map((previous?.[collection] || []).map((item) => [item.id, item]));
          const after = new Map((next[collection] || []).map((item) => [item.id, item]));
          before.forEach((_, id) => { if (!after.has(id)) changes.push({ op: "delete", collection, id }); });
          after.forEach((value, id) => {
            if (JSON.stringify(before.get(id)) !== JSON.stringify(value)) changes.push({ op: "upsert", collection, id, value });
          });
        }
        const response = await fetch(endpoint, {
          method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ changes })
        });
        if (!response.ok) throw new Error(`API ${response.status}`);
        previous = await response.json();
        // The server is authoritative and merges record-level changes atomically.
        Object.assign(next, previous);
      }
    };
  }

  async function resolveTripConfig(root, options) {
    if (options.config && typeof options.config === "object") return options.config;
    if (globalThis.TRAVEL_PLAN_CONFIG && typeof globalThis.TRAVEL_PLAN_CONFIG === "object") {
      return globalThis.TRAVEL_PLAN_CONFIG;
    }
    if (options.configUrl === false) return {};
    const configUrl = options.configUrl || root.dataset.tripConfigUrl || "trip-data.json";
    try {
      const response = await fetch(configUrl, { cache: "no-store" });
      if (response.ok) {
        const payload = await response.json();
        return payload?.config && typeof payload.config === "object" ? payload.config : payload;
      }
    } catch {
      // A missing optional config must never prevent the local-first ledger from opening.
    }
    return {};
  }

  function resolvePersistence(root, options, config) {
    const optionPersistence = options.persistence && typeof options.persistence === "object"
      ? options.persistence
      : {};
    const configPersistence = config?.persistence && typeof config.persistence === "object"
      ? config.persistence
      : {};
    const requestedMode = options.persistenceMode
      || optionPersistence.mode
      || root.dataset.ledgerPersistence
      || configPersistence.mode;
    const sharedCollections = Array.isArray(optionPersistence.sharedCollections)
      ? optionPersistence.sharedCollections
      : Array.isArray(configPersistence.sharedCollections)
        ? configPersistence.sharedCollections
        : [];
    const d1Requested = String(requestedMode || "").trim().toLowerCase() === "d1";
    const mode = d1Requested && sharedCollections.includes("ledger") ? "d1" : "local";
    const d1Options = {
      ...(configPersistence.d1 && typeof configPersistence.d1 === "object" ? configPersistence.d1 : {}),
      ...(optionPersistence.d1 && typeof optionPersistence.d1 === "object" ? optionPersistence.d1 : {}),
      ...(options.d1 && typeof options.d1 === "object" ? options.d1 : {})
    };
    if (configPersistence.apiBase) d1Options.apiBase = configPersistence.apiBase;
    if (optionPersistence.apiBase) d1Options.apiBase = optionPersistence.apiBase;
    const localOptions = {
      ...(configPersistence.local && typeof configPersistence.local === "object" ? configPersistence.local : {}),
      ...(optionPersistence.local && typeof optionPersistence.local === "object" ? optionPersistence.local : {})
    };
    if (options.storage) localOptions.storage = options.storage;
    if (options.storageKey) localOptions.storageKey = options.storageKey;
    return { mode, d1Options, localOptions };
  }

  async function resolveTripId(root, options) {
    const explicit = options.tripId || root.dataset.tripId || document.documentElement.dataset.tripId || document.body?.dataset.tripId;
    if (explicit) return String(explicit);
    if (globalThis.TRAVEL_PLAN_DATA?.metadata?.tripId) return String(globalThis.TRAVEL_PLAN_DATA.metadata.tripId);
    try {
      const dataUrl = options.travelDataUrl || root.dataset.travelDataUrl || "trip-data.json";
      const response = await fetch(dataUrl, { cache: "no-store" });
      if (response.ok) {
        const travelData = await response.json();
        if (travelData?.metadata?.tripId) return String(travelData.metadata.tripId);
      }
    } catch {
      // A stable path-based key still keeps unrelated trips separated offline.
    }
    const pathKey = location.pathname.replace(/[^a-z0-9\u3400-\u9fff]+/gi, "-").replace(/^-|-$/g, "");
    return pathKey || "default-trip";
  }

  function travelerById(id) {
    return ledgerData.travelers.find((traveler) => traveler.id === id);
  }

  function currencyByCode(code) {
    return CURRENCY_BY_CODE.get(code) || { code, nameZh: code, nameEn: code, symbol: code };
  }

  function availableCurrencyCodes(extraCode = "") {
    return [...new Set([
      ledgerData.settings.baseCurrency,
      ...ledgerData.settings.commonCurrencies,
      extraCode
    ].filter((code) => CURRENCY_BY_CODE.has(code)))];
  }

  function billShares(bill) {
    const participantIds = bill.participantIds.filter((id) => travelerById(id));
    if (!participantIds.length) return new Map();
    const share = Math.floor(bill.baseAmountCents / participantIds.length);
    let remainder = bill.baseAmountCents - share * participantIds.length;
    return new Map(participantIds.map((id) => {
      const amount = share + (remainder > 0 ? 1 : 0);
      remainder -= remainder > 0 ? 1 : 0;
      return [id, amount];
    }));
  }

  function familyFor(traveler) {
    return ({ "家庭一": "家庭A", "家庭二": "家庭B", "家庭A": "家庭A", "家庭B": "家庭B" })[traveler?.family] || "pending";
  }

  function billScope(bill) {
    if (bill.familyScope && bill.familyScope !== "pending") return bill.familyScope;
    const families = bill.participantIds.map((id) => familyFor(travelerById(id)));
    if (!families.length || families.includes("pending")) return "pending";
    return new Set(families).size === 1 ? families[0] : "shared";
  }

  function isRecordedBill(bill) {
    return bill.paymentStatus === "paid" && bill.includeInStatistics !== false;
  }

  function makeRecordedOrders(flights = [], costs = []) {
    const orders = [
      ...flights.filter((item) => item.paymentStatus === "paid").map((item) => ({
        ...item, category: "交通", totalCents: item.amountCents
      })),
      ...costs.filter((item) => item.paymentStatus === "paid" && item.category === "住宿")
    ];
    return orders.filter((item) => item.id && Number.isSafeInteger(item.totalCents) && item.totalCents > 0)
      .map((item) => ({
        id: `order:${item.id}`,
        title: item.name,
        originalAmountCents: item.totalCents,
        baseAmountCents: item.totalCents,
        currency: item.currency || "CNY",
        category: item.category,
        familyScope: item.familyScope,
        paymentStatus: "paid",
        payerId: "",
        participantIds: [],
        note: "",
        orderedAt: "",
        createdAt: item.date || ""
      }));
  }

  function orderMatches(bill, order) {
    return bill.category === order.category &&
      bill.currency === order.currency &&
      bill.originalAmountCents === order.originalAmountCents &&
      (!["家庭A", "家庭B"].includes(bill.familyScope) ||
        !["家庭A", "家庭B"].includes(order.familyScope) || bill.familyScope === order.familyScope);
  }

  function matchingOrders(bill) {
    return recordedOrders.filter((order) => orderMatches(bill, order) &&
      !ledgerData.bills.some((other) => other.id !== bill.id &&
        isRecordedBill(other) && other.orderLink === order.id && orderMatches(other, order)));
  }

  // Join a confirmed order to a hand-entered bill only after the user confirms their identity.
  function expenseList() {
    const stored = ledgerData.bills.filter(isRecordedBill);
    const links = new Map();
    for (const bill of stored) {
      const order = recordedOrders.find((item) => item.id === bill.orderLink && orderMatches(bill, item));
      if (order && !links.has(order.id)) links.set(order.id, bill);
    }
    const linkedBills = new Set(links.values());
    const orders = recordedOrders.map((order) => {
      const detail = links.get(order.id) || stored.find((bill) => bill.id === order.id);
      return {
        ...order, ...detail, title: order.title, orderId: order.id,
        baseAmountCents: detail?.baseAmountCents ?? (order.currency === ledgerData.settings.baseCurrency ? order.originalAmountCents : null),
        familyScope: ["家庭A", "家庭B"].includes(order.familyScope)
          ? order.familyScope : detail?.familyScope || order.familyScope
      };
    });
    const manual = stored.filter((bill) => !recordedOrders.some((order) => order.id === bill.id) && !linkedBills.has(bill))
      .map((bill) => ({
        ...bill,
        needsOrderCheck: bill.orderLink !== "separate" && recordedOrders.some((order) => orderMatches(bill, order))
      }));
    return [...orders, ...manual];
  }

  function settlementBills(expenses = expenseList()) {
    return expenses.filter((bill) => !bill.needsOrderCheck && bill.baseAmountCents && travelerById(bill.payerId) && bill.participantIds.length);
  }

  function inFamilyView(bill) {
    return familyFilter === "all" || billScope(bill) === familyFilter || billScope(bill) === "shared";
  }

  function viewAmount(bill, cents = bill.baseAmountCents) {
    if (familyFilter === "all" || billScope(bill) === familyFilter) return cents;
    if (billScope(bill) !== "shared" || !bill.participantIds.length || bill.participantIds.some((id) => familyFor(travelerById(id)) === "pending")) return null;
    return cents === null ? null : [...billShares({ ...bill, baseAmountCents: cents })].reduce((sum, [id, amount]) => sum + (familyFor(travelerById(id)) === familyFilter ? amount : 0), 0);
  }

  function viewTotal(bills) {
    return bills.filter((bill) => !bill.needsOrderCheck).reduce((sum, bill) => sum + (viewAmount(bill) || 0), 0);
  }

  function renderFinancialSummary(expenses) {
    const visible = expenses.filter(inFamilyView);
    const needsCheck = visible.filter((bill) => bill.needsOrderCheck).length;
    const unassigned = familyFilter !== "all" && expenses.some((bill) => billScope(bill) === "pending" || (inFamilyView(bill) && viewAmount(bill, bill.originalAmountCents) === null));
    const baseCurrency = ledgerData.settings.baseCurrency;
    const totals = new Map([[baseCurrency, viewTotal(visible)]]);
    visible.filter((bill) => bill.baseAmountCents === null).forEach((bill) => {
      const amount = viewAmount(bill, bill.originalAmountCents);
      if (amount) totals.set(bill.currency, (totals.get(bill.currency) || 0) + amount);
    });
    const total = [...totals].filter(([, amount]) => amount || totals.size === 1).map(([currency, amount]) => formatMoney(amount, currency)).join(" + ");
    return `<section class="ledger-list-section ledger-recorded-summary" aria-labelledby="ledger-recorded-title">
      <div class="ledger-list-total">
        <h2 id="ledger-recorded-title">${familyFilter === "all" ? "已记支出合计" : `${familyFilter}已确认支出`}</h2>
        <strong>${escapeHtml(total)}</strong>
      </div>
      ${familyGroups.length ? `<div class="ledger-family-filters" role="group" aria-label="家庭筛选">${["all", ...familyGroups].map((value) => `<button class="ledger-text-button" type="button" data-ledger-action="filter-family" data-ledger-family="${escapeAttribute(value)}" aria-pressed="${familyFilter === value}">${escapeHtml(value === "all" ? "全部" : value)}</button>`).join("")}</div>` : ""}
      ${unassigned ? '<p class="ledger-field-help">部分账单的家庭归属待确认。</p>' : ""}
      ${needsCheck ? `<p class="ledger-field-help">有 ${needsCheck} 笔手记与订单金额相同，核对后计入合计。</p>` : ""}
    </section>`;
  }

  function calculateStats(bills = settlementBills(), payments = [], reserved = []) {
    const members = ledgerData.travelers.map((traveler) => ({
      traveler,
      paidCents: 0,
      owedCents: 0,
      netCents: 0,
      billIds: []
    }));
    const byId = new Map(members.map((entry) => [entry.traveler.id, entry]));
    bills.forEach((bill) => {
      const payer = byId.get(bill.payerId);
      if (payer) {
        payer.paidCents += bill.baseAmountCents;
        payer.billIds.push(bill.id);
      }
      billShares(bill).forEach((amount, participantId) => {
        const member = byId.get(participantId);
        if (!member) return;
        member.owedCents += amount;
        if (!member.billIds.includes(bill.id)) member.billIds.push(bill.id);
      });
    });
    members.forEach((member) => {
      member.netCents = member.paidCents - member.owedCents;
    });
    payments.forEach(({ fromId, toId, amountCents }) => {
      byId.get(fromId).netCents += amountCents;
      byId.get(toId).netCents -= amountCents;
    });
    const balance = new Map(members.map((member) => [member.traveler.id, member.netCents]));
    reserved.forEach(({ fromId, toId, amountCents }) => {
      balance.set(fromId, balance.get(fromId) + amountCents);
      balance.set(toId, balance.get(toId) - amountCents);
    });

    const debtors = [...balance]
      .filter(([, cents]) => cents < 0)
      .map(([id, cents]) => ({ id, amount: -cents }))
      .sort((first, second) => second.amount - first.amount || first.id.localeCompare(second.id));
    const creditors = [...balance]
      .filter(([, cents]) => cents > 0)
      .map(([id, cents]) => ({ id, amount: cents }))
      .sort((first, second) => second.amount - first.amount || first.id.localeCompare(second.id));
    const transferMemo = new Map();
    const settle = (debtAmounts, creditAmounts) => {
      const firstDebtor = debtAmounts.findIndex((amount) => amount > 0);
      if (firstDebtor < 0) return [];
      const memoKey = `${debtAmounts.join(",")}|${creditAmounts.join(",")}`;
      if (transferMemo.has(memoKey)) return transferMemo.get(memoKey);
      const lowerBound = Math.max(
        debtAmounts.filter((amount) => amount > 0).length,
        creditAmounts.filter((amount) => amount > 0).length
      );
      let best = null;
      const triedCreditAmounts = new Set();
      for (let creditIndex = 0; creditIndex < creditAmounts.length; creditIndex += 1) {
        const creditAmount = creditAmounts[creditIndex];
        if (creditAmount <= 0 || triedCreditAmounts.has(creditAmount)) continue;
        triedCreditAmounts.add(creditAmount);
        const amountCents = Math.min(debtAmounts[firstDebtor], creditAmount);
        const nextDebts = debtAmounts.slice();
        const nextCredits = creditAmounts.slice();
        nextDebts[firstDebtor] -= amountCents;
        nextCredits[creditIndex] -= amountCents;
        const remainder = settle(nextDebts, nextCredits);
        const candidate = [{ debtorIndex: firstDebtor, creditorIndex: creditIndex, amountCents }, ...remainder];
        if (!best || candidate.length < best.length) best = candidate;
        if (best.length === lowerBound) break;
      }
      const result = best || [];
      transferMemo.set(memoKey, result);
      return result;
    };
    const transfers = settle(
      debtors.map((debtor) => debtor.amount),
      creditors.map((creditor) => creditor.amount)
    ).map((transfer) => ({
      fromId: debtors[transfer.debtorIndex].id,
      toId: creditors[transfer.creditorIndex].id,
      amountCents: transfer.amountCents
    }));
    return {
      totalCents: bills.reduce((sum, bill) => sum + bill.baseAmountCents, 0),
      members,
      transfers
    };
  }

  function settlementView(expenses) {
    const plan = ledgerData.settings.settlement;
    const settledTransfers = ledgerData.settings.settledTransfers;
    const members = plan.names.map((name) => {
      const matches = ledgerData.travelers.filter((person) => person.name === name);
      return matches.length === 1 ? matches[0] : null;
    });
    const [first, second, recipient] = members;
    const canSplit = members.every(Boolean) && new Set(members).size === 3;
    const eligible = canSplit ? expenses.filter((bill) => !bill.needsOrderCheck && bill.baseAmountCents && bill.payerId === recipient.id &&
      (!familyGroups.includes(bill.familyScope) || [first, second].every((person) => familyFor(person) === bill.familyScope))) : [];
    const participantIds = canSplit ? [first.id, second.id] : [];
    const allocated = plan.billId
      ? eligible.filter((bill) => bill.id === plan.billId).map((bill) => ({ ...bill, participantIds }))
      : eligible.filter((bill) => !plan.amounts.some(Boolean) && bill.participantIds.length === 2 &&
          participantIds.every((id) => bill.participantIds.includes(id)));
    const byId = new Map(allocated.map((bill) => [bill.id, bill]));
    const allocatedExpenses = expenses.map((bill) => byId.get(bill.id) || bill);
    const bills = settlementBills(allocatedExpenses);
    const shares = allocated.map(billShares);
    const rows = plan.names.slice(0, 2).map((name, index) => {
      const fromId = members[index]?.id;
      const allocatedShare = shares.reduce((sum, amounts) => sum + (amounts.get(fromId) || 0), 0);
      const alreadyTransferred = settledTransfers.reduce((sum, transfer) => sum + (
        transfer.fromId === fromId && transfer.toId === recipient?.id ? transfer.amountCents : 0
      ), 0);
      const share = Math.max(0, allocatedShare - alreadyTransferred);
      return {
        name, fromId, toId: recipient?.id, share, paid: plan.paid[index],
        amount: allocated.length ? share : plan.amounts[index]
      };
    });
    const payments = rows.filter((row) => allocated.length && row.paid)
      .map((row) => ({ ...row, amountCents: row.paid }));
    // Keep designated reimbursements out of the suggestions for other bills.
    const reserved = rows.filter((row) => row.share > row.paid)
      .map((row) => ({ ...row, amountCents: row.share - row.paid }));
    return {
      eligible, allocated, expenses: allocatedExpenses, bills, rows, settledTransfers,
      stats: calculateStats(bills, [...settledTransfers, ...payments], reserved)
    };
  }

  function renderAvatar(traveler, size = "normal") {
    if (!traveler) return "";
    return `<span class="ledger-avatar ledger-avatar-${escapeAttribute(size)}" style="--ledger-avatar-color:${escapeAttribute(traveler.color)}" aria-hidden="true">${escapeHtml(traveler.initial)}</span>`;
  }

  function renderPersonChoice(traveler, type, name, selected) {
    return `
      <label class="ledger-person-choice">
        <input class="ledger-person-input" type="${type}" name="${escapeAttribute(name)}" value="${escapeAttribute(traveler.id)}" ${selected ? "checked" : ""}>
        <span class="ledger-person-visual">
          ${renderAvatar(traveler)}
          <span class="ledger-person-check" aria-hidden="true">✓</span>
        </span>
        <span class="ledger-person-name">${escapeHtml(traveler.name)}</span>
      </label>`;
  }

  function renderCurrencyOptions(selectedCode) {
    return availableCurrencyCodes(selectedCode).map((code) => {
      const currency = currencyByCode(code);
      return `<button class="ledger-currency-option" type="button" data-ledger-action="choose-bill-currency" data-ledger-code="${escapeAttribute(code)}" ${code === selectedCode ? "aria-current=\"true\"" : ""}><b>${escapeHtml(code)}</b><span>${escapeHtml(currency.nameZh)}</span></button>`;
    }).join("");
  }

  function renderBillForm() {
    const order = recordedOrders.find((bill) => bill.id === editingBillId);
    const editingBill = ledgerData.bills.find((bill) => bill.id === editingBillId) || order || null;
    const lockedFamily = order && familyGroups.includes(order.familyScope);
    const candidates = editingBill && !order ? matchingOrders(editingBill) : [];
    const draft = editingBill ? null : billDraft;
    const currency = editingBill?.currency || draft?.currency || ledgerData.settings.lastCurrency;
    const baseCurrency = ledgerData.settings.baseCurrency;
    const isForeign = currency !== baseCurrency;
    const selectedParticipants = new Set(
      editingBill?.participantIds
      || draft?.participantIds
      || []
    );
    const selectedPayerId = editingBill?.payerId || draft?.payerId || "";
    const selectedCategory = editingBill?.category || draft?.category || "餐饮";
    const familyScope = editingBill ? billScope(editingBill) : draft?.familyScope || "pending";
    return `
      <section class="ledger-entry-card" aria-labelledby="ledger-bill-form-title">
        <div class="ledger-section-heading">
          <div>
            <p class="ledger-section-kicker">${editingBill ? "编辑账单" : "记一笔"}</p>
            <h2 id="ledger-bill-form-title">${escapeHtml(order?.title || (editingBill ? "修改这笔账" : "记录本次花费"))}</h2>
          </div>
          ${editingBill ? `<button class="ledger-text-button" type="button" data-ledger-action="cancel-edit">取消编辑</button>` : ""}
        </div>
        ${ledgerData.travelers.length ? `
          <form class="ledger-bill-form" data-ledger-form="bill" novalidate>
            <div class="ledger-amount-block">
              <label class="ledger-field ledger-field-currency">
                <span class="ledger-field-label">币种</span>
                <input type="hidden" name="currency" data-ledger-field="currency" value="${escapeAttribute(currency)}">
                ${order ? `<span>${escapeHtml(currency)}</span>` : `<details class="ledger-currency-dropdown">
                  <summary><span data-ledger-currency-display>${escapeHtml(currency)} · ${escapeHtml(currencyByCode(currency).nameZh)}</span><span aria-hidden="true">⌄</span></summary>
                  <div class="ledger-currency-menu">${renderCurrencyOptions(currency)}</div>
                </details>`}
              </label>
              <label class="ledger-field ledger-field-amount">
                <span class="ledger-field-label">金额</span>
                <input class="ledger-amount-input" name="originalAmount" data-ledger-field="original-amount" type="text" inputmode="decimal" autocomplete="off" placeholder="0.00" value="${escapeAttribute(editingBill ? centsToInput(editingBill.originalAmountCents) : draft?.originalAmount || "")}" ${order ? "readonly" : "required"}>
              </label>
            </div>
            <label class="ledger-field ledger-converted-field" data-ledger-converted-field ${isForeign ? "" : "hidden"}>
              <span class="ledger-field-label">折合${escapeHtml(currencyByCode(baseCurrency).nameZh)}</span>
              <span class="ledger-converted-input-wrap">
                <span class="ledger-converted-code">${escapeHtml(baseCurrency)}</span>
                <input class="ledger-input" name="baseAmount" data-ledger-field="base-amount" type="text" inputmode="decimal" autocomplete="off" placeholder="手动填写换算后的总金额" value="${escapeAttribute(editingBill && isForeign ? centsToInput(editingBill === order ? null : editingBill.baseAmountCents) : draft?.baseAmount || "")}" ${isForeign ? "required" : ""}>
              </span>
              <small class="ledger-field-help">按付款当时采用的汇率手动填写</small>
            </label>

            ${lockedFamily ? `<p class="ledger-field-help">购票家庭 · ${escapeHtml(order.familyScope)}</p>` : `<label class="ledger-field">费用归属<select class="ledger-input" name="familyScope">${[["pending","待分配"],["shared","共同费用"],["家庭A","家庭A独立费用"],["家庭B","家庭B独立费用"]].map(([value,label]) => `<option value="${value}" ${familyScope === value ? "selected" : ""}>${label}</option>`).join("")}</select></label>`}
            ${candidates.length || editingBill?.orderLink ? `<label class="ledger-field">同金额订单<select class="ledger-input" name="orderLink">
              <option value="">稍后核对</option>
              <option value="separate" ${editingBill.orderLink === "separate" ? "selected" : ""}>这是另一笔支出</option>
              ${candidates.map((item) => `<option value="${escapeAttribute(item.id)}" ${editingBill.orderLink === item.id ? "selected" : ""}>${escapeHtml(item.title)}${familyGroups.includes(item.familyScope) ? ` · ${escapeHtml(item.familyScope)}` : ""}</option>`).join("")}
            </select></label>` : ""}
            ${order ? "" : `<fieldset class="ledger-fieldset">
              <legend class="ledger-field-label">分类</legend>
              <div class="ledger-category-grid">
                ${CATEGORIES.map((category) => `
                  <label class="ledger-category-choice">
                    <input class="ledger-category-input" type="radio" name="category" value="${escapeAttribute(category)}" ${category === selectedCategory ? "checked" : ""}>
                    <span>${escapeHtml(category)}</span>
                  </label>`).join("")}
              </div>
            </fieldset>`}

            <label class="ledger-field ledger-note-field">
              <span class="ledger-field-label">备注 <small>选填</small></span>
              <input class="ledger-input" type="text" name="note" maxlength="160" autocomplete="off" placeholder="例如：米兰大教堂门票" value="${escapeAttribute(editingBill?.note || draft?.note || "")}">
            </label>

            <label class="ledger-field ledger-date-field">
              <span class="ledger-field-label">下单时间 <small>选填</small></span>
              <input class="ledger-input" type="datetime-local" name="orderedAt" value="${escapeAttribute(editingBill?.orderedAt || draft?.orderedAt || "")}">
            </label>

            <fieldset class="ledger-fieldset">
              <legend class="ledger-field-label">买单人 <small>单选</small></legend>
              <div class="ledger-person-grid">
                ${ledgerData.travelers.map((traveler) => renderPersonChoice(traveler, "radio", "payerId", selectedPayerId === traveler.id)).join("")}
              </div>
            </fieldset>

            <fieldset class="ledger-fieldset">
              <div class="ledger-fieldset-heading">
                <legend class="ledger-field-label">参与分账人 <small>多选</small></legend>
                <button class="ledger-text-button" type="button" data-ledger-action="select-all-participants">全选</button>
              </div>
              ${familyGroups.length ? `<div>${familyGroups.map((group) => `<button class="ledger-text-button" type="button" data-ledger-action="select-family" data-ledger-family="${escapeAttribute(group)}">仅选${escapeHtml(group)}</button>`).join(" ")}</div>` : ""}
              <div class="ledger-person-grid">
                ${ledgerData.travelers.map((traveler) => renderPersonChoice(traveler, "checkbox", "participantIds", selectedParticipants.has(traveler.id))).join("")}
              </div>
              <p class="ledger-split-summary" data-ledger-split-summary></p>
            </fieldset>

            <p class="ledger-form-error" data-ledger-form-error role="alert"></p>
            <button class="ledger-primary-button" type="submit">${editingBill ? "保存修改" : "保存账单"}</button>
          </form>` : `
          <div class="ledger-onboarding">
            <p>先添加本次同行人，再开始记账。</p>
            <button class="ledger-primary-button" type="button" data-ledger-action="open-members">添加同行人</button>
          </div>`}
      </section>`;
  }

  function formatBillDate(value) {
    if (!value) return "未填写时间";
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) return value.replace("T", " ");
    return new Intl.DateTimeFormat("zh-CN", {
      month: "numeric",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    }).format(parsed);
  }

  function renderBillNoteControl(bill, options = {}) {
    const editing = options.editing ?? editingNoteBillId === bill.id;
    const value = options.value ?? bill.note ?? "";
    return editing ? `
      <form class="ledger-bill-note-form" data-ledger-form="bill-note" data-ledger-id="${escapeAttribute(bill.id)}">
        <span>备注：</span>
        <input name="note" maxlength="160" autocomplete="off" value="${escapeAttribute(value)}" placeholder="暂无">
        <button type="submit" aria-label="保存备注">✓</button>
        <button type="button" data-ledger-action="cancel-note-edit" aria-label="取消修改备注">×</button>
      </form>` : `
      <button class="ledger-bill-note-trigger" type="button" data-ledger-action="edit-bill-note" data-ledger-id="${escapeAttribute(bill.id)}" aria-label="编辑备注：${escapeAttribute(bill.note || "暂无")}">
        <span>备注：</span><span>${escapeHtml(bill.note || "暂无")}</span>
      </button>`;
  }

  function billRowById(id) {
    return [...(ledgerRoot?.querySelectorAll("[data-ledger-bill-id]") || [])]
      .find((row) => row.dataset.ledgerBillId === id) || null;
  }

  function replaceBillNoteControl(id, editing, value) {
    const bill = ledgerData.bills.find((entry) => entry.id === id);
    const row = billRowById(id);
    const current = row?.querySelector(".ledger-bill-note-trigger, .ledger-bill-note-form");
    if (!bill || !current) return null;
    const template = document.createElement("template");
    template.innerHTML = renderBillNoteControl(bill, { editing, value }).trim();
    const replacement = template.content.firstElementChild;
    current.replaceWith(replacement);
    return replacement;
  }

  function activeBillNoteForm() {
    return editingNoteBillId
      ? ledgerRoot?.querySelector('[data-ledger-form="bill-note"]') || null
      : null;
  }

  function focusBillNoteForm(form) {
    const input = form?.querySelector('input[name="note"]');
    input?.focus({ preventScroll: true });
    input?.select();
  }

  async function flushActiveBillNote() {
    if (pendingNoteSave) return pendingNoteSave;
    const form = activeBillNoteForm();
    if (!form) {
      editingNoteBillId = null;
      return true;
    }
    return submitBillNote(form);
  }

  async function openBillNoteEditor(id) {
    const request = ++noteOpenRequest;
    const bill = ledgerData.bills.find((entry) => entry.id === id);
    if (!bill) return;
    if (editingBillId === id) {
      const fullBillNote = ledgerRoot.querySelector('[data-ledger-form="bill"] input[name="note"]');
      fullBillNote?.scrollIntoView({ behavior: "smooth", block: "center" });
      fullBillNote?.focus({ preventScroll: true });
      fullBillNote?.select();
      return;
    }
    if (editingNoteBillId === id) {
      focusBillNoteForm(activeBillNoteForm());
      return;
    }
    if (!(await flushActiveBillNote()) || request !== noteOpenRequest) return;
    editingNoteBillId = id;
    const editor = replaceBillNoteControl(id, true, bill.note || "");
    focusBillNoteForm(editor);
  }

  function cancelBillNoteEditor() {
    noteOpenRequest += 1;
    const id = editingNoteBillId;
    editingNoteBillId = null;
    if (id) replaceBillNoteControl(id, false);
  }

  function handleDocumentPointerDown(event) {
    const form = activeBillNoteForm();
    if (!form || form.contains(event.target)) return;
    const actionTarget = event.target.closest?.("[data-ledger-action]");
    if (actionTarget?.dataset.ledgerAction === "delete-bill") {
      cancelBillNoteEditor();
      return;
    }
    const nextNote = event.target.closest?.('[data-ledger-action="edit-bill-note"]');
    if (nextNote && ledgerRoot?.contains(nextNote)) return;
    void flushActiveBillNote();
  }

  function renderBillRow(bill) {
    const payer = travelerById(bill.payerId);
    const participants = bill.participantIds.map(travelerById).filter(Boolean);
    const baseCurrency = ledgerData.settings.baseCurrency;
    return `
      <article class="ledger-bill-row" data-ledger-bill-id="${escapeAttribute(bill.id)}">
        <div class="ledger-bill-main">
          <div class="ledger-bill-title-row">
            <span class="ledger-category-mark" data-ledger-category="${escapeAttribute(bill.category)}" aria-hidden="true"></span>
            <div>
              <h3>${escapeHtml(bill.title || bill.category)}</h3>
              <p class="ledger-field-help">${escapeHtml(({shared:"共同费用",pending:"家庭待确认"})[billScope(bill)] || billScope(bill))}${bill.needsOrderCheck ? " · 请核对同金额订单" : ""}</p>
              ${familyFilter !== "all" ? `<p class="ledger-field-help">本家庭归属／分摊：${viewAmount(bill) === null ? "待分配" : escapeHtml(formatMoney(viewAmount(bill),baseCurrency))}；右侧为整笔账单金额</p>` : ""}
              ${bill.orderId === bill.id ? (bill.note ? `<p>${escapeHtml(bill.note)}</p>` : "") : renderBillNoteControl(bill)}
              ${bill.orderedAt ? `<p class="ledger-bill-date">${escapeHtml(formatBillDate(bill.orderedAt))}</p>` : ""}
            </div>
          </div>
          <div class="ledger-bill-amount">
            <strong>${escapeHtml(formatMoney(bill.originalAmountCents, bill.currency))}</strong>
            ${bill.currency !== baseCurrency ? `<span>${bill.baseAmountCents === null ? "折算金额待填写" : `折合 ${escapeHtml(formatMoney(bill.baseAmountCents, baseCurrency))}`}</span>` : ""}
          </div>
        </div>
        <div class="ledger-bill-people">
          <div class="ledger-bill-payer">
            <span>买单</span>
            ${renderAvatar(payer, "small")}
            <b>${escapeHtml(payer?.name || "待确认")}</b>
          </div>
          <div class="ledger-bill-participants" aria-label="参与分账：${escapeAttribute(participants.map((person) => person.name).join("、"))}">
            <span>分账</span>
            <span class="ledger-avatar-stack">${participants.map((person) => renderAvatar(person, "tiny")).join("")}</span>
            <b>${participants.length} 人</b>
          </div>
        </div>
        <div class="ledger-row-actions">
          <button class="ledger-text-button" type="button" data-ledger-action="edit-bill" data-ledger-id="${escapeAttribute(bill.id)}">${bill.needsOrderCheck ? "核对订单" : bill.orderId === bill.id ? "填写付款人与分摊" : "编辑账单"}</button>
          ${bill.orderId === bill.id ? "" : `<button class="ledger-text-button ledger-danger-button" type="button" data-ledger-action="delete-bill" data-ledger-id="${escapeAttribute(bill.id)}">删除</button>`}
        </div>
      </article>`;
  }

  function renderBillList(expenses) {
    const bills = expenses.filter(inFamilyView).sort((first, second) => {
      const firstDate = first.orderedAt || first.createdAt;
      const secondDate = second.orderedAt || second.createdAt;
      return secondDate.localeCompare(firstDate);
    });
    return `
      <section class="ledger-list-section" aria-labelledby="ledger-list-title">
        <div class="ledger-section-heading ledger-list-heading">
          <h2 id="ledger-list-title">支出明细</h2>
          <button class="ledger-text-button" type="button" data-ledger-action="new-bill">记一笔</button>
        </div>
        ${bills.length
          ? `<div class="ledger-bill-list">${bills.map(renderBillRow).join("")}</div>`
          : `<div class="ledger-empty-state"><p>记下第一笔花费后，账单会显示在这里。</p></div>`}
      </section>`;
  }

  function renderEntryPage(expenses) {
    return `
      <section class="ledger-tab-panel" data-ledger-panel="entry" role="tabpanel" aria-labelledby="ledger-entry-tab" ${activeTab === "entry" ? "" : "hidden"}>
        ${renderBillList(expenses)}
        <section class="ledger-members-strip" aria-label="本次同行人">
          <div class="ledger-members-strip-heading">
            <div><strong>同行人</strong><span>${ledgerData.travelers.length} 人</span></div>
            <button class="ledger-text-button" type="button" data-ledger-action="open-members">管理</button>
          </div>
          <div class="ledger-members-inline">
            ${ledgerData.travelers.map((traveler) => `<div class="ledger-person-static">${renderAvatar(traveler)}<span>${escapeHtml(traveler.name)}</span></div>`).join("")}
            <button class="ledger-add-person" type="button" data-ledger-action="open-members" aria-label="添加同行人"><span aria-hidden="true">＋</span><small>添加</small></button>
          </div>
        </section>
        ${renderBillForm()}
      </section>`;
  }

  function renderRelatedBills(member, bills) {
    if (!member.billIds.length) return `<p class="ledger-member-empty">暂无相关账单</p>`;
    return member.billIds.map((billId) => {
      const bill = bills.find((entry) => entry.id === billId);
      if (!bill) return "";
      const share = billShares(bill).get(member.traveler.id) || 0;
      return `
        <div class="ledger-member-bill">
          <span>${escapeHtml(bill.title || bill.category)}${bill.payerId === member.traveler.id ? " · 买单" : ""}</span>
          <span>${share ? `分摊 ${escapeHtml(formatMoney(share, ledgerData.settings.baseCurrency))}` : "未参与分摊"}</span>
        </div>`;
    }).join("");
  }

  function renderSettlement({ eligible, allocated, rows, settledTransfers, stats }) {
    const plan = ledgerData.settings.settlement;
    const baseCurrency = ledgerData.settings.baseCurrency;
    const isVisible = (fromId, toId) => familyFilter === "all" ||
      [fromId, toId].some((id) => familyFor(travelerById(id)) === familyFilter);
    const transfers = [...settledTransfers, ...stats.transfers].filter(({ fromId, toId }) => isVisible(fromId, toId));
    const visibleRows = rows.map((row, index) => ({ ...row, index })).filter((row) => {
      if (!row.name || !plan.names[2] || !isVisible(row.fromId, row.toId)) return false;
      if (row.amount || row.paid) return true;
      return !allocated.length && !transfers.some((transfer) => transfer.fromId === row.fromId && transfer.toId === row.toId);
    });
    const splitLabel = allocated.map((bill) => bill.title || bill.note || bill.category).join("、");
    const locked = plan.paid.some(Boolean);
    return `
      <section class="ledger-settlement-section" aria-labelledby="ledger-settlement-title">
        <div class="ledger-section-heading"><h2 id="ledger-settlement-title">转账结算</h2></div>
        <p class="ledger-field-help">转账金额按已记录账单或下方明确填写的金额显示；已支付机票和住宿计入总费用，尚未指定到个人的费用不会自动均摊。</p>
        ${splitLabel ? `<p class="ledger-field-help">两人均摊 · ${escapeHtml(splitLabel)}</p>` : ""}
        <div class="ledger-transfer-list">
          ${transfers.map(({ id, fromId, toId, amountCents }) => {
            const from = travelerById(fromId).name;
            const to = travelerById(toId).name;
            return `<form class="ledger-transfer-row ledger-reimbursement" data-ledger-form="calculated-transfer"
                data-transfer-id="${escapeAttribute(id || "")}" data-from-id="${escapeAttribute(fromId)}"
                data-to-id="${escapeAttribute(toId)}" data-amount-cents="${amountCents}">
              <strong>${escapeHtml(from)} → ${escapeHtml(to)}</strong>
              <strong class="ledger-transfer-amount">${escapeHtml(formatMoney(amountCents, baseCurrency))}</strong>
              <label class="ledger-transfer-check"><input type="checkbox" name="paid" ${id ? "checked" : ""}
                  aria-label="${escapeAttribute(`${from} 转给 ${to} · ${id ? "已结清" : "已转账"}`)}">
                ${id ? "已结清" : "已转账"}
              </label>
            </form>`;
          }).join("")}
          ${visibleRows.map((row) => {
            const { name: from, index } = row;
            const to = plan.names[2];
            const checked = row.paid > 0 && row.paid >= row.amount;
            const remaining = Math.max(0, row.amount - row.paid);
            return `<form class="ledger-transfer-row ledger-reimbursement" data-ledger-form="transfer" data-transfer-index="${index}">
              <strong>${escapeHtml(from)} → ${escapeHtml(to)}</strong>
              ${allocated.length || row.paid ? `
                <strong class="ledger-transfer-amount">${escapeHtml(formatMoney(remaining || row.paid, baseCurrency))}</strong>`
                : `<input class="ledger-input" name="amount" type="text" inputmode="decimal" autocomplete="off"
                    aria-label="${escapeAttribute(`${from} 的转账金额（${baseCurrency}）`)}" placeholder="金额待确认"
                    value="${escapeAttribute(transferDrafts[index] ?? (row.amount ? centsToInput(row.amount) : ""))}">`}
              <label class="ledger-transfer-check"><input type="checkbox" name="paid" ${checked ? "checked" : ""}>
                ${checked ? "已结清" : "已转账"}
              </label>
              ${row.paid && remaining ? `<small class="ledger-field-help">已转 ${escapeHtml(formatMoney(row.paid, baseCurrency))}，显示金额为剩余差额。</small>` : ""}
              <p class="ledger-form-error" data-ledger-form-error role="alert"></p>
            </form>`;
          }).join("")}
          ${!transfers.length && !visibleRows.length ? '<p class="ledger-field-help">当前没有转账记录。</p>' : ""}
        </div>
        <details class="ledger-settlement-settings">
          <summary>设置转账人和均摊账单</summary>
          <form data-ledger-form="settlement">
            <div class="ledger-settlement-fields">
              ${["转账人一", "转账人二", "收款人"].map((label, index) => `<label class="ledger-field">${label}
                <input class="ledger-input" name="name" maxlength="30" value="${escapeAttribute(plan.names[index])}" ${locked ? "readonly" : ""} required>
              </label>`).join("")}
            </div>
            <label class="ledger-field">均摊账单
              <select class="ledger-input" name="billId" ${locked ? "disabled" : ""}>
                <option value="">自动匹配已分给这两人的账单</option>
                ${eligible.map((bill) => `<option value="${escapeAttribute(bill.id)}" ${plan.billId === bill.id ? "selected" : ""}>
                  ${escapeHtml(bill.title || bill.note || bill.category)} · ${escapeHtml(formatMoney(bill.baseAmountCents, baseCurrency))}
                </option>`).join("")}
              </select>
            </label>
            <p class="ledger-field-help">${locked ? "取消相应的结清勾选后可修改设置。" : "在同行人中填写同名成员后，可用收款人垫付的账单计算两人均摊金额。"}</p>
            <p class="ledger-form-error" data-ledger-form-error role="alert"></p>
            <button class="ledger-text-button" type="submit" ${locked ? "disabled" : ""}>保存转账设置</button>
            ${plan.names.some(Boolean) && !locked ? '<button class="ledger-text-button ledger-danger-button" type="button" data-ledger-action="clear-settlement">移除手动转账</button>' : ""}
          </form>
        </details>
        ${ledgerPersistenceMode === "local" ? '<p class="ledger-field-help">姓名、手记和结清状态保存在当前浏览器。</p>' : ""}
      </section>`;
  }

  function renderStatsPage({ stats, bills }) {
    const members = stats.members.filter((member) => familyFilter === "all" || familyFor(member.traveler) === familyFilter);
    const baseCurrency = ledgerData.settings.baseCurrency;
    return `
      <section class="ledger-tab-panel" data-ledger-panel="stats" role="tabpanel" aria-labelledby="ledger-stats-tab" ${activeTab === "stats" ? "" : "hidden"}>
        <section class="ledger-member-stats-section" aria-labelledby="ledger-member-stats-title">
          <div class="ledger-section-heading">
            <div>
              <p class="ledger-section-kicker">成员消费明细</p>
              <h2 id="ledger-member-stats-title">每个人的收支</h2>
            </div>
          </div>
          ${members.length ? `
            <div class="ledger-member-stats-list">
              ${members.map((member) => `
                <details class="ledger-member-stat" open>
                  <summary class="ledger-member-stat-summary">
                    <span class="ledger-member-identity">${renderAvatar(member.traveler)}<strong>${escapeHtml(member.traveler.name)}</strong></span>
                    <span class="ledger-member-chevron" aria-hidden="true">›</span>
                  </summary>
                  <div class="ledger-member-stat-body">
                    <dl class="ledger-member-metrics">
                      <div><dt>实际支付</dt><dd>${escapeHtml(formatMoney(member.paidCents, baseCurrency))}</dd></div>
                      <div><dt>个人应分摊</dt><dd>${escapeHtml(formatMoney(member.owedCents, baseCurrency))}</dd></div>
                      <div><dt>结算结果</dt><dd class="${member.netCents > 0 ? "ledger-positive" : member.netCents < 0 ? "ledger-negative" : "ledger-neutral"}">${member.netCents > 0 ? "应收 " : member.netCents < 0 ? "应付 " : "已计账目净额为0 "}${member.netCents === 0 ? "" : escapeHtml(formatMoney(Math.abs(member.netCents), baseCurrency))}</dd></div>
                    </dl>
                    <div class="ledger-member-bills">${renderRelatedBills(member, bills)}</div>
                  </div>
                </details>`).join("")}
            </div>` : `<div class="ledger-empty-state"><p>添加同行人后，这里会显示每个人的收支。</p></div>`}
        </section>
      </section>`;
  }

  function familySelect(selected = "") {
    if (!familyGroups.length) return "";
    const groups = [...new Set([...familyGroups, ...(selected ? [selected] : [])])];
    return `<select class="ledger-input" name="family" aria-label="所属家庭"><option value="">家庭待确认</option>${groups.map((group) => `<option value="${escapeAttribute(group)}" ${group === selected ? "selected" : ""}>${escapeHtml(group)}</option>`).join("")}</select>`;
  }

  function renderMemberEditRow(traveler) {
    if (editingMemberId === traveler.id) {
      return `
        <form class="ledger-member-edit-row ledger-member-edit-row-is-open" data-ledger-form="member-edit" data-ledger-id="${escapeAttribute(traveler.id)}">
          ${renderAvatar(traveler)}
          <label class="ledger-visually-hidden" for="ledger-name-${escapeAttribute(traveler.id)}">成员姓名</label>
          <div><input class="ledger-input" id="ledger-name-${escapeAttribute(traveler.id)}" name="name" maxlength="30" value="${escapeAttribute(traveler.name)}" required>${familySelect(traveler.family)}</div>
          <label class="ledger-color-picker" title="修改头像颜色">
            <span class="ledger-visually-hidden">头像颜色</span>
            <input type="color" name="color" value="${escapeAttribute(traveler.color)}">
          </label>
          <button class="ledger-text-button" type="submit">完成</button>
          <button class="ledger-icon-button ledger-danger-button" type="button" data-ledger-action="delete-member" data-ledger-id="${escapeAttribute(traveler.id)}" aria-label="删除 ${escapeAttribute(traveler.name)}">删除</button>
        </form>`;
    }
    return `
      <div class="ledger-member-edit-row ledger-member-edit-row-static">
        ${renderAvatar(traveler)}
        <strong>${escapeHtml(traveler.name)}${traveler.family ? ` · ${escapeHtml(traveler.family)}` : ""}</strong>
        <span class="ledger-member-edit-actions">
          <button class="ledger-text-button" type="button" data-ledger-action="edit-member" data-ledger-id="${escapeAttribute(traveler.id)}">编辑</button>
          <button class="ledger-icon-button ledger-danger-button" type="button" data-ledger-action="delete-member" data-ledger-id="${escapeAttribute(traveler.id)}" aria-label="删除 ${escapeAttribute(traveler.name)}">删除</button>
        </span>
      </div>`;
  }

  function renderMembersDialog() {
    const suggestedColor = nextAvatarColor(ledgerData.travelers);
    return `
      <dialog class="ledger-dialog ledger-members-dialog" data-ledger-dialog="members" aria-labelledby="ledger-members-dialog-title">
        <div class="ledger-dialog-header">
          <div>
            <p class="ledger-section-kicker">同行人</p>
            <h2 id="ledger-members-dialog-title">管理本次成员</h2>
          </div>
          <button class="ledger-dialog-close" type="button" data-ledger-action="close-dialog" aria-label="关闭">×</button>
        </div>
        <div class="ledger-dialog-body">
          ${ledgerData.travelers.length ? `
            <div class="ledger-member-edit-list">
              ${ledgerData.travelers.map(renderMemberEditRow).join("")}
            </div>` : `<p class="ledger-dialog-empty">还没有同行人。</p>`}
          <form class="ledger-add-member-form" data-ledger-form="member-add">
            <div class="ledger-add-member-preview" data-ledger-member-preview style="--ledger-avatar-color:${escapeAttribute(suggestedColor)}">?</div>
            <label class="ledger-field ledger-add-member-name">
              <span class="ledger-field-label">添加成员</span>
              <input class="ledger-input" name="name" maxlength="30" placeholder="输入姓名" autocomplete="off" required>
              ${familySelect()}
            </label>
            <label class="ledger-color-picker" title="选择头像颜色">
              <span class="ledger-visually-hidden">头像颜色</span>
              <input type="color" name="color" value="${escapeAttribute(suggestedColor)}">
            </label>
            <button class="ledger-secondary-button" type="submit">添加</button>
          </form>
          <p class="ledger-dialog-note">头像文字会从姓名自动提取；颜色可以随时修改。</p>
        </div>
      </dialog>`;
  }

  function renderCurrencyChip(code) {
    const currency = currencyByCode(code);
    return `
      <span class="ledger-currency-chip">
        <b>${escapeHtml(code)}</b>
        <span>${escapeHtml(currency.nameZh)}</span>
        <button type="button" data-ledger-action="remove-common-currency" data-ledger-code="${escapeAttribute(code)}" aria-label="移除 ${escapeAttribute(currency.nameZh)}">×</button>
      </span>`;
  }

  function renderSettingsDialog() {
    const baseCurrency = currencyByCode(ledgerData.settings.baseCurrency);
    const baseLocked = ledgerData.bills.length > 0 || recordedOrders.length > 0 ||
      ledgerData.settings.settlement.paid.some(Boolean) || ledgerData.settings.settledTransfers.length > 0;
    return `
      <dialog class="ledger-dialog ledger-settings-dialog" data-ledger-dialog="settings" aria-labelledby="ledger-settings-dialog-title">
        <div class="ledger-dialog-header">
          <div>
            <p class="ledger-section-kicker">记账设置</p>
            <h2 id="ledger-settings-dialog-title">货币</h2>
          </div>
          <button class="ledger-dialog-close" type="button" data-ledger-action="close-dialog" aria-label="关闭">×</button>
        </div>
        <div class="ledger-dialog-body">
          <section class="ledger-setting-group">
            <div class="ledger-setting-heading">
              <div><h3>记账本位币</h3><p>统计与最终结算都使用这个币种</p></div>
            </div>
            <button class="ledger-currency-select-button" type="button" data-ledger-action="pick-base-currency" ${baseLocked ? "disabled" : ""}>
              <span class="ledger-currency-symbol">${escapeHtml(baseCurrency.symbol)}</span>
              <span><strong>${escapeHtml(baseCurrency.code)} · ${escapeHtml(baseCurrency.nameZh)}</strong><small>${escapeHtml(baseCurrency.nameEn)}</small></span>
              <span aria-hidden="true">›</span>
            </button>
            ${baseLocked ? `<p class="ledger-setting-note">已有账单后，本位币会锁定，避免历史换算金额失真。</p>` : ""}
          </section>
          <section class="ledger-setting-group">
            <div class="ledger-setting-heading">
              <div><h3>常用外币</h3><p>只在记账时显示你选中的币种</p></div>
              <button class="ledger-text-button" type="button" data-ledger-action="pick-common-currency">添加货币</button>
            </div>
            ${ledgerData.settings.commonCurrencies.length
              ? `<div class="ledger-currency-chips">${ledgerData.settings.commonCurrencies.map(renderCurrencyChip).join("")}</div>`
              : `<p class="ledger-dialog-empty">尚未添加常用外币。</p>`}
          </section>
        </div>
      </dialog>`;
  }

  function searchedCurrencies() {
    const query = normalizeSearch(currencyQuery);
    if (!query) return [];
    return CURRENCY_CATALOG
      .filter((currency) => currencySearchText.get(currency.code).includes(query))
      .slice(0, 24);
  }

  function currencyResultMarkup(currency) {
    const isBase = currency.code === ledgerData.settings.baseCurrency;
    const isSelected = currencyPickerMode === "base"
      ? isBase
      : ledgerData.settings.commonCurrencies.includes(currency.code);
    const disabled = currencyPickerMode === "common" && isBase;
    return `
      <button class="ledger-currency-result ${isSelected ? "ledger-is-selected" : ""}" type="button" data-ledger-action="choose-currency" data-ledger-code="${escapeAttribute(currency.code)}" ${disabled ? "disabled" : ""}>
        <span class="ledger-currency-symbol">${escapeHtml(currency.symbol)}</span>
        <span class="ledger-currency-result-name"><strong>${escapeHtml(currency.code)} · ${escapeHtml(currency.nameZh)}</strong><small>${escapeHtml(currency.nameEn)}</small></span>
        <span class="ledger-currency-result-state">${disabled ? "本位币" : isSelected ? "已选择" : "选择"}</span>
      </button>`;
  }

  function renderCurrencyResultsMarkup() {
    const currencies = searchedCurrencies();
    if (!normalizeSearch(currencyQuery)) {
      return `<div class="ledger-currency-empty"><p>输入货币名称开始查找</p><small>例如：港币、Hong Kong 或 HKD</small></div>`;
    }
    return currencies.length
      ? currencies.map(currencyResultMarkup).join("")
      : `<div class="ledger-currency-empty"><p>没有找到相关货币</p><small>可以尝试中文名、英文名、代码、符号或国家与地区。</small></div>`;
  }

  function renderCurrencyDialog() {
    return `
      <dialog class="ledger-dialog ledger-currency-dialog" data-ledger-dialog="currency" aria-labelledby="ledger-currency-dialog-title">
        <div class="ledger-dialog-header">
          <div>
            <p class="ledger-section-kicker">世界货币</p>
            <h2 id="ledger-currency-dialog-title">${currencyPickerMode === "base" ? "选择本位币" : "添加常用外币"}</h2>
          </div>
          <button class="ledger-dialog-close" type="button" data-ledger-action="back-to-settings" aria-label="返回设置">×</button>
        </div>
        <div class="ledger-dialog-body">
          <label class="ledger-currency-search">
            <span class="ledger-visually-hidden">搜索货币</span>
            <span aria-hidden="true">⌕</span>
            <input class="ledger-input" type="search" data-ledger-currency-search placeholder="搜索港币、Hong Kong、HKD…" value="${escapeAttribute(currencyQuery)}" autocomplete="off">
          </label>
          <p class="ledger-search-help">支持中文名、英文名、代码、符号和国家或地区</p>
          <div class="ledger-currency-results" data-ledger-currency-results>${renderCurrencyResultsMarkup()}</div>
        </div>
      </dialog>`;
  }

  function renderApp() {
    if (!ledgerRoot || !ledgerData) return;
    const expenses = expenseList();
    const settlement = settlementView(expenses);
    ledgerRoot.innerHTML = `
      <div class="ledger-app" data-ledger-trip-id="${escapeAttribute(ledgerTripId)}">
        <header class="ledger-page-header">
          <h1>旅行记账</h1>
          <div class="ledger-header-actions">
            <button class="ledger-icon-button" type="button" data-ledger-action="open-settings" aria-label="记账设置">设置</button>
          </div>
        </header>
        <nav class="ledger-tabs" role="tablist" aria-label="记账页面">
          <button id="ledger-entry-tab" class="ledger-tab ${activeTab === "entry" ? "ledger-is-active" : ""}" type="button" role="tab" aria-selected="${activeTab === "entry"}" data-ledger-action="set-tab" data-ledger-tab="entry">记账</button>
          <button id="ledger-stats-tab" class="ledger-tab ${activeTab === "stats" ? "ledger-is-active" : ""}" type="button" role="tab" aria-selected="${activeTab === "stats"}" data-ledger-action="set-tab" data-ledger-tab="stats">账单结算</button>
        </nav>
        <div class="ledger-live" role="status" aria-live="polite">${escapeHtml(notice)}</div>
        ${renderFinancialSummary(settlement.expenses)}
        ${renderSettlement(settlement)}
        ${renderEntryPage(settlement.expenses)}
        ${renderStatsPage(settlement)}
        ${renderMembersDialog()}
        ${renderSettingsDialog()}
        ${renderCurrencyDialog()}
      </div>`;
    syncSplitSummary();
    attachDialogBehavior();
    if (openDialogName) {
      const dialog = ledgerRoot.querySelector(`[data-ledger-dialog="${openDialogName}"]`);
      if (dialog) {
        if (typeof dialog.showModal === "function") dialog.showModal();
        else dialog.setAttribute("open", "");
        if (openDialogName === "currency") {
          const search = dialog.querySelector("[data-ledger-currency-search]");
          if (search) {
            search.focus({ preventScroll: true });
            search.setSelectionRange(search.value.length, search.value.length);
          }
        }
      }
    }
  }

  function setNotice(message) {
    notice = message;
    const live = ledgerRoot?.querySelector(".ledger-live");
    if (live) live.textContent = message;
  }

  function setFormError(form, message) {
    const target = form.querySelector("[data-ledger-form-error]");
    if (target) target.textContent = message;
    const live = ledgerRoot?.querySelector(".ledger-live");
    if (live) live.textContent = message;
  }

  function enqueueMutation(operation) {
    const queued = mutationQueue.then(operation, operation);
    mutationQueue = queued.catch(() => {});
    return queued;
  }

  async function mutateData(mutator, options = {}) {
    return enqueueMutation(async () => {
      const next = deepClone(ledgerData);
      if (mutator(next) === false) return false;
      next.version = STORAGE_VERSION;
      next.updatedAt = new Date().toISOString();
      try {
        await Promise.resolve(ledgerAdapter.save(next, { tripId: ledgerTripId }));
        ledgerData = normalizeData(next);
        if (typeof options.afterSuccess === "function") options.afterSuccess();
        notice = options.message || "";
        renderApp();
        ledgerRoot.dispatchEvent(new CustomEvent("travel-ledger:changed", {
          bubbles: true,
          detail: { tripId: ledgerTripId, reason: options.reason || "update", data: deepClone(ledgerData) }
        }));
        return true;
      } catch (error) {
        console.error("TravelLedger could not save data", error);
        setNotice(ledgerPersistenceMode === "d1"
          ? "保存失败，请检查网络或你的云端数据库配置后重试。"
          : "本地保存失败，请检查浏览器存储空间或隐私设置后重试。");
        return false;
      }
    });
  }

  function captureBillDraft() {
    if (!ledgerRoot || editingBillId) return;
    const form = ledgerRoot.querySelector('[data-ledger-form="bill"]');
    if (!form) return;
    const formData = new FormData(form);
    billDraft = {
      currency: String(formData.get("currency") || ledgerData.settings.lastCurrency),
      originalAmount: String(formData.get("originalAmount") || ""),
      baseAmount: String(formData.get("baseAmount") || ""),
      category: String(formData.get("category") || "餐饮"),
      note: String(formData.get("note") || "").trim().slice(0, 160),
      orderedAt: String(formData.get("orderedAt") || ""),
      familyScope: String(formData.get("familyScope") || "pending"),
      payerId: String(formData.get("payerId") || ""),
      participantIds: formData.getAll("participantIds").map(String)
    };
  }

  function syncSplitSummary() {
    if (!ledgerRoot || !ledgerData) return;
    const form = ledgerRoot.querySelector('[data-ledger-form="bill"]');
    const summary = form?.querySelector("[data-ledger-split-summary]");
    if (!form || !summary) return;
    const participants = [...form.querySelectorAll('input[name="participantIds"]:checked')];
    if (!participants.length) {
      summary.textContent = "分摊人待分配；不会自动均分或生成结算";
      return;
    }
    const currency = form.elements.currency?.value || ledgerData.settings.baseCurrency;
    const amountField = currency === ledgerData.settings.baseCurrency
      ? form.elements.originalAmount
      : form.elements.baseAmount;
    const amountCents = toCents(amountField?.value);
    if (!amountCents || amountCents <= 0) {
      summary.textContent = `已选 ${participants.length} 人 · 按人数平分`;
      return;
    }
    const averageCents = Math.floor(amountCents / participants.length);
    summary.textContent = `已选 ${participants.length} 人 · 每人约 ${formatMoney(averageCents, ledgerData.settings.baseCurrency)}`;
  }

  function syncCurrencyField(select) {
    const form = select.closest("form");
    if (!form) return;
    const convertedField = form.querySelector("[data-ledger-converted-field]");
    const convertedInput = form.querySelector('[data-ledger-field="base-amount"]');
    const isForeign = select.value !== ledgerData.settings.baseCurrency;
    if (convertedField) convertedField.hidden = !isForeign;
    if (convertedInput) {
      convertedInput.required = isForeign;
      if (!isForeign) convertedInput.value = "";
    }
    captureBillDraft();
    syncSplitSummary();
  }

  function syncMemberPreview(form) {
    const preview = form.querySelector("[data-ledger-member-preview]");
    if (!preview) return;
    const name = form.elements.name?.value || "";
    const color = form.elements.color?.value || nextAvatarColor(ledgerData.travelers);
    preview.textContent = name.trim() ? avatarInitial(name) : "?";
    if (isValidColor(color)) preview.style.setProperty("--ledger-avatar-color", color);
  }

  function attachDialogBehavior() {
    ledgerRoot.querySelectorAll("dialog[data-ledger-dialog]").forEach((dialog) => {
      dialog.addEventListener("close", () => {
        if (dialog.dataset.ledgerDialog === "members") editingMemberId = null;
        if (openDialogName === dialog.dataset.ledgerDialog) openDialogName = null;
      });
      dialog.addEventListener("cancel", () => {
        openDialogName = null;
      });
      dialog.addEventListener("click", (event) => {
        if (event.target === dialog) closeDialog(dialog);
      });
    });
  }

  function showDialog(name, { focusSearch = false } = {}) {
    if (!ledgerRoot) return;
    const dialog = ledgerRoot.querySelector(`[data-ledger-dialog="${name}"]`);
    if (!dialog) return;
    const current = ledgerRoot.querySelector("dialog[open]");
    if (current && current !== dialog) {
      openDialogName = null;
      if (typeof current.close === "function") current.close();
      else current.removeAttribute("open");
    }
    openDialogName = name;
    if (!dialog.open) {
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    }
    const focusTarget = focusSearch
      ? dialog.querySelector("[data-ledger-currency-search]")
      : dialog.querySelector("input:not([type=color]), button");
    requestAnimationFrame(() => focusTarget?.focus({ preventScroll: true }));
  }

  function closeDialog(dialog = ledgerRoot?.querySelector("dialog[open]")) {
    if (!dialog) {
      openDialogName = null;
      return;
    }
    if (dialog.dataset.ledgerDialog === "members") editingMemberId = null;
    openDialogName = null;
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }

  function updateCurrencyDialog(mode) {
    currencyPickerMode = mode;
    currencyQuery = "";
    const dialog = ledgerRoot.querySelector('[data-ledger-dialog="currency"]');
    if (!dialog) return;
    const title = dialog.querySelector("#ledger-currency-dialog-title");
    const search = dialog.querySelector("[data-ledger-currency-search]");
    const results = dialog.querySelector("[data-ledger-currency-results]");
    if (title) title.textContent = mode === "base" ? "选择本位币" : "添加常用外币";
    if (search) search.value = "";
    if (results) results.innerHTML = renderCurrencyResultsMarkup();
    showDialog("currency", { focusSearch: true });
  }

  function chooseBillCurrency(button) {
    const form = button.closest('[data-ledger-form="bill"]');
    const code = button.dataset.ledgerCode || "";
    if (!form || !availableCurrencyCodes(code).includes(code)) return;
    const field = form.querySelector('[data-ledger-field="currency"]');
    const display = form.querySelector("[data-ledger-currency-display]");
    const dropdown = button.closest("details");
    if (field) field.value = code;
    if (display) display.textContent = `${code} · ${currencyByCode(code).nameZh}`;
    dropdown?.removeAttribute("open");
    if (field) syncCurrencyField(field);
  }

  function isDuplicateTravelerName(name, ignoredId = "") {
    const normalized = name.trim().toLocaleLowerCase();
    return ledgerData.travelers.some((traveler) => (
      traveler.id !== ignoredId && traveler.name.trim().toLocaleLowerCase() === normalized
    ));
  }

  async function submitBill(form) {
    const formData = new FormData(form);
    const order = recordedOrders.find((item) => item.id === editingBillId);
    const currency = String(formData.get("currency") || "").toUpperCase();
    const originalAmountCents = toCents(formData.get("originalAmount"));
    const isForeign = currency !== ledgerData.settings.baseCurrency;
    const baseAmountCents = isForeign ? toCents(formData.get("baseAmount")) : originalAmountCents;
    const category = order?.category || String(formData.get("category") || "");
    const payerId = String(formData.get("payerId") || "");
    const participantIds = [...new Set(formData.getAll("participantIds").map(String))]
      .filter((id) => travelerById(id));

    if (!availableCurrencyCodes(order?.currency).includes(currency)) {
      setFormError(form, "请选择本次旅程使用的币种。");
      return;
    }
    if (!originalAmountCents || originalAmountCents <= 0) {
      setFormError(form, "请输入正确的账单金额，最多保留两位小数。");
      form.elements.originalAmount?.focus();
      return;
    }
    if (!baseAmountCents || baseAmountCents <= 0) {
      setFormError(form, `请填写折合${currencyByCode(ledgerData.settings.baseCurrency).nameZh}的金额。`);
      form.elements.baseAmount?.focus();
      return;
    }
    if (!CATEGORIES.includes(category)) {
      setFormError(form, "请选择账单分类。");
      return;
    }
    const familyScope = familyGroups.includes(order?.familyScope) ? order.familyScope : String(formData.get("familyScope") || "pending");
    const orderLink = String(formData.get("orderLink") || "");
    if (orderLink && orderLink !== "separate" && !matchingOrders({ id: editingBillId, currency, originalAmountCents, category, familyScope }).some((item) => item.id === orderLink)) {
      setFormError(form, "关联订单须与账单的金额、分类和家庭一致。");
      return;
    }

    const now = new Date().toISOString();
    const fields = {
      paymentStatus: "paid",
      orderLink,
      familyScope,
      originalAmountCents,
      baseAmountCents,
      currency,
      category,
      note: String(formData.get("note") || "").trim().slice(0, 160),
      orderedAt: String(formData.get("orderedAt") || ""),
      payerId,
      participantIds,
      updatedAt: now
    };
    const billBeingEdited = ledgerData.bills.find((bill) => bill.id === editingBillId) || order;
    await mutateData((next) => {
      if (billBeingEdited) {
        const index = next.bills.findIndex((bill) => bill.id === billBeingEdited.id);
        if (index >= 0) next.bills[index] = { ...next.bills[index], ...fields };
        else if (order) next.bills.push({ ...fields, id: order.id, createdAt: now });
      } else {
        next.bills.push({ id: makeId("bill"), ...fields, createdAt: now });
        next.settings.lastCurrency = currency;
      }
    }, {
      reason: billBeingEdited ? "bill-updated" : "bill-added",
      message: billBeingEdited ? "账单已更新" : "账单已保存",
      afterSuccess() {
        editingBillId = null;
        billDraft = null;
      }
    });
  }

  async function saveSettlement(form) {
    if (ledgerData.settings.settlement.paid.some(Boolean)) return;
    const fields = new FormData(form);
    const names = fields.getAll("name").map((name) => name.trim().slice(0, 30));
    if (names.length !== 3 || names.some((name) => !name) || new Set(names).size !== 3) {
      setFormError(form, "请填写三位不同的转账人和收款人。");
      return;
    }
    const current = ledgerData.settings.settlement;
    const billId = String(fields.get("billId") || "");
    const samePeople = names.every((name, index) => name === current.names[index]);
    if (billId && (!samePeople || !settlementView(expenseList()).eligible.some((bill) => bill.id === billId))) {
      setFormError(form, "请先保存姓名，再选择这些成员的均摊账单。");
      return;
    }
    await mutateData((next) => {
      if (next.settings.settlement.paid.some(Boolean)) return;
      next.settings.settlement = normalizeSettlement({
        names, billId, amounts: samePeople && !billId && !current.billId ? current.amounts : undefined
      });
    }, { message: "转账设置已保存", afterSuccess() { transferDrafts = [null, null]; } });
  }

  async function updateTransfer(form, checked) {
    const index = Number(form.dataset.transferIndex);
    const view = settlementView(expenseList());
    const row = view.rows[index];
    const plan = ledgerData.settings.settlement;
    if (!row?.name || !plan.names[2]) return false;
    const input = form.elements.amount;
    const amount = input ? toCents(input.value) : row.amount;
    if (checked && (!amount || amount <= 0)) {
      setFormError(form, "请先填写实际转账金额（最多两位小数）。");
      input?.focus();
      return false;
    }
    if (editingNoteBillId && !(await flushActiveBillNote())) return false;
    return mutateData((next) => {
      const settlement = next.settings.settlement;
      if (input && checked) settlement.amounts[index] = amount;
      settlement.paid[index] = checked ? amount : 0;
    }, {
      message: checked ? "已记录转账" : "已取消结清",
      afterSuccess() { transferDrafts[index] = null; }
    });
  }

  async function updateCalculatedTransfer(form, checked) {
    const { transferId, fromId, toId } = form.dataset;
    const amountCents = Number(form.dataset.amountCents);
    if (editingNoteBillId && !(await flushActiveBillNote())) return false;
    return mutateData((next) => {
      if (!checked) {
        next.settings.settledTransfers = next.settings.settledTransfers.filter((transfer) => transfer.id !== transferId);
        return;
      }
      const { stats } = settlementView(expenseList());
      const current = stats.transfers.find((item) => item.fromId === fromId && item.toId === toId && item.amountCents === amountCents);
      if (!current) {
        setNotice("转账金额已更新，请核对后再勾选。");
        return false;
      }
      next.settings.settledTransfers.push({ id: makeId("transfer"), ...current });
    }, { message: checked ? "已记录转账" : "已取消结清" });
  }

  function clearSettlement() {
    return mutateData((next) => {
      if (next.settings.settlement.paid.some(Boolean)) return false;
      next.settings.settlement = normalizeSettlement();
    }, { message: "已移除手动转账", afterSuccess() { transferDrafts = [null, null]; } });
  }

  async function applySettlementLink() {
    const prefix = "#ledger-setup?";
    if (ledgerPersistenceMode !== "local" || !location.hash.startsWith(prefix)) return;
    const params = new URLSearchParams(location.hash.slice(prefix.length));
    const names = normalizeSettlement({ names: [...params.getAll("from").slice(0, 2), params.get("to")] }).names;
    history.replaceState(history.state, "", "#ledger");
    if (params.getAll("from").length !== 2 || names.some((name) => !name) || new Set(names).size !== 3 || ledgerData.settings.settlement.names.some(Boolean)) return;
    await mutateData((next) => {
      if (!next.settings.settlement.names.some(Boolean)) next.settings.settlement = normalizeSettlement({ names });
    }, { message: "转账人已保存在当前浏览器" });
  }

  async function submitMemberAdd(form) {
    const name = String(new FormData(form).get("name") || "").trim();
    const color = String(new FormData(form).get("color") || "").toUpperCase();
    if (!name) {
      form.elements.name?.focus();
      setNotice("请输入同行人的姓名。");
      return;
    }
    if (isDuplicateTravelerName(name)) {
      form.elements.name?.focus();
      setNotice("这位同行人已经添加过了。");
      return;
    }
    const id = makeId("person");
    const traveler = {
      id,
      name: name.slice(0, 30),
      family: String(new FormData(form).get("family") || "").trim().slice(0, 30),
      initial: avatarInitial(name),
      color: isValidColor(color) ? color : nextAvatarColor(ledgerData.travelers)
    };
    captureBillDraft();
    if (billDraft) billDraft.participantIds = [...new Set([...billDraft.participantIds, id])];
    openDialogName = "members";
    await mutateData((next) => next.travelers.push(traveler), {
      reason: "member-added",
      message: `${traveler.name}已加入同行人`
    });
  }

  async function submitBillNote(form) {
    const id = form.dataset.ledgerId || "";
    const bill = ledgerData.bills.find((entry) => entry.id === id);
    if (!bill) return false;
    const note = String(new FormData(form).get("note") || "").trim().slice(0, 160);
    if (note === (bill.note || "")) {
      if (editingNoteBillId === id) editingNoteBillId = null;
      replaceBillNoteControl(id, false);
      return true;
    }
    if (pendingNoteSave) return pendingNoteSave;
    form.classList.add("ledger-is-saving");
    for (const control of form.elements) control.disabled = true;
    const operation = enqueueMutation(async () => {
      try {
        const latestBill = ledgerData.bills.find((entry) => entry.id === id);
        if (!latestBill) return false;
        if (note === (latestBill.note || "")) {
          if (editingNoteBillId === id) editingNoteBillId = null;
          replaceBillNoteControl(id, false);
          return true;
        }
        const now = new Date().toISOString();
        const next = deepClone(ledgerData);
        const target = next.bills.find((entry) => entry.id === id);
        if (!target) return false;
        target.note = note;
        target.updatedAt = now;
        next.version = STORAGE_VERSION;
        next.updatedAt = now;
        await Promise.resolve(ledgerAdapter.save(next, { tripId: ledgerTripId }));
        ledgerData = normalizeData(next);
        if (editingNoteBillId === id) editingNoteBillId = null;
        const fullBillNote = editingBillId === id
          ? ledgerRoot.querySelector('[data-ledger-form="bill"] input[name="note"]')
          : null;
        if (fullBillNote) fullBillNote.value = note;
        replaceBillNoteControl(id, false);
        setNotice(note ? "备注已更新" : "备注已清空");
        ledgerRoot.dispatchEvent(new CustomEvent("travel-ledger:changed", {
          bubbles: true,
          detail: { tripId: ledgerTripId, reason: "bill-note-updated", data: deepClone(ledgerData) }
        }));
        return true;
      } catch (error) {
        console.error("TravelLedger could not save note", error);
        form.classList.remove("ledger-is-saving");
        for (const control of form.elements) control.disabled = false;
        setNotice(ledgerPersistenceMode === "d1"
          ? "备注保存失败，请检查网络或你的云端数据库配置后重试。"
          : "备注本地保存失败，请检查浏览器存储空间或隐私设置后重试。");
        return false;
      }
    });
    pendingNoteSave = operation;
    operation.then(
      () => { if (pendingNoteSave === operation) pendingNoteSave = null; },
      () => { if (pendingNoteSave === operation) pendingNoteSave = null; }
    );
    return operation;
  }

  async function submitMemberEdit(form) {
    const id = form.dataset.ledgerId || "";
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const color = String(formData.get("color") || "").toUpperCase();
    if (!name) {
      form.elements.name?.focus();
      setNotice("姓名不能为空。");
      return;
    }
    if (isDuplicateTravelerName(name, id)) {
      form.elements.name?.focus();
      setNotice("已有同名的同行人，请换一个称呼。");
      return;
    }
    captureBillDraft();
    openDialogName = "members";
    await mutateData((next) => {
      const traveler = next.travelers.find((entry) => entry.id === id);
      if (!traveler) return;
      traveler.name = name.slice(0, 30);
      if (familyGroups.length) traveler.family = String(formData.get("family") || "").trim().slice(0, 30);
      traveler.initial = avatarInitial(name);
      if (isValidColor(color)) traveler.color = color;
    }, { reason: "member-updated", message: "同行人信息已更新", afterSuccess() { editingMemberId = null; } });
  }

  function confirmLedgerAction(message) {
    return new Promise((resolve) => {
      const dialog = document.createElement("dialog");
      dialog.className = "ledger-confirm-dialog";
      dialog.setAttribute("aria-modal", "true");
      dialog.setAttribute("aria-label", "确认删除");
      dialog.innerHTML = `<div class="ledger-confirm-card">
        <p>${escapeHtml(message)}</p>
        <div class="ledger-confirm-actions">
          <button type="button" data-ledger-confirm="cancel">取消</button>
          <button type="button" class="ledger-confirm-danger" data-ledger-confirm="confirm">确认删除</button>
        </div>
      </div>`;
      let settled = false;
      const finish = (confirmed) => {
        if (settled) return;
        settled = true;
        if (dialog.open && typeof dialog.close === "function") dialog.close();
        dialog.remove();
        resolve(confirmed);
      };
      dialog.addEventListener("cancel", (event) => {
        event.preventDefault();
        finish(false);
      });
      dialog.addEventListener("click", (event) => {
        const choice = event.target.closest("[data-ledger-confirm]");
        if (choice) finish(choice.dataset.ledgerConfirm === "confirm");
        else if (event.target === dialog) finish(false);
      });
      document.body.append(dialog);
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
      requestAnimationFrame(() => dialog.querySelector('[data-ledger-confirm="cancel"]')?.focus());
    });
  }

  async function deleteMember(id) {
    const traveler = travelerById(id);
    if (!traveler) return;
    if (ledgerData.settings.settledTransfers.some((transfer) => transfer.fromId === id || transfer.toId === id)) {
      setNotice(`${traveler.name}已有结清记录，取消相应勾选后可移除。`);
      return;
    }
    const referenced = ledgerData.bills.some((bill) => (
      bill.payerId === id || bill.participantIds.includes(id)
    ));
    if (referenced) {
      setNotice(`${traveler.name}已有相关账单，需先处理这些账单后才能删除。`);
      return;
    }
    if (!await confirmLedgerAction(`删除同行人“${traveler.name}”？`)) return;
    captureBillDraft();
    if (billDraft) {
      billDraft.participantIds = billDraft.participantIds.filter((memberId) => memberId !== id);
      if (billDraft.payerId === id) billDraft.payerId = "";
    }
    editingMemberId = null;
    openDialogName = "members";
    await mutateData((next) => {
      next.travelers = next.travelers.filter((entry) => entry.id !== id);
    }, { reason: "member-deleted", message: `${traveler.name}已移除` });
  }

  async function deleteBill(id) {
    const bill = ledgerData.bills.find((entry) => entry.id === id);
    if (!bill || !await confirmLedgerAction("删除这笔账单？")) return;
    if (editingNoteBillId === id) editingNoteBillId = null;
    await mutateData((next) => {
      next.bills = next.bills.filter((entry) => entry.id !== id);
    }, { reason: "bill-deleted", message: "账单已删除" });
  }

  async function removeCommonCurrency(code) {
    if (!ledgerData.settings.commonCurrencies.includes(code)) return;
    captureBillDraft();
    openDialogName = "settings";
    await mutateData((next) => {
      next.settings.commonCurrencies = next.settings.commonCurrencies.filter((item) => item !== code);
      if (next.settings.lastCurrency === code) next.settings.lastCurrency = next.settings.baseCurrency;
    }, { reason: "currency-removed", message: `${currencyByCode(code).nameZh}已移除` });
  }

  async function chooseCurrency(code) {
    if (!CURRENCY_BY_CODE.has(code)) return;
    captureBillDraft();
    if (currencyPickerMode === "base") {
      if (ledgerData.bills.length || recordedOrders.length || ledgerData.settings.settlement.paid.some(Boolean) || ledgerData.settings.settledTransfers.length) {
        setNotice("已有账单，本位币不能再修改。");
        return;
      }
      openDialogName = "settings";
      await mutateData((next) => {
        next.settings.baseCurrency = code;
        next.settings.commonCurrencies = next.settings.commonCurrencies.filter((item) => item !== code);
        next.settings.lastCurrency = code;
      }, { reason: "base-currency-changed", message: `本位币已设为${currencyByCode(code).nameZh}` });
      return;
    }

    const selected = ledgerData.settings.commonCurrencies.includes(code);
    openDialogName = "currency";
    await mutateData((next) => {
      next.settings.commonCurrencies = selected
        ? next.settings.commonCurrencies.filter((item) => item !== code)
        : [...next.settings.commonCurrencies, code];
      if (selected && next.settings.lastCurrency === code) next.settings.lastCurrency = next.settings.baseCurrency;
    }, {
      reason: selected ? "currency-removed" : "currency-added",
      message: selected ? `${currencyByCode(code).nameZh}已移除` : `${currencyByCode(code).nameZh}已加入常用外币`
    });
  }

  function editBill(id) {
    if (!ledgerData.bills.some((bill) => bill.id === id) && !recordedOrders.some((bill) => bill.id === id)) return;
    if (editingBillId && editingBillId !== id) {
      setNotice("请先保存或取消正在编辑的账单。");
      ledgerRoot.querySelector('[data-ledger-form="bill"] [data-ledger-field="original-amount"]')?.focus({ preventScroll: true });
      return;
    }
    captureBillDraft();
    editingBillId = id;
    activeTab = "entry";
    notice = "";
    renderApp();
    focusBillForm();
  }

  function focusBillForm() {
    requestAnimationFrame(() => {
      ledgerRoot.querySelector(".ledger-entry-card")?.scrollIntoView({ behavior: "smooth", block: "start" });
      ledgerRoot.querySelector('[data-ledger-field="original-amount"]')?.focus({ preventScroll: true });
    });
  }

  function handleAction(button) {
    const action = button.dataset.ledgerAction;
    if (!action) return;
    if (action === "filter-family") {
      captureBillDraft();
      familyFilter = ["家庭A","家庭B"].includes(button.dataset.ledgerFamily) ? button.dataset.ledgerFamily : "all";
      renderApp();
    } else if (action === "set-tab") {
      captureBillDraft();
      setActiveTab(button.dataset.ledgerTab);
    } else if (action === "open-members") {
      captureBillDraft();
      showDialog("members");
    } else if (action === "open-settings") {
      captureBillDraft();
      showDialog("settings");
    } else if (action === "edit-member") {
      captureBillDraft();
      editingMemberId = button.dataset.ledgerId || null;
      openDialogName = "members";
      renderApp();
      requestAnimationFrame(() => ledgerRoot.querySelector('[data-ledger-form="member-edit"] input[name="name"]')?.focus());
    } else if (action === "close-dialog") {
      closeDialog(button.closest("dialog"));
    } else if (action === "back-to-settings") {
      closeDialog(button.closest("dialog"));
      showDialog("settings");
    } else if (action === "pick-base-currency") {
      updateCurrencyDialog("base");
    } else if (action === "pick-common-currency") {
      updateCurrencyDialog("common");
    } else if (action === "choose-bill-currency") {
      chooseBillCurrency(button);
    } else if (action === "choose-currency") {
      chooseCurrency(button.dataset.ledgerCode || "");
    } else if (action === "remove-common-currency") {
      removeCommonCurrency(button.dataset.ledgerCode || "");
    } else if (action === "delete-member") {
      deleteMember(button.dataset.ledgerId || "");
    } else if (action === "clear-settlement") {
      void clearSettlement();
    } else if (action === "new-bill") {
      focusBillForm();
    } else if (action === "edit-bill") {
      editBill(button.dataset.ledgerId || "");
    } else if (action === "delete-bill") {
      deleteBill(button.dataset.ledgerId || "");
    } else if (action === "edit-bill-note") {
      void openBillNoteEditor(button.dataset.ledgerId || "");
    } else if (action === "cancel-note-edit") {
      cancelBillNoteEditor();
    } else if (action === "cancel-edit") {
      editingBillId = null;
      renderApp();
    } else if (action === "select-family") {
      const group = button.dataset.ledgerFamily;
      const ids = new Set(ledgerData.travelers.filter((traveler) => familyFor(traveler) === group).map((traveler) => traveler.id));
      if (!ids.size) { setNotice("请先在成员管理中确认家庭归属。"); return; }
      button.closest("form").querySelectorAll('input[name="participantIds"]').forEach((input) => { input.checked = ids.has(input.value); });
      captureBillDraft();
      syncSplitSummary();
    } else if (action === "select-all-participants") {
      const form = button.closest("form");
      const inputs = [...form.querySelectorAll('input[name="participantIds"]')];
      const shouldSelectAll = inputs.some((input) => !input.checked);
      inputs.forEach((input) => { input.checked = shouldSelectAll; });
      captureBillDraft();
      syncSplitSummary();
    }
  }

  async function handleRootClick(event) {
    const button = event.target.closest("[data-ledger-action]");
    if (!button || !ledgerRoot.contains(button)) return;
    event.preventDefault();
    const action = button.dataset.ledgerAction;
    const insideNoteForm = button.closest('[data-ledger-form="bill-note"]');
    if (editingNoteBillId
      && !insideNoteForm
      && action !== "edit-bill-note"
      && action !== "cancel-note-edit"
      && !(await flushActiveBillNote())) return;
    handleAction(button);
  }

  function handleRootInput(event) {
    const transfer = event.target.closest('[data-ledger-form="transfer"]');
    if (transfer && event.target.name === "amount") {
      transferDrafts[Number(transfer.dataset.transferIndex)] = event.target.value;
      return;
    }
    if (event.target.matches("[data-ledger-currency-search]")) {
      currencyQuery = event.target.value;
      const results = ledgerRoot.querySelector("[data-ledger-currency-results]");
      if (results) results.innerHTML = renderCurrencyResultsMarkup();
      return;
    }
    const memberForm = event.target.closest('[data-ledger-form="member-add"]');
    if (memberForm) syncMemberPreview(memberForm);
    if (event.target.closest('[data-ledger-form="bill"]')) {
      captureBillDraft();
      syncSplitSummary();
    }
  }

  async function handleRootChange(event) {
    const transfer = event.target.closest('[data-ledger-form="transfer"], [data-ledger-form="calculated-transfer"]');
    if (transfer && event.target.name === "paid") {
      const checked = event.target.checked;
      event.target.disabled = true;
      const update = transfer.dataset.ledgerForm === "calculated-transfer" ? updateCalculatedTransfer : updateTransfer;
      if (!await update(transfer, checked)) event.target.checked = !checked;
      event.target.disabled = false;
      return;
    }
    if (event.target.matches('[data-ledger-field="currency"]')) syncCurrencyField(event.target);
    if (event.target.closest('[data-ledger-form="bill"]')) {
      captureBillDraft();
      syncSplitSummary();
    }
  }

  async function handleRootSubmit(event) {
    const form = event.target.closest("form[data-ledger-form]");
    if (!form || !ledgerRoot.contains(form)) return;
    event.preventDefault();
    if (form.dataset.ledgerForm === "bill-note") {
      await submitBillNote(form);
      return;
    }
    if (editingNoteBillId && !(await flushActiveBillNote())) return;
    if (form.dataset.ledgerForm === "settlement") await saveSettlement(form);
    if (form.dataset.ledgerForm === "bill") await submitBill(form);
    if (form.dataset.ledgerForm === "member-add") await submitMemberAdd(form);
    if (form.dataset.ledgerForm === "member-edit") await submitMemberEdit(form);
  }

  function handleRootKeydown(event) {
    if (event.key === "Escape" && event.target.closest('[data-ledger-form="bill-note"]')) {
      event.preventDefault();
      cancelBillNoteEditor();
      return;
    }
    if (!event.target.matches('[role="tab"]') || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    const nextTab = event.target.dataset.ledgerTab === "entry" ? "stats" : "entry";
    setActiveTab(nextTab);
    requestAnimationFrame(() => ledgerRoot.querySelector(`[data-ledger-tab="${nextTab}"]`)?.focus());
  }

  function setActiveTab(tab, options = {}) {
    const nextTab = tab === "stats" ? "stats" : "entry";
    if (editingNoteBillId && !options.skipNoteFlush) {
      void flushActiveBillNote().then((saved) => {
        if (saved) setActiveTab(nextTab, { ...options, skipNoteFlush: true });
      });
      return;
    }
    const changed = activeTab !== nextTab;
    if (changed) captureBillDraft();
    activeTab = nextTab;
    if (ledgerData && (changed || options.forceRender)) renderApp();
    if (options.updateHash !== false && changed) {
      window.dispatchEvent(new CustomEvent("travel-ledger:navigate", { detail: { tab: nextTab } }));
    }
  }

  async function init(options = {}) {
    const requestedRoot = typeof options.root === "string"
      ? document.querySelector(options.root)
      : options.root || document.querySelector("#ledger-root");
    if (!requestedRoot) return null;
    if (initialized && requestedRoot === ledgerRoot) return deepClone(ledgerData);

    ledgerRoot = requestedRoot;
    ledgerRoot.setAttribute("aria-busy", "true");
    const [resolvedTripId, tripConfig] = await Promise.all([
      resolveTripId(ledgerRoot, options),
      resolveTripConfig(ledgerRoot, options)
    ]);
    ledgerTripId = resolvedTripId;
    const persistence = resolvePersistence(ledgerRoot, options, tripConfig);
    ledgerAdapter = options.repository || options.adapter || (persistence.mode === "d1"
      ? createD1Adapter(ledgerTripId, persistence.d1Options)
      : createLocalStorageAdapter(ledgerTripId, persistence.localOptions));
    ledgerPersistenceMode = options.repository || options.adapter
      ? String(ledgerAdapter.mode || "custom")
      : persistence.mode;
    familyGroups = [...new Set((Array.isArray(options.familyGroups) ? options.familyGroups : []).map((name) => String(name).trim().slice(0, 30)).filter(Boolean))];
    recordedOrders = makeRecordedOrders(
      Array.isArray(options.externalPaidItems) ? options.externalPaidItems : [],
      Array.isArray(options.plannedCosts) ? options.plannedCosts : []
    );
    let loadSucceeded = false;
    let stored = null;
    try {
      stored = await Promise.resolve(ledgerAdapter.load({ tripId: ledgerTripId }));
      loadSucceeded = true;
    } catch (error) {
      console.error("TravelLedger could not load data", error);
      notice = ledgerPersistenceMode === "d1"
        ? "共享账本暂时无法读取，请检查你的 Cloudflare D1 配置。"
        : "本地账本暂时无法读取，已打开一份空账本。";
    }
    ledgerData = normalizeData(stored);
    // Seed members only, once, in an empty local ledger. Never import budget as bills.
    if (loadSucceeded && ledgerPersistenceMode === "local" && Array.isArray(options.initialTravelers) && options.initialTravelers.length && !ledgerData.settings.initialMembersInitialized) {
      const next = deepClone(ledgerData);
      if (!(stored?.travelers?.length || stored?.bills?.length)) next.travelers = normalizeData({ travelers: options.initialTravelers }).travelers;
      next.settings.initialMembersInitialized = true;
      try {
        await ledgerAdapter.save(next, { tripId: ledgerTripId });
        ledgerData = normalizeData(next);
      } catch (error) {
        console.error("TravelLedger could not initialize members", error);
        notice = "成员初始化未保存，请检查本地存储后刷新。";
      }
    }
    activeTab = location.hash === "#ledger-stats" ? "stats" : "entry";
    ledgerRoot.addEventListener("click", handleRootClick);
    ledgerRoot.addEventListener("input", handleRootInput);
    ledgerRoot.addEventListener("change", handleRootChange);
    ledgerRoot.addEventListener("submit", handleRootSubmit);
    ledgerRoot.addEventListener("keydown", handleRootKeydown);
    document.addEventListener("pointerdown", handleDocumentPointerDown);
    window.addEventListener("hashchange", applySettlementLink);
    initialized = true;
    await applySettlementLink();
    renderApp();
    ledgerRoot.removeAttribute("aria-busy");
    return deepClone(ledgerData);
  }

  const publicApi = {
    init,
    setActiveTab,
    createLocalStorageAdapter,
    createD1Adapter,
    getPersistenceMode() {
      return ledgerPersistenceMode;
    },
    getSnapshot() {
      return ledgerData ? deepClone(ledgerData) : null;
    }
  };
  if (typeof module === "object" && module.exports) module.exports = publicApi;
  if (typeof window === "undefined" || typeof document === "undefined") return;
  window.TravelLedger = publicApi;

  // The page controller initializes Ledger only when the module is enabled.
  // Standalone consumers can continue to call TravelLedger.init(options) explicitly.
})();

