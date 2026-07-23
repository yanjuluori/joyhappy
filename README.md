# Joyhappy 心芽 · React 版

心理健康类 App 的 H5 版本(React + Vite),第一版重点做 **AI 对话 + 分诊** 一个模块的 UI 骨架。AI 走本地 Mock,后端接口未接。

## 目录

```
joyhappy/
├── index.html                 # Vite 入口
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx               # React 入口 + Router
│   ├── App.jsx                # 路由 + 布局(Phone Frame + TabBar)
│   ├── App.css                # 全局样式
│   ├── mock/
│   │   ├── ai.js              # ⭐ AI 分诊(关键词打分 → 3 条链路)
│   │   └── data.js            # 药品/咨询师/医生 假数据
│   ├── components/
│   │   ├── PhoneFrame.jsx     # 桌面预览时的手机外壳
│   │   ├── TabBar.jsx         # 底部 4 Tab
│   │   ├── Toast.jsx          # 全局 Toast(Provider + hook)
│   │   └── SuggestCard.jsx    # AI 分诊卡片
│   └── pages/
│       ├── Welcome.jsx        # 启动页
│       ├── Chat.jsx           # ⭐ AI 对话
│       ├── DrugDetail.jsx     # 分诊①:购药
│       ├── CounselorList.jsx  # 分诊②:选咨询师
│       ├── Appointment.jsx    # 分诊③:门诊挂号
│       ├── Community.jsx      # Tab 占位
│       ├── Messages.jsx       # Tab 占位
│       └── Profile.jsx        # 我的
└── web/                       # 早期纯 HTML 版本(可无视,零依赖单文件)
```

## 怎么跑起来

```bash
npm install
npm run dev
```

浏览器打开 `http://localhost:5173`。桌面端会显示 iPhone 大小的手机框,移动端全屏铺满。

## 分诊逻辑测试

在「对话」Tab 里输入以下任意一句,观察 AI 回复带的推荐卡片:

| 输入 | 触发链路 |
|---|---|
| `失眠` / `氟西汀` / `断药了` | → 推药品商详 |
| `想找人聊聊` / `分手了` / `压力大` | → 推咨询师列表 |
| `要复诊` / `帮我挂号` / `想去医院` | → 推医院挂号 |
| 其他 | 陪伴话术兜底 |

## 待补(第 3 章文字到手后)

- [ ] AI 分诊真实规则(情绪评分 / 量表 / 多轮上下文)
- [ ] 登录、鉴权、真实后端接口
- [ ] 社区 Feed & 直播
- [ ] 消息推送、订单支付、健康档案
