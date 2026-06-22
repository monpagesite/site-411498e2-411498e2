// Site content and data for 川味小馆 (Sichuan Restaurant)

export const siteContent = {
  // Header & Navigation
  header: {
    logoMain: "川味小馆",
    logoSub: "Authentic Sichuan Cuisine",
    nav: [
      { label: "招牌菜单", href: "#menu" },
      { label: "关于我们", href: "#about" },
      { label: "位置", href: "#location" },
      { label: "预订", href: "#contact" },
    ],
    ctaButton: "立即预订",
  },

  // Hero Section
  hero: {
    badge: "20年川菜经验",
    headline: {
      line1: "正宗川味",
      line2: "麻辣鲜香",
    },
    subtext:
      "20年川菜老师傅掌勺，每日新鲜食材，地道家常味——实惠价格吃到正宗川菜。",
    primaryCta: "立即预订",
    secondaryCta: "查看菜单",
    trustIndicator: "⭐⭐⭐⭐⭐ 本地食客推荐 • 每日限量供应",
    todaySpecial: "今日特价",
    // Hero image - spicy Sichuan dish
    heroImage:
      "https://images.unsplash.com/photo-1580959375944-e93ff4ba947c?auto=format&fit=crop&w=1600&q=80",
    heroImageAlt: "正宗麻辣川菜 - 麻婆豆腐",
  },

  // Signature Dishes Section
  signatureDishes: {
    overline: "SIGNATURE DISHES",
    heading: "招牌菜单",
    subtext: "20年川菜师傅精选，每道菜都是经典家常味",
    dishes: [
      {
        id: 1,
        name: "麻婆豆腐",
        description: "四川经典，麻辣鲜香，嫩滑豆腐配上香浓肉末",
        spiceLevel: "中辣",
        price: "¥38",
        badge: "招牌",
        featured: true,
        image:
          "https://images.unsplash.com/photo-1587735243615-c03f25aaff15?auto=format&fit=crop&w=800&q=80",
        alt: "麻婆豆腐 - 招牌菜",
      },
      {
        id: 2,
        name: "水煮鱼",
        description: "鲜嫩鱼片，麻辣汤底，配上豆芽黄瓜，香辣过瘾",
        spiceLevel: "重辣",
        price: "¥68",
        badge: "热卖",
        featured: false,
        image:
          "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80",
        alt: "水煮鱼 - 经典川菜",
      },
      {
        id: 3,
        name: "宫保鸡丁",
        description: "鸡肉鲜嫩，花生香脆，酸甜微辣，下饭好菜",
        spiceLevel: "微辣",
        price: "¥45",
        badge: null,
        featured: false,
        image:
          "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80",
        alt: "宫保鸡丁",
      },
      {
        id: 4,
        name: "回锅肉",
        description: "五花肉炒青蒜，肥而不腻，香气四溢，家常必备",
        spiceLevel: "微辣",
        price: "¥52",
        badge: "招牌",
        featured: true,
        image:
          "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=800&q=80",
        alt: "回锅肉 - 家常必备",
      },
      {
        id: 5,
        name: "夫妻肺片",
        description: "牛肉牛杂，麻辣鲜香，薄如纸片，口感丰富",
        spiceLevel: "中辣",
        price: "¥42",
        badge: "热卖",
        featured: false,
        image:
          "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=800&q=80",
        alt: "夫妻肺片",
      },
    ],
  },

  // Why Choose Us Section
  whyChooseUs: {
    overline: "WHY CHOOSE US",
    heading: "为什么选择川味小馆",
    subtext: "20年匠心传承，只为给您最地道的川菜体验",
    features: [
      {
        id: 1,
        icon: "ChefHat",
        title: "20年川菜师傅",
        description: "从四川来的老师傅，手艺地道，每道菜都是经典川味",
        highlight: "师傅来自四川成都，拥有国家高级烹饪师资格",
      },
      {
        id: 2,
        icon: "Leaf",
        title: "每日新鲜食材",
        description: "每天清晨采购新鲜食材，确保菜品质量和口感",
        highlight: "与本地农场合作，蔬菜肉类当日配送",
      },
      {
        id: 3,
        icon: "Flame",
        title: "地道川味配方",
        description: "秘制辣椒油，正宗郫县豆瓣酱，还原最正宗的川菜味道",
        highlight: "所有调料从四川直接采购，保证原汁原味",
      },
      {
        id: 4,
        icon: "Heart",
        title: "实惠家常价格",
        description: "不搞花架子，实实在在的价格，让您吃得放心满意",
        highlight: "人均消费50-80元，性价比极高",
      },
    ],
  },

  // Location & Hours Section
  location: {
    overline: "VISIT US",
    heading: "位置 & 营业时间",
    subtext: "欢迎光临，建议提前预订以免等位",
    address: {
      title: "地址",
      line1: "市中心美食街88号",
      line2: "地铁2号线美食站A出口步行3分钟",
      mapUrl: "#", // Placeholder since no real address provided
    },
    hours: {
      title: "营业时间",
      weekday: {
        label: "周一至周五",
        lunch: "午餐: 11:00 - 14:00",
        dinner: "晚餐: 17:00 - 21:30",
      },
      weekend: {
        label: "周末",
        hours: "11:00 - 22:00",
      },
      note: "最后点餐时间为打烊前30分钟",
    },
    phone: "138-0000-0000",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80",
    imageAlt: "川味小馆餐厅环境",
  },

  // Contact / Booking Section
  contact: {
    overline: "RESERVE A TABLE",
    heading: "预订座位",
    subtext: "电话预订或直接到店，我们期待您的光临",
    ctaPrimary: "电话预订",
    ctaSecondary: "查看地图",
    phone: "138-0000-0000",
    wechat: "chuanweixiaoguan88",
    note: "每日限量供应，建议提前1天预订",
    popularTimes: "高峰时段：周末晚餐 18:00-20:00",
  },

  // Footer
  footer: {
    logoMain: "川味小馆",
    logoSub: "正宗川味 · 麻辣鲜香",
    tagline: "20年川菜经验，用心做好每一道菜",
    quickLinks: {
      title: "快捷链接",
      links: [
        { label: "招牌菜单", href: "#menu" },
        { label: "关于我们", href: "#about" },
        { label: "位置", href: "#location" },
        { label: "预订", href: "#contact" },
      ],
    },
    contact: {
      title: "联系我们",
      phone: "138-0000-0000",
      wechat: "chuanweixiaoguan88",
      address: "市中心美食街88号",
    },
    hours: {
      title: "营业时间",
      weekday: "周一-周五: 11:00-21:30",
      weekend: "周末: 11:00-22:00",
    },
    copyright: "© 2024 川味小馆. 保留所有权利.",
    builtWith: "用心烹饪 · 真诚服务",
  },
};

export type SiteContent = typeof siteContent;
