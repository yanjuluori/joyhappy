// src/mock/ai.js —— Mock AI 分诊(共情优先版)
//
// 两级关键词:
//   HARD 明确请求 → 立刻推卡
//   SOFT 情绪流露 → 只共情、只提问,累积 SOFT_HIT_THRESHOLD 次同类才温和推卡
//
// 接真模型时保留 route(text, session) → { text, card } 的签名,内部换 API 即可。

const SOFT_HIT_THRESHOLD = 3;

// —— HARD:用户已经明确表达了行动意图 ——
const HARD_KEYWORDS = {
  drug_sleep:      ['开安眠', '开助眠', '要安眠药', '要助眠药', '安眠药'],
  drug_anxiety:    ['开抗焦', '要抗焦药', '开焦虑药'],
  drug_depression: ['氟西汀', '开抗抑郁', '开抑郁药'],
  drug_general:    ['帮我下单', '一键下单', '帮我买药', '补药', '补上', '开药', '断药了', '药吃完'],
  counselor:       ['找咨询师', '转接咨询师', '需要咨询师', '要人工', '想找人聊'],
  appointment:     ['帮我挂号', '预约挂号', '要挂号', '要复诊', '要看医生', '去医院看']
};

// —— SOFT:情绪信号,只做共情 ——
const SOFT_KEYWORDS = {
  sleep:      ['失眠', '睡不着', '入睡', '睡不好', '整晚', '一夜没睡'],
  anxiety:    ['焦虑', '紧张', '担心', '心慌', '手抖', '恐慌'],
  depression: ['难过', '低落', '悲伤', '哭', '没兴趣', '开心不起来', '想哭'],
  distress:   ['压力', '烦', '受不了', '崩溃', '孤独', '关系', '感情', '分手']
};

// —— 共情话术库(按类别,轮着用)——
const EMPATHY_REPLIES = {
  sleep: [
    '睡不好确实很消耗人。你是入睡困难,还是半夜容易醒?',
    '嗯,已经这样多久了?白天精神还撑得住吗?',
    '睡前那段时间,你脑子里通常在想什么呢?'
  ],
  anxiety: [
    '嗯,焦虑起来会觉得整个人都紧绷。是什么让你觉得焦虑呢?',
    '我在。焦虑最难受的地方是什么 —— 思绪停不下来、身体紧绷、还是别的?',
    '当焦虑上来的时候,通常发生了什么?'
  ],
  depression: [
    '你愿意跟我说这些,我很珍惜。这种感觉是最近才有,还是持续一段时间了?',
    '嗯,我懂。有时候情绪低下来,连想说话的力气都没有。',
    '除了低落,你还有别的感觉吗 —— 比如很累、什么都提不起兴趣?'
  ],
  distress: [
    '这种感觉真的很消耗人。是最近发生什么事了吗?',
    '嗯,我在。你愿意多说一点吗?什么样的情境让你觉得最难?',
    '不用一次说完。你现在最想被理解的是哪个部分?'
  ]
};

// —— 明确请求时的直接回复 ——
const HARD_REPLIES = {
  drug_sleep:      '好的,我这有一款医生常开的短期助眠药,你看看合不合适 ↓',
  drug_anxiety:    '好的,这款是精神科医生常开的,你参考一下 ↓',
  drug_depression: '好的,我把你上次的方子调出来 ↓',
  drug_general:    '好的,我帮你把上次的药补上~',
  counselor:       '你愿意跟我说这些,我很珍惜。我这就帮你转接一位人工咨询师,你随时可以中断。',
  appointment:     '好的,我帮你找到附近还有余号的精神科医生,你挑一个方便的时间就行。'
};

// —— SOFT 累积后,温和地把选项递过去 ——
const BRIDGE_TEXTS = {
  sleep:      '我们聊了这些,你的睡眠问题看起来持续了一阵子。如果你愿意,可以先看一下医生短期常开的助眠药,不勉强 ↓',
  anxiety:    '你已经跟我提了几次这些感觉。要不要看一下医生常开的药,先稳一稳状态?选或不选都可以 ↓',
  depression: '这种感觉在你身上停留了一段时间。也许下面这个方式能帮到你,不着急决定 ↓',
  distress:   '我听到了你说的这些。有一种方式或许能让你不那么孤单地面对,你看一眼,不选也没关系 ↓'
};

// SOFT 类别对应到 HARD 卡片 bucket
const SOFT_TO_CARD = {
  sleep:      'drug_sleep',
  anxiety:    'drug_anxiety',
  depression: 'drug_depression',
  distress:   'counselor'
};

// 卡片定义
const CARDS = {
  drug_sleep:      { type: 'drug',        drugId: 'zopiclone',  title: '佐匹克隆片',   subtitle: '¥28 · 短期助眠 · 遵医嘱', cta: '去看看' },
  drug_anxiety:    { type: 'drug',        drugId: 'lorazepam',  title: '劳拉西泮片',   subtitle: '¥35 · 医生常开 · 遵医嘱', cta: '去看看' },
  drug_depression: { type: 'drug',        drugId: 'fluoxetine', title: '盐酸氟西汀片', subtitle: '¥21 · 上次购买过',        cta: '去看看' },
  drug_general:    { type: 'drug',        drugId: 'fluoxetine', title: '盐酸氟西汀片', subtitle: '¥21 · 上次购买过',        cta: '去购买' },
  counselor:       { type: 'counselor',                          title: '转接人工心理咨询师', subtitle: '1对1私密沟通 · 首单可优惠', cta: '去沟通' },
  appointment:     { type: 'appointment',                        title: '预约门诊挂号',       subtitle: '全国三甲精神科医生',         cta: '去挂号' }
};

const DEFAULTS = [
  '我在听。你愿意多说一点吗?不用组织语言,想到什么就说什么。',
  '嗯,我懂了。这种感觉持续多久了?',
  '谢谢你告诉我这些。我们不着急,你想先聊哪一部分?'
];

function matchBucket(text, keywordMap) {
  for (const bucket of Object.keys(keywordMap)) {
    for (const kw of keywordMap[bucket]) {
      if (text.indexOf(kw) !== -1) return bucket;
    }
  }
  return null;
}

/**
 * @param {string} text 用户输入
 * @param {{turn:number,lastTriage:string|null,softHits?:object}} session 会话状态(就地修改)
 * @returns {{text:string, card:object|null}}
 */
export function route(text, session) {
  session.softHits = session.softHits || {};
  session.turn = (session.turn || 0) + 1;

  // 1) HARD:明确请求 → 立即出卡
  const hard = matchBucket(text, HARD_KEYWORDS);
  if (hard) {
    session.lastTriage = hard;
    return { text: HARD_REPLIES[hard], card: CARDS[hard] };
  }

  // 2) SOFT:情绪信号 → 累计次数、共情为主
  const soft = matchBucket(text, SOFT_KEYWORDS);
  if (soft) {
    session.softHits[soft] = (session.softHits[soft] || 0) + 1;
    const hits = session.softHits[soft];

    // 达到阈值 → 温和把选项递过去
    if (hits >= SOFT_HIT_THRESHOLD) {
      const cardBucket = SOFT_TO_CARD[soft];
      session.lastTriage = cardBucket;
      // 递过去后计数清零,避免每一句都出卡
      session.softHits[soft] = 0;
      return { text: BRIDGE_TEXTS[soft], card: CARDS[cardBucket] };
    }

    // 未达阈值 → 只共情、只提问
    const replies = EMPATHY_REPLIES[soft];
    return { text: replies[(hits - 1) % replies.length], card: null };
  }

  // 3) 无信号 → 陪伴话术
  const idx = session.turn % DEFAULTS.length;
  return { text: DEFAULTS[idx], card: null };
}
