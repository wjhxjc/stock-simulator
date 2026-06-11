// ==================== 配置与常量 (CONFIG) ====================
const CONFIG = {
  initialCash: 1000000,
  keyPrefix: 'gs_',
  // A股交易时间
  A: {
    morningOpen: { h: 9, m: 30 },
    morningClose: { h: 11, m: 30 },
    afternoonOpen: { h: 13, m: 0 },
    afternoonClose: { h: 15, m: 0 },
    minutesPerDay: 240, // 120 + 120
    lunchBreak: true,
    priceLimit: 0.10,
    stPriceLimit: 0.05,
    commissionRate: 0.00025, // 0.025%
    minCommission: 5,
    stampTaxRate: 0.001, // 0.1% 卖出时收
    lotSize: 100, // 100股/手
  },
  // 美股交易时间
  US: {
    morningOpen: { h: 9, m: 30 },
    morningClose: { h: 16, m: 0 },
    afternoonOpen: null,
    afternoonClose: null,
    minutesPerDay: 390,
    lunchBreak: false,
    priceLimit: null, // 无涨跌停
    stPriceLimit: null,
    commissionRate: 0.005, // $0.005/share
    minCommission: 1,
    stampTaxRate: 0,
    lotSize: 1, // 无手数限制
  },
  drift: 0.05, // 年化漂移5%
  tradingDaysPerYear: 252,
  startDate: new Date(2026, 5, 11, 9, 25), // 2026-06-11 09:25
  defaultSpeed: 5,
  historyDays: 60,
};

// ==================== 股票池数据 (STOCKS) ====================
const STOCKS = [
  // A股（32只）
  {code:"600519",name:"贵州茅台",pinyin:"gzmt",market:"A",industry:"白酒",initPrice:1800,volatility:0.25,beta:0.8,dividendRate:0.02,isST:false},
  {code:"000858",name:"五粮液",pinyin:"wly",market:"A",industry:"白酒",initPrice:150,volatility:0.30,beta:0.85,dividendRate:0.025,isST:false},
  {code:"000568",name:"泸州老窖",pinyin:"lzljj",market:"A",industry:"白酒",initPrice:200,volatility:0.28,beta:0.82,dividendRate:0.02,isST:false},
  {code:"300750",name:"宁德时代",pinyin:"ndsd",market:"A",industry:"新能源",initPrice:200,volatility:0.35,beta:1.2,dividendRate:0.005,isST:false},
  {code:"002594",name:"比亚迪",pinyin:"byd",market:"A",industry:"新能源",initPrice:280,volatility:0.32,beta:1.1,dividendRate:0.005,isST:false},
  {code:"601012",name:"隆基绿能",pinyin:"ljln",market:"A",industry:"新能源",initPrice:25,volatility:0.38,beta:1.3,dividendRate:0.01,isST:false},
  {code:"600036",name:"招商银行",pinyin:"zsyh",market:"A",industry:"金融",initPrice:35,volatility:0.22,beta:0.9,dividendRate:0.03,isST:false},
  {code:"601318",name:"中国平安",pinyin:"zgpa",market:"A",industry:"金融",initPrice:50,volatility:0.25,beta:0.95,dividendRate:0.025,isST:false},
  {code:"600030",name:"中信证券",pinyin:"zxzq",market:"A",industry:"金融",initPrice:20,volatility:0.30,beta:1.2,dividendRate:0.02,isST:false},
  {code:"688981",name:"中芯国际",pinyin:"zxgj",market:"A",industry:"科技",initPrice:50,volatility:0.35,beta:1.1,dividendRate:0.005,isST:false},
  {code:"002415",name:"海康威视",pinyin:"hkws",market:"A",industry:"科技",initPrice:30,volatility:0.28,beta:1.0,dividendRate:0.015,isST:false},
  {code:"002230",name:"科大讯飞",pinyin:"kdxf",market:"A",industry:"科技",initPrice:40,volatility:0.35,beta:1.2,dividendRate:0.005,isST:false},
  {code:"603259",name:"药明康德",pinyin:"wmkd",market:"A",industry:"医药",initPrice:60,volatility:0.32,beta:1.1,dividendRate:0.01,isST:false},
  {code:"600276",name:"恒瑞医药",pinyin:"hryy",market:"A",industry:"医药",initPrice:45,volatility:0.28,beta:0.9,dividendRate:0.015,isST:false},
  {code:"300760",name:"迈瑞医疗",pinyin:"mryl",market:"A",industry:"医药",initPrice:280,volatility:0.25,beta:0.85,dividendRate:0.01,isST:false},
  {code:"603288",name:"海天味业",pinyin:"htwy",market:"A",industry:"消费",initPrice:35,volatility:0.22,beta:0.7,dividendRate:0.02,isST:false},
  {code:"600887",name:"伊利股份",pinyin:"ylgf",market:"A",industry:"消费",initPrice:30,volatility:0.20,beta:0.75,dividendRate:0.025,isST:false},
  {code:"000333",name:"美的集团",pinyin:"mdjt",market:"A",industry:"消费",initPrice:60,volatility:0.22,beta:0.85,dividendRate:0.03,isST:false},
  {code:"000002",name:"万科A",pinyin:"wka",market:"A",industry:"地产",initPrice:8,volatility:0.35,beta:1.3,dividendRate:0.04,isST:false},
  {code:"601668",name:"中国建筑",pinyin:"zglz",market:"A",industry:"地产",initPrice:6,volatility:0.20,beta:0.9,dividendRate:0.03,isST:false},
  {code:"600048",name:"保利发展",pinyin:"blfz",market:"A",industry:"地产",initPrice:12,volatility:0.30,beta:1.2,dividendRate:0.03,isST:false},
  {code:"00700",name:"腾讯控股",pinyin:"txkg",market:"A",industry:"互联网",initPrice:380,volatility:0.30,beta:1.0,dividendRate:0.01,isST:false},
  {code:"03690",name:"美团",pinyin:"mt",market:"A",industry:"互联网",initPrice:130,volatility:0.35,beta:1.2,dividendRate:0.0,isST:false},
  {code:"601899",name:"紫金矿业",pinyin:"zjky",market:"A",industry:"资源",initPrice:15,volatility:0.30,beta:1.0,dividendRate:0.02,isST:false},
  {code:"601088",name:"中国神华",pinyin:"zssh",market:"A",industry:"资源",initPrice:35,volatility:0.18,beta:0.7,dividendRate:0.05,isST:false},
  {code:"603993",name:"洛阳钼业",pinyin:"lymy",market:"A",industry:"资源",initPrice:8,volatility:0.35,beta:1.1,dividendRate:0.02,isST:false},
  {code:"600760",name:"中航沈飞",pinyin:"zhsf",market:"A",industry:"军工",initPrice:50,volatility:0.30,beta:1.0,dividendRate:0.01,isST:false},
  {code:"600893",name:"航发动力",pinyin:"hfdl",market:"A",industry:"军工",initPrice:45,volatility:0.28,beta:0.95,dividendRate:0.01,isST:false},
  {code:"000625",name:"长安汽车",pinyin:"caqc",market:"A",industry:"汽车",initPrice:15,volatility:0.32,beta:1.1,dividendRate:0.02,isST:false},
  {code:"02015",name:"理想汽车",pinyin:"lxqc",market:"A",industry:"汽车",initPrice:100,volatility:0.40,beta:1.3,dividendRate:0.0,isST:false},
  {code:"000063",name:"中兴通讯",pinyin:"zxtx",market:"A",industry:"通信",initPrice:30,volatility:0.30,beta:1.1,dividendRate:0.015,isST:false},
  {code:"600941",name:"中国移动",pinyin:"zyd",market:"A",industry:"通信",initPrice:100,volatility:0.15,beta:0.6,dividendRate:0.04,isST:false},
  // 美股（29只）
  {code:"AAPL",name:"苹果",pinyin:"pg",market:"US",industry:"科技",initPrice:190,volatility:0.22,beta:1.1,dividendRate:0.005,isST:false},
  {code:"MSFT",name:"微软",pinyin:"wr",market:"US",industry:"科技",initPrice:420,volatility:0.20,beta:1.0,dividendRate:0.008,isST:false},
  {code:"GOOGL",name:"谷歌",pinyin:"gg",market:"US",industry:"科技",initPrice:175,volatility:0.25,beta:1.1,dividendRate:0.0,isST:false},
  {code:"META",name:"Meta",pinyin:"meta",market:"US",industry:"科技",initPrice:500,volatility:0.30,beta:1.2,dividendRate:0.0,isST:false},
  {code:"AMZN",name:"亚马逊",pinyin:"ymx",market:"US",industry:"科技",initPrice:185,volatility:0.25,beta:1.1,dividendRate:0.0,isST:false},
  {code:"NVDA",name:"英伟达",pinyin:"ywd",market:"US",industry:"芯片",initPrice:120,volatility:0.40,beta:1.5,dividendRate:0.0,isST:false},
  {code:"AMD",name:"AMD",pinyin:"amd",market:"US",industry:"芯片",initPrice:160,volatility:0.35,beta:1.3,dividendRate:0.0,isST:false},
  {code:"INTC",name:"英特尔",pinyin:"yte",market:"US",industry:"芯片",initPrice:30,volatility:0.28,beta:1.0,dividendRate:0.01,isST:false},
  {code:"AVGO",name:"博通",pinyin:"bt",market:"US",industry:"芯片",initPrice:180,volatility:0.25,beta:1.1,dividendRate:0.015,isST:false},
  {code:"TSLA",name:"特斯拉",pinyin:"tsl",market:"US",industry:"汽车",initPrice:250,volatility:0.45,beta:1.6,dividendRate:0.0,isST:false},
  {code:"RIVN",name:"Rivian",pinyin:"rivn",market:"US",industry:"汽车",initPrice:15,volatility:0.50,beta:1.8,dividendRate:0.0,isST:false},
  {code:"JPM",name:"摩根大通",pinyin:"mgdt",market:"US",industry:"金融",initPrice:200,volatility:0.22,beta:1.0,dividendRate:0.025,isST:false},
  {code:"GS",name:"高盛",pinyin:"gs",market:"US",industry:"金融",initPrice:450,volatility:0.25,beta:1.1,dividendRate:0.02,isST:false},
  {code:"V",name:"Visa",pinyin:"visa",market:"US",industry:"金融",initPrice:280,volatility:0.18,beta:0.9,dividendRate:0.008,isST:false},
  {code:"JNJ",name:"强生",pinyin:"qs",market:"US",industry:"医药",initPrice:155,volatility:0.15,beta:0.6,dividendRate:0.03,isST:false},
  {code:"UNH",name:"联合健康",pinyin:"lhjk",market:"US",industry:"医药",initPrice:520,volatility:0.20,beta:0.8,dividendRate:0.015,isST:false},
  {code:"PFE",name:"辉瑞",pinyin:"hr",market:"US",industry:"医药",initPrice:28,volatility:0.22,beta:0.7,dividendRate:0.04,isST:false},
  {code:"WMT",name:"沃尔玛",pinyin:"wme",market:"US",industry:"消费",initPrice:170,volatility:0.15,beta:0.5,dividendRate:0.015,isST:false},
  {code:"COST",name:"好市多",pinyin:"hsd",market:"US",industry:"消费",initPrice:850,volatility:0.18,beta:0.7,dividendRate:0.01,isST:false},
  {code:"MCD",name:"麦当劳",pinyin:"mdlj",market:"US",industry:"消费",initPrice:290,volatility:0.15,beta:0.6,dividendRate:0.02,isST:false},
  {code:"NKE",name:"耐克",pinyin:"nk",market:"US",industry:"消费",initPrice:80,volatility:0.25,beta:0.9,dividendRate:0.015,isST:false},
  {code:"XOM",name:"埃克森美孚",pinyin:"ksmf",market:"US",industry:"能源",initPrice:110,volatility:0.22,beta:0.8,dividendRate:0.035,isST:false},
  {code:"CVX",name:"雪佛龙",pinyin:"flq",market:"US",industry:"能源",initPrice:160,volatility:0.22,beta:0.8,dividendRate:0.04,isST:false},
  {code:"DIS",name:"迪士尼",pinyin:"dsn",market:"US",industry:"娱乐",initPrice:110,volatility:0.28,beta:1.1,dividendRate:0.0,isST:false},
  {code:"NFLX",name:"奈飞",pinyin:"nf",market:"US",industry:"娱乐",initPrice:650,volatility:0.30,beta:1.2,dividendRate:0.0,isST:false},
  {code:"CAT",name:"卡特彼勒",pinyin:"ktbl",market:"US",industry:"工业",initPrice:350,volatility:0.22,beta:0.9,dividendRate:0.015,isST:false},
  {code:"BA",name:"波音",pinyin:"bh",market:"US",industry:"工业",initPrice:180,volatility:0.30,beta:1.2,dividendRate:0.0,isST:false},
  {code:"T",name:"AT&T",pinyin:"att",market:"US",industry:"通信",initPrice:20,volatility:0.18,beta:0.6,dividendRate:0.04,isST:false},
  {code:"TMUS",name:"T-Mobile",pinyin:"tmus",market:"US",industry:"通信",initPrice:180,volatility:0.20,beta:0.8,dividendRate:0.0,isST:false},
];

// ==================== 指数数据 (INDICES) ====================
const INDICES = [
  {code:"SH000001",name:"上证指数",market:"A",initValue:3200,volatility:0.15},
  {code:"SZ399001",name:"深证成指",market:"A",initValue:10500,volatility:0.18},
  {code:"SZ399006",name:"创业板指",market:"A",initValue:2100,volatility:0.22},
  {code:"IXIC",name:"纳斯达克",market:"US",initValue:17500,volatility:0.18},
  {code:"SPX",name:"标普500",market:"US",initValue:5400,volatility:0.15},
];

// ==================== 工具函数 (Utils) ====================
const Utils = {
  /**
   * Box-Muller正态随机数生成器
   * @returns {number} 标准正态分布随机数
   */
  randn() {
    let u = 0, v = 0;
    while (u === 0) u = Math.random();
    while (v === 0) v = Math.random();
    return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
  },

  /**
   * 格式化数字
   * @param {number} n - 数字
   * @param {number} decimals - 小数位数，默认2
   * @returns {string} 格式化后的字符串
   */
  formatNum(n, decimals = 2) {
    if (n == null || isNaN(n)) return '--';
    return Number(n).toFixed(decimals);
  },

  /**
   * 格式化金额
   * @param {number} n - 金额
   * @param {string} market - 市场类型 'A' 或 'US'
   * @returns {string} 格式化后的金额字符串
   */
  formatMoney(n, market = 'A') {
    if (n == null || isNaN(n)) return '--';
    const symbol = market === 'A' ? '¥' : '$';
    const abs = Math.abs(n);
    if (abs >= 1e12) return symbol + (n / 1e12).toFixed(2) + '万亿';
    if (abs >= 1e8) return symbol + (n / 1e8).toFixed(2) + '亿';
    if (abs >= 1e4) return symbol + (n / 1e4).toFixed(2) + '万';
    return symbol + n.toFixed(2);
  },

  /**
   * 格式化成交量
   * @param {number} v - 成交量
   * @returns {string} 格式化后的成交量字符串
   */
  formatVolume(v) {
    if (v == null || isNaN(v)) return '--';
    if (v >= 1e8) return (v / 1e8).toFixed(2) + '亿';
    if (v >= 1e4) return (v / 1e4).toFixed(2) + '万';
    return v.toString();
  },

  /**
   * 格式化百分比
   * @param {number} n - 小数形式的百分比值 (如 0.05 代表 5%)
   * @returns {string} 格式化后的百分比字符串
   */
  formatPct(n) {
    if (n == null || isNaN(n)) return '--';
    const sign = n > 0 ? '+' : '';
    return sign + (n * 100).toFixed(2) + '%';
  },

  /**
   * 时间戳转日期字符串
   * @param {number} ts - 时间戳
   * @returns {string} 日期字符串 "YYYY-MM-DD"
   */
  getDateStr(ts) {
    const d = new Date(ts);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  },

  /**
   * 时间戳转时间字符串
   * @param {number} ts - 时间戳
   * @returns {string} 时间字符串 "HH:MM"
   */
  getTimeStr(ts) {
    const d = new Date(ts);
    const h = String(d.getHours()).padStart(2, '0');
    const m = String(d.getMinutes()).padStart(2, '0');
    return `${h}:${m}`;
  },

  /**
   * 生成交易日列表（跳过周末）
   * @param {Date} startDate - 起始日期
   * @param {number} days - 往前推的天数
   * @returns {Date[]} 交易日数组
   */
  getTradingDays(startDate, days) {
    const result = [];
    const d = new Date(startDate);
    while (result.length < days) {
      d.setDate(d.getDate() - 1);
      const dow = d.getDay();
      if (dow !== 0 && dow !== 6) {
        result.unshift(new Date(d));
      }
    }
    return result;
  },

  /**
   * 判断是否是交易日（非周末）
   * @param {Date} date
   * @returns {boolean}
   */
  isTradingDay(date) {
    const dow = date.getDay();
    return dow !== 0 && dow !== 6;
  },

  /**
   * 获取下一个交易日
   * @param {Date} date
   * @returns {Date}
   */
  getNextTradingDay(date) {
    const d = new Date(date);
    do {
      d.setDate(d.getDate() + 1);
    } while (!Utils.isTradingDay(d));
    return d;
  },
};

// ==================== 数据层 (Store) ====================
const Store = {
  /**
   * 读取并解析JSON
   * @param {string} key - localStorage键名
   * @returns {*} 解析后的数据，或null
   */
  get(key) {
    try {
      const raw = localStorage.getItem(CONFIG.keyPrefix + key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  },

  /**
   * 序列化并存储
   * @param {string} key - localStorage键名
   * @param {*} value - 要存储的数据
   */
  set(key, value) {
    try {
      localStorage.setItem(CONFIG.keyPrefix + key, JSON.stringify(value));
    } catch (e) {
      console.warn('localStorage写入失败:', key, e);
    }
  },

  /**
   * 删除localStorage条目
   * @param {string} key - localStorage键名
   */
  remove(key) {
    localStorage.removeItem(CONFIG.keyPrefix + key);
  },

  /** 获取账户数据 */
  getAccount() {
    return this.get('account') || {
      cash: CONFIG.initialCash,
      totalAssets: CONFIG.initialCash,
      initialAssets: CONFIG.initialCash,
      dailyAssets: [],
    };
  },

  /** 保存账户数据 */
  setAccount(data) {
    this.set('account', data);
  },

  /** 获取持仓数据 */
  getHoldings() {
    return this.get('holdings') || {};
  },

  /** 保存持仓数据 */
  setHoldings(data) {
    this.set('holdings', data);
  },

  /** 获取自选列表 */
  getWatchlist() {
    return this.get('watchlist') || [];
  },

  /** 保存自选列表 */
  setWatchlist(data) {
    this.set('watchlist', data);
  },

  /** 获取交易记录 */
  getTrades() {
    return this.get('trades') || [];
  },

  /** 保存交易记录 */
  setTrades(data) {
    this.set('trades', data);
  },

  /** 获取委托单 */
  getOrders() {
    return this.get('orders') || [];
  },

  /** 保存委托单 */
  setOrders(data) {
    this.set('orders', data);
  },

  /** 获取K线数据 */
  getKLine(code) {
    return this.get('kline_' + code) || [];
  },

  /** 保存K线数据 */
  setKLine(code, data) {
    this.set('kline_' + code, data);
  },

  /** 获取元数据 */
  getMeta() {
    return this.get('meta') || {};
  },

  /** 保存元数据 */
  setMeta(data) {
    this.set('meta', data);
  },

  /** 获取预警列表 */
  getAlerts() {
    return this.get('alerts') || [];
  },

  /** 保存预警列表 */
  setAlerts(data) {
    this.set('alerts', data);
  },

  /** 获取设置 */
  getSettings() {
    return this.get('settings') || {};
  },

  /** 保存设置 */
  setSettings(data) {
    this.set('settings', data);
  },

  /**
   * 记录每日总资产快照
   * @param {string} dateStr - 日期字符串
   * @param {number} totalAssets - 总资产
   */
  saveDailyAssets(dateStr, totalAssets) {
    const account = this.getAccount();
    if (!account.dailyAssets) account.dailyAssets = [];
    // 避免同一天重复记录
    const last = account.dailyAssets[account.dailyAssets.length - 1];
    if (last && last.date === dateStr) {
      last.totalAssets = totalAssets;
    } else {
      account.dailyAssets.push({ date: dateStr, totalAssets: totalAssets });
    }
    // 最多保留252条（一年）
    if (account.dailyAssets.length > 252) {
      account.dailyAssets.splice(0, account.dailyAssets.length - 252);
    }
    this.setAccount(account);
  },

  /**
   * 导出所有数据为JSON字符串
   * @returns {string} JSON字符串
   */
  exportAll() {
    const data = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key.startsWith(CONFIG.keyPrefix)) {
        data[key] = localStorage.getItem(key);
      }
    }
    return JSON.stringify(data, null, 2);
  },

  /**
   * 从JSON字符串导入所有数据
   * @param {string} jsonStr - JSON字符串
   * @returns {boolean} 是否成功
   */
  importAll(jsonStr) {
    try {
      const data = JSON.parse(jsonStr);
      // 先清除现有数据
      this.clearAll();
      // 写入导入的数据
      for (const key in data) {
        if (key.startsWith(CONFIG.keyPrefix)) {
          localStorage.setItem(key, data[key]);
        }
      }
      return true;
    } catch (e) {
      console.error('导入失败:', e);
      return false;
    }
  },

  /** 清除所有gs_前缀的localStorage数据 */
  clearAll() {
    const keysToRemove = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key.startsWith(CONFIG.keyPrefix)) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach(k => localStorage.removeItem(k));
  },

  /** 数据清理：交易记录超500条归档，K线超120天裁剪 */
  cleanupData() {
    // 交易记录归档
    const trades = this.getTrades();
    if (trades.length > 500) {
      const archived = trades.slice(0, trades.length - 500);
      const kept = trades.slice(trades.length - 500);
      this.setTrades(kept);
      // 保存归档摘要
      const meta = this.getMeta();
      if (!meta.archivedTradeCount) meta.archivedTradeCount = 0;
      meta.archivedTradeCount += archived.length;
      this.setMeta(meta);
    }
    // K线裁剪到120天
    for (const stock of STOCKS) {
      const kline = this.getKLine(stock.code);
      if (kline.length > 120) {
        const trimmed = kline.slice(kline.length - 120);
        this.setKLine(stock.code, trimmed);
      }
    }
  },

  /**
   * 初始化所有数据（首次运行时）
   */
  init() {
    const meta = this.getMeta();
    if (!meta.initialized) {
      // 首次运行，初始化所有数据
      this.setAccount({
        cash: CONFIG.initialCash,
        totalAssets: CONFIG.initialCash,
        initialAssets: CONFIG.initialCash,
        dailyAssets: [{ date: Utils.getDateStr(CONFIG.startDate.getTime()), totalAssets: CONFIG.initialCash }],
      });
      this.setHoldings({});
      this.setWatchlist([]);
      this.setTrades([]);
      this.setOrders([]);
      this.setMeta({
        initialized: true,
        initTime: Date.now(),
        lastDate: Utils.getDateStr(CONFIG.startDate.getTime()),
      });
    }
  },
};

// ==================== 价格引擎 (Engine) ====================
const Engine = {
  /** 每只股票当前价格状态 */
  stockPrices: {},
  /** 每个指数当前值 */
  indexValues: {},
  /** 当前市场收益率 */
  marketReturn: { A: 0, US: 0 },
  /** 行业收益率 */
  industryReturn: {},
  /** 股票配置映射 */
  stockMap: {},
  /** 指数配置映射 */
  indexMap: {},
  /** 历史最高价记录（用于限制日内高低价） */
  dayHighLow: {},
  /** 价格窗口（最近15个tick的价格，用于动量计算） */
  priceWindow: {},
  /** 波动率倍数（用于GARCH效应） */
  volMultiplier: {},
  /** 日内均价（用于均值回归） */
  dayAvgPrice: {},
  /** 市场情绪（-1到+1，正=牛市，负=熊市） */
  marketSentiment: { A: 0, US: 0 },

  /**
   * 初始化价格引擎
   */
  init() {
    // 建立映射
    for (const s of STOCKS) {
      this.stockMap[s.code] = s;
    }
    for (const idx of INDICES) {
      this.indexMap[idx.code] = idx;
    }

    const meta = Store.getMeta();

    // 初始化股票价格
    for (const stock of STOCKS) {
      let klineData = Store.getKLine(stock.code);
      let currentPrice, prevClose, openPrice, highPrice, lowPrice, volume;

      if (klineData.length === 0) {
        // 首次运行，生成历史K线
        klineData = this.generateHistoryKLine(stock);
        Store.setKLine(stock.code, klineData);
      }

      // 从历史K线取最近的数据作为初始状态
      const lastKline = klineData[klineData.length - 1];
      const secondLastKline = klineData.length > 1 ? klineData[klineData.length - 2] : lastKline;

      prevClose = secondLastKline[4]; // 前一日收盘价
      currentPrice = lastKline[4]; // 最新收盘价
      openPrice = lastKline[1]; // 最新开盘价
      highPrice = lastKline[2]; // 最新最高
      lowPrice = lastKline[3]; // 最新最低
      volume = lastKline[5]; // 最新成交量

      this.stockPrices[stock.code] = {
        code: stock.code,
        price: currentPrice,
        prevClose: prevClose,
        open: openPrice,
        high: highPrice,
        low: lowPrice,
        volume: volume,
        amount: volume * currentPrice,
        prevPrice: currentPrice,
      };

      // 初始化日内数据
      this.dayHighLow[stock.code] = {
        high: currentPrice,
        low: currentPrice,
      };

      // 初始化价格窗口（用于动量计算）
      this.priceWindow[stock.code] = [];
      // 初始化波动率倍数（用于GARCH效应）
      this.volMultiplier[stock.code] = 1.0;
      // 初始化日内均价
      this.dayAvgPrice[stock.code] = currentPrice;
    }

    // 初始化行业收益率
    const industries = [...new Set(STOCKS.map(s => s.industry))];
    industries.forEach(ind => { this.industryReturn[ind] = 0; });

    // 初始化指数
    for (const idx of INDICES) {
      this.indexValues[idx.code] = {
        code: idx.code,
        value: idx.initValue,
        prevClose: idx.initValue,
        open: idx.initValue,
        high: idx.initValue,
        low: idx.initValue,
        change: 0,
        changePct: 0,
      };
    }
  },

  /**
   * 为单只股票生成60天历史日K线数据
   * @param {Object} stock - 股票配置对象
   * @returns {Array} K线数组 [timestamp, open, high, low, close, volume]
   */
  generateHistoryKLine(stock) {
    const days = Utils.getTradingDays(CONFIG.startDate, CONFIG.historyDays);
    const dt = 1 / (CONFIG.tradingDaysPerYear); // 一天对应的时间比例
    const drift = CONFIG.drift;
    const sigma = stock.volatility;
    const kline = [];
    let price = stock.initPrice;

    for (let i = 0; i < days.length; i++) {
      const dayTimestamp = days[i].getTime();
      const rand = Utils.randn();
      // GBM公式
      const ret = (drift - 0.5 * sigma * sigma) * dt + sigma * Math.sqrt(dt) * rand;
      const closePrice = price * Math.exp(ret);

      // 生成日内OHLC
      const openPrice = price * (1 + Utils.randn() * sigma * Math.sqrt(dt) * 0.3);
      const intraHigh = Math.max(openPrice, closePrice) * (1 + Math.abs(Utils.randn()) * sigma * Math.sqrt(dt) * 0.2);
      const intraLow = Math.min(openPrice, closePrice) * (1 - Math.abs(Utils.randn()) * sigma * Math.sqrt(dt) * 0.2);
      const highPrice = Math.max(intraHigh, Math.max(openPrice, closePrice));
      const lowPrice = Math.min(intraLow, Math.min(openPrice, closePrice));

      // 生成成交量 (基础量 + 随机波动)
      const baseVol = stock.initPrice < 50 ? 500000 : stock.initPrice < 200 ? 200000 : 80000;
      const vol = Math.floor(baseVol * (0.5 + Math.random() * 1.5));

      kline.push([
        dayTimestamp,
        parseFloat(openPrice.toFixed(2)),
        parseFloat(highPrice.toFixed(2)),
        parseFloat(lowPrice.toFixed(2)),
        parseFloat(closePrice.toFixed(2)),
        vol,
      ]);

      price = closePrice;
    }

    return kline;
  },

  /**
   * 每秒tick - 更新所有价格和指数
   */
  tick() {
    // 集合竞价期间不更新价格
    if (Auction.check()) return;

    // 衰减活跃事件的影响
    NewsEngine.decayActiveEvents();

    // 计算市场收益率（增强：从0.0001提升到0.0005）
    this.marketReturn.A = Utils.randn() * 0.0005;
    this.marketReturn.US = Utils.randn() * 0.0005;

    // 计算行业收益率（同行业共享，增强联动）
    const industries = Object.keys(this.industryReturn);
    industries.forEach(ind => {
      this.industryReturn[ind] = Utils.randn() * 0.0008;
    });

    // 更新市场情绪（每天缓慢变化，模拟牛熊周期）
    // 只在每个模拟日的第一次tick时更新
    if (Time.currentMinute < 1) {
      ['A', 'US'].forEach(market => {
        const sentimentChange = Utils.randn() * 0.05;
        this.marketSentiment[market] = Math.max(-1, Math.min(1, this.marketSentiment[market] + sentimentChange));
      });
    }

    // 更新所有股票价格
    for (const stock of STOCKS) {
      if (stock.market === UI.currentMarket) {
        this.updateStockPrice(stock, this.marketReturn[stock.market]);
      }
    }

    // 更新指数
    for (const idx of INDICES) {
      if (idx.market === UI.currentMarket) {
        this.updateIndexValue(idx);
      }
    }
  },

  /**
   * GBM模型更新单只股票价格
   * @param {Object} stock - 股票配置
   * @param {number} marketReturn - 市场收益率
   */
  updateStockPrice(stock, marketReturn) {
    const sp = this.stockPrices[stock.code];
    if (!sp) return;

    // 停牌检查：停牌股票不更新价格
    if (NewsEngine.isSuspended(stock.code)) return;

    const marketConfig = CONFIG[stock.market];
    const dt = 1 / (marketConfig.minutesPerDay * CONFIG.tradingDaysPerYear);
    const drift = CONFIG.drift;
    const sigma = stock.volatility;
    const beta = stock.beta;

    // ===== 第4层：波动率聚集（简化GARCH）=====
    const volMult = this.volMultiplier[stock.code] || 1.0;
    const effectiveSigma = sigma * volMult;

    // ===== 第3层：增强市场联动 =====
    const idiosyncraticNoise = Utils.randn();
    const residualBeta = Math.sqrt(Math.max(0, 1 - beta * beta));
    const indReturn = this.industryReturn[stock.industry] || 0;
    const stockReturn = beta * marketReturn + 1.0 * indReturn + residualBeta * idiosyncraticNoise * 0.001;

    // 新闻事件偏移
    const eventDrift = NewsEngine.getEventDrift(stock.code);

    // 市场情绪影响（牛市偏涨，熊市偏跌）
    const sentimentDrift = this.marketSentiment[stock.market] * 0.02;

    // GBM基础公式（加入市场情绪）
    const rand = Utils.randn();
    let ret = (drift + sentimentDrift - 0.5 * effectiveSigma * effectiveSigma) * dt + effectiveSigma * Math.sqrt(dt) * rand + stockReturn + eventDrift * dt;

    // ===== 第1层：短期动量（15分钟窗口）=====
    const window = this.priceWindow[stock.code];
    if (window && window.length >= 5) {
      const momentum = (window[window.length - 1] - window[0]) / window[0];
      ret += momentum * 0.15;  // 动量系数15%
    }

    // ===== 第2层：均值回归（参照日内均价）=====
    const dayAvg = this.dayAvgPrice[stock.code];
    if (dayAvg && dayAvg > 0) {
      const deviation = (sp.price - dayAvg) / dayAvg;
      ret -= deviation * 0.03;  // 回归系数3%
    }

    let newPrice = sp.price * Math.exp(ret);

    // A股涨跌停限制
    if (stock.market === 'A') {
      const limitPct = stock.isST ? CONFIG.A.stPriceLimit : CONFIG.A.priceLimit;
      const upperLimit = sp.prevClose * (1 + limitPct);
      const lowerLimit = sp.prevClose * (1 - limitPct);
      newPrice = Math.max(lowerLimit, Math.min(upperLimit, newPrice));
    }

    newPrice = parseFloat(newPrice.toFixed(2));

    // 更新价格状态
    sp.prevPrice = sp.price;
    sp.price = newPrice;
    sp.high = Math.max(sp.high, newPrice);
    sp.low = Math.min(sp.low, newPrice);

    // ===== 第5层：成交量-价格关系 =====
    const priceChange = Math.abs((newPrice - sp.prevPrice) / sp.prevPrice);
    const newsVolMult = NewsEngine.getVolumeMultiplier(stock.code);
    const timeVolMult = this._getVolumeDistribution();  // 日内成交量分布
    const volFactor = (1 + priceChange * 50) * newsVolMult * timeVolMult;
    sp.volume += Math.floor((Math.random() * 3000 + 500) * volFactor);
    sp.amount = sp.volume * sp.price;

    // 更新日内高低价
    if (this.dayHighLow[stock.code]) {
      this.dayHighLow[stock.code].high = Math.max(this.dayHighLow[stock.code].high, newPrice);
      this.dayHighLow[stock.code].low = Math.min(this.dayHighLow[stock.code].low, newPrice);
    }

    // 更新价格窗口（保留最近15个tick）
    if (!this.priceWindow[stock.code]) this.priceWindow[stock.code] = [];
    this.priceWindow[stock.code].push(newPrice);
    if (this.priceWindow[stock.code].length > 15) this.priceWindow[stock.code].shift();

    // 更新波动率倍数（GARCH效应）
    const lastReturn = Math.abs(priceChange);
    const avgReturn = 0.001;  // 平均收益率基准
    this.volMultiplier[stock.code] = Math.max(0.5, Math.min(3.0, 0.9 * volMult + 0.1 * (lastReturn / avgReturn)));

    // 更新日内均价（成交量加权）
    if (this.dayAvgPrice[stock.code]) {
      const totalVol = sp.volume;
      this.dayAvgPrice[stock.code] = (this.dayAvgPrice[stock.code] * (totalVol - volFactor * 1000) + newPrice * volFactor * 1000) / totalVol;
    }

    // 添加分时数据点
    KLineMgr.addMinutePoint(stock.code, newPrice, sp.volume);
  },

  /**
   * 计算日内成交量分布系数
   * 开盘30分钟和收盘30分钟放量，午休前后缩量
   */
  _getVolumeDistribution() {
    const minute = Time.currentMinute;
    const market = CONFIG[UI.currentMarket];
    const totalMinutes = market.minutesPerDay;
    
    if (UI.currentMarket === 'A') {
      // A股：9:30-11:30(120分钟) + 13:00-15:00(120分钟)
      if (minute < 30) return 2.5;        // 开盘30分钟：放量
      if (minute < 60) return 1.5;        // 上午中段
      if (minute < 100) return 0.8;       // 上午后段（临近午休）
      if (minute < 130) return 0.4;       // 午休前后：缩量
      if (minute < 160) return 1.2;       // 午后开盘
      if (minute < 210) return 1.0;       // 下午中段
      return 2.0;                          // 收盘30分钟：放量
    } else {
      // 美股：9:30-16:00(390分钟)
      if (minute < 30) return 2.5;        // 开盘30分钟
      if (minute < 120) return 1.2;       // 上午中段
      if (minute < 240) return 0.8;       // 午间
      if (minute < 330) return 1.0;       // 下午
      return 2.0;                          // 收盘60分钟
    }
  },

  /**
   * 更新指数值
   * @param {Object} index - 指数配置
   */
  updateIndexValue(index) {
    const iv = this.indexValues[index.code];
    if (!iv) return;

    const dt = 1 / (240 * CONFIG.tradingDaysPerYear);
    const rand = Utils.randn();
    const ret = (0.03 - 0.5 * index.volatility * index.volatility) * dt + index.volatility * Math.sqrt(dt) * rand;

    let newValue = iv.value * Math.exp(ret);
    newValue = parseFloat(newValue.toFixed(2));

    iv.value = newValue;
    iv.high = Math.max(iv.high, newValue);
    iv.low = Math.min(iv.low, newValue);
    iv.change = newValue - iv.prevClose;
    iv.changePct = iv.prevClose !== 0 ? (newValue - iv.prevClose) / iv.prevClose : 0;
  },

  /**
   * 判断是否涨停
   * @param {string} code - 股票代码
   * @returns {boolean}
   */
  isLimitUp(code) {
    const sp = this.stockPrices[code];
    const stock = this.stockMap[code];
    if (!sp || !stock || stock.market !== 'A') return false;
    const limitPct = stock.isST ? CONFIG.A.stPriceLimit : CONFIG.A.priceLimit;
    return sp.price >= sp.prevClose * (1 + limitPct) * 0.999;
  },

  /**
   * 判断是否跌停
   * @param {string} code - 股票代码
   * @returns {boolean}
   */
  isLimitDown(code) {
    const sp = this.stockPrices[code];
    const stock = this.stockMap[code];
    if (!sp || !stock || stock.market !== 'A') return false;
    const limitPct = stock.isST ? CONFIG.A.stPriceLimit : CONFIG.A.priceLimit;
    return sp.price <= sp.prevClose * (1 - limitPct) * 1.001;
  },

  /**
   * 根据代码查找股票配置
   * @param {string} code - 股票代码
   * @returns {Object|null}
   */
  getStockByCode(code) {
    return this.stockMap[code] || null;
  },

  /**
   * 获取股票实时价格数据
   * @param {string} code - 股票代码
   * @returns {Object|null}
   */
  getStockPrice(code) {
    return this.stockPrices[code] || null;
  },

  /**
   * 重置日内高低价（新交易日）
   */
  resetDayPrices() {
    for (const code in this.stockPrices) {
      const sp = this.stockPrices[code];
      const stock = this.stockMap[code];
      sp.prevClose = sp.price;
      
      // ===== 集合竞价跳空 =====
      // 基础随机跳空（±0.3%~1.5%）
      let gapPct = (Utils.randn() * 0.008 + 0.002) * (Math.random() > 0.5 ? 1 : -1);
      
      // 市场情绪影响跳空方向
      if (stock) {
        gapPct += this.marketSentiment[stock.market] * 0.005;
      }
      
      // 隔夜新闻事件影响（30%概率有隔夜事件）
      if (Math.random() < 0.3) {
        const eventImpact = (Math.random() * 0.03 + 0.01) * (Math.random() > 0.5 ? 1 : -1);
        gapPct += eventImpact;
      }
      
      // 限制跳空幅度（A股最大±5%，美股最大±8%）
      const maxGap = stock && stock.market === 'A' ? 0.05 : 0.08;
      gapPct = Math.max(-maxGap, Math.min(maxGap, gapPct));
      
      // 应用跳空
      const gapPrice = parseFloat((sp.price * (1 + gapPct)).toFixed(2));
      sp.open = gapPrice;
      sp.price = gapPrice;
      sp.high = gapPrice;
      sp.low = gapPrice;
      sp.volume = 0;
      sp.amount = 0;
      
      if (this.dayHighLow[code]) {
        this.dayHighLow[code].high = gapPrice;
        this.dayHighLow[code].low = gapPrice;
      }
      // 重置价格窗口和波动率倍数（新一天重新开始）
      this.priceWindow[code] = [];
      this.volMultiplier[code] = 1.0;
      this.dayAvgPrice[code] = gapPrice;
    }
    for (const code in this.indexValues) {
      const iv = this.indexValues[code];
      iv.prevClose = iv.value;
      iv.open = iv.value;
      iv.high = iv.value;
      iv.low = iv.value;
      iv.change = 0;
      iv.changePct = 0;
    }
  },
};

// ==================== 时间系统 (Time) ====================
const Time = {
  /** 模拟当前时间（Date对象） */
  simDate: null,
  /** 速度倍数 */
  speed: CONFIG.defaultSpeed,
  /** 是否暂停 */
  paused: false,
  /** 当前已过去的分钟数 */
  currentMinute: 0,
  /** 当前市场每交易日分钟数 */
  minutesPerDay: CONFIG.A.minutesPerDay,
  /** 是否在交易时间内 */
  _isTrading: false,
  /** 上一个tick的真实时间 */
  _lastTickRealTime: 0,

  /**
   * 初始化时间系统
   */
  init() {
    this.simDate = new Date(CONFIG.startDate);
    this.speed = CONFIG.defaultSpeed;
    this.paused = false;
    this.currentMinute = 0;
    this._lastTickRealTime = Date.now();
    this._updateMinutesPerDay();
    this._updateDisplay();
  },

  /**
   * 根据当前市场更新每日分钟数
   */
  _updateMinutesPerDay() {
    this.minutesPerDay = CONFIG[UI.currentMarket].minutesPerDay;
  },

  /**
   * 每秒调用，推进模拟时间
   */
  tick() {
    if (this.paused) return;

    const now = Date.now();
    const elapsed = (now - this._lastTickRealTime) / 1000; // 真实秒
    this._lastTickRealTime = now;

    // 每真实秒前进 speed 分钟
    const minutesToAdvance = elapsed * this.speed;
    this.currentMinute += minutesToAdvance;

    const market = CONFIG[UI.currentMarket];

    // 检查是否需要跳过午休（A股）
    if (market.lunchBreak) {
      const morningEnd = 120; // 上午120分钟结束
      if (this.currentMinute > morningEnd && this.currentMinute < morningEnd + 1) {
        // 刚过上午收盘，跳到下午
        this.currentMinute = morningEnd;
      }
    }

    // 检查是否超过收盘时间
    if (this.currentMinute >= this.minutesPerDay) {
      this.advanceDay();
      return;
    }

    // 更新模拟时间
    this._updateSimTime();
    this._isTrading = this.currentMinute < this.minutesPerDay;
    this._updateDisplay();
  },

  /**
   * 推进到下一个交易日
   */
  advanceDay() {
    // 记录每日总资产快照
    const account = Store.getAccount();
    const holdings = Store.getHoldings();
    let holdingsValue = 0;
    for (const code in holdings) {
      const h = holdings[code];
      const sp = Engine.getStockPrice(code);
      if (sp) holdingsValue += h.quantity * sp.price;
    }
    Store.saveDailyAssets(this.getDateStr(), account.cash + holdingsValue);

    // 收盘，将分时数据合并为日K线
    KLineMgr.finalizeDay();

    // 重置日内价格
    Engine.resetDayPrices();

    // 重置分时数据
    KLineMgr.minuteData = {};

    // 撤销所有未成交委托
    UI._cancelAllPendingOrders();

    // 跳到下一个交易日
    this.simDate = Utils.getNextTradingDay(this.simDate);
    this.simDate.setHours(9, 30, 0, 0);
    this.currentMinute = 0;
    this._updateDisplay();

    // 更新元数据中的最后日期
    const meta = Store.getMeta();
    meta.lastDate = Utils.getDateStr(this.simDate.getTime());
    Store.setMeta(meta);

    UI.showToast('新的一天开始了！' + Utils.getDateStr(this.simDate.getTime()), 'info');

    // 生成每日新闻事件
    NewsEngine.generateDailyEvents();
    // 处理分红
    NewsEngine.processDividends();
    // 衰减事件天数
    NewsEngine.tickDayEvents();
    // 检查连锁反应
    NewsEngine.checkChainReactions();
  },

  /**
   * 判断是否在交易时间内
   * @returns {boolean}
   */
  isTradingHours() {
    return this._isTrading && !this.paused;
  },

  /**
   * 设置速度
   * @param {number} s - 速度倍数
   */
  setSpeed(s) {
    this.speed = s;
    this._lastTickRealTime = Date.now();
  },

  /**
   * 暂停/继续
   */
  togglePause() {
    this.paused = !this.paused;
    if (!this.paused) {
      this._lastTickRealTime = Date.now();
    }
  },

  /**
   * 返回日期字符串
   * @returns {string} "2026-06-11"
   */
  getDateStr() {
    return Utils.getDateStr(this.simDate.getTime());
  },

  /**
   * 返回时间字符串
   * @returns {string} "09:30"
   */
  getTimeStr() {
    const market = CONFIG[UI.currentMarket];
    const totalMin = Math.floor(this.currentMinute);
    let h, m;

    if (market.lunchBreak && totalMin >= 120) {
      // 下午
      const afternoonMin = totalMin - 120;
      h = 13 + Math.floor(afternoonMin / 60);
      m = afternoonMin % 60;
    } else {
      // 上午
      h = 9 + Math.floor((30 + totalMin) / 60);
      m = (30 + totalMin) % 60;
    }

    return String(h).padStart(2, '0') + ':' + String(Math.floor(m)).padStart(2, '0');
  },

  /**
   * 更新模拟时间对象
   */
  _updateSimTime() {
    const timeStr = this.getTimeStr();
    const [h, m] = timeStr.split(':').map(Number);
    this.simDate.setHours(h, m, 0, 0);
  },

  /**
   * 更新页面显示
   */
  _updateDisplay() {
    const dateEl = document.getElementById('sim-date');
    const clockEl = document.getElementById('sim-clock');
    if (dateEl) dateEl.textContent = this.getDateStr();
    if (clockEl) clockEl.textContent = this.getTimeStr();
  },
};

// ==================== K线数据管理 (KLineMgr) ====================
const KLineMgr = {
  /** 每只股票当日分时数据 */
  minuteData: {},

  /**
   * 添加分时数据点
   * @param {string} code - 股票代码
   * @param {number} price - 当前价
   * @param {number} volume - 成交量
   */
  addMinutePoint(code, price, volume) {
    if (!this.minuteData[code]) {
      this.minuteData[code] = [];
    }
    const data = this.minuteData[code];
    const lastPoint = data.length > 0 ? data[data.length - 1] : null;

    // 避免在同一分钟内重复添加
    const nowMinute = Math.floor(Time.currentMinute);
    if (lastPoint && lastPoint.minute === nowMinute) {
      // 更新当前分钟数据
      lastPoint.price = price;
      lastPoint.volume = volume;
      // 计算均价
      const sp = Engine.stockPrices[code];
      lastPoint.avgPrice = sp && sp.volume > 0 ? sp.amount / sp.volume : price;
    } else {
      const sp = Engine.stockPrices[code];
      const avgPrice = sp && sp.volume > 0 ? sp.amount / sp.volume : price;
      data.push({
        minute: nowMinute,
        time: Time.getTimeStr(),
        price: price,
        avgPrice: avgPrice,
        volume: volume,
      });
    }
  },

  /**
   * 收盘时将分时数据合并为日K线
   */
  finalizeDay() {
    for (const stock of STOCKS) {
      const sp = Engine.stockPrices[stock.code];
      if (!sp) continue;

      const timestamp = Time.simDate.getTime();
      const klineData = Store.getKLine(stock.code);

      // 添加新的日K线
      klineData.push([
        timestamp,
        sp.open,
        sp.high,
        sp.low,
        sp.price, // 收盘价
        sp.volume,
      ]);

      // 只保留最近的K线数据（最多保留 historyDays + 当前天）
      if (klineData.length > CONFIG.historyDays + 30) {
        klineData.splice(0, klineData.length - (CONFIG.historyDays + 30));
      }

      Store.setKLine(stock.code, klineData);
    }
  },

  /**
   * 获取日K线数据
   * @param {string} code - 股票代码
   * @returns {Array} K线数组
   */
  getDailyKLine(code) {
    return Store.getKLine(code) || [];
  },

  /**
   * 获取分时数据
   * @param {string} code - 股票代码
   * @returns {Array} 分时数据数组
   */
  getMinuteData(code) {
    return this.minuteData[code] || [];
  },
};

// ==================== 图表渲染 (Chart) ====================
const Chart = {
  /** 当前图表类型 */
  chartType: 'minute',
  /** 当前选中的股票代码 */
  selectedCode: null,
  /** Canvas上下文 */
  ctx: null,
  /** Canvas元素 */
  canvas: null,
  /** 十字光标位置 */
  crosshair: null,
  /** 图表尺寸 */
  width: 0,
  height: 0,
  /** 绘图区域边距 */
  padding: { top: 30, right: 60, bottom: 70, left: 10 },

  /**
   * 初始化图表
   */
  init() {
    this.canvas = document.getElementById('chart-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');

    // 处理devicePixelRatio
    this._resize();

    // 鼠标移动事件
    this.canvas.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.crosshair = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
      this.render();
    });

    this.canvas.addEventListener('mouseleave', () => {
      this.crosshair = null;
      this.render();
    });

    window.addEventListener('resize', () => this._resize());
  },

  /**
   * 处理Canvas尺寸（高清屏适配）
   */
  _resize() {
    if (!this.canvas) return;
    const rect = this.canvas.parentElement.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    this.width = rect.width;
    this.height = 340;
    this.canvas.width = this.width * dpr;
    this.canvas.height = this.height * dpr;
    this.canvas.style.width = this.width + 'px';
    this.canvas.style.height = this.height + 'px';
    if (this.ctx) {
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  },

  /**
   * 渲染图表（根据当前类型）
   */
  render() {
    if (!this.selectedCode) return;
    if (this.chartType === 'minute') {
      this.renderMinute(this.selectedCode);
    } else {
      this.renderDaily(this.selectedCode);
    }
  },

  /**
   * 绘制分时图
   * @param {string} code - 股票代码
   */
  renderMinute(code) {
    const ctx = this.ctx;
    if (!ctx) return;

    const minuteData = KLineMgr.getMinuteData(code);
    const sp = Engine.getStockPrice(code);
    const stock = Engine.getStockByCode(code);
    if (!sp || !stock) return;

    const w = this.width;
    const h = this.height;
    const p = this.padding;

    // 清空
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#0a0e14';
    ctx.fillRect(0, 0, w, h);

    const plotW = w - p.left - p.right;
    const plotH = h - p.top - p.bottom - 30; // 底部成交量区域30px
    const volumeH = 30;
    const volumeTop = h - p.bottom;

    // 如果没有分时数据，显示暂无数据
    if (minuteData.length === 0) {
      ctx.fillStyle = '#5a6577';
      ctx.font = '14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('暂无分时数据，等待交易开始...', w / 2, h / 2);
      return;
    }

    // 计算价格范围
    const prices = minuteData.map(d => d.price);
    const avgPrices = minuteData.map(d => d.avgPrice);
    const allPrices = [...prices, ...avgPrices, sp.prevClose];
    let minPrice = Math.min(...allPrices);
    let maxPrice = Math.max(...allPrices);
    const priceRange = maxPrice - minPrice || maxPrice * 0.01;
    minPrice -= priceRange * 0.1;
    maxPrice += priceRange * 0.1;

    const priceToY = (price) => p.top + plotH * (1 - (price - minPrice) / (maxPrice - minPrice));
    const indexToX = (i) => p.left + (i / Math.max(minuteData.length - 1, 1)) * plotW;

    // 绘制网格线
    ctx.strokeStyle = '#1e2a3a';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= 4; i++) {
      const y = p.top + (plotH * i / 4);
      ctx.beginPath();
      ctx.moveTo(p.left, y);
      ctx.lineTo(p.left + plotW, y);
      ctx.stroke();
    }

    // 绘制昨收虚线
    const prevCloseY = priceToY(sp.prevClose);
    ctx.strokeStyle = '#5a6577';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(p.left, prevCloseY);
    ctx.lineTo(p.left + plotW, prevCloseY);
    ctx.stroke();
    ctx.setLineDash([]);

    // 绘制价格标签
    ctx.fillStyle = '#8b949e';
    ctx.font = '10px monospace';
    ctx.textAlign = 'right';
    for (let i = 0; i <= 4; i++) {
      const price = minPrice + (maxPrice - minPrice) * (1 - i / 4);
      const y = p.top + (plotH * i / 4);
      ctx.fillText(price.toFixed(2), w - 5, y + 3);
    }

    // 绘制分时线（白色）
    ctx.strokeStyle = '#e6edf3';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    for (let i = 0; i < minuteData.length; i++) {
      const x = indexToX(i);
      const y = priceToY(minuteData[i].price);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // 绘制均价线（黄色）
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let i = 0; i < minuteData.length; i++) {
      const x = indexToX(i);
      const y = priceToY(minuteData[i].avgPrice);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // 绘制底部成交量柱状图
    const volumes = minuteData.map(d => d.volume);
    const maxVol = Math.max(...volumes, 1);
    for (let i = 0; i < minuteData.length; i++) {
      const x = indexToX(i);
      const barW = Math.max(plotW / minuteData.length - 1, 1);
      const barH = (volumes[i] / maxVol) * volumeH;
      const isUp = i === 0 ? true : minuteData[i].price >= minuteData[i - 1].price;
      ctx.fillStyle = isUp ? 'rgba(239,68,68,0.6)' : 'rgba(34,197,94,0.6)';
      ctx.fillRect(x - barW / 2, volumeTop, barW, -barH);
    }

    // 绘制时间标签
    ctx.fillStyle = '#5a6577';
    ctx.font = '10px monospace';
    ctx.textAlign = 'center';
    const timeStep = Math.max(Math.floor(minuteData.length / 5), 1);
    for (let i = 0; i < minuteData.length; i += timeStep) {
      const x = indexToX(i);
      ctx.fillText(minuteData[i].time, x, h - p.bottom + 15);
    }

    // 绘制十字光标
    if (this.crosshair) {
      this._drawCrosshair(ctx, code);
    }
  },

  /**
   * 绘制日K线图
   * @param {string} code - 股票代码
   */
  renderDaily(code) {
    const ctx = this.ctx;
    if (!ctx) return;

    const klineData = KLineMgr.getDailyKLine(code);
    if (klineData.length === 0) return;

    const w = this.width;
    const h = this.height;
    const p = this.padding;

    // 清空
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#0a0e14';
    ctx.fillRect(0, 0, w, h);

    const plotW = w - p.left - p.right;
    const plotH = h - p.top - p.bottom - 30;
    const volumeH = 30;
    const volumeTop = h - p.bottom;

    // 只显示最近的K线
    const maxCandles = Math.min(klineData.length, 60);
    const data = klineData.slice(-maxCandles);

    // 计算价格范围
    const allHigh = data.map(d => d[2]);
    const allLow = data.map(d => d[3]);
    let minPrice = Math.min(...allLow);
    let maxPrice = Math.max(...allHigh);
    const priceRange = maxPrice - minPrice || maxPrice * 0.01;
    minPrice -= priceRange * 0.1;
    maxPrice += priceRange * 0.1;

    const priceToY = (price) => p.top + plotH * (1 - (price - minPrice) / (maxPrice - minPrice));
    const candleWidth = Math.max(plotW / maxCandles - 2, 3);
    const indexToX = (i) => p.left + (i + 0.5) * (plotW / maxCandles);

    // 绘制网格
    ctx.strokeStyle = '#1e2a3a';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= 4; i++) {
      const y = p.top + (plotH * i / 4);
      ctx.beginPath();
      ctx.moveTo(p.left, y);
      ctx.lineTo(p.left + plotW, y);
      ctx.stroke();
    }

    // 绘制价格标签
    ctx.fillStyle = '#8b949e';
    ctx.font = '10px monospace';
    ctx.textAlign = 'right';
    for (let i = 0; i <= 4; i++) {
      const price = minPrice + (maxPrice - minPrice) * (1 - i / 4);
      const y = p.top + (plotH * i / 4);
      ctx.fillText(price.toFixed(2), w - 5, y + 3);
    }

    // 绘制K线蜡烛
    for (let i = 0; i < data.length; i++) {
      const [ts, open, high, low, close, vol] = data[i];
      const x = indexToX(i);
      const isUp = close >= open;
      const color = isUp ? '#ef4444' : '#22c55e';

      // 绘制影线
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, priceToY(high));
      ctx.lineTo(x, priceToY(low));
      ctx.stroke();

      // 绘制实体
      const bodyTop = priceToY(Math.max(open, close));
      const bodyBottom = priceToY(Math.min(open, close));
      const bodyHeight = Math.max(bodyBottom - bodyTop, 1);

      if (isUp) {
        // 上涨空心
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.strokeRect(x - candleWidth / 2, bodyTop, candleWidth, bodyHeight);
      } else {
        // 下跌实心
        ctx.fillStyle = color;
        ctx.fillRect(x - candleWidth / 2, bodyTop, candleWidth, bodyHeight);
      }
    }

    // 绘制均线 MA5, MA10, MA20
    this._drawMA(ctx, data, 5, '#f59e0b', priceToY, indexToX);
    this._drawMA(ctx, data, 10, '#3b82f6', priceToY, indexToX);
    this._drawMA(ctx, data, 20, '#a855f7', priceToY, indexToX);

    // 绘制成交量
    const volumes = data.map(d => d[5]);
    const maxVol = Math.max(...volumes, 1);
    for (let i = 0; i < data.length; i++) {
      const [ts, open, high, low, close] = data[i];
      const x = indexToX(i);
      const barH = (volumes[i] / maxVol) * volumeH;
      const isUp = close >= open;
      ctx.fillStyle = isUp ? 'rgba(239,68,68,0.6)' : 'rgba(34,197,94,0.6)';
      ctx.fillRect(x - candleWidth / 2, volumeTop, candleWidth, -barH);
    }

    // 绘制时间标签
    ctx.fillStyle = '#5a6577';
    ctx.font = '10px monospace';
    ctx.textAlign = 'center';
    const timeStep = Math.max(Math.floor(data.length / 5), 1);
    for (let i = 0; i < data.length; i += timeStep) {
      const x = indexToX(i);
      ctx.fillText(Utils.getDateStr(data[i][0]).slice(5), x, h - p.bottom + 15);
    }

    // 图例
    ctx.font = '10px sans-serif';
    ctx.textAlign = 'left';
    const legendY = p.top - 10;
    ctx.fillStyle = '#f59e0b';
    ctx.fillText('MA5', p.left + 5, legendY);
    ctx.fillStyle = '#3b82f6';
    ctx.fillText('MA10', p.left + 45, legendY);
    ctx.fillStyle = '#a855f7';
    ctx.fillText('MA20', p.left + 95, legendY);

    // 绘制十字光标
    if (this.crosshair) {
      this._drawDailyCrosshair(ctx, data, code);
    }
  },

  /**
   * 绘制均线
   */
  _drawMA(ctx, data, period, color, priceToY, indexToX) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.beginPath();
    let started = false;
    for (let i = period - 1; i < data.length; i++) {
      let sum = 0;
      for (let j = 0; j < period; j++) {
        sum += data[i - j][4]; // close price
      }
      const ma = sum / period;
      const x = indexToX(i);
      const y = priceToY(ma);
      if (!started) {
        ctx.moveTo(x, y);
        started = true;
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.stroke();
  },

  /**
   * 绘制分时图十字光标
   */
  _drawCrosshair(ctx, code) {
    const minuteData = KLineMgr.getMinuteData(code);
    if (minuteData.length === 0) return;

    const w = this.width;
    const h = this.height;
    const p = this.padding;
    const plotW = w - p.left - p.right;
    const plotH = h - p.top - p.bottom - 30;

    const mx = this.crosshair.x;
    const my = this.crosshair.y;

    if (mx < p.left || mx > p.left + plotW || my < p.top || my > p.top + plotH) return;

    // 十字线
    ctx.strokeStyle = 'rgba(255,255,255,0.3)';
    ctx.lineWidth = 0.5;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(mx, p.top);
    ctx.lineTo(mx, p.top + plotH);
    ctx.moveTo(p.left, my);
    ctx.lineTo(p.left + plotW, my);
    ctx.stroke();
    ctx.setLineDash([]);

    // 找到最近的数据点
    const ratio = (mx - p.left) / plotW;
    const idx = Math.round(ratio * (minuteData.length - 1));
    if (idx >= 0 && idx < minuteData.length) {
      const point = minuteData[idx];
      // 信息标签
      ctx.fillStyle = 'rgba(0,0,0,0.7)';
      ctx.fillRect(mx + 10, my - 30, 130, 28);
      ctx.fillStyle = '#e6edf3';
      ctx.font = '11px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`时间: ${point.time}  价格: ${point.price.toFixed(2)}`, mx + 15, my - 12);
    }
  },

  /**
   * 绘制日K十字光标
   */
  _drawDailyCrosshair(ctx, data, code) {
    const w = this.width;
    const h = this.height;
    const p = this.padding;
    const plotW = w - p.left - p.right;
    const plotH = h - p.top - p.bottom - 30;

    const mx = this.crosshair.x;
    const my = this.crosshair.y;

    if (mx < p.left || mx > p.left + plotW || my < p.top || my > p.top + plotH) return;

    // 十字线
    ctx.strokeStyle = 'rgba(255,255,255,0.3)';
    ctx.lineWidth = 0.5;
    ctx.setLineDash([3, 3]);
    ctx.beginPath();
    ctx.moveTo(mx, p.top);
    ctx.lineTo(mx, p.top + plotH);
    ctx.moveTo(p.left, my);
    ctx.lineTo(p.left + plotW, my);
    ctx.stroke();
    ctx.setLineDash([]);

    // 找到最近的K线
    const ratio = (mx - p.left) / plotW;
    const idx = Math.round(ratio * (data.length - 1));
    if (idx >= 0 && idx < data.length) {
      const [ts, open, high, low, close, vol] = data[idx];
      const dateStr = Utils.getDateStr(ts);
      // 信息标签
      ctx.fillStyle = 'rgba(0,0,0,0.8)';
      ctx.fillRect(mx + 10, my - 50, 160, 55);
      ctx.fillStyle = '#e6edf3';
      ctx.font = '11px monospace';
      ctx.textAlign = 'left';
      ctx.fillText(`${dateStr}`, mx + 15, my - 38);
      ctx.fillText(`开: ${open.toFixed(2)}  高: ${high.toFixed(2)}`, mx + 15, my - 24);
      ctx.fillText(`低: ${low.toFixed(2)}  收: ${close.toFixed(2)}`, mx + 15, my - 10);
    }
  },
};

// ==================== 新闻事件系统 (NewsEngine) ====================

/**
 * 事件模板库 - 200+条事件模板
 * type: 'corporate' | 'industry' | 'market'
 * subtype: 子类型标识
 * title: 标题模板（含占位符）
 * impact: [最小影响, 最大影响] 负数=利空，正数=利好
 * duration: [最短持续天数, 最长持续天数]
 * volumeMultiplier: 成交量倍增系数
 * chainChance: 触发后续事件概率 0~1
 * chainEvents: 后续事件类型数组
 * suspensionDays: 停牌天数 0=不停牌
 * sectors: 行业事件影响的行业数组（仅industry类型）
 */
const EVENT_TEMPLATES = [
  // ==================== 企业事件 (corporate) ====================
  // --- 高管变动 (executive) 约20条 ---
  {type:'corporate',subtype:'executive',title:'{company}董事长突然辞职，市场震惊',impact:[-0.08,-0.04],duration:[2,5],volumeMultiplier:2.5,chainChance:0.3,chainEvents:['corporate_executive'],suspensionDays:0},
  {type:'corporate',subtype:'executive',title:'{company}聘任明星CEO{position}，市场看好',impact:[0.03,0.08],duration:[3,7],volumeMultiplier:2,chainChance:0.1,chainEvents:[],suspensionDays:0},
  {type:'corporate',subtype:'executive',title:'{company}高管集体减持套现超{number}亿',impact:[-0.06,-0.02],duration:[2,4],volumeMultiplier:2,chainChance:0.2,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'executive',title:'{company}高管大手笔增持{number}万股',impact:[0.02,0.06],duration:[2,5],volumeMultiplier:1.8,chainChance:0.1,chainEvents:[],suspensionDays:0},
  {type:'corporate',subtype:'executive',title:'{company}CFO突然跳槽竞争对手',impact:[-0.05,-0.02],duration:[2,4],volumeMultiplier:1.5,chainChance:0.2,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'executive',title:'{company}董事长涉嫌{reason}被{authority}调查',impact:[-0.12,-0.06],duration:[5,10],volumeMultiplier:3,chainChance:0.5,chainEvents:['corporate_scandal'],suspensionDays:1},
  {type:'corporate',subtype:'executive',title:'{company}总经理到龄退休，平稳交接',impact:[-0.02,0.01],duration:[1,3],volumeMultiplier:1.2,chainChance:0.1,chainEvents:[],suspensionDays:0},
  {type:'corporate',subtype:'executive',title:'{company}新任{position}上任，战略方向引关注',impact:[-0.02,0.05],duration:[3,7],volumeMultiplier:1.5,chainChance:0.2,chainEvents:['corporate_strategy'],suspensionDays:0},
  {type:'corporate',subtype:'executive',title:'{company}高管涉嫌内幕交易被证监会立案',impact:[-0.10,-0.05],duration:[5,10],volumeMultiplier:3,chainChance:0.4,chainEvents:['corporate_scandal'],suspensionDays:1},
  {type:'corporate',subtype:'executive',title:'{company}管理层大换血，多位核心高管离职',impact:[-0.08,-0.03],duration:[3,7],volumeMultiplier:2.5,chainChance:0.3,chainEvents:['corporate_strategy'],suspensionDays:0},
  {type:'corporate',subtype:'executive',title:'{company}创始人回归执掌公司',impact:[0.05,0.12],duration:[5,10],volumeMultiplier:2,chainChance:0.2,chainEvents:['corporate_strategy'],suspensionDays:0},
  {type:'corporate',subtype:'executive',title:'{company}核心技术人员离职加入竞品',impact:[-0.06,-0.02],duration:[3,5],volumeMultiplier:1.8,chainChance:0.2,chainEvents:['corporate_emergency'],suspensionDays:0},
  {type:'corporate',subtype:'executive',title:'{company}独立董事因个人原因辞职',impact:[-0.03,-0.01],duration:[1,2],volumeMultiplier:1.2,chainChance:0.1,chainEvents:[],suspensionDays:0},
  {type:'corporate',subtype:'executive',title:'{company}董秘涉嫌信息披露违规被查',impact:[-0.05,-0.02],duration:[3,5],volumeMultiplier:2,chainChance:0.3,chainEvents:['corporate_scandal'],suspensionDays:0},
  {type:'corporate',subtype:'executive',title:'{company}董事长被曝{reason}，舆论哗然',impact:[-0.07,-0.03],duration:[3,7],volumeMultiplier:2.5,chainChance:0.3,chainEvents:['corporate_scandal'],suspensionDays:0},
  {type:'corporate',subtype:'executive',title:'{company}聘任技术大牛担任CTO',impact:[0.02,0.06],duration:[2,5],volumeMultiplier:1.5,chainChance:0.1,chainEvents:[],suspensionDays:0},
  {type:'corporate',subtype:'executive',title:'{company}多位高管同时增持，释放信心信号',impact:[0.03,0.08],duration:[3,7],volumeMultiplier:1.8,chainChance:0.1,chainEvents:[],suspensionDays:0},
  {type:'corporate',subtype:'executive',title:'{company}总裁被曝婚变，市场担忧治理稳定性',impact:[-0.03,-0.01],duration:[1,3],volumeMultiplier:1.3,chainChance:0.1,chainEvents:[],suspensionDays:0},
  {type:'corporate',subtype:'executive',title:'{company}引入战略投资者，新管理团队亮相',impact:[0.03,0.08],duration:[3,7],volumeMultiplier:2,chainChance:0.2,chainEvents:['corporate_strategy'],suspensionDays:0},
  {type:'corporate',subtype:'executive',title:'{company}发布股权激励计划，覆盖{number}名核心员工',impact:[0.02,0.06],duration:[3,7],volumeMultiplier:1.5,chainChance:0.1,chainEvents:[],suspensionDays:0},

  // --- 财务事件 (financial) 约25条 ---
  {type:'corporate',subtype:'financial',title:'{company}季报超预期，净利润同比增长{number}%',impact:[0.05,0.12],duration:[3,7],volumeMultiplier:2.5,chainChance:0.2,chainEvents:['corporate_strategy'],suspensionDays:0},
  {type:'corporate',subtype:'financial',title:'{company}季报不及预期，营收同比下降{number}%',impact:[-0.10,-0.05],duration:[3,7],volumeMultiplier:2.5,chainChance:0.3,chainEvents:['corporate_executive'],suspensionDays:0},
  {type:'corporate',subtype:'financial',title:'{company}业绩大变脸，由盈转巨亏{number}亿',impact:[-0.15,-0.08],duration:[5,10],volumeMultiplier:3,chainChance:0.4,chainEvents:['corporate_scandal','corporate_executive'],suspensionDays:1},
  {type:'corporate',subtype:'financial',title:'{company}现金流危机，短期偿债压力巨大',impact:[-0.12,-0.06],duration:[5,10],volumeMultiplier:2.5,chainChance:0.4,chainEvents:['corporate_emergency'],suspensionDays:0},
  {type:'corporate',subtype:'financial',title:'{company}计提大额资产减值{number}亿元',impact:[-0.10,-0.05],duration:[3,7],volumeMultiplier:2,chainChance:0.3,chainEvents:['corporate_executive'],suspensionDays:0},
  {type:'corporate',subtype:'financial',title:'{company}宣布{number}亿元股票回购计划',impact:[0.03,0.08],duration:[3,7],volumeMultiplier:2,chainChance:0.1,chainEvents:[],suspensionDays:0},
  {type:'corporate',subtype:'financial',title:'{company}签订{number}亿元重大合同',impact:[0.05,0.10],duration:[3,7],volumeMultiplier:2,chainChance:0.1,chainEvents:['corporate_strategy'],suspensionDays:0},
  {type:'corporate',subtype:'financial',title:'{company}营收同比翻倍，创历史新高',impact:[0.08,0.15],duration:[5,10],volumeMultiplier:2.5,chainChance:0.2,chainEvents:['corporate_strategy'],suspensionDays:0},
  {type:'corporate',subtype:'financial',title:'{company}净利润暴跌{number}%%，远低于市场预期',impact:[-0.15,-0.08],duration:[5,10],volumeMultiplier:3,chainChance:0.3,chainEvents:['corporate_executive'],suspensionDays:0},
  {type:'corporate',subtype:'financial',title:'{company}经营性现金流大幅改善，超市场预期',impact:[0.03,0.08],duration:[3,5],volumeMultiplier:1.5,chainChance:0.1,chainEvents:[],suspensionDays:0},
  {type:'corporate',subtype:'financial',title:'{company}商誉暴雷，计提减值{number}亿',impact:[-0.18,-0.08],duration:[5,10],volumeMultiplier:3,chainChance:0.5,chainEvents:['corporate_scandal','corporate_executive'],suspensionDays:1},
  {type:'corporate',subtype:'financial',title:'{company}公布高分红预案，股息率达{number}%',impact:[0.03,0.07],duration:[3,5],volumeMultiplier:1.5,chainChance:0.1,chainEvents:[],suspensionDays:0},
  {type:'corporate',subtype:'financial',title:'{company}毛利率连续下滑，盈利能力引质疑',impact:[-0.06,-0.02],duration:[3,7],volumeMultiplier:1.5,chainChance:0.2,chainEvents:['corporate_executive'],suspensionDays:0},
  {type:'corporate',subtype:'financial',title:'{company}营收增速放缓但利润率提升',impact:[0.01,0.04],duration:[2,5],volumeMultiplier:1.3,chainChance:0.1,chainEvents:[],suspensionDays:0},
  {type:'corporate',subtype:'financial',title:'{company}应收账款激增，坏账风险上升',impact:[-0.05,-0.02],duration:[3,5],volumeMultiplier:1.5,chainChance:0.2,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'financial',title:'{company}获得大额银行授信{number}亿元',impact:[0.02,0.05],duration:[2,4],volumeMultiplier:1.3,chainChance:0.1,chainEvents:[],suspensionDays:0},
  {type:'corporate',subtype:'financial',title:'{company}发布业绩预告，全年预增{number}%-{number}%',impact:[0.04,0.10],duration:[3,7],volumeMultiplier:2,chainChance:0.1,chainEvents:[],suspensionDays:0},
  {type:'corporate',subtype:'financial',title:'{company}业绩快报大幅低于预期，引发恐慌抛售',impact:[-0.12,-0.06],duration:[3,7],volumeMultiplier:3,chainChance:0.3,chainEvents:['corporate_executive'],suspensionDays:0},
  {type:'corporate',subtype:'financial',title:'{company}完成定增，募资{number}亿元',impact:[-0.03,0.03],duration:[2,4],volumeMultiplier:1.8,chainChance:0.1,chainEvents:['corporate_strategy'],suspensionDays:0},
  {type:'corporate',subtype:'financial',title:'{company}发布可转债发行预案',impact:[-0.04,0.01],duration:[2,4],volumeMultiplier:1.5,chainChance:0.1,chainEvents:[],suspensionDays:0},
  {type:'corporate',subtype:'financial',title:'{company}控股股东大比例质押股权',impact:[-0.06,-0.02],duration:[3,5],volumeMultiplier:2,chainChance:0.2,chainEvents:['corporate_emergency'],suspensionDays:0},
  {type:'corporate',subtype:'financial',title:'{company}扭亏为盈，实现净利润{number}亿元',impact:[0.06,0.12],duration:[3,7],volumeMultiplier:2.5,chainChance:0.2,chainEvents:['corporate_strategy'],suspensionDays:0},
  {type:'corporate',subtype:'financial',title:'{company}营收首次突破{number}亿元大关',impact:[0.04,0.08],duration:[3,5],volumeMultiplier:1.8,chainChance:0.1,chainEvents:[],suspensionDays:0},
  {type:'corporate',subtype:'financial',title:'{company}债务违约，信用评级遭下调',impact:[-0.15,-0.08],duration:[7,15],volumeMultiplier:3,chainChance:0.5,chainEvents:['corporate_emergency','corporate_executive'],suspensionDays:2},
  {type:'corporate',subtype:'financial',title:'{company}发布员工持股计划，锁定期{number}年',impact:[0.02,0.05],duration:[2,4],volumeMultiplier:1.3,chainChance:0.1,chainEvents:[],suspensionDays:0},

  // --- 丑闻/负面 (scandal) 约25条 ---
  {type:'corporate',subtype:'scandal',title:'{company}财务造假被曝光，虚增营收{number}亿',impact:[-0.20,-0.10],duration:[10,20],volumeMultiplier:4,chainChance:0.6,chainEvents:['corporate_executive','market_regulation'],suspensionDays:3},
  {type:'corporate',subtype:'scandal',title:'{company}产品存在安全隐患，大规模召回',impact:[-0.10,-0.05],duration:[5,10],volumeMultiplier:2.5,chainChance:0.3,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'scandal',title:'{company}涉嫌垄断被{authority}立案调查',impact:[-0.08,-0.03],duration:[5,10],volumeMultiplier:2,chainChance:0.4,chainEvents:['industry_regulation'],suspensionDays:0},
  {type:'corporate',subtype:'scandal',title:'{company}环保违规被责令停产整改',impact:[-0.08,-0.04],duration:[5,10],volumeMultiplier:2,chainChance:0.3,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'scandal',title:'{company}发生大规模数据泄露事件',impact:[-0.06,-0.02],duration:[3,7],volumeMultiplier:2,chainChance:0.3,chainEvents:['corporate_financial','industry_regulation'],suspensionDays:0},
  {type:'corporate',subtype:'scandal',title:'{company}产品检出有害物质，食品安全问题曝光',impact:[-0.12,-0.06],duration:[7,15],volumeMultiplier:3,chainChance:0.5,chainEvents:['corporate_financial','industry_regulation'],suspensionDays:1},
  {type:'corporate',subtype:'scandal',title:'{company}虚假宣传被{authority}罚款{number}万元',impact:[-0.05,-0.02],duration:[2,5],volumeMultiplier:1.8,chainChance:0.2,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'scandal',title:'{company}被曝偷税漏税，税务部门介入调查',impact:[-0.10,-0.05],duration:[5,10],volumeMultiplier:2.5,chainChance:0.4,chainEvents:['corporate_executive'],suspensionDays:0},
  {type:'corporate',subtype:'scandal',title:'{company}高管涉嫌商业贿赂被刑拘',impact:[-0.12,-0.06],duration:[7,15],volumeMultiplier:3,chainChance:0.5,chainEvents:['corporate_executive','corporate_financial'],suspensionDays:1},
  {type:'corporate',subtype:'scandal',title:'{company}大规模劳动纠纷，员工集体维权',impact:[-0.05,-0.02],duration:[3,5],volumeMultiplier:1.5,chainChance:0.2,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'scandal',title:'{company}被指控核心技术抄袭，遭起诉索赔{number}亿',impact:[-0.08,-0.03],duration:[5,10],volumeMultiplier:2,chainChance:0.3,chainEvents:['corporate_emergency'],suspensionDays:0},
  {type:'corporate',subtype:'scandal',title:'{company}产品质量问题被央视曝光',impact:[-0.10,-0.05],duration:[5,10],volumeMultiplier:2.5,chainChance:0.3,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'scandal',title:'{company}供应商爆出使用劣质原料',impact:[-0.06,-0.02],duration:[3,7],volumeMultiplier:2,chainChance:0.2,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'scandal',title:'{company}前员工举报财务造假，监管介入',impact:[-0.15,-0.08],duration:[7,15],volumeMultiplier:3,chainChance:0.5,chainEvents:['corporate_executive','market_regulation'],suspensionDays:2},
  {type:'corporate',subtype:'scandal',title:'{company}广告涉嫌违规被立案查处',impact:[-0.04,-0.01],duration:[2,4],volumeMultiplier:1.5,chainChance:0.2,chainEvents:[],suspensionDays:0},
  {type:'corporate',subtype:'scandal',title:'{company}被曝行贿官员获取项目',impact:[-0.10,-0.05],duration:[5,10],volumeMultiplier:2.5,chainChance:0.4,chainEvents:['corporate_executive'],suspensionDays:0},
  {type:'corporate',subtype:'scandal',title:'{company}高管性丑闻曝光，公司形象受损',impact:[-0.04,-0.01],duration:[2,4],volumeMultiplier:1.5,chainChance:0.2,chainEvents:['corporate_executive'],suspensionDays:0},
  {type:'corporate',subtype:'scandal',title:'{company}产品被检出虚假功效宣传',impact:[-0.06,-0.02],duration:[3,5],volumeMultiplier:1.8,chainChance:0.2,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'scandal',title:'{company}关联交易被质疑利益输送',impact:[-0.08,-0.03],duration:[5,10],volumeMultiplier:2,chainChance:0.3,chainEvents:['corporate_executive'],suspensionDays:0},
  {type:'corporate',subtype:'scandal',title:'{company}涉嫌操纵股价被证监会调查',impact:[-0.12,-0.06],duration:[7,15],volumeMultiplier:3,chainChance:0.5,chainEvents:['market_regulation'],suspensionDays:2},
  {type:'corporate',subtype:'scandal',title:'{company}泄露用户隐私遭监管部门约谈',impact:[-0.05,-0.02],duration:[2,5],volumeMultiplier:1.5,chainChance:0.2,chainEvents:['industry_regulation'],suspensionDays:0},
  {type:'corporate',subtype:'scandal',title:'{company}被曝哄抬物价，遭反垄断处罚',impact:[-0.06,-0.02],duration:[3,5],volumeMultiplier:1.8,chainChance:0.2,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'scandal',title:'{company}发生重大安全事故，造成人员伤亡',impact:[-0.15,-0.08],duration:[7,15],volumeMultiplier:3.5,chainChance:0.5,chainEvents:['corporate_financial','industry_regulation'],suspensionDays:2},
  {type:'corporate',subtype:'scandal',title:'{company}审计机构出具非标意见',impact:[-0.08,-0.03],duration:[5,10],volumeMultiplier:2,chainChance:0.3,chainEvents:['corporate_executive'],suspensionDays:0},
  {type:'corporate',subtype:'scandal',title:'{company}被举报数据造假，引发监管关注',impact:[-0.10,-0.05],duration:[5,10],volumeMultiplier:2.5,chainChance:0.4,chainEvents:['market_regulation'],suspensionDays:0},

  // --- 战略事件 (strategy) 约25条 ---
  {type:'corporate',subtype:'strategy',title:'{company}宣布重大并购，拟收购{industry}领域公司',impact:[-0.05,0.10],duration:[5,15],volumeMultiplier:2.5,chainChance:0.3,chainEvents:['corporate_financial'],suspensionDays:1},
  {type:'corporate',subtype:'strategy',title:'{company}被曝正在洽谈被收购事宜',impact:[0.08,0.20],duration:[5,10],volumeMultiplier:3,chainChance:0.3,chainEvents:['corporate_executive'],suspensionDays:1},
  {type:'corporate',subtype:'strategy',title:'{company}宣布拆分旗下业务独立上市',impact:[0.05,0.15],duration:[5,10],volumeMultiplier:2,chainChance:0.2,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'strategy',title:'{company}正式进军{industry}市场',impact:[0.03,0.08],duration:[3,7],volumeMultiplier:1.8,chainChance:0.2,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'strategy',title:'{company}与行业龙头达成战略合作',impact:[0.04,0.10],duration:[3,7],volumeMultiplier:2,chainChance:0.2,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'strategy',title:'{company}宣布关停亏损业务线，聚焦主业',impact:[0.02,0.06],duration:[3,7],volumeMultiplier:1.5,chainChance:0.1,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'strategy',title:'{company}加速海外扩张，计划投资{number}亿美元',impact:[-0.03,0.06],duration:[3,7],volumeMultiplier:1.8,chainChance:0.2,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'strategy',title:'{company}与{industry}巨头签署深度合作协议',impact:[0.05,0.12],duration:[5,10],volumeMultiplier:2,chainChance:0.2,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'strategy',title:'{company}获得重大核心专利授权',impact:[0.03,0.08],duration:[3,7],volumeMultiplier:1.5,chainChance:0.1,chainEvents:[],suspensionDays:0},
  {type:'corporate',subtype:'strategy',title:'{company}重磅新品发布，颠覆行业格局',impact:[0.05,0.15],duration:[5,10],volumeMultiplier:2.5,chainChance:0.2,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'strategy',title:'{company}宣布全面转型{industry}方向',impact:[-0.05,0.10],duration:[5,15],volumeMultiplier:2.5,chainChance:0.3,chainEvents:['corporate_financial','corporate_executive'],suspensionDays:0},
  {type:'corporate',subtype:'strategy',title:'{company}拟增发股份募资{number}亿元',impact:[-0.06,0.02],duration:[3,7],volumeMultiplier:2,chainChance:0.2,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'strategy',title:'{company}启动重大资产重组',impact:[0.05,0.15],duration:[7,15],volumeMultiplier:2.5,chainChance:0.3,chainEvents:['corporate_financial'],suspensionDays:2},
  {type:'corporate',subtype:'strategy',title:'{company}出售非核心资产，回笼资金{number}亿',impact:[0.02,0.06],duration:[3,5],volumeMultiplier:1.5,chainChance:0.1,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'strategy',title:'{company}宣布私有化方案',impact:[0.10,0.25],duration:[5,10],volumeMultiplier:3,chainChance:0.2,chainEvents:['corporate_executive'],suspensionDays:2},
  {type:'corporate',subtype:'strategy',title:'{company}发布AI战略规划，全面拥抱人工智能',impact:[0.03,0.10],duration:[3,7],volumeMultiplier:2,chainChance:0.1,chainEvents:[],suspensionDays:0},
  {type:'corporate',subtype:'strategy',title:'{company}宣布与政府签署重大合作框架协议',impact:[0.03,0.08],duration:[3,7],volumeMultiplier:1.8,chainChance:0.1,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'strategy',title:'{company}进入新赛道，跨界布局{industry}',impact:[-0.03,0.06],duration:[3,7],volumeMultiplier:1.8,chainChance:0.2,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'strategy',title:'{company}宣布全球化战略升级',impact:[0.02,0.06],duration:[3,5],volumeMultiplier:1.5,chainChance:0.1,chainEvents:[],suspensionDays:0},
  {type:'corporate',subtype:'strategy',title:'{company}剥离不良资产，优化业务结构',impact:[0.03,0.08],duration:[3,7],volumeMultiplier:1.5,chainChance:0.1,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'strategy',title:'{company}发布品牌升级战略',impact:[0.01,0.04],duration:[2,4],volumeMultiplier:1.2,chainChance:0.1,chainEvents:[],suspensionDays:0},
  {type:'corporate',subtype:'strategy',title:'{company}宣布大规模产能扩张计划',impact:[-0.02,0.06],duration:[3,7],volumeMultiplier:1.5,chainChance:0.1,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'strategy',title:'{company}引入国资战略股东',impact:[0.05,0.12],duration:[5,10],volumeMultiplier:2,chainChance:0.2,chainEvents:['corporate_executive'],suspensionDays:0},
  {type:'corporate',subtype:'strategy',title:'{company}实施股份回购并注销',impact:[0.03,0.08],duration:[3,7],volumeMultiplier:1.5,chainChance:0.1,chainEvents:[],suspensionDays:0},
  {type:'corporate',subtype:'strategy',title:'{company}宣布业务重组，一分为二',impact:[0.03,0.10],duration:[5,10],volumeMultiplier:2,chainChance:0.2,chainEvents:['corporate_executive','corporate_financial'],suspensionDays:1},

  // --- 突发事件 (emergency) 约25条 ---
  {type:'corporate',subtype:'emergency',title:'{company}工厂发生火灾，损失惨重',impact:[-0.10,-0.05],duration:[5,10],volumeMultiplier:2.5,chainChance:0.3,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'emergency',title:'{company}核心专利被判无效，技术护城河崩塌',impact:[-0.12,-0.06],duration:[5,15],volumeMultiplier:3,chainChance:0.3,chainEvents:['corporate_financial','corporate_strategy'],suspensionDays:0},
  {type:'corporate',subtype:'emergency',title:'{company}赢得关键专利诉讼，获赔{number}亿',impact:[0.05,0.10],duration:[3,7],volumeMultiplier:2,chainChance:0.1,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'emergency',title:'{company}败诉，需赔偿{number}亿元',impact:[-0.10,-0.05],duration:[5,10],volumeMultiplier:2.5,chainChance:0.3,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'emergency',title:'{company}被列入制裁清单',impact:[-0.15,-0.08],duration:[10,20],volumeMultiplier:3.5,chainChance:0.5,chainEvents:['corporate_financial','corporate_strategy'],suspensionDays:2},
  {type:'corporate',subtype:'emergency',title:'{company}获得政府大额补贴{number}亿元',impact:[0.05,0.10],duration:[3,5],volumeMultiplier:2,chainChance:0.1,chainEvents:[],suspensionDays:0},
  {type:'corporate',subtype:'emergency',title:'{company}遭遇自然灾害，产能严重受损',impact:[-0.10,-0.05],duration:[5,10],volumeMultiplier:2.5,chainChance:0.3,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'emergency',title:'{company}核心原材料断供，生产面临停滞',impact:[-0.08,-0.03],duration:[5,10],volumeMultiplier:2,chainChance:0.3,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'emergency',title:'{company}最大客户流失，订单锐减{number}%',impact:[-0.10,-0.05],duration:[5,15],volumeMultiplier:2.5,chainChance:0.3,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'emergency',title:'{company}意外获得{number}亿元超大订单',impact:[0.08,0.15],duration:[5,10],volumeMultiplier:2.5,chainChance:0.2,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'emergency',title:'{company}遭遇网络安全攻击，系统瘫痪',impact:[-0.06,-0.02],duration:[3,7],volumeMultiplier:2,chainChance:0.3,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'emergency',title:'{company}产品被发现重大安全漏洞',impact:[-0.06,-0.02],duration:[3,7],volumeMultiplier:2,chainChance:0.2,chainEvents:['corporate_scandal'],suspensionDays:0},
  {type:'corporate',subtype:'emergency',title:'{company}关键合作方突然终止合作',impact:[-0.08,-0.03],duration:[3,7],volumeMultiplier:2,chainChance:0.3,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'emergency',title:'{company}被移出制裁清单，限制解除',impact:[0.08,0.15],duration:[5,10],volumeMultiplier:2.5,chainChance:0.2,chainEvents:['corporate_strategy'],suspensionDays:0},
  {type:'corporate',subtype:'emergency',title:'{company}获得FDA批准，新药上市在即',impact:[0.08,0.18],duration:[5,15],volumeMultiplier:3,chainChance:0.2,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'emergency',title:'{company}新药临床试验失败',impact:[-0.15,-0.08],duration:[5,15],volumeMultiplier:3,chainChance:0.3,chainEvents:['corporate_financial'],suspensionDays:1},
  {type:'corporate',subtype:'emergency',title:'{company}突发大规模罢工事件',impact:[-0.06,-0.02],duration:[3,7],volumeMultiplier:2,chainChance:0.2,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'emergency',title:'{company}遭遇黑客攻击，核心数据泄露',impact:[-0.08,-0.03],duration:[3,7],volumeMultiplier:2,chainChance:0.3,chainEvents:['corporate_scandal','industry_regulation'],suspensionDays:0},
  {type:'corporate',subtype:'emergency',title:'{company}核心设备突发故障，产线停产检修',impact:[-0.05,-0.02],duration:[3,5],volumeMultiplier:1.5,chainChance:0.2,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'emergency',title:'{company}被纳入国家级重大项目，获重点扶持',impact:[0.06,0.12],duration:[5,10],volumeMultiplier:2,chainChance:0.2,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'emergency',title:'{company}产品出口被海关扣押',impact:[-0.06,-0.02],duration:[3,7],volumeMultiplier:1.8,chainChance:0.2,chainEvents:['corporate_financial'],suspensionDays:0},
  {type:'corporate',subtype:'emergency',title:'{company}突发环境污染事件，面临巨额罚款',impact:[-0.10,-0.05],duration:[5,10],volumeMultiplier:2.5,chainChance:0.4,chainEvents:['corporate_financial','industry_regulation'],suspensionDays:0},
  {type:'corporate',subtype:'emergency',title:'{company}获得国家级科技大奖',impact:[0.03,0.08],duration:[3,5],volumeMultiplier:1.5,chainChance:0.1,chainEvents:[],suspensionDays:0},
  {type:'corporate',subtype:'emergency',title:'{company}核心供应商被收购，供应链面临重构',impact:[-0.05,-0.02],duration:[3,7],volumeMultiplier:1.5,chainChance:0.2,chainEvents:['corporate_strategy'],suspensionDays:0},
  {type:'corporate',subtype:'emergency',title:'{company}中标政府大额采购项目',impact:[0.05,0.10],duration:[3,7],volumeMultiplier:2,chainChance:0.1,chainEvents:['corporate_financial'],suspensionDays:0},

  // ==================== 行业事件 (industry) ====================
  // --- 金融 ---
  {type:'industry',subtype:'finance',title:'央行宣布降准0.5个百分点，释放流动性{number}亿',impact:[0.02,0.05],duration:[3,7],volumeMultiplier:1.5,chainChance:0.2,chainEvents:['market_monetary'],sectors:['金融','地产'],suspensionDays:0},
  {type:'industry',subtype:'finance',title:'央行意外降息{number}个基点',impact:[0.02,0.06],duration:[3,7],volumeMultiplier:1.5,chainChance:0.2,chainEvents:['market_monetary'],sectors:['金融','地产'],suspensionDays:0},
  {type:'industry',subtype:'finance',title:'LPR利率下调，银行净息差承压',impact:[-0.03,-0.01],duration:[3,5],volumeMultiplier:1.3,chainChance:0.1,chainEvents:[],sectors:['金融'],suspensionDays:0},
  {type:'industry',subtype:'finance',title:'银保监会发布银行资本新规',impact:[-0.02,0.02],duration:[2,5],volumeMultiplier:1.2,chainChance:0.1,chainEvents:[],sectors:['金融'],suspensionDays:0},

  // --- 新能源 ---
  {type:'industry',subtype:'energy',title:'新能源汽车购置税减免政策延续至{number}年',impact:[0.03,0.08],duration:[5,10],volumeMultiplier:1.8,chainChance:0.2,chainEvents:['industry_policy'],sectors:['新能源','汽车'],suspensionDays:0},
  {type:'industry',subtype:'energy',title:'光伏行业产能过剩预警，价格战加剧',impact:[-0.05,-0.02],duration:[5,10],volumeMultiplier:1.5,chainChance:0.2,chainEvents:['corporate_financial'],sectors:['新能源'],suspensionDays:0},
  {type:'industry',subtype:'energy',title:'新型储能技术获重大突破，成本下降{number}%',impact:[0.03,0.08],duration:[5,10],volumeMultiplier:1.8,chainChance:0.2,chainEvents:[],sectors:['新能源'],suspensionDays:0},
  {type:'industry',subtype:'energy',title:'锂电池原材料价格暴涨{number}%',impact:[-0.05,-0.02],duration:[5,10],volumeMultiplier:1.5,chainChance:0.2,chainEvents:['corporate_financial'],sectors:['新能源'],suspensionDays:0},

  // --- 医药 ---
  {type:'industry',subtype:'pharma',title:'国家集采范围进一步扩大，{number}个品种纳入',impact:[-0.06,-0.02],duration:[5,15],volumeMultiplier:2,chainChance:0.3,chainEvents:['corporate_financial'],sectors:['医药'],suspensionDays:0},
  {type:'industry',subtype:'pharma',title:'医保谈判结果出炉，平均降价{number}%',impact:[-0.05,-0.02],duration:[5,10],volumeMultiplier:2,chainChance:0.2,chainEvents:['corporate_financial'],sectors:['医药'],suspensionDays:0},
  {type:'industry',subtype:'pharma',title:'创新药审批加速，多个重磅新药获批',impact:[0.03,0.08],duration:[5,10],volumeMultiplier:1.8,chainChance:0.2,chainEvents:[],sectors:['医药'],suspensionDays:0},
  {type:'industry',subtype:'pharma',title:'医疗反腐风暴持续，行业合规成本上升',impact:[-0.04,-0.01],duration:[5,10],volumeMultiplier:1.5,chainChance:0.2,chainEvents:['corporate_scandal'],sectors:['医药'],suspensionDays:0},

  // --- 科技/芯片 ---
  {type:'industry',subtype:'tech',title:'芯片出口管制再度升级，国产替代加速',impact:[-0.03,0.05],duration:[5,15],volumeMultiplier:2,chainChance:0.3,chainEvents:['industry_policy'],sectors:['科技','芯片'],suspensionDays:0},
  {type:'industry',subtype:'tech',title:'AI大模型技术获突破性进展',impact:[0.03,0.08],duration:[5,10],volumeMultiplier:2,chainChance:0.2,chainEvents:[],sectors:['科技','互联网'],suspensionDays:0},
  {type:'industry',subtype:'tech',title:'半导体扶持基金二期成立，规模{number}亿',impact:[0.03,0.08],duration:[5,10],volumeMultiplier:1.8,chainChance:0.2,chainEvents:['industry_policy'],sectors:['科技','芯片'],suspensionDays:0},
  {type:'industry',subtype:'tech',title:'科技巨头反垄断罚款落地，罚款{number}亿',impact:[-0.03,-0.01],duration:[3,7],volumeMultiplier:1.5,chainChance:0.2,chainEvents:['market_regulation'],sectors:['科技','互联网'],suspensionDays:0},
  {type:'industry',subtype:'tech',title:'国产芯片制程突破{number}nm，追赶国际先进',impact:[0.04,0.10],duration:[5,10],volumeMultiplier:2,chainChance:0.2,chainEvents:[],sectors:['芯片'],suspensionDays:0},

  // --- 地产 ---
  {type:'industry',subtype:'realestate',title:'房地产调控政策松绑，多地取消限购',impact:[0.03,0.08],duration:[5,10],volumeMultiplier:2,chainChance:0.2,chainEvents:['industry_policy'],sectors:['地产'],suspensionDays:0},
  {type:'industry',subtype:'realestate',title:'房贷利率降至历史新低',impact:[0.02,0.06],duration:[3,7],volumeMultiplier:1.5,chainChance:0.2,chainEvents:[],sectors:['地产','金融'],suspensionDays:0},
  {type:'industry',subtype:'realestate',title:'房地产税试点扩大，市场承压',impact:[-0.05,-0.02],duration:[5,10],volumeMultiplier:1.8,chainChance:0.2,chainEvents:['industry_policy'],sectors:['地产'],suspensionDays:0},
  {type:'industry',subtype:'realestate',title:'头部房企暴雷，行业信用危机蔓延',impact:[-0.08,-0.03],duration:[7,15],volumeMultiplier:2.5,chainChance:0.4,chainEvents:['corporate_financial','market_sentiment'],sectors:['地产','金融'],suspensionDays:0},

  // --- 消费 ---
  {type:'industry',subtype:'consumer',title:'消费刺激政策出台，发放{number}亿消费券',impact:[0.02,0.06],duration:[3,7],volumeMultiplier:1.5,chainChance:0.2,chainEvents:[],sectors:['消费'],suspensionDays:0},
  {type:'industry',subtype:'consumer',title:'白酒消费税传闻再起，市场恐慌',impact:[-0.05,-0.02],duration:[3,7],volumeMultiplier:1.8,chainChance:0.2,chainEvents:[],sectors:['白酒'],suspensionDays:0},
  {type:'industry',subtype:'consumer',title:'猪肉价格暴涨{number}%，CPI承压',impact:[-0.02,0.03],duration:[5,10],volumeMultiplier:1.3,chainChance:0.1,chainEvents:['market_macro'],sectors:['消费'],suspensionDays:0},
  {type:'industry',subtype:'consumer',title:'进口食品关税下调，消费股受益',impact:[0.02,0.05],duration:[3,5],volumeMultiplier:1.3,chainChance:0.1,chainEvents:[],sectors:['消费'],suspensionDays:0},

  // --- 军工 ---
  {type:'industry',subtype:'military',title:'军工大额订单公告，总额超{number}亿',impact:[0.03,0.08],duration:[5,10],volumeMultiplier:2,chainChance:0.2,chainEvents:[],sectors:['军工'],suspensionDays:0},
  {type:'industry',subtype:'military',title:'国防预算增长{number}%，超市场预期',impact:[0.03,0.06],duration:[5,10],volumeMultiplier:1.5,chainChance:0.1,chainEvents:[],sectors:['军工'],suspensionDays:0},
  {type:'industry',subtype:'military',title:'军工科研院所改制加速，资产注入预期升温',impact:[0.03,0.08],duration:[5,10],volumeMultiplier:1.8,chainChance:0.2,chainEvents:['corporate_strategy'],sectors:['军工'],suspensionDays:0},

  // --- 互联网 ---
  {type:'industry',subtype:'internet',title:'网游版号恢复发放，{number}款游戏获批',impact:[0.03,0.08],duration:[3,7],volumeMultiplier:1.8,chainChance:0.2,chainEvents:[],sectors:['互联网'],suspensionDays:0},
  {type:'industry',subtype:'internet',title:'网游版号审批暂停，行业监管趋严',impact:[-0.05,-0.02],duration:[5,10],volumeMultiplier:1.8,chainChance:0.2,chainEvents:['industry_regulation'],sectors:['互联网'],suspensionDays:0},
  {type:'industry',subtype:'internet',title:'数据安全法实施细则出台',impact:[-0.03,0.02],duration:[3,7],volumeMultiplier:1.3,chainChance:0.1,chainEvents:[],sectors:['互联网','科技'],suspensionDays:0},
  {type:'industry',subtype:'internet',title:'平台经济监管政策边际放松',impact:[0.03,0.06],duration:[5,10],volumeMultiplier:1.5,chainChance:0.2,chainEvents:[],sectors:['互联网'],suspensionDays:0},

  // --- 汽车 ---
  {type:'industry',subtype:'auto',title:'新能源车补贴退坡，车企成本压力加大',impact:[-0.04,-0.01],duration:[5,10],volumeMultiplier:1.5,chainChance:0.2,chainEvents:['corporate_financial'],sectors:['汽车','新能源'],suspensionDays:0},
  {type:'industry',subtype:'auto',title:'智能驾驶政策开放，试点城市扩大',impact:[0.03,0.08],duration:[5,10],volumeMultiplier:1.8,chainChance:0.2,chainEvents:[],sectors:['汽车','科技'],suspensionDays:0},
  {type:'industry',subtype:'auto',title:'汽车出口量跃居全球第一',impact:[0.02,0.05],duration:[3,7],volumeMultiplier:1.5,chainChance:0.1,chainEvents:[],sectors:['汽车'],suspensionDays:0},

  // --- 通信 ---
  {type:'industry',subtype:'telecom',title:'5G建设投资加码，运营商资本开支超{number}亿',impact:[0.02,0.06],duration:[5,10],volumeMultiplier:1.5,chainChance:0.2,chainEvents:[],sectors:['通信','科技'],suspensionDays:0},
  {type:'industry',subtype:'telecom',title:'6G技术研发启动，国际标准争夺激烈',impact:[0.02,0.05],duration:[3,7],volumeMultiplier:1.3,chainChance:0.1,chainEvents:[],sectors:['通信'],suspensionDays:0},

  // --- 资源 ---
  {type:'industry',subtype:'resource',title:'钢铁去产能政策加码，供给端收缩',impact:[0.02,0.06],duration:[5,10],volumeMultiplier:1.5,chainChance:0.2,chainEvents:['industry_policy'],sectors:['资源'],suspensionDays:0},
  {type:'industry',subtype:'resource',title:'国际大宗商品价格暴涨{number}%',impact:[0.02,0.06],duration:[5,10],volumeMultiplier:1.5,chainChance:0.2,chainEvents:['market_commodity'],sectors:['资源'],suspensionDays:0},
  {type:'industry',subtype:'resource',title:'矿产资源出口限制政策出台',impact:[0.02,0.05],duration:[3,7],volumeMultiplier:1.3,chainChance:0.1,chainEvents:[],sectors:['资源'],suspensionDays:0},
  {type:'industry',subtype:'resource',title:'环保政策趋严，高污染企业限产',impact:[-0.03,0.03],duration:[5,10],volumeMultiplier:1.3,chainChance:0.2,chainEvents:['industry_policy'],sectors:['资源'],suspensionDays:0},

  // --- 教育 ---
  {type:'industry',subtype:'education',title:'教育双减政策深化，学科培训全面收紧',impact:[-0.06,-0.02],duration:[7,15],volumeMultiplier:2,chainChance:0.3,chainEvents:['industry_regulation'],sectors:['教育'],suspensionDays:0},
  {type:'industry',subtype:'education',title:'职业教育获政策大力支持',impact:[0.03,0.06],duration:[5,10],volumeMultiplier:1.5,chainChance:0.1,chainEvents:[],sectors:['教育'],suspensionDays:0},

  // --- 数字经济 ---
  {type:'industry',subtype:'digital',title:'数字经济发展规划发布，{number}万亿市场开启',impact:[0.03,0.08],duration:[5,10],volumeMultiplier:1.8,chainChance:0.2,chainEvents:['industry_policy'],sectors:['科技','互联网','通信'],suspensionDays:0},
  {type:'industry',subtype:'digital',title:'人工智能监管政策正式实施',impact:[-0.03,0.03],duration:[3,7],volumeMultiplier:1.3,chainChance:0.1,chainEvents:[],sectors:['科技','互联网'],suspensionDays:0},
  {type:'industry',subtype:'digital',title:'算力基础设施建设纳入新基建',impact:[0.03,0.06],duration:[5,10],volumeMultiplier:1.5,chainChance:0.1,chainEvents:[],sectors:['科技','通信'],suspensionDays:0},

  // --- 贸易 ---
  {type:'industry',subtype:'trade',title:'进口关税大幅上调，相关行业承压',impact:[-0.05,-0.02],duration:[5,10],volumeMultiplier:1.8,chainChance:0.3,chainEvents:['market_trade'],sectors:['消费','汽车','科技'],suspensionDays:0},
  {type:'industry',subtype:'trade',title:'自贸协定签署，关税壁垒降低',impact:[0.02,0.05],duration:[3,7],volumeMultiplier:1.3,chainChance:0.1,chainEvents:[],sectors:['消费','汽车'],suspensionDays:0},
  {type:'industry',subtype:'trade',title:'行业协会发布乐观数据，行业景气度回升',impact:[0.02,0.05],duration:[3,7],volumeMultiplier:1.3,chainChance:0.1,chainEvents:[],sectors:['消费','科技'],suspensionDays:0},

  // ==================== 市场事件 (market) ====================
  {type:'market',subtype:'macro',title:'GDP增速{number}%超预期，经济复苏信号明确',impact:[0.02,0.04],duration:[3,7],volumeMultiplier:1.3,chainChance:0.2,chainEvents:['market_sentiment'],sectors:[],suspensionDays:0},
  {type:'market',subtype:'macro',title:'GDP增速{number}%不及预期，经济下行压力加大',impact:[-0.04,-0.02],duration:[3,7],volumeMultiplier:1.5,chainChance:0.2,chainEvents:['market_sentiment'],sectors:[],suspensionDays:0},
  {type:'market',subtype:'fed',title:'美联储宣布降息{number}个基点',impact:[0.02,0.05],duration:[3,7],volumeMultiplier:1.5,chainChance:0.2,chainEvents:['market_monetary'],sectors:[],suspensionDays:0},
  {type:'market',subtype:'fed',title:'美联储意外加息{number}个基点，全球市场震荡',impact:[-0.05,-0.02],duration:[3,7],volumeMultiplier:2,chainChance:0.3,chainEvents:['market_sentiment'],sectors:[],suspensionDays:0},
  {type:'market',subtype:'trade',title:'中美贸易谈判取得积极进展',impact:[0.02,0.04],duration:[3,7],volumeMultiplier:1.5,chainChance:0.2,chainEvents:[],sectors:[],suspensionDays:0},
  {type:'market',subtype:'trade',title:'中美贸易摩擦再度升级，加征关税',impact:[-0.05,-0.02],duration:[5,10],volumeMultiplier:2,chainChance:0.3,chainEvents:['industry_trade'],sectors:[],suspensionDays:0},
  {type:'market',subtype:'blackswan',title:'突发公共卫生事件引发恐慌',impact:[-0.08,-0.03],duration:[7,15],volumeMultiplier:3,chainChance:0.5,chainEvents:['market_sentiment'],sectors:[],suspensionDays:0},
  {type:'market',subtype:'blackswan',title:'地缘政治冲突升级，避险情绪升温',impact:[-0.05,-0.02],duration:[5,10],volumeMultiplier:2,chainChance:0.3,chainEvents:['market_sentiment'],sectors:[],suspensionDays:0},
  {type:'market',subtype:'macro',title:'CPI同比上涨{number}%超预期，通胀担忧加剧',impact:[-0.03,-0.01],duration:[3,5],volumeMultiplier:1.3,chainChance:0.2,chainEvents:['market_monetary'],sectors:[],suspensionDays:0},
  {type:'market',subtype:'macro',title:'PPI同比{number}%大幅超预期，工业复苏',impact:[0.01,0.03],duration:[3,5],volumeMultiplier:1.3,chainChance:0.1,chainEvents:[],sectors:[],suspensionDays:0},
  {type:'market',subtype:'monetary',title:'央行开展{number}亿逆回购操作，释放流动性',impact:[0.01,0.03],duration:[1,3],volumeMultiplier:1.2,chainChance:0.1,chainEvents:[],sectors:[],suspensionDays:0},
  {type:'market',subtype:'regulation',title:'证监会发布新规，加强市场监管',impact:[-0.03,0.01],duration:[3,7],volumeMultiplier:1.3,chainChance:0.2,chainEvents:['market_sentiment'],sectors:[],suspensionDays:0},
  {type:'market',subtype:'flow',title:'北向资金单日净买入超{number}亿元',impact:[0.01,0.03],duration:[1,3],volumeMultiplier:1.3,chainChance:0.1,chainEvents:[],sectors:[],suspensionDays:0},
  {type:'market',subtype:'flow',title:'外资大幅流出，单日净卖出{number}亿元',impact:[-0.03,-0.01],duration:[1,3],volumeMultiplier:1.5,chainChance:0.2,chainEvents:['market_sentiment'],sectors:[],suspensionDays:0},
  {type:'market',subtype:'regulation',title:'融资融券政策调整，保证金比例下调',impact:[0.01,0.03],duration:[3,5],volumeMultiplier:1.3,chainChance:0.1,chainEvents:[],sectors:[],suspensionDays:0},
  {type:'market',subtype:'regulation',title:'IPO发行节奏放缓，市场流动性改善',impact:[0.01,0.03],duration:[3,7],volumeMultiplier:1.2,chainChance:0.1,chainEvents:[],sectors:[],suspensionDays:0},
  {type:'market',subtype:'regulation',title:'IPO发行加速，市场担忧扩容压力',impact:[-0.03,-0.01],duration:[3,5],volumeMultiplier:1.3,chainChance:0.1,chainEvents:[],sectors:[],suspensionDays:0},
  {type:'market',subtype:'regulation',title:'注册制改革全面推进，市场化定价提速',impact:[-0.02,0.02],duration:[5,10],volumeMultiplier:1.3,chainChance:0.1,chainEvents:[],sectors:[],suspensionDays:0},
  {type:'market',subtype:'currency',title:'人民币大幅升值，外资加速流入',impact:[0.02,0.04],duration:[3,7],volumeMultiplier:1.5,chainChance:0.2,chainEvents:['market_flow'],sectors:[],suspensionDays:0},
  {type:'market',subtype:'currency',title:'人民币大幅贬值，资本外流担忧',impact:[-0.04,-0.02],duration:[3,7],volumeMultiplier:1.8,chainChance:0.2,chainEvents:['market_sentiment'],sectors:[],suspensionDays:0},
  {type:'market',subtype:'global',title:'全球股市暴跌，恐慌情绪蔓延',impact:[-0.05,-0.02],duration:[3,7],volumeMultiplier:2.5,chainChance:0.4,chainEvents:['market_sentiment'],sectors:[],suspensionDays:0},
  {type:'market',subtype:'commodity',title:'国际油价暴涨{number}%，成本端承压',impact:[-0.03,-0.01],duration:[3,7],volumeMultiplier:1.5,chainChance:0.2,chainEvents:['industry_resource'],sectors:[],suspensionDays:0},
  {type:'market',subtype:'commodity',title:'国际油价暴跌{number}%，航空运输受益',impact:[0.01,0.03],duration:[3,7],volumeMultiplier:1.3,chainChance:0.1,chainEvents:[],sectors:[],suspensionDays:0},
  {type:'market',subtype:'crypto',title:'加密货币市场崩盘，风险偏好下降',impact:[-0.02,-0.01],duration:[1,3],volumeMultiplier:1.3,chainChance:0.1,chainEvents:['market_sentiment'],sectors:[],suspensionDays:0},
  {type:'market',subtype:'geopolitical',title:'地缘政治紧张局势缓和，市场回暖',impact:[0.02,0.04],duration:[3,5],volumeMultiplier:1.3,chainChance:0.1,chainEvents:[],sectors:[],suspensionDays:0},
  {type:'market',subtype:'rating',title:'国际评级机构下调中国主权评级展望',impact:[-0.03,-0.01],duration:[3,7],volumeMultiplier:1.5,chainChance:0.2,chainEvents:['market_sentiment','market_flow'],sectors:[],suspensionDays:0},
  {type:'market',subtype:'rating',title:'国际评级机构上调中国主权评级',impact:[0.02,0.04],duration:[3,7],volumeMultiplier:1.3,chainChance:0.1,chainEvents:['market_flow'],sectors:[],suspensionDays:0},
  {type:'market',subtype:'sentiment',title:'两市成交额突破{number}万亿，市场情绪高涨',impact:[0.02,0.04],duration:[1,3],volumeMultiplier:1.5,chainChance:0.1,chainEvents:[],sectors:[],suspensionDays:0},
  {type:'market',subtype:'sentiment',title:'市场恐慌指数飙升，投资者大面积止损',impact:[-0.05,-0.02],duration:[3,5],volumeMultiplier:2.5,chainChance:0.3,chainEvents:['market_flow'],sectors:[],suspensionDays:0},
  {type:'market',subtype:'macro',title:'PMI指数{number}，连续{number}个月扩张',impact:[0.02,0.04],duration:[3,5],volumeMultiplier:1.3,chainChance:0.1,chainEvents:[],sectors:[],suspensionDays:0},
  {type:'market',subtype:'macro',title:'社融数据大超预期，信用扩张加速',impact:[0.02,0.04],duration:[3,5],volumeMultiplier:1.3,chainChance:0.1,chainEvents:['market_monetary'],sectors:[],suspensionDays:0},
];

// ==================== 新闻事件引擎 ====================
const NewsEngine = {
  /** 当前活跃事件列表 */
  activeEvents: [],
  /** 新闻历史记录 */
  newsHistory: [],
  /** 停牌股票 {code: resumeTimestamp} */
  suspendedStocks: {},
  /** 上次生成事件的日期 */
  _lastEventDate: null,

  /**
   * 每日生成事件（在每个新交易日开始时调用）
   */
  generateDailyEvents() {
    const dateStr = Time.getDateStr();
    // 防止同一天重复生成
    if (this._lastEventDate === dateStr) return;
    this._lastEventDate = dateStr;

    // 每天生成2-5条事件
    const count = 2 + Math.floor(Math.random() * 4);
    for (let i = 0; i < count; i++) {
      const event = this._generateOneEvent();
      if (event) {
        this.activeEvents.push(event);
        // 添加到新闻历史
        this.newsHistory.unshift({
          title: event.title,
          type: event.type,
          code: event.targetCode || '',
          stockName: event.targetCode ? (Engine.getStockByCode(event.targetCode)?.name || '') : '',
          time: dateStr,
          impact: Array.isArray(event.impact) ? event.impact[0] : event.impact,
        });
        // 保持历史记录不超过100条
        if (this.newsHistory.length > 100) this.newsHistory.pop();
        // 更新新闻滚动条
        const impactType = event.impact[0] >= 0 ? 'positive' : 'negative';
        UI.updateNewsTicker(event.title, impactType);
        // 重大新闻播放声音
        if (Math.abs(event.impact[0]) >= 0.08) {
          Sound.playNews();
        }
        // 检查是否触发停牌
        if (event.suspensionDays > 0 && event.targetCode) {
          this.triggerSuspension(event.targetCode, event.suspensionDays);
        }
      }
    }
  },

  /**
   * 生成单条事件
   * @returns {Object|null} 事件对象
   */
  _generateOneEvent() {
    // 按权重选择事件类型：60%企业 / 25%行业 / 15%市场
    const rand = Math.random();
    let type;
    if (rand < 0.60) type = 'corporate';
    else if (rand < 0.85) type = 'industry';
    else type = 'market';

    // 从模板库中筛选该类型的模板
    const candidates = EVENT_TEMPLATES.filter(t => t.type === type);
    if (candidates.length === 0) return null;

    // 随机选一个模板
    const template = candidates[Math.floor(Math.random() * candidates.length)];

    // 根据类型确定目标股票/行业
    let targetCode = null;
    let targetIndustry = null;

    if (type === 'corporate') {
      // 企业事件：随机选一只股票（倾向选当前市场的股票）
      const currentMarketStocks = STOCKS.filter(s => s.market === UI.currentMarket);
      const allStocks = currentMarketStocks.length > 0 ? currentMarketStocks : STOCKS;
      const stock = allStocks[Math.floor(Math.random() * allStocks.length)];
      targetCode = stock.code;
      targetIndustry = stock.industry;
    } else if (type === 'industry') {
      // 行业事件：检查模板是否有sectors字段
      if (template.sectors && template.sectors.length > 0) {
        targetIndustry = template.sectors[Math.floor(Math.random() * template.sectors.length)];
      } else {
        // 随机选一个行业
        const industries = [...new Set(STOCKS.map(s => s.industry))];
        targetIndustry = industries[Math.floor(Math.random() * industries.length)];
      }
    }
    // market类型：targetCode和targetIndustry都为null，影响所有

    // 随机计算影响幅度（在impact范围内）
    const impactMin = template.impact[0];
    const impactMax = template.impact[1];
    const impact = impactMin + Math.random() * (impactMax - impactMin);

    // 随机计算持续天数
    const duration = template.duration[0] + Math.floor(Math.random() * (template.duration[1] - template.duration[0] + 1));

    // 格式化标题
    let title = template.title;
    if (targetCode) {
      const stock = Engine.stockMap[targetCode];
      if (stock) {
        title = title.replace(/\{company\}/g, stock.name);
      }
    }
    title = title.replace(/\{position\}/g, this._randomPosition());
    title = title.replace(/\{reason\}/g, this._randomReason());
    title = title.replace(/\{authority\}/g, this._randomAuthority());
    title = title.replace(/\{industry\}/g, targetIndustry || '科技');
    title = title.replace(/\{number\}/g, () => (Math.floor(Math.random() * 90) + 10));

    return {
      type: template.type,
      subtype: template.subtype,
      title: title,
      impact: impact,
      remainingDays: duration,
      volumeMultiplier: template.volumeMultiplier,
      chainChance: template.chainChance,
      chainEvents: template.chainEvents,
      suspensionDays: template.suspensionDays || 0,
      targetCode: targetCode,
      targetIndustry: targetIndustry,
      decayFactor: 1.0, // 初始影响因子
    };
  },

  /**
   * 随机职位名称
   */
  _randomPosition() {
    const positions = ['CEO','董事长','总经理','CFO','CTO','COO','副总裁','董秘','独立董事','首席科学家'];
    return positions[Math.floor(Math.random() * positions.length)];
  },

  /**
   * 随机原因
   */
  _randomReason() {
    const reasons = ['涉嫌财务造假','涉嫌内幕交易','涉嫌贪污腐败','个人原因','涉嫌利益输送','涉嫌操纵市场','涉嫌行贿','违规减持','涉嫌信息披露违规','涉嫌侵占公司资产'];
    return reasons[Math.floor(Math.random() * reasons.length)];
  },

  /**
   * 随机监管机构
   */
  _randomAuthority() {
    const authorities = ['证监会','银保监会','发改委','市场监管总局','工信部','税务局','环保部','国资委','公安部','审计署'];
    return authorities[Math.floor(Math.random() * authorities.length)];
  },

  /**
   * 处理事件对股价的影响（注入价格偏移）
   * @param {Object} event - 事件对象
   */
  applyEventImpact(event) {
    if (!event.targetCode && !event.targetIndustry && event.type === 'market') {
      // 市场事件：影响所有股票（通过市场因子传导）
      // 不直接修改价格，而是通过getEventDrift传导
      return;
    }
    // 企业/行业事件的影响通过getEventDrift传导到GBM公式中
  },

  /**
   * 衰减活跃事件的影响（每个tick调用）
   */
  decayActiveEvents() {
    const decayRate = 0.7; // 每天衰减30%
    // 计算每tick的衰减（每天约240分钟，每分钟一个tick）
    const ticksPerDay = CONFIG[UI.currentMarket].minutesPerDay;
    const decayPerTick = Math.pow(decayRate, 1 / ticksPerDay);

    for (let i = this.activeEvents.length - 1; i >= 0; i--) {
      const event = this.activeEvents[i];
      event.decayFactor *= decayPerTick;

      // 当影响力低于阈值时移除事件
      if (event.decayFactor < 0.005 || event.remainingDays <= 0) {
        this.activeEvents.splice(i, 1);
      }
    }
  },

  /**
   * 减少活跃事件的剩余天数（每天调用一次）
   */
  tickDayEvents() {
    for (let i = this.activeEvents.length - 1; i >= 0; i--) {
      this.activeEvents[i].remainingDays--;
      if (this.activeEvents[i].remainingDays <= 0) {
        this.activeEvents.splice(i, 1);
      }
    }
  },

  /**
   * 检查连锁反应
   */
  checkChainReactions() {
    const newEvents = [];
    for (const event of this.activeEvents) {
      if (event._chainTriggered) continue;
      if (event.chainChance > 0 && Math.random() < event.chainChance) {
        // 触发连锁反应
        const chainType = event.chainEvents.length > 0
          ? event.chainEvents[Math.floor(Math.random() * event.chainEvents.length)]
          : null;
        if (!chainType) continue;

        // 根据chainType找到对应的模板
        const [type, subtype] = chainType.split('_');
        const candidates = EVENT_TEMPLATES.filter(t => t.type === type && (subtype ? t.subtype === subtype : true));
        if (candidates.length === 0) continue;

        const template = candidates[Math.floor(Math.random() * candidates.length)];
        const chainEvent = {
          type: template.type,
          subtype: template.subtype,
          title: template.title,
          impact: template.impact[0] + Math.random() * (template.impact[1] - template.impact[0]),
          remainingDays: template.duration[0] + Math.floor(Math.random() * (template.duration[1] - template.duration[0] + 1)),
          volumeMultiplier: template.volumeMultiplier,
          chainChance: template.chainChance * 0.5, // 连锁事件的再次连锁概率减半
          chainEvents: template.chainEvents,
          suspensionDays: template.suspensionDays || 0,
          targetCode: event.targetCode,
          targetIndustry: event.targetIndustry,
          decayFactor: 0.8, // 连锁事件初始影响稍弱
          _chainTriggered: true,
        };

        // 格式化标题
        let title = template.title;
        if (chainEvent.targetCode) {
          const stock = Engine.stockMap[chainEvent.targetCode];
          if (stock) title = title.replace(/\{company\}/g, stock.name);
        }
        title = title.replace(/\{position\}/g, this._randomPosition());
        title = title.replace(/\{reason\}/g, this._randomReason());
        title = title.replace(/\{authority\}/g, this._randomAuthority());
        title = title.replace(/\{industry\}/g, chainEvent.targetIndustry || '科技');
        title = title.replace(/\{number\}/g, () => (Math.floor(Math.random() * 90) + 10));
        chainEvent.title = title;

        newEvents.push(chainEvent);

        // 停牌检查
        if (chainEvent.suspensionDays > 0 && chainEvent.targetCode) {
          this.triggerSuspension(chainEvent.targetCode, chainEvent.suspensionDays);
        }
      }
      event._chainTriggered = true;
    }
    // 添加新事件
    for (const e of newEvents) {
      this.activeEvents.push(e);
      this.newsHistory.unshift({
        title: e.title,
        type: e.type,
        code: e.targetCode || '',
        stockName: e.targetCode ? (Engine.getStockByCode(e.targetCode)?.name || '') : '',
        time: Time.getDateStr(),
        impact: Array.isArray(e.impact) ? e.impact[0] : e.impact,
      });
      if (this.newsHistory.length > 100) this.newsHistory.pop();
      const impactType = e.impact >= 0 ? 'positive' : 'negative';
      UI.updateNewsTicker('【后续】' + e.title, impactType);
    }
  },

  /**
   * 触发停牌
   * @param {string} code - 股票代码
   * @param {number} days - 停牌天数
   */
  triggerSuspension(code, days) {
    if (this.suspendedStocks[code]) return; // 已停牌不重复
    const resumeDate = new Date(Time.simDate);
    resumeDate.setDate(resumeDate.getDate() + days);
    this.suspendedStocks[code] = resumeDate.getTime();
    const stock = Engine.stockMap[code];
    const name = stock ? stock.name : code;
    UI.showToast(`${name} 因重大事项停牌，预计${days}个交易日后复牌`, 'warning');
    UI.updateNewsTicker(`【停牌】${name} 因重大事项临时停牌，预计${days}个交易日后复牌`, 'negative');
  },

  /**
   * 检查股票是否处于停牌状态
   * @param {string} code - 股票代码
   * @returns {boolean}
   */
  isSuspended(code) {
    const resumeTs = this.suspendedStocks[code];
    if (!resumeTs) return false;
    if (Time.simDate.getTime() >= resumeTs) {
      // 复牌
      delete this.suspendedStocks[code];
      const stock = Engine.stockMap[code];
      const name = stock ? stock.name : code;
      UI.showToast(`${name} 复牌交易`, 'info');
      UI.updateNewsTicker(`【复牌】${name} 恢复交易`, 'neutral');
      // 复牌可能跳空
      this._applyResumeGap(code);
      return false;
    }
    return true;
  },

  /**
   * 复牌跳空处理
   * @param {string} code - 股票代码
   */
  _applyResumeGap(code) {
    const sp = Engine.stockPrices[code];
    if (!sp) return;
    // 根据活跃事件影响决定跳空方向
    let totalImpact = 0;
    for (const event of this.activeEvents) {
      if (event.targetCode === code) {
        totalImpact += event.impact * event.decayFactor;
      }
    }
    // 跳空幅度为累计影响的30%-70%
    const gapPct = totalImpact * (0.3 + Math.random() * 0.4);
    const gapPrice = sp.prevClose * (1 + gapPct);
    sp.price = parseFloat(gapPrice.toFixed(2));
    sp.open = sp.price;
    sp.high = sp.price;
    sp.low = sp.price;
  },

  /**
   * 处理分红事件（每季度检查）
   */
  processDividends() {
    const month = Time.simDate.getMonth();
    // 3月、6月、9月、12月的月初检查分红
    if (month !== 2 && month !== 5 && month !== 8 && month !== 11) return;
    const day = Time.simDate.getDate();
    if (day > 5) return; // 只在月初触发

    const holdings = Store.getHoldings();
    const account = Store.getAccount();
    let totalDividend = 0;

    for (const code in holdings) {
      const h = holdings[code];
      const stock = Engine.stockMap[code];
      if (!stock || !stock.dividendRate) continue;

      // 季度分红 = 持仓市值 * 年分红率 / 4
      const sp = Engine.stockPrices[code];
      if (!sp) continue;
      const marketValue = sp.price * h.quantity;
      const dividend = marketValue * stock.dividendRate / 4;

      if (dividend > 0.01) {
        totalDividend += dividend;
        const name = stock.name;
        UI.updateNewsTicker(`【分红】${name} 派发现金红利 ¥${dividend.toFixed(2)}`, 'positive');
      }
    }

    if (totalDividend > 0.01) {
      account.cash += totalDividend;
      Store.setAccount(account);
      UI.showToast(`本季度分红到账 ¥${totalDividend.toFixed(2)}`, 'success');
    }
  },

  /**
   * 获取指定股票的事件价格偏移（用于GBM公式）
   * @param {string} code - 股票代码
   * @returns {number} 价格偏移率（年化）
   */
  getEventDrift(code) {
    let drift = 0;
    const stock = Engine.stockMap[code];
    if (!stock) return 0;

    for (const event of this.activeEvents) {
      if (event.type === 'market') {
        // 市场事件影响所有股票
        drift += event.impact * event.decayFactor;
      } else if (event.type === 'industry') {
        // 行业事件影响同行业股票
        if (event.targetIndustry && stock.industry === event.targetIndustry) {
          // 龙头股票（beta较低、市值较大）反应更大
          const leaderFactor = stock.beta < 1.0 ? 1.2 : 0.8;
          drift += event.impact * event.decayFactor * leaderFactor;
        }
      } else if (event.type === 'corporate') {
        // 企业事件只影响目标股票
        if (event.targetCode === code) {
          drift += event.impact * event.decayFactor;
        }
      }
    }
    return drift;
  },

  /**
   * 获取成交量倍增系数
   * @param {string} code - 股票代码
   * @returns {number} 成交量倍增系数
   */
  getVolumeMultiplier(code) {
    let multiplier = 1.0;
    const stock = Engine.stockMap[code];
    if (!stock) return 1.0;

    for (const event of this.activeEvents) {
      if (event.type === 'market') {
        multiplier = Math.max(multiplier, event.volumeMultiplier * event.decayFactor);
      } else if (event.type === 'industry' && event.targetIndustry === stock.industry) {
        multiplier = Math.max(multiplier, event.volumeMultiplier * event.decayFactor);
      } else if (event.type === 'corporate' && event.targetCode === code) {
        multiplier = Math.max(multiplier, event.volumeMultiplier * event.decayFactor);
      }
    }
    return multiplier;
  },
};

// ==================== 声音模块 (Sound) ====================
const Sound = {
  _ctx: null,
  _enabled: true,

  /** 获取或创建AudioContext */
  _getCtx() {
    if (!this._ctx) {
      this._ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    return this._ctx;
  },

  /**
   * 播放指定频率和时长的音调
   * @param {number} freq - 频率(Hz)
   * @param {number} duration - 时长(秒)
   * @param {string} type - 波形类型
   * @param {number} volume - 音量 0~1
   */
  _playTone(freq, duration, type = 'sine', volume = 0.15) {
    if (!this._enabled) return;
    try {
      const ctx = this._getCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(volume, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + duration);
    } catch (e) { /* 静默失败 */ }
  },

  /** 买入成功：清脆短音 800Hz 0.1s */
  playBuy() { this._playTone(800, 0.1, 'sine', 0.12); },
  /** 卖出成功：不同音调 600Hz 0.1s */
  playSell() { this._playTone(600, 0.1, 'triangle', 0.12); },
  /** 预警触发：提示音 1000Hz 0.3s */
  playAlert() { this._playTone(1000, 0.3, 'square', 0.08); },
  /** 重大新闻：警报音 440Hz→880Hz 0.5s */
  playNews() {
    if (!this._enabled) return;
    try {
      const ctx = this._getCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(880, ctx.currentTime + 0.5);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime);
      osc.stop(ctx.currentTime + 0.5);
    } catch (e) { /* 静默失败 */ }
  },
  /** 切换音效开关 */
  toggle() { this._enabled = !this._enabled; return this._enabled; },
};

// ==================== 集合竞价模块 (Auction) ====================
const Auction = {
  /** 是否处于集合竞价阶段 */
  isCallAuction: false,
  /** 集合竞价期间的挂单数据 {code: [{price, qty, side}]} */
  _orders: {},

  /**
   * 检查是否为集合竞价时间（开盘前5分钟）
   * @returns {boolean}
   */
  check() {
    const market = CONFIG[UI.currentMarket];
    if (!market.lunchBreak) {
      // 美股：开盘前5分钟
      this.isCallAuction = Time.currentMinute < 5 && Time.currentMinute >= 0;
    } else {
      // A股：9:25~9:30（即currentMinute在-5到0之间，用0~5表示集合竞价）
      this.isCallAuction = Time.currentMinute < 5 && Time.currentMinute >= 0;
    }
    return this.isCallAuction;
  },

  /**
   * 集合竞价结束，确定开盘价
   * 在每日开盘时调用
   */
  settle() {
    for (const stock of STOCKS) {
      if (stock.market !== UI.currentMarket) continue;
      const sp = Engine.stockPrices[stock.code];
      if (!sp) continue;
      // 加入随机偏移确定开盘价
      const openOffset = (Math.random() - 0.5) * 0.005; // ±0.25%
      const openPrice = parseFloat((sp.prevClose * (1 + openOffset)).toFixed(2));
      sp.open = openPrice;
      sp.price = openPrice;
      sp.high = openPrice;
      sp.low = openPrice;
    }
    this._orders = {};
    this.isCallAuction = false;
  },
};

// ==================== UI控制器 (UI) ====================
const UI = {
  /** 当前市场 */
  currentMarket: 'A',
  /** 当前选中股票代码 */
  selectedCode: null,
  /** 当前活跃Tab */
  activeTab: 'quote',
  /** 上次股票列表渲染缓存 */
  _stockListCache: {},
  /** 搜索关键词 */
  _searchKeyword: '',

  /**
   * 初始化UI
   */
  init() {
    this._bindEvents();
    this.renderIndexCards();
    this.renderStockList();
    this.updateTopBar();
    this._ensureQuoteSubNav();
    Chart.init();
  },

  /**
   * 绑定所有事件
   */
  _bindEvents() {
    // 市场切换
    document.querySelectorAll('.market-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.market-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.currentMarket = btn.dataset.market;
        Time._updateMinutesPerDay();
        this.renderStockList();
        this.renderIndexCards();
        this.selectedCode = null;
        this._updateQuoteEmpty();
      });
    });

    // 速度控制
    document.querySelectorAll('.speed-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.speed-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        Time.setSpeed(parseInt(btn.dataset.speed));
      });
    });

    // 暂停按钮
    const pauseBtn = document.getElementById('pause-btn');
    if (pauseBtn) {
      pauseBtn.addEventListener('click', () => {
        Time.togglePause();
        pauseBtn.classList.toggle('paused');
        pauseBtn.textContent = Time.paused ? '▶' : '⏸';
      });
    }

    // Tab切换
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        this.switchTab(btn.dataset.tab);
      });
    });

    // 图表Tab切换
    document.querySelectorAll('.chart-tab').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.chart-tab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        Chart.chartType = btn.dataset.chart;
        Chart.render();
      });
    });

    // 搜索
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        this._searchKeyword = searchInput.value.trim().toLowerCase();
        this.renderStockList();
      });
    }

    // 自选按钮
    const watchlistBtn = document.getElementById('watchlist-btn');
    if (watchlistBtn) {
      watchlistBtn.addEventListener('click', () => {
        if (!this.selectedCode) return;
        this._toggleWatchlist(this.selectedCode);
      });
    }

    // 快速买入按钮
    const quickBuyBtn = document.getElementById('btn-quick-buy');
    if (quickBuyBtn) {
      quickBuyBtn.addEventListener('click', () => {
        if (this.selectedCode) {
          this.switchTab('trade');
          this._updateTradePanel(this.selectedCode);
        }
      });
    }

    // 快速卖出按钮
    const quickSellBtn = document.getElementById('btn-quick-sell');
    if (quickSellBtn) {
      quickSellBtn.addEventListener('click', () => {
        if (this.selectedCode) {
          this.switchTab('trade');
          this._updateTradePanel(this.selectedCode);
        }
      });
    }

    // 买入按钮
    const buyBtn = document.getElementById('btn-buy');
    if (buyBtn) buyBtn.addEventListener('click', () => this._executeBuy());

    // 卖出按钮
    const sellBtn = document.getElementById('btn-sell');
    if (sellBtn) sellBtn.addEventListener('click', () => this._executeSell());

    // 委托类型切换
    document.querySelectorAll('.trade-type-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.trade-type-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this._orderType = btn.dataset.orderType;
        const limitRow = document.getElementById('limit-price-row');
        if (limitRow) limitRow.style.display = this._orderType === 'limit' ? 'flex' : 'none';
        this._updateTradePreview();
      });
    });

    // 数量增减按钮
    const qtyMinus = document.getElementById('qty-minus');
    const qtyPlus = document.getElementById('qty-plus');
    if (qtyMinus) qtyMinus.addEventListener('click', () => {
      const input = document.getElementById('order-quantity');
      if (input) { const v = parseInt(input.value) || 0; const step = (this._tradeCode ? Engine.getStockByCode(this._tradeCode) : null)?.market === 'A' ? 100 : 1; input.value = Math.max(0, v - step); this._updateTradePreview(); }
    });
    if (qtyPlus) qtyPlus.addEventListener('click', () => {
      const input = document.getElementById('order-quantity');
      if (input) { const v = parseInt(input.value) || 0; const step = (this._tradeCode ? Engine.getStockByCode(this._tradeCode) : null)?.market === 'A' ? 100 : 1; input.value = v + step; this._updateTradePreview(); }
    });

    // 数量快捷按钮
    document.querySelectorAll('.qty-shortcut').forEach(btn => {
      btn.addEventListener('click', () => {
        const pct = parseFloat(btn.dataset.pct);
        const code = this._tradeCode || this.selectedCode;
        if (!code) return;
        const input = document.getElementById('order-quantity');
        if (!input) return;
        const stock = Engine.getStockByCode(code);
        if (stock?.market === 'A') {
          const maxQty = this._getMaxBuyQuantity(code);
          input.value = Math.floor(maxQty * pct / 100) * 100;
        } else {
          const maxQty = this._getMaxBuyQuantity(code);
          input.value = Math.floor(maxQty * pct);
        }
        this._updateTradePreview();
      });
    });

    // 数量输入变化
    const orderQty = document.getElementById('order-quantity');
    if (orderQty) orderQty.addEventListener('input', () => this._updateTradePreview());
    const orderPrice = document.getElementById('order-price');
    if (orderPrice) orderPrice.addEventListener('input', () => this._updateTradePreview());

    // 历史筛选事件
    const historyTypeFilter = document.getElementById('history-type-filter');
    if (historyTypeFilter) historyTypeFilter.addEventListener('change', () => this._renderHistory());
    const historySearch = document.getElementById('history-search');
    if (historySearch) historySearch.addEventListener('input', () => this._renderHistory());
  },

  /**
   * 渲染指数卡片
   */
  renderIndexCards() {
    const container = document.getElementById('index-cards');
    if (!container) return;

    container.innerHTML = '';
    const indices = INDICES.filter(idx => idx.market === this.currentMarket);

    indices.forEach(idx => {
      const iv = Engine.indexValues[idx.code];
      if (!iv) return;

      const card = document.createElement('div');
      card.className = 'index-card flat';
      card.id = 'index-card-' + idx.code;
      card.innerHTML = `
        <div class="index-name">${idx.name}</div>
        <div class="index-value" id="idx-val-${idx.code}">--</div>
        <div class="index-change" id="idx-chg-${idx.code}">--</div>
      `;
      container.appendChild(card);
    });

    this.updateIndexCards();
  },

  /**
   * 更新指数卡片数值
   */
  updateIndexCards() {
    const indices = INDICES.filter(idx => idx.market === this.currentMarket);
    indices.forEach(idx => {
      const iv = Engine.indexValues[idx.code];
      if (!iv) return;

      const valEl = document.getElementById('idx-val-' + idx.code);
      const chgEl = document.getElementById('idx-chg-' + idx.code);
      const cardEl = document.getElementById('index-card-' + idx.code);

      if (valEl) valEl.textContent = iv.value.toFixed(2);
      if (chgEl) {
        const pctStr = Utils.formatPct(iv.changePct);
        chgEl.textContent = `${iv.change >= 0 ? '+' : ''}${iv.change.toFixed(2)} (${pctStr})`;
      }

      if (cardEl) {
        cardEl.className = 'index-card ' + (iv.change > 0 ? 'up' : iv.change < 0 ? 'down' : 'flat');
        const valColor = iv.change > 0 ? 'var(--color-up)' : iv.change < 0 ? 'var(--color-down)' : 'var(--text-primary)';
        if (valEl) valEl.style.color = valColor;
        if (chgEl) chgEl.style.color = valColor;
      }
    });
  },

  /**
   * 渲染左侧股票列表
   */
  renderStockList() {
    const container = document.getElementById('stock-list');
    if (!container) return;

    container.innerHTML = '';
    this._stockListCache = {};

    // 按市场过滤
    let stocks = STOCKS.filter(s => s.market === this.currentMarket);

    // 搜索过滤
    if (this._searchKeyword) {
      stocks = stocks.filter(s =>
        s.code.toLowerCase().includes(this._searchKeyword) ||
        s.name.toLowerCase().includes(this._searchKeyword) ||
        s.pinyin.toLowerCase().includes(this._searchKeyword)
      );
    }

    // 按行业分组
    const groups = {};
    stocks.forEach(s => {
      if (!groups[s.industry]) groups[s.industry] = [];
      groups[s.industry].push(s);
    });

    // 更新股票数量
    const countEl = document.getElementById('stock-count');
    if (countEl) countEl.textContent = stocks.length + '只';

    // 渲染
    for (const industry in groups) {
      const groupDiv = document.createElement('div');
      groupDiv.className = 'industry-group';

      const headerDiv = document.createElement('div');
      headerDiv.className = 'industry-header';
      headerDiv.textContent = industry;
      groupDiv.appendChild(headerDiv);

      groups[industry].forEach(stock => {
        const sp = Engine.stockPrices[stock.code];
        const itemDiv = document.createElement('div');
        itemDiv.className = 'stock-item';
        if (this.selectedCode === stock.code) itemDiv.classList.add('active');
        itemDiv.dataset.code = stock.code;

        const change = sp ? sp.price - sp.prevClose : 0;
        const changePct = sp && sp.prevClose > 0 ? change / sp.prevClose : 0;
        const colorClass = change > 0 ? 'color-up' : change < 0 ? 'color-down' : 'color-flat';

        itemDiv.innerHTML = `
          <div class="stock-item-left">
            <div class="stock-item-name">${stock.name}</div>
            <div class="stock-item-code">${stock.code}</div>
          </div>
          <div class="stock-item-center">
            <div class="stock-item-price ${colorClass}" data-price="${stock.code}">${sp ? sp.price.toFixed(2) : '--'}</div>
          </div>
          <div class="stock-item-right">
            <div class="stock-item-change ${colorClass}" data-change="${stock.code}">${change >= 0 ? '+' : ''}${change.toFixed(2)}</div>
            <div class="stock-item-change-pct ${colorClass}" data-pct="${stock.code}">${Utils.formatPct(changePct)}</div>
          </div>
        `;

        itemDiv.addEventListener('click', () => {
          this.selectStock(stock.code);
        });

        groupDiv.appendChild(itemDiv);

        // 缓存
        this._stockListCache[stock.code] = {
          el: itemDiv,
          lastPrice: sp ? sp.price : 0,
        };
      });

      container.appendChild(groupDiv);
    }
  },

  /**
   * 更新股票列表价格（仅更新变化的元素）
   */
  updateStockList() {
    for (const code in this._stockListCache) {
      const sp = Engine.stockPrices[code];
      if (!sp) continue;

      const cache = this._stockListCache[code];

      // 只在价格变化时更新
      if (sp.price === cache.lastPrice) continue;
      cache.lastPrice = sp.price;

      const stock = Engine.getStockByCode(code);
      const change = sp.price - sp.prevClose;
      const changePct = sp.prevClose > 0 ? change / sp.prevClose : 0;
      const colorClass = change > 0 ? 'color-up' : change < 0 ? 'color-down' : 'color-flat';

      const priceEl = cache.el.querySelector(`[data-price="${code}"]`);
      const changeEl = cache.el.querySelector(`[data-change="${code}"]`);
      const pctEl = cache.el.querySelector(`[data-pct="${code}"]`);

      if (priceEl) {
        priceEl.textContent = sp.price.toFixed(2);
        priceEl.className = 'stock-item-price ' + colorClass;
      }
      if (changeEl) {
        changeEl.textContent = (change >= 0 ? '+' : '') + change.toFixed(2);
        changeEl.className = 'stock-item-change ' + colorClass;
      }
      if (pctEl) {
        pctEl.textContent = Utils.formatPct(changePct);
        pctEl.className = 'stock-item-change-pct ' + colorClass;
      }
    }
  },

  /**
   * 更新顶部栏
   */
  updateTopBar() {
    const account = Store.getAccount();
    const holdings = Store.getHoldings();

    // 计算持仓市值
    let holdingsValue = 0;
    for (const code in holdings) {
      const h = holdings[code];
      const sp = Engine.getStockPrice(code);
      if (sp) {
        holdingsValue += h.quantity * sp.price;
      }
    }

    const totalAssets = account.cash + holdingsValue;
    const pnl = totalAssets - account.initialAssets;
    const pnlPct = account.initialAssets > 0 ? pnl / account.initialAssets : 0;

    // 更新显示
    const totalEl = document.getElementById('total-assets');
    const cashEl = document.getElementById('available-cash');
    const pnlEl = document.getElementById('total-pnl');
    const pnlPctEl = document.getElementById('total-pnl-pct');

    const market = this.currentMarket;
    if (totalEl) totalEl.textContent = Utils.formatMoney(totalAssets, market);
    if (cashEl) cashEl.textContent = Utils.formatMoney(account.cash, market);
    if (pnlEl) {
      pnlEl.textContent = Utils.formatMoney(pnl, market);
      pnlEl.className = 'stat-value ' + (pnl > 0 ? 'color-up' : pnl < 0 ? 'color-down' : '');
    }
    if (pnlPctEl) {
      pnlPctEl.textContent = Utils.formatPct(pnlPct);
      pnlPctEl.className = 'stat-value ' + (pnlPct > 0 ? 'color-up' : pnlPct < 0 ? 'color-down' : '');
    }

    // 更新账户总资产
    account.totalAssets = totalAssets;
    Store.setAccount(account);
  },

  /**
   * 选中股票
   * @param {string} code - 股票代码
   */
  selectStock(code) {
    this.selectedCode = code;
    Chart.selectedCode = code;

    // 更新股票列表高亮
    document.querySelectorAll('.stock-item').forEach(el => {
      el.classList.toggle('active', el.dataset.code === code);
    });

    // 移除子视图（排行/行业/新闻历史）
    ['industry-container', 'ranking-container', 'news-history-container'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.remove();
    });

    // 显示行情面板
    const quoteEmpty = document.getElementById('quote-empty');
    const quoteDetail = document.getElementById('quote-detail');
    if (quoteEmpty) quoteEmpty.style.display = 'none';
    if (quoteDetail) quoteDetail.style.display = 'flex';

    // 切换到行情Tab
    this.switchTab('quote');

    // 更新行情面板
    this.updateQuotePanel();

    // 渲染图表
    Chart._resize();
    Chart.render();
  },

  /**
   * 更新行情面板数据
   */
  updateQuotePanel() {
    const code = this.selectedCode;
    if (!code) return;

    const stock = Engine.getStockByCode(code);
    const sp = Engine.getStockPrice(code);
    if (!stock || !sp) return;

    const change = sp.price - sp.prevClose;
    const changePct = sp.prevClose > 0 ? change / sp.prevClose : 0;
    const colorClass = change > 0 ? 'color-up' : change < 0 ? 'color-down' : 'color-flat';

    // 更新标题
    const nameEl = document.getElementById('quote-name');
    const codeEl = document.getElementById('quote-code');
    const tagEl = document.getElementById('quote-market-tag');
    if (nameEl) nameEl.textContent = stock.name;
    if (codeEl) codeEl.textContent = stock.code;
    if (tagEl) {
      tagEl.textContent = stock.market === 'A' ? 'A股' : '美股';
      tagEl.className = 'quote-market-tag' + (stock.market === 'US' ? ' us' : '');
    }

    // 更新自选按钮
    const watchlistBtn = document.getElementById('watchlist-btn');
    if (watchlistBtn) {
      const watchlist = Store.getWatchlist();
      const isWatched = watchlist.includes(code);
      watchlistBtn.textContent = isWatched ? '★' : '☆';
      watchlistBtn.className = 'watchlist-btn' + (isWatched ? ' active' : '');
    }

    // 更新价格
    const priceEl = document.getElementById('quote-current-price');
    const changeEl = document.getElementById('quote-change');
    const changePctEl = document.getElementById('quote-change-pct');
    if (priceEl) {
      priceEl.textContent = sp.price.toFixed(2);
      priceEl.style.color = `var(--color-${change > 0 ? 'up' : change < 0 ? 'down' : 'flat'})`;
    }
    if (changeEl) {
      changeEl.textContent = (change >= 0 ? '+' : '') + change.toFixed(2);
      changeEl.className = 'quote-change ' + colorClass;
    }
    if (changePctEl) {
      changePctEl.textContent = Utils.formatPct(changePct);
      changePctEl.className = 'quote-change-pct ' + colorClass;
    }

    // 更新详细信息
    const marketConfig = CONFIG[stock.market];
    const limitPct = stock.isST ? marketConfig.stPriceLimit : marketConfig.priceLimit;
    const limitUp = limitPct ? sp.prevClose * (1 + limitPct) : '--';
    const limitDown = limitPct ? sp.prevClose * (1 - limitPct) : '--';

    document.getElementById('info-open').textContent = sp.open.toFixed(2);
    document.getElementById('info-high').textContent = sp.high.toFixed(2);
    document.getElementById('info-low').textContent = sp.low.toFixed(2);
    document.getElementById('info-prev-close').textContent = sp.prevClose.toFixed(2);
    document.getElementById('info-volume').textContent = Utils.formatVolume(sp.volume);
    document.getElementById('info-amount').textContent = Utils.formatMoney(sp.amount, stock.market);
    document.getElementById('info-limit').textContent =
      (typeof limitUp === 'number' ? limitUp.toFixed(2) : '--') + ' / ' +
      (typeof limitDown === 'number' ? limitDown.toFixed(2) : '--');
    document.getElementById('info-industry').textContent = stock.industry;

    // 颜色
    ['info-open', 'info-high', 'info-low'].forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        const val = parseFloat(el.textContent);
        if (val > sp.prevClose) el.style.color = 'var(--color-up)';
        else if (val < sp.prevClose) el.style.color = 'var(--color-down)';
        else el.style.color = 'var(--text-primary)';
      }
    });
  },

  /**
   * 更新行情面板为空状态
   */
  _updateQuoteEmpty() {
    const quoteEmpty = document.getElementById('quote-empty');
    const quoteDetail = document.getElementById('quote-detail');
    if (quoteEmpty) quoteEmpty.style.display = 'flex';
    if (quoteDetail) quoteDetail.style.display = 'none';
    Chart.selectedCode = null;
  },

  /**
   * 切换Tab
   * @param {string} tabName - Tab名称
   */
  switchTab(tabName) {
    this.activeTab = tabName;

    // 更新Tab按钮
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });

    // 更新面板
    document.querySelectorAll('.tab-panel').forEach(panel => {
      panel.classList.toggle('active', panel.id === 'panel-' + tabName);
    });

    // 切换到行情Tab时重新渲染图表
    if (tabName === 'quote' && this.selectedCode) {
      Chart._resize();
      Chart.render();
    }

    // 切换到自选Tab时渲染自选列表
    if (tabName === 'watchlist') {
      this._renderWatchlist();
    }

    // 切换到历史Tab时渲染交易历史
    if (tabName === 'history') {
      this._renderHistory();
    }

    // 切换到分析Tab时渲染分析面板
    if (tabName === 'analysis') {
      this._renderAnalysis();
    }
  },

  /**
   * 显示Toast通知
   * @param {string} msg - 消息内容
   * @param {string} type - 类型 'success' | 'error' | 'info' | 'warning'
   */
  showToast(msg, type = 'info') {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast ' + type;
    toast.textContent = msg;
    container.appendChild(toast);

    // 3秒后移除
    setTimeout(() => {
      if (toast.parentNode) {
        toast.parentNode.removeChild(toast);
      }
    }, 3000);
  },

  /**
   * 更新新闻滚动条
   * @param {string} msg - 消息
   * @param {string} type - 类型
   */
  updateNewsTicker(msg, type = 'neutral') {
    const scroll = document.getElementById('news-scroll');
    if (!scroll) return;

    const item = document.createElement('span');
    item.className = 'news-item ' + type;
    item.textContent = msg;
    scroll.prepend(item);

    // 最多保留最近20条
    while (scroll.children.length > 20) {
      scroll.removeChild(scroll.lastChild);
    }
  },

  /**
   * 切换自选状态
   * @param {string} code - 股票代码
   */
  _toggleWatchlist(code) {
    const watchlist = Store.getWatchlist();
    const idx = watchlist.indexOf(code);
    if (idx >= 0) {
      watchlist.splice(idx, 1);
      this.showToast('已从自选移除', 'info');
    } else {
      watchlist.push(code);
      this.showToast('已添加到自选', 'success');
    }
    Store.setWatchlist(watchlist);
    this.updateQuotePanel();
  },

  /**
   * 更新交易面板
   * @param {string} code - 股票代码
   */
  _updateTradePanel(code) {
    const stock = Engine.getStockByCode(code);
    const sp = Engine.getStockPrice(code);
    if (!stock || !sp) return;

    const nameEl = document.getElementById('trade-stock-name');
    const priceEl = document.getElementById('trade-stock-price');
    if (nameEl) nameEl.textContent = stock.name;
    if (priceEl) {
      priceEl.textContent = sp.price.toFixed(2);
      const change = sp.price - sp.prevClose;
      priceEl.style.color = change > 0 ? 'var(--color-up)' : change < 0 ? 'var(--color-down)' : 'var(--color-primary)';
    }
    this._tradeCode = code;
    this._updateTradePreview();
  },

  /** 交易面板当前股票 */
  _tradeCode: null,
  /** 交易类型 buy/sell */
  _tradeDirection: 'buy',
  /** 委托类型 market/limit */
  _orderType: 'market',

  /**
   * 计算手续费
   * @param {number} amount - 交易金额
   * @param {string} market - 市场类型 'A' | 'US'
   * @param {string} direction - 买卖方向 'buy' | 'sell'
   * @param {number} shares - 股数
   * @returns {number} 手续费
   */
  _calcFee(amount, market, direction, shares) {
    if (market === 'A') {
      const commission = Math.max(amount * 0.00025, 5); // 佣金万2.5最低5元
      const stampTax = direction === 'sell' ? amount * 0.001 : 0; // 印花税千1卖出
      return commission + stampTax;
    } else {
      return Math.max(shares * 0.005, 1); // 美股每股$0.005最低$1
    }
  },

  /**
   * 计算滑点后的实际成交价
   * @param {number} price - 目标价格
   * @returns {number} 含滑点的价格
   */
  _applySlippage(price) {
    const slippage = (Math.random() * 0.2 + 0.1) / 100; // 0.1%-0.3%
    return price * (1 + slippage * (Math.random() > 0.5 ? 1 : -1));
  },

  /**
   * 获取可买数量
   * @param {string} code - 股票代码
   * @returns {number} 可买股数
   */
  _getMaxBuyQuantity(code) {
    const sp = Engine.getStockPrice(code);
    const stock = Engine.getStockByCode(code);
    const account = Store.getAccount();
    if (!sp || !stock) return 0;
    const price = sp.price;
    const fee = this._calcFee(price, stock.market, 'buy', 1);
    const maxShares = Math.floor(account.cash / (price + fee));
    if (stock.market === 'A') return Math.floor(maxShares / 100) * 100;
    return maxShares;
  },

  /**
   * 获取可卖数量（考虑T+1）
   * @param {string} code - 股票代码
   * @returns {number} 可卖股数
   */
  _getAvailableSellQuantity(code) {
    const holdings = Store.getHoldings();
    const h = holdings[code];
    if (!h) return 0;
    const stock = Engine.getStockByCode(code);
    if (stock && stock.market === 'A') {
      // T+1：当日买入的不可卖
      const today = Time.getDateStr();
      return h.buyDate === today ? 0 : h.quantity;
    }
    return h.quantity; // 美股T+0
  },

  /**
   * 更新交易预览
   */
  _updateTradePreview() {
    const code = this._tradeCode || this.selectedCode;
    if (!code) return;
    const sp = Engine.getStockPrice(code);
    const stock = Engine.getStockByCode(code);
    if (!sp || !stock) return;

    const qtyInput = document.getElementById('order-quantity');
    const priceInput = document.getElementById('order-price');
    const qty = parseInt(qtyInput ? qtyInput.value : 0) || 0;
    const isLimit = this._orderType === 'limit';
    const price = isLimit && priceInput ? parseFloat(priceInput.value) || sp.price : sp.price;
    const amount = qty * price;
    const fee = this._calcFee(amount, stock.market, this._tradeDirection, qty);
    const account = Store.getAccount();

    const amountEl = document.getElementById('preview-amount');
    const feeEl = document.getElementById('preview-fee');
    const cashEl = document.getElementById('preview-cash');
    if (amountEl) amountEl.textContent = Utils.formatMoney(amount, stock.market);
    if (feeEl) feeEl.textContent = Utils.formatMoney(fee, stock.market);
    if (cashEl) cashEl.textContent = Utils.formatMoney(account.cash, stock.market);
  },

  /**
   * 执行买入
   */
  _executeBuy() {
    const code = this._tradeCode || this.selectedCode;
    if (!code) { this.showToast('请先选择股票', 'warning'); return; }
    const sp = Engine.getStockPrice(code);
    const stock = Engine.getStockByCode(code);
    if (!sp || !stock) return;

    const qtyInput = document.getElementById('order-quantity');
    const priceInput = document.getElementById('order-price');
    const qty = parseInt(qtyInput ? qtyInput.value : 0) || 0;
    if (qty <= 0) { this.showToast('请输入买入数量', 'warning'); return; }
    if (stock.market === 'A' && qty % 100 !== 0) { this.showToast('A股买入数量必须为100的整数倍', 'error'); return; }

    // 停牌检查
    if (NewsEngine.isSuspended(code)) { this.showToast('该股票已停牌，暂时无法交易', 'error'); return; }

    // 涨跌停检查
    if (stock.market === 'A' && (Engine.isLimitUp(code) || Engine.isLimitDown(code))) {
      this.showToast('该股票已涨停/跌停，暂时无法交易', 'error'); return;
    }

    const isLimit = this._orderType === 'limit';
    let price;
    if (isLimit) {
      price = parseFloat(priceInput ? priceInput.value : 0);
      if (!price || price <= 0) { this.showToast('请输入有效的委托价格', 'warning'); return; }
      // 限价单加入委托队列
      this._addOrder(code, 'buy', price, qty);
      return;
    } else {
      price = parseFloat(this._applySlippage(sp.price).toFixed(2));
    }

    const amount = price * qty;
    const fee = this._calcFee(amount, stock.market, 'buy', qty);
    const totalCost = amount + fee;
    const account = Store.getAccount();
    if (account.cash < totalCost) { this.showToast('可用资金不足', 'error'); return; }

    // 执行交易
    account.cash -= totalCost;
    Store.setAccount(account);

    // 更新持仓
    const holdings = Store.getHoldings();
    if (holdings[code]) {
      const h = holdings[code];
      h.quantity += qty;
      h.avgCost = ((h.avgCost * (h.quantity - qty)) + amount) / h.quantity;
      // T+1：更新买入日期为今天，使新买的不可卖
      if (stock.market === 'A') h.buyDate = Time.getDateStr();
    } else {
      holdings[code] = {
        code: code,
        quantity: qty,
        avgCost: price,
        market: stock.market,
        buyDate: stock.market === 'A' ? Time.getDateStr() : '',
      };
    }
    Store.setHoldings(holdings);

    // 记录交易
    const trades = Store.getTrades();
    trades.push({
      id: 'T' + Date.now(),
      code: code,
      type: 'buy',
      orderType: 'market',
      price: price,
      shares: qty,
      fee: fee,
      time: Time.getDateStr() + ' ' + Time.getTimeStr(),
      profit: null,
    });
    Store.setTrades(trades);

    this.showToast(`买入 ${stock.name} ${qty}股 @ ${price.toFixed(2)} 成功！`, 'success');
    Sound.playBuy();
    if (qtyInput) qtyInput.value = 0;
    this._updateTradePreview();
    this.updateTopBar();
    this.updateQuotePanel();
  },

  /**
   * 执行卖出
   */
  _executeSell() {
    const code = this._tradeCode || this.selectedCode;
    if (!code) { this.showToast('请先选择股票', 'warning'); return; }
    const sp = Engine.getStockPrice(code);
    const stock = Engine.getStockByCode(code);
    if (!sp || !stock) return;

    const qtyInput = document.getElementById('order-quantity');
    const priceInput = document.getElementById('order-price');
    const qty = parseInt(qtyInput ? qtyInput.value : 0) || 0;
    if (qty <= 0) { this.showToast('请输入卖出数量', 'warning'); return; }
    if (stock.market === 'A' && qty % 100 !== 0) { this.showToast('A股卖出数量必须为100的整数倍', 'error'); return; }

    // 停牌检查
    if (NewsEngine.isSuspended(code)) { this.showToast('该股票已停牌，暂时无法交易', 'error'); return; }

    // 检查可卖数量
    const availableQty = this._getAvailableSellQuantity(code);
    if (qty > availableQty) { this.showToast(`可卖数量不足（A股T+1规则，当日买入次日才可卖出），当前可卖: ${availableQty}股`, 'error'); return; }

    // 涨跌停检查
    if (stock.market === 'A' && (Engine.isLimitUp(code) || Engine.isLimitDown(code))) {
      this.showToast('该股票已涨停/跌停，暂时无法交易', 'error'); return;
    }

    const isLimit = this._orderType === 'limit';
    let price;
    if (isLimit) {
      price = parseFloat(priceInput ? priceInput.value : 0);
      if (!price || price <= 0) { this.showToast('请输入有效的委托价格', 'warning'); return; }
      this._addOrder(code, 'sell', price, qty);
      return;
    } else {
      price = parseFloat(this._applySlippage(sp.price).toFixed(2));
    }

    const amount = price * qty;
    const fee = this._calcFee(amount, stock.market, 'sell', qty);
    const netAmount = amount - fee;

    // 更新账户
    const account = Store.getAccount();
    account.cash += netAmount;
    Store.setAccount(account);

    // 更新持仓
    const holdings = Store.getHoldings();
    const h = holdings[code];
    if (h) {
      const profit = (price - h.avgCost) * qty - fee;
      h.quantity -= qty;
      if (h.quantity <= 0) {
        delete holdings[code];
      }
    }
    Store.setHoldings(holdings);

    // 记录交易
    const trades = Store.getTrades();
    const profit = h ? (price - h.avgCost) * qty - fee : 0;
    trades.push({
      id: 'T' + Date.now(),
      code: code,
      type: 'sell',
      orderType: 'market',
      price: price,
      shares: qty,
      fee: fee,
      time: Time.getDateStr() + ' ' + Time.getTimeStr(),
      profit: profit,
    });
    Store.setTrades(trades);

    this.showToast(`卖出 ${stock.name} ${qty}股 @ ${price.toFixed(2)}，${profit >= 0 ? '盈利' : '亏损'} ${Utils.formatMoney(Math.abs(profit), stock.market)}`, profit >= 0 ? 'success' : 'warning');
    Sound.playSell();
    if (qtyInput) qtyInput.value = 0;
    this._updateTradePreview();
    this.updateTopBar();
    this.updateQuotePanel();
  },

  /**
   * 添加限价委托单
   */
  _addOrder(code, type, price, qty) {
    const orders = Store.getOrders();
    const stock = Engine.getStockByCode(code);
    orders.push({
      id: 'O' + Date.now(),
      code: code,
      type: type,
      targetPrice: price,
      shares: qty,
      createTime: Time.getDateStr() + ' ' + Time.getTimeStr(),
      status: 'pending',
    });
    Store.setOrders(orders);
    this.showToast(`${type === 'buy' ? '买入' : '卖出'}委托已提交: ${stock ? stock.name : code} ${qty}股 @ ${price.toFixed(2)}`, 'info');
    this._renderOrderList();
  },

  /**
   * 检查并执行限价委托单（每个tick调用）
   */
  _checkOrders() {
    const orders = Store.getOrders();
    let changed = false;
    for (let i = orders.length - 1; i >= 0; i--) {
      const o = orders[i];
      if (o.status !== 'pending') continue;
      const sp = Engine.getStockPrice(o.code);
      if (!sp) continue;

      let shouldExecute = false;
      if (o.type === 'buy' && sp.price <= o.targetPrice) shouldExecute = true;
      if (o.type === 'sell' && sp.price >= o.targetPrice) shouldExecute = true;

      if (shouldExecute) {
        // 执行委托
        o.status = 'filled';
        o.filledPrice = sp.price;
        changed = true;

        const stock = Engine.getStockByCode(o.code);
        if (o.type === 'buy') {
          const account = Store.getAccount();
          const fee = this._calcFee(o.shares * sp.price, stock.market, 'buy', o.shares);
          const totalCost = o.shares * sp.price + fee;
          if (account.cash >= totalCost) {
            account.cash -= totalCost;
            Store.setAccount(account);
            const holdings = Store.getHoldings();
            if (holdings[o.code]) {
              const h = holdings[o.code];
              h.quantity += o.shares;
              h.avgCost = ((h.avgCost * (h.quantity - o.shares)) + o.shares * sp.price) / h.quantity;
              if (stock.market === 'A') h.buyDate = Time.getDateStr();
            } else {
              holdings[o.code] = { code: o.code, quantity: o.shares, avgCost: sp.price, market: stock.market, buyDate: stock.market === 'A' ? Time.getDateStr() : '' };
            }
            Store.setHoldings(holdings);
            this.showToast(`委托买入 ${stock.name} ${o.shares}股 @ ${sp.price.toFixed(2)} 已成交！`, 'success');
          } else {
            o.status = 'cancelled';
            this.showToast(`委托买入 ${stock.name} 资金不足，已撤销`, 'error');
          }
        } else {
          const holdings = Store.getHoldings();
          const h = holdings[o.code];
          const fee = this._calcFee(o.shares * sp.price, stock.market, 'sell', o.shares);
          const account = Store.getAccount();
          account.cash += o.shares * sp.price - fee;
          Store.setAccount(account);
          if (h) {
            const profit = (sp.price - h.avgCost) * o.shares - fee;
            h.quantity -= o.shares;
            if (h.quantity <= 0) delete holdings[o.code];
          }
          Store.setHoldings(holdings);
          this.showToast(`委托卖出 ${stock.name} ${o.shares}股 @ ${sp.price.toFixed(2)} 已成交！`, 'success');
        }
      }
    }
    if (changed) {
      Store.setOrders(orders);
      this._renderOrderList();
      this.updateTopBar();
    }
  },

  /**
   * 渲染委托单列表
   */
  _renderOrderList() {
    const container = document.getElementById('order-list');
    if (!container) return;
    const orders = Store.getOrders().filter(o => o.status === 'pending');
    if (orders.length === 0) {
      container.innerHTML = '<div class="empty-hint">暂无委托单</div>';
      return;
    }
    const stock = this._tradeCode ? Engine.getStockByCode(this._tradeCode) : null;
    container.innerHTML = orders.map(o => {
      const s = Engine.getStockByCode(o.code);
      return `<div class="order-item">
        <div class="order-info">
          <div class="order-main" style="color:${o.type === 'buy' ? 'var(--color-up)' : 'var(--color-down)'}">${o.type === 'buy' ? '买入' : '卖出'} ${s ? s.name : o.code}</div>
          <div class="order-detail">${o.shares}股 @ ${o.targetPrice.toFixed(2)} | ${o.createTime}</div>
        </div>
        <button class="order-cancel-btn" onclick="UI._cancelOrder('${o.id}')">撤单</button>
      </div>`;
    }).join('');
  },

  /**
   * 撤销委托单
   */
  _cancelOrder(orderId) {
    const orders = Store.getOrders();
    const order = orders.find(o => o.id === orderId);
    if (order) {
      order.status = 'cancelled';
      Store.setOrders(orders);
      this.showToast('委托已撤销', 'info');
      this._renderOrderList();
    }
  },

  /**
   * 渲染持仓面板
   */
  _renderHoldings() {
    const tbody = document.getElementById('holdings-tbody');
    if (!tbody) return;
    const holdings = Store.getHoldings();
    const codes = Object.keys(holdings);
    if (codes.length === 0) {
      tbody.innerHTML = '<tr><td colspan="9" class="empty-cell">暂无持仓</td></tr>';
      return;
    }
    let totalValue = 0, totalPnl = 0, totalCost = 0;
    const account = Store.getAccount();
    const rows = codes.map(code => {
      const h = holdings[code];
      const sp = Engine.getStockPrice(code);
      const stock = Engine.getStockByCode(code);
      if (!sp || !stock) return '';
      const value = h.quantity * sp.price;
      const cost = h.quantity * h.avgCost;
      const pnl = value - cost;
      const pnlPct = cost > 0 ? pnl / cost : 0;
      const availableQty = this._getAvailableSellQuantity(code);
      const colorClass = pnl > 0 ? 'color-up' : pnl < 0 ? 'color-down' : 'color-flat';
      totalValue += value;
      totalPnl += pnl;
      totalCost += cost;
      return `<tr>
        <td class="stock-name-cell">${stock.name}<span class="stock-code">${code}</span></td>
        <td>${h.quantity}</td>
        <td>${stock.market === 'A' ? availableQty : h.quantity}</td>
        <td>${h.avgCost.toFixed(2)}</td>
        <td class="${colorClass}">${sp.price.toFixed(2)}</td>
        <td class="${colorClass}">${pnl >= 0 ? '+' : ''}${pnl.toFixed(2)}</td>
        <td class="${colorClass}">${Utils.formatPct(pnlPct)}</td>
        <td>${Utils.formatMoney(value, stock.market)}</td>
        <td><button class="table-action-btn sell" onclick="UI.selectStock('${code}');UI.switchTab('trade');UI._updateTradePanel('${code}')">卖出</button></td>
      </tr>`;
    }).join('');
    tbody.innerHTML = rows;

    // 更新持仓汇总
    const valueEl = document.getElementById('holdings-value');
    const pnlEl = document.getElementById('holdings-pnl');
    const cashEl = document.getElementById('holdings-cash');
    const market = this.currentMarket;
    if (valueEl) valueEl.textContent = Utils.formatMoney(totalValue, market);
    if (pnlEl) {
      pnlEl.textContent = Utils.formatMoney(totalPnl, market);
      pnlEl.className = 'summary-item ' + (totalPnl > 0 ? 'color-up' : totalPnl < 0 ? 'color-down' : '');
      const span = pnlEl.querySelector('span:last-child');
      if (span) span.className = totalPnl > 0 ? 'color-up' : totalPnl < 0 ? 'color-down' : '';
    }
    if (cashEl) cashEl.textContent = Utils.formatMoney(account.cash, market);
  },

  /**
   * 收市时撤销所有未成交委托
   */
  _cancelAllPendingOrders() {
    const orders = Store.getOrders();
    let changed = false;
    orders.forEach(o => {
      if (o.status === 'pending') {
        o.status = 'cancelled';
        changed = true;
      }
    });
    if (changed) {
      Store.setOrders(orders);
      this._renderOrderList();
    }
  },

  // ==================== 5.1 涨跌排行榜 ====================
  /** 排行排序字段 */
  _rankSortBy: 'changePct',
  /** 排行排序方向 */
  _rankSortDir: -1, // -1=降序

  /**
   * 渲染涨跌排行榜
   * @param {string} sortBy - 排序字段 'changePct'|'volume'|'turnover'
   */
  _renderRanking(sortBy) {
    if (sortBy) {
      if (this._rankSortBy === sortBy) {
        this._rankSortDir *= -1;
      } else {
        this._rankSortBy = sortBy;
        this._rankSortDir = -1;
      }
    }
    const container = document.getElementById('quote-empty');
    if (!container) return;

    // 获取当前市场所有股票
    let stocks = STOCKS.filter(s => s.market === this.currentMarket);
    const sortField = this._rankSortBy;

    // 计算排序数据
    const stockData = stocks.map(stock => {
      const sp = Engine.stockPrices[stock.code];
      if (!sp) return null;
      const change = sp.price - sp.prevClose;
      const changePct = sp.prevClose > 0 ? change / sp.prevClose : 0;
      return {
        code: stock.code,
        name: stock.name,
        industry: stock.industry,
        price: sp.price,
        change: change,
        changePct: changePct,
        volume: sp.volume,
        amount: sp.amount,
      };
    }).filter(Boolean);

    // 排序
    const dir = this._rankSortDir;
    stockData.sort((a, b) => {
      const va = a[sortField] || 0;
      const vb = b[sortField] || 0;
      return (va - vb) * dir;
    });

    // 生成HTML
    const sortLabel = { changePct: '涨跌幅', volume: '成交量', amount: '成交额' }[sortField] || '涨跌幅';
    let html = `<div class="ranking-panel">
      <div class="ranking-header">
        <h3>涨跌排行</h3>
        <div class="ranking-tabs">
          <button class="rank-tab ${sortField === 'changePct' ? 'active' : ''}" onclick="UI._renderRanking('changePct')">涨跌幅</button>
          <button class="rank-tab ${sortField === 'volume' ? 'active' : ''}" onclick="UI._renderRanking('volume')">成交量</button>
          <button class="rank-tab ${sortField === 'amount' ? 'active' : ''}" onclick="UI._renderRanking('amount')">成交额</button>
        </div>
      </div>
      <table class="data-table ranking-table">
        <thead><tr>
          <th>排名</th><th>股票</th><th>现价</th>
          <th class="sortable" onclick="UI._renderRanking('changePct')">涨跌幅 ${sortField === 'changePct' ? (dir > 0 ? '↑' : '↓') : ''}</th>
          <th>涨跌额</th>
          <th class="sortable" onclick="UI._renderRanking('volume')">成交量 ${sortField === 'volume' ? (dir > 0 ? '↑' : '↓') : ''}</th>
          <th>行业</th>
        </tr></thead>
        <tbody>`;

    stockData.forEach((d, i) => {
      const colorClass = d.change > 0 ? 'color-up' : d.change < 0 ? 'color-down' : 'color-flat';
      html += `<tr class="ranking-row" onclick="UI.selectStock('${d.code}')">
        <td>${i + 1}</td>
        <td class="stock-name-cell">${d.name}<span class="stock-code">${d.code}</span></td>
        <td class="${colorClass}">${d.price.toFixed(2)}</td>
        <td class="${colorClass}">${Utils.formatPct(d.changePct)}</td>
        <td class="${colorClass}">${d.change >= 0 ? '+' : ''}${d.change.toFixed(2)}</td>
        <td>${Utils.formatVolume(d.volume)}</td>
        <td>${d.industry}</td>
      </tr>`;
    });

    html += '</tbody></table></div>';
    container.innerHTML = html;
  },

  // ==================== 5.2 自选股管理 ====================
  /**
   * 渲染自选股列表
   */
  _renderWatchlist() {
    const tbody = document.getElementById('watchlist-tbody');
    if (!tbody) return;
    const watchlist = Store.getWatchlist();
    if (watchlist.length === 0) {
      tbody.innerHTML = '<tr><td colspan="9" class="empty-cell">暂无自选股，请在行情页点击☆添加</td></tr>';
      return;
    }
    let html = '';
    watchlist.forEach(code => {
      const stock = Engine.getStockByCode(code);
      const sp = Engine.stockPrices[code];
      if (!stock || !sp) return;
      const change = sp.price - sp.prevClose;
      const changePct = sp.prevClose > 0 ? change / sp.prevClose : 0;
      const colorClass = change > 0 ? 'color-up' : change < 0 ? 'color-down' : 'color-flat';
      html += `<tr>
        <td class="stock-name-cell" onclick="UI.selectStock('${code}')" style="cursor:pointer">${stock.name}<span class="stock-code">${code}</span></td>
        <td class="${colorClass}">${sp.price.toFixed(2)}</td>
        <td class="${colorClass}">${Utils.formatPct(changePct)}</td>
        <td class="${colorClass}">${change >= 0 ? '+' : ''}${change.toFixed(2)}</td>
        <td>${sp.open.toFixed(2)}</td>
        <td>${sp.high.toFixed(2)}</td>
        <td>${sp.low.toFixed(2)}</td>
        <td>${Utils.formatVolume(sp.volume)}</td>
        <td>
          <button class="table-action-btn buy" onclick="UI.selectStock('${code}');UI.switchTab('trade');UI._updateTradePanel('${code}')">买入</button>
          <button class="table-action-btn sell" onclick="UI._removeWatchlist('${code}')">删除</button>
        </td>
      </tr>`;
    });
    tbody.innerHTML = html;
  },

  /**
   * 从自选股中删除
   */
  _removeWatchlist(code) {
    const watchlist = Store.getWatchlist();
    const idx = watchlist.indexOf(code);
    if (idx >= 0) {
      watchlist.splice(idx, 1);
      Store.setWatchlist(watchlist);
      this._renderWatchlist();
      this.showToast('已从自选移除', 'info');
    }
  },

  // ==================== 5.3 交易历史 ====================
  /**
   * 渲染交易历史列表
   */
  _renderHistory() {
    const tbody = document.getElementById('history-tbody');
    if (!tbody) return;
    let trades = Store.getTrades();
    if (trades.length === 0) {
      tbody.innerHTML = '<tr><td colspan="9" class="empty-cell">暂无交易记录</td></tr>';
      return;
    }

    // 筛选
    const typeFilter = document.getElementById('history-type-filter');
    const searchInput = document.getElementById('history-search');
    const filterType = typeFilter ? typeFilter.value : 'all';
    const filterSearch = searchInput ? searchInput.value.trim().toLowerCase() : '';

    let filtered = trades.slice().reverse(); // 最新在前
    if (filterType !== 'all') {
      filtered = filtered.filter(t => t.type === filterType);
    }
    if (filterSearch) {
      filtered = filtered.filter(t => {
        const stock = Engine.getStockByCode(t.code);
        return t.code.toLowerCase().includes(filterSearch) ||
          (stock && stock.name.toLowerCase().includes(filterSearch));
      });
    }

    let html = '';
    filtered.forEach(t => {
      const stock = Engine.getStockByCode(t.code);
      const name = stock ? stock.name : t.code;
      const isBuy = t.type === 'buy';
      const amount = t.price * t.shares;
      const profitStr = t.profit != null ? (t.profit >= 0 ? '+' : '') + t.profit.toFixed(2) : '--';
      const profitClass = t.profit > 0 ? 'color-up' : t.profit < 0 ? 'color-down' : '';
      html += `<tr>
        <td>${t.time}</td>
        <td class="stock-name-cell">${name}<span class="stock-code">${t.code}</span></td>
        <td style="color:${isBuy ? 'var(--color-up)' : 'var(--color-down)'}">${isBuy ? '买入' : '卖出'}</td>
        <td>${t.orderType === 'market' ? '市价' : '限价'}</td>
        <td>${t.price.toFixed(2)}</td>
        <td>${t.shares}</td>
        <td>${Utils.formatMoney(amount, stock ? stock.market : 'A')}</td>
        <td>${Utils.formatMoney(t.fee, stock ? stock.market : 'A')}</td>
        <td class="${profitClass}">${profitStr}</td>
      </tr>`;
    });
    tbody.innerHTML = html;
  },

  // ==================== 5.4 收益分析 ====================
  /**
   * 渲染收益分析面板
   */
  _renderAnalysis() {
    const account = Store.getAccount();
    const trades = Store.getTrades();
    const dailyAssets = account.dailyAssets || [];

    // 1. 总收益率
    const totalAssets = account.totalAssets || account.cash;
    const initialAssets = account.initialAssets || CONFIG.initialCash;
    const totalReturn = initialAssets > 0 ? (totalAssets - initialAssets) / initialAssets : 0;

    // 2. 年化收益率
    const simDays = dailyAssets.length || 1;
    const annualReturn = simDays > 0 ? (Math.pow(1 + totalReturn, 252 / simDays) - 1) : 0;

    // 3. 交易胜率
    const sellTrades = trades.filter(t => t.type === 'sell' && t.profit != null);
    const winTrades = sellTrades.filter(t => t.profit > 0);
    const winRate = sellTrades.length > 0 ? winTrades.length / sellTrades.length : 0;

    // 4. 盈亏比
    const avgWin = winTrades.length > 0 ? winTrades.reduce((s, t) => s + t.profit, 0) / winTrades.length : 0;
    const loseTrades = sellTrades.filter(t => t.profit < 0);
    const avgLoss = loseTrades.length > 0 ? Math.abs(loseTrades.reduce((s, t) => s + t.profit, 0) / loseTrades.length) : 0;
    const profitRatio = avgLoss > 0 ? avgWin / avgLoss : avgWin > 0 ? Infinity : 0;

    // 5. 最大回撤
    let maxDrawdown = 0;
    let peak = 0;
    for (const d of dailyAssets) {
      if (d.totalAssets > peak) peak = d.totalAssets;
      const dd = peak > 0 ? (peak - d.totalAssets) / peak : 0;
      if (dd > maxDrawdown) maxDrawdown = dd;
    }

    // 6. 平均持仓天数（简化计算：从买入到卖出的平均天数）
    let avgHoldDays = 0;
    const buyDates = {};
    let totalHoldDays = 0;
    let holdCount = 0;
    trades.forEach(t => {
      if (t.type === 'buy') {
        if (!buyDates[t.code]) buyDates[t.code] = [];
        buyDates[t.code].push(t.time);
      } else if (t.type === 'sell' && buyDates[t.code] && buyDates[t.code].length > 0) {
        const buyTime = buyDates[t.code].shift();
        const days = Math.max(1, Math.round((new Date(t.time) - new Date(buyTime)) / 86400000));
        totalHoldDays += days;
        holdCount++;
      }
    });
    avgHoldDays = holdCount > 0 ? (totalHoldDays / holdCount) : 0;

    // 7. 夏普比率（简化：日收益率的均值/标准差 * sqrt(252)）
    let sharpe = 0;
    if (dailyAssets.length > 2) {
      const returns = [];
      for (let i = 1; i < dailyAssets.length; i++) {
        const prev = dailyAssets[i - 1].totalAssets;
        if (prev > 0) returns.push((dailyAssets[i].totalAssets - prev) / prev);
      }
      if (returns.length > 0) {
        const mean = returns.reduce((s, r) => s + r, 0) / returns.length;
        const variance = returns.reduce((s, r) => s + (r - mean) * (r - mean), 0) / returns.length;
        const stdDev = Math.sqrt(variance);
        sharpe = stdDev > 0 ? (mean / stdDev) * Math.sqrt(252) : 0;
      }
    }

    // 8. 交易次数
    const tradeCount = trades.length;

    // 更新指标显示
    const setMetric = (id, value) => {
      const el = document.getElementById(id);
      if (el) el.textContent = value;
    };
    setMetric('metric-total-return', Utils.formatPct(totalReturn));
    setMetric('metric-annual-return', Utils.formatPct(annualReturn));
    setMetric('metric-win-rate', Utils.formatPct(winRate));
    setMetric('metric-profit-ratio', profitRatio === Infinity ? '∞' : profitRatio.toFixed(2));
    setMetric('metric-max-drawdown', Utils.formatPct(maxDrawdown));
    setMetric('metric-avg-days', Math.round(avgHoldDays) + '天');
    setMetric('metric-sharpe', sharpe.toFixed(2));
    setMetric('metric-trade-count', tradeCount + '次');

    // 颜色
    const metricIds = [
      ['metric-total-return', totalReturn],
      ['metric-annual-return', annualReturn],
      ['metric-win-rate', winRate - 0.5],
      ['metric-max-drawdown', -maxDrawdown],
    ];
    metricIds.forEach(([id, val]) => {
      const el = document.getElementById(id);
      if (el) el.style.color = val > 0 ? 'var(--color-up)' : val < 0 ? 'var(--color-down)' : 'var(--text-primary)';
    });

    // 绘制资产曲线
    this._drawAnalysisChart(dailyAssets);

    // 添加导出/导入/重置按钮
    this._ensureAnalysisButtons();
  },

  /**
   * 绘制资产曲线图
   */
  _drawAnalysisChart(dailyAssets) {
    const canvas = document.getElementById('analysis-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const w = rect.width;
    const h = 280;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#0a0e14';
    ctx.fillRect(0, 0, w, h);

    if (dailyAssets.length < 2) {
      ctx.fillStyle = '#5a6577';
      ctx.font = '14px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('至少需要2个交易日数据才能绘制曲线', w / 2, h / 2);
      return;
    }

    const p = { top: 20, right: 60, bottom: 30, left: 10 };
    const plotW = w - p.left - p.right;
    const plotH = h - p.top - p.bottom;

    const values = dailyAssets.map(d => d.totalAssets);
    const minV = Math.min(...values);
    const maxV = Math.max(...values);
    const range = maxV - minV || maxV * 0.01;
    const yMin = minV - range * 0.1;
    const yMax = maxV + range * 0.1;

    const toX = (i) => p.left + (i / (dailyAssets.length - 1)) * plotW;
    const toY = (v) => p.top + plotH * (1 - (v - yMin) / (yMax - yMin));

    // 网格
    ctx.strokeStyle = '#1e2a3a';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= 4; i++) {
      const y = p.top + (plotH * i / 4);
      ctx.beginPath();
      ctx.moveTo(p.left, y);
      ctx.lineTo(p.left + plotW, y);
      ctx.stroke();
    }

    // 初始资金虚线
    const initY = toY(CONFIG.initialCash);
    ctx.strokeStyle = '#5a6577';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(p.left, initY);
    ctx.lineTo(p.left + plotW, initY);
    ctx.stroke();
    ctx.setLineDash([]);

    // 填充区域
    const lastVal = values[values.length - 1];
    const isUp = lastVal >= CONFIG.initialCash;
    const gradient = ctx.createLinearGradient(0, p.top, 0, p.top + plotH);
    if (isUp) {
      gradient.addColorStop(0, 'rgba(239,68,68,0.3)');
      gradient.addColorStop(1, 'rgba(239,68,68,0.0)');
    } else {
      gradient.addColorStop(0, 'rgba(34,197,94,0.3)');
      gradient.addColorStop(1, 'rgba(34,197,94,0.0)');
    }
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.moveTo(toX(0), toY(values[0]));
    for (let i = 1; i < values.length; i++) {
      ctx.lineTo(toX(i), toY(values[i]));
    }
    ctx.lineTo(toX(values.length - 1), p.top + plotH);
    ctx.lineTo(toX(0), p.top + plotH);
    ctx.closePath();
    ctx.fill();

    // 曲线
    ctx.strokeStyle = isUp ? '#ef4444' : '#22c55e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i < values.length; i++) {
      const x = toX(i);
      const y = toY(values[i]);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // 价格标签
    ctx.fillStyle = '#8b949e';
    ctx.font = '10px monospace';
    ctx.textAlign = 'right';
    for (let i = 0; i <= 4; i++) {
      const v = yMax - (yMax - yMin) * (i / 4);
      const y = p.top + (plotH * i / 4);
      ctx.fillText(Utils.formatMoney(v, 'A'), w - 5, y + 3);
    }

    // 日期标签
    ctx.textAlign = 'center';
    const step = Math.max(Math.floor(dailyAssets.length / 5), 1);
    for (let i = 0; i < dailyAssets.length; i += step) {
      ctx.fillText(dailyAssets[i].date.slice(5), toX(i), h - p.bottom + 15);
    }
  },

  /**
   * 确保分析面板有导出/导入/重置按钮
   */
  _ensureAnalysisButtons() {
    const panel = document.getElementById('panel-analysis');
    if (!panel || document.getElementById('analysis-actions')) return;
    const div = document.createElement('div');
    div.id = 'analysis-actions';
    div.className = 'analysis-actions';
    div.innerHTML = `
      <button class="action-btn" onclick="UI._exportCSV()">📊 导出CSV</button>
      <button class="action-btn" onclick="UI._exportSave()">💾 导出存档</button>
      <button class="action-btn" onclick="UI._importSave()">📂 导入存档</button>
      <button class="action-btn danger" onclick="UI._resetAccount()">🔄 重置账户</button>
    `;
    panel.appendChild(div);
  },

  // ==================== 5.6 价格预警 ====================
  /**
   * 检查价格预警（每个tick调用）
   */
  _checkAlerts() {
    const alerts = Store.getAlerts();
    let changed = false;
    for (let i = alerts.length - 1; i >= 0; i--) {
      const a = alerts[i];
      if (a.triggered) continue;
      const sp = Engine.stockPrices[a.code];
      if (!sp) continue;
      let triggered = false;
      if (a.condition === 'above' && sp.price >= a.value) triggered = true;
      if (a.condition === 'below' && sp.price <= a.value) triggered = true;
      if (triggered) {
        a.triggered = true;
        changed = true;
        const stock = Engine.getStockByCode(a.code);
        const name = stock ? stock.name : a.code;
        this.showToast(`⚠️ 预警触发：${name} 价格${a.condition === 'above' ? '突破' : '跌破'} ${a.value.toFixed(2)}，当前 ${sp.price.toFixed(2)}`, 'warning');
        Sound.playAlert();
      }
    }
    if (changed) Store.setAlerts(alerts);
  },

  /**
   * 显示设置预警对话框
   */
  _showAlertDialog() {
    const code = this.selectedCode;
    if (!code) { this.showToast('请先选择股票', 'warning'); return; }
    const sp = Engine.stockPrices[code];
    const stock = Engine.getStockByCode(code);
    if (!sp || !stock) return;

    // 创建简易对话框
    const overlay = document.createElement('div');
    overlay.className = 'dialog-overlay';
    overlay.innerHTML = `<div class="dialog-box">
      <h3>设置价格预警 - ${stock.name}</h3>
      <p>当前价: ${sp.price.toFixed(2)}</p>
      <div class="dialog-form">
        <label><input type="radio" name="alert-cond" value="above" checked> 价格高于</label>
        <label><input type="radio" name="alert-cond" value="below"> 价格低于</label>
        <input type="number" id="alert-price-input" step="0.01" value="${sp.price.toFixed(2)}" placeholder="目标价格">
      </div>
      <div class="dialog-buttons">
        <button class="action-btn" onclick="UI._confirmAlert()">确认</button>
        <button class="action-btn" onclick="this.closest('.dialog-overlay').remove()">取消</button>
      </div>
      <div class="existing-alerts" id="existing-alerts"></div>
    </div>`;
    document.body.appendChild(overlay);

    // 显示已有预警
    const alerts = Store.getAlerts().filter(a => a.code === code && !a.triggered);
    const existEl = document.getElementById('existing-alerts');
    if (existEl && alerts.length > 0) {
      existEl.innerHTML = '<h4>已有预警</h4>' + alerts.map(a =>
        `<div class="alert-item">${a.condition === 'above' ? '高于' : '低于'} ${a.value.toFixed(2)} <button onclick="UI._removeAlert('${a.id}')">删除</button></div>`
      ).join('');
    }
  },

  /** 确认添加预警 */
  _confirmAlert() {
    const code = this.selectedCode;
    if (!code) return;
    const priceInput = document.getElementById('alert-price-input');
    const condRadio = document.querySelector('input[name="alert-cond"]:checked');
    const price = parseFloat(priceInput ? priceInput.value : 0);
    const condition = condRadio ? condRadio.value : 'above';
    if (!price || price <= 0) { this.showToast('请输入有效的目标价格', 'warning'); return; }

    const alerts = Store.getAlerts();
    alerts.push({
      id: 'A' + Date.now(),
      code: code,
      type: 'price',
      condition: condition,
      value: price,
      triggered: false,
    });
    Store.setAlerts(alerts);
    this.showToast(`预警已设置：${condition === 'above' ? '高于' : '低于'} ${price.toFixed(2)}`, 'success');
    document.querySelector('.dialog-overlay')?.remove();
  },

  /** 删除预警 */
  _removeAlert(alertId) {
    const alerts = Store.getAlerts().filter(a => a.id !== alertId);
    Store.setAlerts(alerts);
    document.querySelector('.dialog-overlay')?.remove();
    this.showToast('预警已删除', 'info');
  },

  // ==================== 5.7 行业板块 ====================
  /**
   * 渲染行业板块视图
   */
  _renderIndustrySectors() {
    const container = document.getElementById('quote-empty');
    if (!container) return;

    const stocks = STOCKS.filter(s => s.market === this.currentMarket);
    const sectors = {};

    stocks.forEach(stock => {
      if (!sectors[stock.industry]) {
        sectors[stock.industry] = { name: stock.industry, stocks: [], totalChangePct: 0, count: 0 };
      }
      const sp = Engine.stockPrices[stock.code];
      if (sp) {
        const changePct = sp.prevClose > 0 ? (sp.price - sp.prevClose) / sp.prevClose : 0;
        sectors[stock.industry].stocks.push({ ...stock, price: sp.price, changePct });
        sectors[stock.industry].totalChangePct += changePct;
        sectors[stock.industry].count++;
      }
    });

    // 计算平均涨跌幅并排序
    const sectorList = Object.values(sectors).map(s => ({
      ...s,
      avgChangePct: s.count > 0 ? s.totalChangePct / s.count : 0,
    })).sort((a, b) => b.avgChangePct - a.avgChangePct);

    let html = `<div class="ranking-panel">
      <div class="ranking-header">
        <h3>行业板块</h3>
      </div>
      <div class="sector-grid">`;

    sectorList.forEach(s => {
      const colorClass = s.avgChangePct > 0 ? 'color-up' : s.avgChangePct < 0 ? 'color-down' : 'color-flat';
      html += `<div class="sector-card ${colorClass}" onclick="UI._showSectorStocks('${s.name}')">
        <div class="sector-name">${s.name}</div>
        <div class="sector-change ${colorClass}">${Utils.formatPct(s.avgChangePct)}</div>
        <div class="sector-count">${s.count}只</div>
        <div class="sector-stocks-mini">${s.stocks.slice(0, 3).map(st =>
          `<span class="${st.changePct > 0 ? 'color-up' : st.changePct < 0 ? 'color-down' : ''}">${st.name}</span>`
        ).join(' ')}</div>
      </div>`;
    });

    html += '</div></div>';
    container.innerHTML = html;
  },

  /**
   * 显示某行业下的股票列表
   */
  _showSectorStocks(industry) {
    const container = document.getElementById('quote-empty');
    if (!container) return;

    const stocks = STOCKS.filter(s => s.market === this.currentMarket && s.industry === industry);
    const stockData = stocks.map(stock => {
      const sp = Engine.stockPrices[stock.code];
      if (!sp) return null;
      const change = sp.price - sp.prevClose;
      const changePct = sp.prevClose > 0 ? change / sp.prevClose : 0;
      return { ...stock, price: sp.price, change, changePct, volume: sp.volume };
    }).filter(Boolean).sort((a, b) => b.changePct - a.changePct);

    let html = `<div class="ranking-panel">
      <div class="ranking-header">
        <h3><span style="cursor:pointer;color:#8b949e" onclick="UI._renderIndustrySectors()">← 返回板块</span> ${industry}</h3>
      </div>
      <table class="data-table ranking-table">
        <thead><tr><th>股票</th><th>现价</th><th>涨跌幅</th><th>涨跌额</th><th>成交量</th></tr></thead>
        <tbody>`;

    stockData.forEach(d => {
      const colorClass = d.change > 0 ? 'color-up' : d.change < 0 ? 'color-down' : 'color-flat';
      html += `<tr class="ranking-row" onclick="UI.selectStock('${d.code}')">
        <td class="stock-name-cell">${d.name}<span class="stock-code">${d.code}</span></td>
        <td class="${colorClass}">${d.price.toFixed(2)}</td>
        <td class="${colorClass}">${Utils.formatPct(d.changePct)}</td>
        <td class="${colorClass}">${d.change >= 0 ? '+' : ''}${d.change.toFixed(2)}</td>
        <td>${Utils.formatVolume(d.volume)}</td>
      </tr>`;
    });

    html += '</tbody></table></div>';
    container.innerHTML = html;
  },

  // ==================== 新闻历史 ====================
  /**
   * 渲染新闻历史面板（在行情Tab中以子视图显示）
   */
  _renderNewsHistory() {
    const panel = document.getElementById('panel-quote');
    if (!panel) return;
    this._ensureQuoteSubNav();

    // 隐藏行情详情，显示历史列表
    const quoteEmpty = document.getElementById('quote-empty');
    const quoteDetail = document.getElementById('quote-detail');
    if (quoteEmpty) quoteEmpty.style.display = 'none';
    if (quoteDetail) quoteDetail.style.display = 'none';

    // 移除已有的行业/排行容器
    ['industry-container', 'ranking-container', 'news-history-container'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.remove();
    });

    const container = document.createElement('div');
    container.id = 'news-history-container';
    container.className = 'news-history-container';

    const allNews = NewsEngine.newsHistory;
    if (allNews.length === 0) {
      container.innerHTML = `
        <h3>📰 新闻资讯</h3>
        <div class="empty-hint">暂无新闻，等待交易日开始后自动生成</div>
      `;
      panel.appendChild(container);
      return;
    }

    // 按时间倒序排列
    const sorted = [...allNews].reverse();

    let html = `<h3>📰 新闻资讯 <span class="news-count">${sorted.length}条</span></h3>`;
    html += '<div class="news-list">';
    sorted.forEach(news => {
      const impactClass = news.impact > 0.01 ? 'positive' : news.impact < -0.01 ? 'negative' : 'neutral';
      const impactLabel = news.impact > 0.01 ? '利好' : news.impact < -0.01 ? '利空' : '中性';
      const timeStr = news.time || '';
      const typeLabel = news.type === 'corporate' ? '个股' : news.type === 'industry' ? '行业' : '市场';

      html += `
        <div class="news-item-row ${impactClass}" ${news.code ? `onclick="UI.selectStock('${news.code}')"` : ''}>
          <div class="news-item-left">
            <span class="news-type-tag ${news.type}">${typeLabel}</span>
            <span class="news-impact-tag ${impactClass}">${impactLabel}</span>
          </div>
          <div class="news-item-content">
            <div class="news-item-title">${news.title}</div>
            ${news.code ? `<div class="news-item-stock">${news.code} ${news.stockName || ''}</div>` : ''}
          </div>
          <div class="news-item-right">
            ${typeof news.impact === 'number' ? `<span class="news-impact-val ${impactClass}">${news.impact > 0 ? '+' : ''}${(news.impact * 100).toFixed(1)}%</span>` : ''}
            <span class="news-item-time">${timeStr}</span>
          </div>
        </div>
      `;
    });
    html += '</div>';

    container.innerHTML = html;
    panel.appendChild(container);
  },

  // ==================== 6.2 新手引导 ====================
  /**
   * 显示新手引导
   */
  _showOnboarding() {
    const meta = Store.getMeta();
    if (meta.hasOnboarded) return;

    const steps = [
      { title: '欢迎使用股票模拟器！', text: '这是一个模拟A股和美股交易的应用。所有数据均为模拟数据，不涉及真实交易。', target: '.logo' },
      { title: '浏览股票行情', text: '点击左侧股票列表查看详情，支持搜索和按行业分组浏览。使用★按钮添加自选股。', target: '.sidebar' },
      { title: '开始交易', text: '选择股票后，切换到"交易"Tab进行买入/卖出。初始资金100万，A股100股起买，支持市价单和限价单。', target: '#tab-nav' },
    ];

    let step = 0;
    const overlay = document.createElement('div');
    overlay.className = 'onboarding-overlay';
    overlay.id = 'onboarding-overlay';

    const showStep = () => {
      const s = steps[step];
      overlay.innerHTML = `<div class="onboarding-mask">
        <div class="onboarding-card">
          <div class="onboarding-step">第 ${step + 1}/${steps.length} 步</div>
          <h3>${s.title}</h3>
          <p>${s.text}</p>
          <div class="onboarding-buttons">
            ${step > 0 ? '<button class="action-btn" id="ob-prev">上一步</button>' : ''}
            ${step < steps.length - 1
              ? '<button class="action-btn primary" id="ob-next">下一步</button>'
              : '<button class="action-btn primary" id="ob-finish">开始使用</button>'
            }
          </div>
        </div>
      </div>`;
      document.body.appendChild(overlay);

      const prevBtn = document.getElementById('ob-prev');
      const nextBtn = document.getElementById('ob-next');
      const finishBtn = document.getElementById('ob-finish');
      if (prevBtn) prevBtn.onclick = () => { step--; showStep(); };
      if (nextBtn) nextBtn.onclick = () => { step++; showStep(); };
      if (finishBtn) finishBtn.onclick = () => {
        overlay.remove();
        const m = Store.getMeta();
        m.hasOnboarded = true;
        Store.setMeta(m);
      };
    };
    showStep();
  },

  // ==================== 6.3 数据导出CSV ====================
  /**
   * 导出交易记录为CSV
   */
  _exportCSV() {
    const trades = Store.getTrades();
    if (trades.length === 0) { this.showToast('暂无交易记录可导出', 'warning'); return; }

    let csv = '\uFEFF时间,股票代码,股票名称,方向,委托类型,成交价,数量,金额,手续费,盈亏\n';
    trades.forEach(t => {
      const stock = Engine.getStockByCode(t.code);
      const name = stock ? stock.name : t.code;
      const amount = (t.price * t.shares).toFixed(2);
      const profit = t.profit != null ? t.profit.toFixed(2) : '';
      csv += `${t.time},${t.code},${name},${t.type === 'buy' ? '买入' : '卖出'},${t.orderType === 'market' ? '市价' : '限价'},${t.price.toFixed(2)},${t.shares},${amount},${t.fee.toFixed(2)},${profit}\n`;
    });

    this._downloadFile(csv, '交易记录_' + Utils.getDateStr(Date.now()) + '.csv', 'text/csv;charset=utf-8');
    this.showToast('CSV导出成功', 'success');
  },

  // ==================== 6.4 数据导入/导出存档 ====================
  /**
   * 导出存档为JSON文件
   */
  _exportSave() {
    const data = Store.exportAll();
    this._downloadFile(data, '股票模拟器存档_' + Utils.getDateStr(Date.now()) + '.json', 'application/json');
    this.showToast('存档导出成功', 'success');
  },

  /**
   * 导入存档
   */
  _importSave() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const success = Store.importAll(ev.target.result);
        if (success) {
          this.showToast('存档导入成功，页面将刷新', 'success');
          setTimeout(() => location.reload(), 1000);
        } else {
          this.showToast('存档导入失败，文件格式错误', 'error');
        }
      };
      reader.readAsText(file);
    };
    input.click();
  },

  // ==================== 6.5 账户重置 ====================
  /**
   * 重置账户
   */
  _resetAccount() {
    if (!confirm('确定要重置所有数据吗？此操作不可恢复！')) return;
    if (!confirm('再次确认：将清空所有持仓、交易记录、自选股等数据，恢复初始状态。')) return;
    Store.clearAll();
    this.showToast('账户已重置，页面将刷新', 'info');
    setTimeout(() => location.reload(), 1000);
  },

  /**
   * 通用文件下载
   * @param {string} content - 文件内容
   * @param {string} filename - 文件名
   * @param {string} mimeType - MIME类型
   */
  _downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  },

  /**
   * 显示排行/板块子视图按钮（行情面板顶部）
   */
  _ensureQuoteSubNav() {
    const panel = document.getElementById('panel-quote');
    if (!panel || document.getElementById('quote-sub-nav')) return;
    const nav = document.createElement('div');
    nav.id = 'quote-sub-nav';
    nav.className = 'quote-sub-nav';
    nav.innerHTML = `
      <button class="sub-nav-btn" onclick="UI._renderRanking()">📊 涨跌排行</button>
      <button class="sub-nav-btn" onclick="UI._renderIndustrySectors()">🏭 行业板块</button>
      <button class="sub-nav-btn" onclick="UI._renderNewsHistory()">📰 资讯</button>
      <button class="sub-nav-btn" onclick="UI._showAlertDialog()">🔔 设置预警</button>
    `;
    // 插入到quote-detail之前
    const quoteDetail = document.getElementById('quote-detail');
    if (quoteDetail) {
      panel.insertBefore(nav, quoteDetail);
    } else {
      panel.insertBefore(nav, panel.firstChild);
    }
  },
};

// ==================== 事件处理 (Events) ====================
// 已在UI._bindEvents中实现

// ==================== 主循环与初始化 (App) ====================
const App = {
  /** 主循环定时器 */
  _timer: null,

  /**
   * 入口函数
   */
  init() {
    console.log('股票模拟器初始化中...');

    // 1. 初始化localStorage数据
    Store.init();

    // 2. 初始化价格引擎（生成历史K线）
    Engine.init();

    // 3. 跨会话连续性：检测离线天数，补生成K线
    this._checkOfflineGap();

    // 4. 初始化时间系统
    Time.init();

    // 5. 数据清理
    Store.cleanupData();

    // 6. 初始化UI（绑定事件，首次渲染）
    UI.init();

    // 7. 显示欢迎消息
    UI.showToast('欢迎使用股票模拟器！', 'success');
    UI.updateNewsTicker('欢迎使用股票模拟器，点击左侧股票开始交易！', 'neutral');

    // 8. 新手引导
    UI._showOnboarding();

    // 9. 启动主循环
    this._timer = setInterval(() => this.mainLoop(), 1000);

    console.log('初始化完成，共加载 ' + STOCKS.length + ' 只股票');
  },

  /**
   * 主循环（每秒调用）
   */
  mainLoop() {
    // 1. 推进时间
    Time.tick();

    // 2. 如果在交易时间，更新价格
    if (Time.isTradingHours()) {
      Engine.tick();
      // 检查限价委托单
      UI._checkOrders();
    }

    // 3. 更新UI
    this.updateUI();
  },

  /**
   * 每秒更新所有UI元素
   */
  updateUI() {
    // 更新指数卡片
    UI.updateIndexCards();

    // 更新股票列表（只更新变化的元素）
    UI.updateStockList();

    // 更新顶部栏
    UI.updateTopBar();

    // 更新行情面板
    if (UI.selectedCode) {
      UI.updateQuotePanel();
      Chart.render();
    }

    // 更新持仓面板（如果在持仓Tab）
    if (UI.activeTab === 'holdings') {
      UI._renderHoldings();
    }

    // 更新自选面板（如果在自选Tab）
    if (UI.activeTab === 'watchlist') {
      UI._renderWatchlist();
    }

    // 检查价格预警
    UI._checkAlerts();
  },

  /**
   * 跨会话连续性：检测离线天数，自动补生成K线
   */
  _checkOfflineGap() {
    const meta = Store.getMeta();
    if (!meta.lastDate) return;
    const lastDate = new Date(meta.lastDate);
    const now = CONFIG.startDate;
    const diffMs = now.getTime() - lastDate.getTime();
    const diffDays = Math.floor(diffMs / 86400000);
    if (diffDays <= 1) return;

    // 离线超过1天，补生成K线
    const gapDays = Math.min(diffDays - 1, 30); // 最多补30天
    console.log(`离线${diffDays}天，补生成${gapDays}天K线数据`);

    for (const stock of STOCKS) {
      const klineData = Store.getKLine(stock.code);
      if (klineData.length === 0) continue;
      const lastKline = klineData[klineData.length - 1];
      let price = lastKline[4];
      const dt = 1 / CONFIG.tradingDaysPerYear;
      const sigma = stock.volatility;

      for (let i = 0; i < gapDays; i++) {
        const dayDate = new Date(lastDate.getTime() + (i + 1) * 86400000);
        if (!Utils.isTradingDay(dayDate)) continue;
        const rand = Utils.randn();
        const ret = (CONFIG.drift - 0.5 * sigma * sigma) * dt + sigma * Math.sqrt(dt) * rand;
        const closePrice = parseFloat((price * Math.exp(ret)).toFixed(2));
        const openPrice = parseFloat((price * (1 + Utils.randn() * sigma * Math.sqrt(dt) * 0.3)).toFixed(2));
        const highPrice = parseFloat((Math.max(openPrice, closePrice) * (1 + Math.abs(Utils.randn()) * sigma * Math.sqrt(dt) * 0.2)).toFixed(2));
        const lowPrice = parseFloat((Math.min(openPrice, closePrice) * (1 - Math.abs(Utils.randn()) * sigma * Math.sqrt(dt) * 0.2)).toFixed(2));
        const vol = Math.floor((stock.initPrice < 50 ? 500000 : stock.initPrice < 200 ? 200000 : 80000) * (0.5 + Math.random()));
        klineData.push([dayDate.getTime(), openPrice, highPrice, lowPrice, closePrice, vol]);
        price = closePrice;
      }
      Store.setKLine(stock.code, klineData);
    }
    console.log('K线补生成完成');
  },
};

// ==================== 启动 ====================
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
