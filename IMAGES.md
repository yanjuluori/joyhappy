# 图片素材清单

从 Figma 导出后拖到 `public/images/` 对应子目录即可,`SmartImg` 组件会自动检测:
- ✅ 文件存在 → 用 PNG
- ❌ 文件缺失/加载失败 → 回落到 emoji 占位符

**推荐导出规格**:PNG,2x 密度,透明背景(除非底色有意义)

---

## 🧸 Priority 1: 心芽吉祥物 + TabBar(视觉最抢眼)

```
public/images/mascot.png                 # 心芽吉祥物,512×512
public/images/tabbar/chat.png            # 对话 tab 默认态,64×64
public/images/tabbar/chat-active.png     # 对话 tab 高亮态,64×64
public/images/tabbar/community.png       # 社区 tab 默认
public/images/tabbar/community-active.png
public/images/tabbar/message.png         # 消息 tab
public/images/tabbar/message-active.png
public/images/tabbar/profile.png         # 我的 tab
public/images/tabbar/profile-active.png
```

## 👤 Priority 2: 头像(社区/消息里最显眼)

```
public/images/avatars/me.png              # 十七(我自己)
public/images/avatars/user-taozi.png      # 桃子起泡酒(社区)
public/images/avatars/user-wuyu.png       # 无语语语
public/images/avatars/user-woniu.png      # 骑着蜗牛狂飙
public/images/avatars/user-linchuang.png  # 临床小李
public/images/avatars/user-nailao.png     # 奶酪不加糖(消息)
public/images/avatars/user-qinghe.png     # 清禾
public/images/avatars/user-momo.png       # momo
public/images/avatars/user-lanchuan.png   # 澜川
public/images/avatars/notice.png          # 通知系统头像(铃铛)
```

## 🩺 Priority 2: 咨询师 + 医生

```
public/images/avatars/counselor-01.png  # 陈志显
public/images/avatars/counselor-02.png  # 王京玉
public/images/avatars/counselor-03.png  # 张缘
public/images/avatars/counselor-04.png  # 崔敏文
public/images/avatars/counselor-05.png  # 彭家权
public/images/avatars/counselor-06.png  # 吴雅宇
public/images/avatars/doctor-01.png     # 张坤
public/images/avatars/reviewer-01.png   # 药品评价用户(刘**一)
```

## 🎨 Priority 3: 消息页三大类目图标

```
public/images/categories/like.png        # 赞(白色 icon,底色由 CSS 给)
public/images/categories/follow.png      # 新增关注
public/images/categories/comment.png     # 评论
```

## 🔧 Priority 3: 通用 UI 图标(24×24,建议单色)

```
public/images/icons/phone.png            # 对话页-电话
public/images/icons/video.png            # 对话页-视频
public/images/icons/search.png           # 消息/咨询师-搜索
public/images/icons/mic.png              # 输入框-麦克风
public/images/icons/send.png             # 输入框-发送
public/images/icons/more.png             # 药品页-更多
public/images/icons/back.png             # 返回箭头
public/images/icons/share.png            # 帖子分享
public/images/icons/heart.png            # 帖子点赞
public/images/icons/comment.png          # 帖子评论
public/images/icons/cart.png             # 药品-购物车
public/images/icons/star.png             # 药品-收藏
public/images/icons/play.png             # 直播播放按钮
public/images/icons/eye.png              # 直播观看数
public/images/icons/arrow.png            # 我的-右箭头
```

## 📋 Priority 3: 我的-菜单图标(24×24)

```
public/images/icons/menu-health.png      # 健康档案
public/images/icons/menu-order.png       # 订单信息
public/images/icons/menu-pay.png         # 支付管理
public/images/icons/menu-notice.png      # 通知
public/images/icons/menu-privacy.png     # 隐私与安全
public/images/icons/menu-lang.png        # 语言
public/images/icons/menu-about.png       # 关于
```

## 🖼 Priority 4: 内容素材

```
public/images/product/drug-fluoxetine.png       # 药品图(氟西汀盒装)
public/images/posts/post-sunset.png              # 桃子起泡酒 帖子的日落图
public/images/lives/live-01.png                  # 停止内耗 视频封面
public/images/lives/live-02.png                  # 讨好型人格 视频封面
public/images/lives/live-03.png                  # 情感修复 视频封面
```

---

## 检查是否生效

拖完文件后,刷新浏览器就能看到。如果某张图还是 emoji:

1. 打开浏览器 DevTools → Network 面板 → 刷新
2. 找到那个图片路径,看是 404 还是 200
3. 404 = 路径/文件名不对,对照上面表核对
4. 200 = 图片存在但加载被 SmartImg 判定失败 —— 联系我调
