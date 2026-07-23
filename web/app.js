// ============ Mock 数据 ============
const DRUG = {
  name: '盐酸氟西汀片', price: 21
};

const COUNSELORS = [
  { id: 'c-01', name: '陈志显', tags: ['个人成长', '情绪管理', '人际关系'], intro: '国家二级心理咨询师', price: 300 },
  { id: 'c-02', name: '王京玉', tags: ['情感管理', '亲密关系', '亲子关系'], intro: '国家二级心理咨询师', price: 380 },
  { id: 'c-03', name: '张缘',   tags: ['自我探索', '情绪问题'],             intro: '国家三级心理咨询师', price: 260 },
  { id: 'c-04', name: '崔敏文', tags: ['职业规划', '数字化管理'],           intro: '国家二级心理咨询师', price: 320 },
  { id: 'c-05', name: '彭家权', tags: ['内心探索', '情绪管理', '亲密关系'], intro: '国家一级心理咨询师', price: 460 },
  { id: 'c-06', name: '吴雅宇', tags: ['情绪管理'],                         intro: '国家三级心理咨询师', price: 280 }
];

const DEPARTMENTS = ['全部', '内科', '外科', '妇产科', '皮肤科'];

const DOCTORS = [
  {
    id: 'd-01', name: '张坤',
    hospital: '华中科技大学同济医学院附属协和医院',
    scope: '各类抑郁障碍、双相情感障碍、焦虑障碍、强迫症、口服和其他强迫行为治疗及咨询',
    rating: 100, reviews: 1764, replyIn: '15min'
  },
  {
    id: 'd-02', name: '张坤',
    hospital: '华中科技大学同济医学院附属协和医院',
    scope: '各类抑郁障碍、双相情感障碍、焦虑障碍、强迫症、口服和其他强迫行为治疗及咨询',
    rating: 100, reviews: 1764, replyIn: '15min'
  }
];

// ============ Mock AI 分诊 ============
const KEYWORDS = {
  drug:        ['失眠', '睡不着', '睡不好', '入睡', '氟西汀', '药', '吃药', '断药', '停药'],
  counselor:   ['难过', '哭', '崩溃', '倾诉', '聊聊', '分手', '感情', '关系', '孤独', '压力', '焦虑', '抑郁', '烦'],
  appointment: ['复诊', '开处方', '挂号', '医生', '医院', '住院', '躯体', '心跳', '手抖', '严重']
};

const REPLY_TEMPLATES = {
  drug: {
    text: '听起来最近确实很不容易。如果你之前有在服用的药已经快吃完了,我可以帮你一键下单补上,先把身体状态稳住。',
    card: { type: 'drug', title: '盐酸氟西汀片', subtitle: '¥21 · 上次购买过', cta: '去购买' }
  },
  counselor: {
    text: '你愿意跟我说这些,我很珍惜。有些心里的话可能需要一个更专业的人陪你慢慢梳理,我可以帮你转接一位人工咨询师,你随时可以拒绝。',
    card: { type: 'counselor', title: '转接人工心理咨询师', subtitle: '1对1私密沟通 · 首单可优惠', cta: '去沟通' }
  },
  appointment: {
    text: '好的,已经到该复诊的时候了。我帮你找到附近还有余号的精神科医生,你挑一个方便的时间就行。',
    card: { type: 'appointment', title: '预约门诊挂号', subtitle: '全国三甲精神科医生', cta: '去挂号' }
  }
};

const DEFAULT_REPLIES = [
  '我在听。你愿意多说一点吗?不用组织语言,想到什么就说什么。',
  '嗯,我懂了。这种感觉持续多久了?',
  '谢谢你告诉我这些。我们不着急,你想先聊哪一部分?'
];

const session = { turn: 0, lastTriage: null };

function route(text) {
  const scores = { drug: 0, counselor: 0, appointment: 0 };
  Object.keys(KEYWORDS).forEach(k => {
    KEYWORDS[k].forEach(kw => { if (text.indexOf(kw) !== -1) scores[k]++; });
  });
  const best = Object.keys(scores).reduce((a, b) => scores[a] >= scores[b] ? a : b);
  if (scores[best] > 0) {
    session.lastTriage = best;
    session.turn++;
    return { text: REPLY_TEMPLATES[best].text, card: REPLY_TEMPLATES[best].card };
  }
  const idx = session.turn % DEFAULT_REPLIES.length;
  session.turn++;
  return { text: DEFAULT_REPLIES[idx], card: null };
}

// ============ 路由 ============
const TAB_PAGES = ['chat', 'community', 'messages', 'me'];
const NON_TAB_PAGES = ['welcome', 'drug', 'counselor', 'appt'];

function go(pageId) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.querySelector(`.page[data-page="${pageId}"]`);
  if (target) target.classList.add('active');

  // TabBar 状态:非 Tab 页 & welcome 隐藏 tabbar
  const isTab = TAB_PAGES.includes(pageId);
  document.body.classList.toggle('hide-tab', !isTab || pageId === 'welcome');
  document.getElementById('tabbar').style.display = isTab ? 'flex' : 'none';
  if (pageId === 'welcome') document.getElementById('tabbar').style.display = 'none';

  document.querySelectorAll('.tab').forEach(t => {
    t.classList.toggle('active', t.dataset.nav === pageId);
  });

  // 页面首次进入的初始化
  if (pageId === 'counselor') renderCounselors();
  if (pageId === 'appt')      renderDoctors();
  if (pageId === 'me')        renderMe();
}

// 委托:凡是 data-nav 的元素点了就跳
document.addEventListener('click', (e) => {
  const nav = e.target.closest('[data-nav]');
  if (nav) { go(nav.dataset.nav); return; }
  const toast = e.target.closest('[data-toast]');
  if (toast) showToast(toast.dataset.toast);
});

// ============ 对话页 ============
const chatList = document.getElementById('chat-list');
const chatInput = document.getElementById('chat-input');
const sendBtn = document.getElementById('send-btn');

function bubble(role, text) {
  const row = document.createElement('div');
  row.className = 'msg-row ' + role;
  const b = document.createElement('div');
  b.className = 'bubble ' + role + '-bubble';
  b.textContent = text;
  row.appendChild(b);
  return row;
}

function suggestCard(card) {
  const el = document.createElement('div');
  el.className = 'suggest-card';
  el.dataset.nav = card.type === 'drug' ? 'drug'
                  : card.type === 'counselor' ? 'counselor' : 'appt';
  el.innerHTML = `
    <div class="sg-title"></div>
    <div class="sg-sub"></div>
    <div class="sg-cta"></div>
  `;
  el.querySelector('.sg-title').textContent = card.title;
  el.querySelector('.sg-sub').textContent = card.subtitle;
  el.querySelector('.sg-cta').textContent = card.cta + ' ›';
  return el;
}

function appendAI(text, card) {
  const row = bubble('ai', text);
  if (card) row.appendChild(suggestCard(card));
  chatList.appendChild(row);
  chatList.scrollTop = chatList.scrollHeight;
}

function appendUser(text) {
  chatList.appendChild(bubble('user', text));
  chatList.scrollTop = chatList.scrollHeight;
}

function appendTyping() {
  const row = document.createElement('div');
  row.className = 'msg-row ai';
  row.id = 'typing-row';
  row.innerHTML = `<div class="bubble ai-bubble typing"><span class="dot"></span><span class="dot"></span><span class="dot"></span></div>`;
  chatList.appendChild(row);
  chatList.scrollTop = chatList.scrollHeight;
}

function removeTyping() {
  const t = document.getElementById('typing-row');
  if (t) t.remove();
}

function onSend() {
  const text = (chatInput.value || '').trim();
  if (!text) return;
  appendUser(text);
  chatInput.value = '';
  sendBtn.classList.remove('active');
  appendTyping();

  setTimeout(() => {
    removeTyping();
    const r = route(text);
    appendAI(r.text, r.card);
  }, 600);
}

sendBtn.addEventListener('click', onSend);
chatInput.addEventListener('input', () => {
  sendBtn.classList.toggle('active', !!chatInput.value.trim());
});
chatInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') { e.preventDefault(); onSend(); }
});

// 首条 AI 欢迎
appendAI(
  '上次给你的药如果吃完,还是一键下单帮你补上吧~',
  { type: 'drug', title: '盐酸氟西汀片', subtitle: '¥21 · 上次购买过', cta: '去购买' }
);

// ============ 咨询师页 ============
const C_TABS = ['全部', '历史选择', '个人成长', '情感管理'];
function renderCounselors() {
  const tabsEl = document.getElementById('c-tabs');
  const listEl = document.getElementById('c-list');
  if (tabsEl.dataset.rendered) return;
  tabsEl.dataset.rendered = '1';

  tabsEl.innerHTML = C_TABS.map((t, i) =>
    `<div class="filter-item ${i === 0 ? 'active' : ''}">${t}</div>`
  ).join('');
  tabsEl.addEventListener('click', (e) => {
    if (!e.target.classList.contains('filter-item')) return;
    tabsEl.querySelectorAll('.filter-item').forEach(x => x.classList.remove('active'));
    e.target.classList.add('active');
  });

  listEl.innerHTML = COUNSELORS.map(c => `
    <div class="c-item">
      <div class="c-avatar">👤</div>
      <div class="c-body">
        <div class="c-head">
          <div class="c-name">${c.name}</div>
          <div class="c-price">¥${c.price}/次</div>
        </div>
        <div class="c-intro">${c.intro}</div>
        <div class="c-tags">${c.tags.map(t => `<span class="c-tag">${t}</span>`).join('')}</div>
      </div>
      <div class="c-chat">💬</div>
    </div>
  `).join('');
}

// ============ 挂号页 ============
function renderDoctors() {
  const tabsEl = document.getElementById('d-tabs');
  const listEl = document.getElementById('d-list');
  if (tabsEl.dataset.rendered) return;
  tabsEl.dataset.rendered = '1';

  tabsEl.innerHTML = DEPARTMENTS.map((d, i) =>
    `<div class="filter-item ${i === 0 ? 'active' : ''}">${d}</div>`
  ).join('');
  tabsEl.addEventListener('click', (e) => {
    if (!e.target.classList.contains('filter-item')) return;
    tabsEl.querySelectorAll('.filter-item').forEach(x => x.classList.remove('active'));
    e.target.classList.add('active');
  });

  listEl.innerHTML = DOCTORS.map(d => `
    <div class="doc-card">
      <div class="doc-head">
        <div class="doc-avatar">👨‍⚕️</div>
        <div class="doc-info">
          <div class="doc-name-row">
            <span class="doc-name">${d.name}</span>
            <span class="doc-hospital">${d.hospital}</span>
          </div>
          <div class="doc-scope">提供:${d.scope}</div>
          <div class="doc-meta">
            <span>好评 <span class="hi" style="color: var(--danger); font-weight: 600;">${d.rating}%</span></span>
            <span>接诊数 ${d.reviews}</span>
            <span>最快 ${d.replyIn}</span>
          </div>
        </div>
      </div>
      <div class="doc-cta">
        <div class="btn-outline" data-toast="加号预约提交成功">门诊加号</div>
        <div class="btn-more">更多服务 ›</div>
      </div>
    </div>
  `).join('');
}

// ============ 我的 ============
const ME_MENU = [
  { icon: '📋', text: '健康档案' },
  { icon: '📦', text: '订单信息' },
  { icon: '💳', text: '支付管理' },
  { icon: '🔔', text: '通知' },
  { icon: '🔒', text: '隐私与安全' },
  { icon: '🌐', text: '语言' },
  { icon: 'ℹ️', text: '关于' }
];
function renderMe() {
  const el = document.getElementById('me-menu');
  if (el.dataset.rendered) return;
  el.dataset.rendered = '1';
  el.innerHTML = ME_MENU.map(m => `
    <div class="me-item">
      <span class="icon">${m.icon}</span>
      <span class="text">${m.text}</span>
      <span class="arrow">›</span>
    </div>
  `).join('');
}

// ============ Toast ============
let toastTimer = null;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 1600);
}

// ============ 启动 ============
go('welcome');
