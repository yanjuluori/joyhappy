import { useState } from 'react';
import { COMMUNITY_TABS, POSTS, LIVES, UI_ICONS } from '../mock/data.js';
import { useToast } from '../components/Toast.jsx';
import SmartImg from '../components/SmartImg.jsx';

export default function Community() {
  const [mode, setMode] = useState('feed');
  const [cat, setCat] = useState(0);
  const toast = useToast();

  const category = COMMUNITY_TABS[cat];
  const filter = (item) => cat === 0 || item.category === category;
  const posts = POSTS.filter(filter);
  const lives = LIVES.filter(filter);

  return (
    <section className="page page-community active">
      <div className="cm-tabs">
        <div className={'cm-tab' + (mode === 'feed' ? ' active' : '')} onClick={() => setMode('feed')}>社区</div>
        <div className={'cm-tab' + (mode === 'live' ? ' active' : '')} onClick={() => setMode('live')}>直播</div>
        <div className={'cm-underline ' + mode} />
      </div>

      <div className="filter-bar cm-filter">
        {COMMUNITY_TABS.map((t, i) => (
          <div
            key={t}
            className={'filter-item' + (i === cat ? ' active' : '')}
            onClick={() => setCat(i)}
          >{t}</div>
        ))}
      </div>

      <div className="scroll cm-scroll">
        {mode === 'feed'
          ? posts.map(p => <PostCard key={p.id} post={p} onShare={() => toast('分享面板待接入')} />)
          : lives.map(l => <LiveCard key={l.id} live={l} onPlay={() => toast('直播播放待接入')} />)}
        {mode === 'feed' && posts.length === 0 && <Empty text="这个分类下暂时没有帖子" />}
        {mode === 'live' && lives.length === 0 && <Empty text="这个分类下暂时没有直播" />}
      </div>
    </section>
  );
}

function PostCard({ post, onShare }) {
  return (
    <div className="post-card">
      <div className="post-head">
        <div className="post-avatar" style={{ background: '#F5E9D9' }}>
          <SmartImg src={post.avatar} fallback={post.avatarEmoji} className="post-avatar-img" />
        </div>
        <div className="post-author">{post.author}</div>
        <div className="post-share" onClick={onShare}>
          <SmartImg src={UI_ICONS.share.img} fallback={UI_ICONS.share.fallback} className="ico-img" />
        </div>
      </div>
      <div className="post-content">{post.content}</div>
      <div className="post-tag">{post.tag}</div>
      {post.cover && (
        <PostCover cover={post.cover} bg={post.coverFallbackBg} emoji={post.coverFallbackEmoji} />
      )}
      <div className="post-actions">
        <span className="post-action">
          <SmartImg src={UI_ICONS.heart.img} fallback={UI_ICONS.heart.fallback} className="ico-inline" /> {post.likes}
        </span>
        <span className="post-action">
          <SmartImg src={UI_ICONS.comment.img} fallback={UI_ICONS.comment.fallback} className="ico-inline" /> {post.comments}
        </span>
      </div>
    </div>
  );
}

// 帖子封面:PNG 存在直接显示;失败回落到渐变 + emoji
function PostCover({ cover, bg, emoji }) {
  const [failed, setFailed] = useState(false);
  if (!cover || failed) {
    return (
      <div className="post-image" style={{ background: bg }}>
        <span className="post-image-emoji">{emoji}</span>
      </div>
    );
  }
  return (
    <div className="post-image">
      <img src={cover} alt="" className="post-cover-img" onError={() => setFailed(true)} draggable={false} />
    </div>
  );
}

function LiveCard({ live, onPlay }) {
  const [failed, setFailed] = useState(false);
  const useFallback = !live.cover || failed;

  return (
    <div
      className="live-card"
      style={useFallback ? { background: live.coverFallbackBg } : undefined}
      onClick={onPlay}
    >
      {!useFallback && (
        <img src={live.cover} alt="" className="live-cover-img" onError={() => setFailed(true)} draggable={false} />
      )}
      {useFallback && <div className="live-thumb-emoji">{live.coverFallbackEmoji}</div>}
      <div className="live-viewers">
        <SmartImg src={UI_ICONS.eye.img} fallback={UI_ICONS.eye.fallback} className="ico-inline" /> {live.viewers}
      </div>
      <div className="live-play">
        <SmartImg src={UI_ICONS.play.img} fallback={UI_ICONS.play.fallback} className="ico-img" />
      </div>
      <div className="live-title">{live.title}</div>
    </div>
  );
}

function Empty({ text }) {
  return <div className="cm-empty">{text}</div>;
}
