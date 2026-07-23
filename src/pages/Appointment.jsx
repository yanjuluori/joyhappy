import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { DEPARTMENTS, DOCTORS, UI_ICONS } from '../mock/data.js';
import { useToast } from '../components/Toast.jsx';
import SmartImg from '../components/SmartImg.jsx';

export default function Appointment() {
  const nav = useNavigate();
  const toast = useToast();
  const [dept, setDept] = useState(0);

  return (
    <section className="page page-appt active">
      <header className="app-header sub">
        <div className="back" onClick={() => nav(-1)}>
          <SmartImg src={UI_ICONS.back.img} fallback={UI_ICONS.back.fallback} className="ico-inline" />
        </div>
        <div className="hd-name">预约挂号</div>
        <div className="hd-actions" />
      </header>

      <div className="scroll">
        <div className="appt-banner">
          <div className="appt-title">门诊加号</div>
          <div className="appt-sub">全国三甲精神科医生可预约的加号</div>
          <div className="appt-count">已帮助3万+ 患者成功约到号诊</div>
        </div>

        <div className="dept-bar">
          {DEPARTMENTS.map((d, i) => (
            <div
              key={d}
              className={'filter-item' + (i === dept ? ' active' : '')}
              onClick={() => setDept(i)}
            >{d}</div>
          ))}
        </div>

        <div className="sub-filter">
          <span>全部 ⌄</span><span>科室 ⌄</span><span>医生 ⌄</span><span>时间 ⌄</span>
        </div>

        {DOCTORS.map((d, idx) => (
          <div key={d.id + '-' + idx} className="doc-card">
            <div className="doc-head">
              <div className="doc-avatar">
                <SmartImg src={d.img} fallback={d.imgEmoji} className="doc-avatar-img" />
              </div>
              <div className="doc-info">
                <div className="doc-name-row">
                  <span className="doc-name">{d.name}</span>
                  <span className="doc-hospital">{d.hospital}</span>
                </div>
                <div className="doc-scope">提供:{d.scope}</div>
                <div className="doc-meta">
                  <span>好评 <span className="hi-danger">{d.rating}%</span></span>
                  <span>接诊数 {d.reviews}</span>
                  <span>最快 {d.replyIn}</span>
                </div>
              </div>
            </div>
            <div className="doc-cta">
              <div className="btn-outline" onClick={() => toast('加号预约提交成功')}>门诊加号</div>
              <div className="btn-more">更多服务 ›</div>
            </div>
          </div>
        ))}

        <div style={{ height: 40 }} />
      </div>
    </section>
  );
}
