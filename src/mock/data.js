// src/mock/data.js —— 分诊三个落地页的假数据
//
// 图片资源都通过 <SmartImg> 加载,PNG 缺失时自动回落到 emoji。
// 所有图放在 /public/images/<subdir>/ 下,按下面的路径命名即可自动生效。
// 具体清单见项目根目录 IMAGES.md。

// public 目录起点 —— 用 Vite 的 BASE_URL 而不是 hardcode "/images",
// 这样部署到 https://xxx.github.io/joyhappy/ 时路径也正确
const IMG = import.meta.env.BASE_URL + 'images';

// ============ 药品库(多品种,AI 分诊按症状挑一个)============
export const DRUGS = {
  // 抗抑郁 SSRI
  fluoxetine: {
    id: 'fluoxetine',
    name: '盐酸氟西汀片',
    spec: '10mg 14片/盒',
    price: 21,
    tag: '[开克]',
    subtitle: '¥21 · 上次购买过',
    cta: '去购买',
    img: `${IMG}/product/drug-fluoxetine.png`,
    imgEmoji: '💊',
    shipping: '配送至北京市海淀区 · 预计 18:00 送达',
    service: '本产品由广西乐乐弘大技术有限公司平台提供',
    refund: '不支持7天无理由退货',
    reviewCount: '20万+',
    reviews: [
      {
        user: '刘**一',
        avatar: `${IMG}/avatars/reviewer-01.png`,
        avatarEmoji: '👤',
        content: '这款药很好用,盐酸氟西汀片。',
        tags: ['发货快 837', '效果满意 465', '性价比高 436']
      }
    ]
  },
  // 助眠(短期)
  zopiclone: {
    id: 'zopiclone',
    name: '佐匹克隆片',
    spec: '7.5mg 20片/盒',
    price: 28,
    tag: '[镇静]',
    subtitle: '¥28 · 短期助眠 · 遵医嘱',
    cta: '去购买',
    img: `${IMG}/product/drug-zopiclone.png`,
    imgEmoji: '🌙',
    shipping: '配送至北京市海淀区 · 预计 18:00 送达',
    service: '本产品由广西乐乐弘大技术有限公司平台提供',
    refund: '不支持7天无理由退货 · 处方药凭方购买',
    reviewCount: '3.2万+',
    reviews: [
      {
        user: '不***眠',
        avatar: `${IMG}/avatars/reviewer-02.png`,
        avatarEmoji: '👤',
        content: '短期用改善入睡,不建议长期依赖。',
        tags: ['起效快 421', '不迷糊 268', '正品 199']
      }
    ]
  },
  // 抗焦虑
  lorazepam: {
    id: 'lorazepam',
    name: '劳拉西泮片',
    spec: '0.5mg 30片/盒',
    price: 35,
    tag: '[抗焦]',
    subtitle: '¥35 · 医生常开 · 遵医嘱',
    cta: '去购买',
    img: `${IMG}/product/drug-lorazepam.png`,
    imgEmoji: '💊',
    shipping: '配送至北京市海淀区 · 预计 18:00 送达',
    service: '本产品由广西乐乐弘大技术有限公司平台提供',
    refund: '不支持7天无理由退货 · 处方药凭方购买',
    reviewCount: '1.5万+',
    reviews: [
      {
        user: '轻***忧',
        avatar: `${IMG}/avatars/reviewer-03.png`,
        avatarEmoji: '👤',
        content: '缓解急性焦虑挺快,但要按医嘱用。',
        tags: ['起效快 312', '医生开的 187', '包装严实 156']
      }
    ]
  },
  // 保健:褪黑素(非处方)
  melatonin: {
    id: 'melatonin',
    name: '褪黑素软糖',
    spec: '3mg 60粒/瓶',
    price: 68,
    tag: '[保健]',
    subtitle: '¥68 · 非处方 · 温和入睡',
    cta: '去购买',
    img: `${IMG}/product/drug-melatonin.png`,
    imgEmoji: '🍯',
    shipping: '配送至北京市海淀区 · 预计 18:00 送达',
    service: '本产品由广西乐乐弘大技术有限公司平台提供',
    refund: '支持7天无理由退货',
    reviewCount: '48万+',
    reviews: [
      {
        user: '甜***梦',
        avatar: `${IMG}/avatars/reviewer-04.png`,
        avatarEmoji: '👤',
        content: '味道不错,倒时差用挺好用。',
        tags: ['口感好 1.2k', '性价比 892', '有效 654']
      }
    ]
  }
};

// 兼容旧代码:默认药品指向氟西汀
export const DRUG_DETAIL = DRUGS.fluoxetine;

export const COUNSELOR_TABS = ['全部', '历史选择', '个人成长', '情感管理'];

export const COUNSELORS = [
  { id: 'c-01', name: '陈志显', tags: ['个人成长', '情绪管理', '人际关系'], intro: '国家二级心理咨询师', price: 300, img: `${IMG}/avatars/counselor-01.png`, imgEmoji: '👤' },
  { id: 'c-02', name: '王京玉', tags: ['情感管理', '亲密关系', '亲子关系'], intro: '国家二级心理咨询师', price: 380, img: `${IMG}/avatars/counselor-02.png`, imgEmoji: '👤' },
  { id: 'c-03', name: '张缘',   tags: ['自我探索', '情绪问题'],             intro: '国家三级心理咨询师', price: 260, img: `${IMG}/avatars/counselor-03.png`, imgEmoji: '👤' },
  { id: 'c-04', name: '崔敏文', tags: ['职业规划', '数字化管理'],           intro: '国家二级心理咨询师', price: 320, img: `${IMG}/avatars/counselor-04.png`, imgEmoji: '👤' },
  { id: 'c-05', name: '彭家权', tags: ['内心探索', '情绪管理', '亲密关系'], intro: '国家一级心理咨询师', price: 460, img: `${IMG}/avatars/counselor-05.png`, imgEmoji: '👤' },
  { id: 'c-06', name: '吴雅宇', tags: ['情绪管理'],                         intro: '国家三级心理咨询师', price: 280, img: `${IMG}/avatars/counselor-06.png`, imgEmoji: '👤' }
];

export const DEPARTMENTS = ['全部', '内科', '外科', '妇产科', '皮肤科'];

export const DOCTORS = [
  {
    id: 'd-01', name: '张坤',
    hospital: '华中科技大学同济医学院附属协和医院',
    scope: '各类抑郁障碍、双相情感障碍、焦虑障碍、强迫症、口服和其他强迫行为治疗及咨询',
    rating: 100, reviews: 1764, replyIn: '15min',
    img: `${IMG}/avatars/doctor-01.png`, imgEmoji: '👨‍⚕️'
  },
  {
    id: 'd-02', name: '张坤',
    hospital: '华中科技大学同济医学院附属协和医院',
    scope: '各类抑郁障碍、双相情感障碍、焦虑障碍、强迫症、口服和其他强迫行为治疗及咨询',
    rating: 100, reviews: 1764, replyIn: '15min',
    img: `${IMG}/avatars/doctor-01.png`, imgEmoji: '👨‍⚕️'
  }
];

// 心芽吉祥物 + 用户本人
export const MASCOT = { img: `${IMG}/mascot.png`, emoji: '🐰' };
export const ME = { name: '十七', img: `${IMG}/avatars/me.png`, emoji: '🐰' };

export const PROFILE_MENU = [
  { icon: `${IMG}/icons/menu-health.png`,   fallback: '📋', text: '健康档案' },
  { icon: `${IMG}/icons/menu-order.png`,    fallback: '📦', text: '订单信息' },
  { icon: `${IMG}/icons/menu-pay.png`,      fallback: '💳', text: '支付管理' },
  { icon: `${IMG}/icons/menu-notice.png`,   fallback: '🔔', text: '通知' },
  { icon: `${IMG}/icons/menu-privacy.png`,  fallback: '🔒', text: '隐私与安全' },
  { icon: `${IMG}/icons/menu-lang.png`,     fallback: '🌐', text: '语言' },
  { icon: `${IMG}/icons/menu-about.png`,    fallback: 'ℹ️', text: '关于' }
];

// ============ 社区(帖子 & 直播共用一套分类标签)============
export const COMMUNITY_TABS = ['全部', '自我成长', '情感', '学业工作压力'];

export const POSTS = [
  {
    id: 'p-01',
    author: '桃子起泡酒',
    avatar: `${IMG}/avatars/user-taozi.png`,
    avatarEmoji: '🍑',
    content: '成长是一场与自己和解的旅程。放下执念,停止自我否定,向内扎根,慢慢自愈,终会和更好的自己相逢。',
    tag: '#自我成长',
    cover: `${IMG}/posts/post-sunset.png`,
    coverFallbackBg: 'linear-gradient(135deg, #FFB88C 0%, #DE6262 40%, #4A5568 100%)',
    coverFallbackEmoji: '🌅',
    likes: 46,
    comments: 166,
    category: '自我成长'
  },
  {
    id: 'p-02',
    author: '无语语语',
    avatar: `${IMG}/avatars/user-wuyu.png`,
    avatarEmoji: '😶',
    content: '放下执念,才是放过自己。',
    tag: '#情感',
    likes: 87,
    comments: 12,
    category: '情感'
  },
  {
    id: 'p-03',
    author: '骑着蜗牛狂飙',
    avatar: `${IMG}/avatars/user-woniu.png`,
    avatarEmoji: '🐌',
    content: '慢慢来,比较快。允许自己在此时此刻不那么完美,允许自己休息,允许自己什么都不做。',
    tag: '#自我成长',
    likes: 234,
    comments: 45,
    category: '自我成长'
  },
  {
    id: 'p-04',
    author: '临床小李',
    avatar: `${IMG}/avatars/user-linchuang.png`,
    avatarEmoji: '🧑‍⚕️',
    content: '最近实习压力大到失眠,靠冥想 App 才睡着,分享给同样卡壳的同学。',
    tag: '#学业工作压力',
    likes: 128,
    comments: 33,
    category: '学业工作压力'
  }
];

export const LIVES = [
  {
    id: 'l-01',
    title: '停止内耗:如何和敏感焦虑的自己和解',
    viewers: '12.5k',
    cover: `${IMG}/lives/live-01.png`,
    coverFallbackBg: 'linear-gradient(135deg, #D4A574 0%, #8B6F47 100%)',
    coverFallbackEmoji: '📚',
    category: '自我成长'
  },
  {
    id: 'l-02',
    title: '职场精神内耗:讨好型人格自救指南',
    viewers: '5.8k',
    cover: `${IMG}/lives/live-02.png`,
    coverFallbackBg: 'linear-gradient(135deg, #7B9EA8 0%, #4A5568 100%)',
    coverFallbackEmoji: '💼',
    category: '学业工作压力'
  },
  {
    id: 'l-03',
    title: '情感修复:走出前任阴影,重建自我',
    viewers: '5.8k',
    cover: `${IMG}/lives/live-03.png`,
    coverFallbackBg: 'linear-gradient(135deg, #E8B4B8 0%, #A56C6C 100%)',
    coverFallbackEmoji: '💕',
    category: '情感'
  }
];

// ============ 消息 ============
export const MESSAGE_CATEGORIES = [
  { key: 'like',    img: `${IMG}/categories/like.png`,    fallback: '👍', label: '赞',      color: '#FF6B6B', unread: true  },
  { key: 'follow',  img: `${IMG}/categories/follow.png`,  fallback: '👥', label: '新增关注', color: '#4A90FF', unread: false },
  { key: 'comment', img: `${IMG}/categories/comment.png`, fallback: '💬', label: '评论',    color: '#5B8FF9', unread: true  }
];

export const MESSAGES = [
  { id: 'm-01', author: '通知',       img: `${IMG}/avatars/notice.png`,    fallback: '🔔', avatarBg: '#FFB84D', content: '您购买的物品已发货',            time: '12:01 PM', unread: false },
  { id: 'm-02', author: '奶酪不加糖', img: `${IMG}/avatars/user-nailao.png`, fallback: '🧀', avatarBg: '#F5D77A', content: '我完全理解',                    time: '4:02 PM',  unread: true  },
  { id: 'm-03', author: '清禾',       img: `${IMG}/avatars/user-qinghe.png`, fallback: '🐱', avatarBg: '#C7B199', content: '好好呀,融入圈口一句话就能被理解', time: '2:15 PM',  unread: false },
  { id: 'm-04', author: 'momo',       img: `${IMG}/avatars/user-momo.png`,   fallback: '🐻', avatarBg: '#B08968', content: '又聚起三点,一起大再吃',        time: '2:21 AM',  unread: false },
  { id: 'm-05', author: '澜川',       img: `${IMG}/avatars/user-lanchuan.png`, fallback: '🌊', avatarBg: '#9DB7C4', content: '我对短定得白已经被得得,一起…',  time: '1:02 PM',  unread: false }
];

// ============ TabBar ============
export const TABBAR_ITEMS = [
  { to: '/chat',      img: `${IMG}/tabbar/chat.png`,       imgActive: `${IMG}/tabbar/chat-active.png`,       fallback: '💬', label: '对话' },
  { to: '/community', img: `${IMG}/tabbar/community.png`,  imgActive: `${IMG}/tabbar/community-active.png`,  fallback: '🌱', label: '社区' },
  { to: '/messages',  img: `${IMG}/tabbar/message.png`,    imgActive: `${IMG}/tabbar/message-active.png`,    fallback: '💌', label: '消息' },
  { to: '/me',        img: `${IMG}/tabbar/profile.png`,    imgActive: `${IMG}/tabbar/profile-active.png`,    fallback: '👤', label: '我的' }
];

// ============ 通用 UI 图标 ============
export const UI_ICONS = {
  phone:   { img: `${IMG}/icons/phone.png`,   fallback: '📞' },
  video:   { img: `${IMG}/icons/video.png`,   fallback: '🎥' },
  search:  { img: `${IMG}/icons/search.png`,  fallback: '🔍' },
  mic:     { img: `${IMG}/icons/mic.png`,     fallback: '🎤' },
  send:    { img: `${IMG}/icons/send.png`,    fallback: '➤' },
  more:    { img: `${IMG}/icons/more.png`,    fallback: '⋯' },
  back:    { img: `${IMG}/icons/back.png`,    fallback: '‹' },
  share:   { img: `${IMG}/icons/share.png`,   fallback: '↗' },
  heart:   { img: `${IMG}/icons/heart.png`,   fallback: '❤️' },
  comment: { img: `${IMG}/icons/comment.png`, fallback: '💬' },
  cart:    { img: `${IMG}/icons/cart.png`,    fallback: '🛒' },
  star:    { img: `${IMG}/icons/star.png`,    fallback: '⭐' },
  play:    { img: `${IMG}/icons/play.png`,    fallback: '▶' },
  eye:     { img: `${IMG}/icons/eye.png`,     fallback: '👁' },
  arrow:   { img: `${IMG}/icons/arrow.png`,   fallback: '›' }
};
