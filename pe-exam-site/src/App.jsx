import { useState } from 'react'
import ExamCivilV1   from './ExamCivilV1'
import Exam2ndR8     from './Exam2ndR8'
import Exam2ndTerms  from './Exam2ndTerms'

const MENUS = [
  {
    id: 'civil-v1',
    title: '建設部門 一次試験',
    sub: '想定問題集 Vol.1',
    desc: '100問 / 道路重点 / 全10分野',
    color: '#fbbf24',
    bg: '#1f1500',
    component: ExamCivilV1,
  },
  {
    id: 'r8-plan',
    title: 'R8年 二次試験',
    sub: '4大計画 演習問題',
    desc: '100問 / 社会資本・交通・グリーンインフラ・国土形成',
    color: '#a78bfa',
    bg: '#120a20',
    component: Exam2ndR8,
  },
  {
    id: 'r8-terms',
    title: 'R8年 二次試験',
    sub: '専門用語 演習問題集',
    desc: '100問 / DX・防災・環境・交通・国土・まちづくり',
    color: '#4ade80',
    bg: '#0a1f0a',
    component: Exam2ndTerms,
  },
]

export default function App() {
  const [current, setCurrent] = useState(null)

  if (current) {
    const menu = MENUS.find(m => m.id === current)
    const Component = menu.component
    return (
      <div>
        {/* 戻るボタン */}
        <div style={{
          position: 'fixed', top: 0, left: 0, right: 0, zIndex: 200,
          background: 'rgba(8,8,16,0.95)', backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '10px 20px', height: 48,
        }}>
          <button onClick={() => setCurrent(null)} style={{
            display: 'flex', alignItems: 'center', gap: 6,
            fontSize: 13, color: 'rgba(255,255,255,0.7)',
            background: 'rgba(255,255,255,0.07)',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: 20, padding: '6px 16px', cursor: 'pointer', fontWeight: 600,
          }}>
            &#8592; 問題集トップへ
          </button>
          <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', letterSpacing: 1 }}>
            技術士試験 演習問題集
          </span>
        </div>
        <Component />
      </div>
    )
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(160deg,#080810 0%,#0a0f1a 60%,#080810 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '40px 20px', fontFamily: 'sans-serif', color: '#fff',
    }}>
      <div style={{ maxWidth: 680, width: '100%' }}>

        {/* ヘッダー */}
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <div style={{
            display: 'inline-block', fontSize: 11, fontWeight: 700, letterSpacing: 3,
            color: 'rgba(255,255,255,0.35)', border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: 20, padding: '4px 16px', marginBottom: 20,
          }}>
            PROFESSIONAL ENGINEER EXAM
          </div>
          <h1 style={{
            fontSize: 'clamp(28px,6vw,48px)', fontWeight: 900, letterSpacing: '-1px',
            lineHeight: 1.15, marginBottom: 12,
            background: 'linear-gradient(135deg,#fbbf24 0%,#a78bfa 50%,#4ade80 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>
            技術士試験<br />演習問題集
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: 13, letterSpacing: 1 }}>
            問題集を選んで学習を始めてください
          </p>
        </div>

        {/* 問題集カード */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {MENUS.map(function(menu) {
            return (
              <button key={menu.id} onClick={() => setCurrent(menu.id)}
                style={{
                  background: 'rgba(255,255,255,0.035)',
                  border: '1px solid ' + menu.color + '44',
                  borderRadius: 20, padding: '24px 28px',
                  cursor: 'pointer', textAlign: 'left',
                  display: 'flex', alignItems: 'center', gap: 20,
                  transition: 'border-color 0.2s, background 0.2s',
                }}
                onMouseOver={function(e) {
                  e.currentTarget.style.borderColor = menu.color + 'aa'
                  e.currentTarget.style.background = menu.bg
                }}
                onMouseOut={function(e) {
                  e.currentTarget.style.borderColor = menu.color + '44'
                  e.currentTarget.style.background = 'rgba(255,255,255,0.035)'
                }}
              >
                {/* アイコン */}
                <div style={{
                  width: 52, height: 52, borderRadius: 14, flexShrink: 0,
                  background: menu.bg, border: '1px solid ' + menu.color + '55',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 22,
                }}>
                  {menu.id === 'civil-v1' ? '🏗️' : menu.id === 'r8-plan' ? '📋' : '📖'}
                </div>

                {/* テキスト */}
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 11, color: menu.color, fontWeight: 700, letterSpacing: 1, marginBottom: 4 }}>
                    {menu.title}
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: '#f0f0f0', marginBottom: 6 }}>
                    {menu.sub}
                  </div>
                  <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>
                    {menu.desc}
                  </div>
                </div>

                {/* 矢印 */}
                <div style={{ fontSize: 20, color: menu.color, opacity: 0.7, flexShrink: 0 }}>
                  ›
                </div>
              </button>
            )
          })}
        </div>

        {/* フッター */}
        <div style={{ textAlign: 'center', marginTop: 40, color: 'rgba(255,255,255,0.2)', fontSize: 11, letterSpacing: 1 }}>
          令和8年度 技術士試験対策 · 演習問題集
        </div>
      </div>
    </div>
  )
}
