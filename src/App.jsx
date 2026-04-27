import { useState } from 'react'
import { Users, Play, History, Trophy, X, ChevronRight, Plus, Minus } from 'lucide-react'

const TABS = [
  { id: 'game', label: 'Game', icon: Play },
  { id: 'players', label: 'Players', icon: Users },
  { id: 'history', label: 'History', icon: History },
  { id: 'leaderboard', label: 'Leaderboard', icon: Trophy },
]

function load(key) { try { return JSON.parse(localStorage.getItem(key)) || [] } catch { return [] } }
function save(key, val) { localStorage.setItem(key, JSON.stringify(val)) }

const PALETTE = ['#C96442','#7B61FF','#0EA5E9','#10B981','#F59E0B','#EC4899','#8B5CF6','#06B6D4']
function colorFor(name) {
  let h = 0; for (let c of name) h = (h * 31 + c.charCodeAt(0)) % PALETTE.length
  return PALETTE[h]
}
function initials(name) { return name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) }

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
  body { background: #F5F2EE; font-family: 'DM Sans', sans-serif; }
  :root {
    --bg: #F5F2EE;
    --surface: #FDFCFB;
    --surface2: #F0EDE8;
    --border: rgba(0,0,0,0.08);
    --border2: rgba(0,0,0,0.13);
    --text: #1A1714;
    --text2: #6B6560;
    --text3: #A09890;
    --accent: #C96442;
    --accent-light: #F7EDE8;
    --green: #16A34A;
    --green-light: #DCFCE7;
    --red: #DC2626;
    --red-light: #FEE2E2;
    --radius: 16px;
    --radius-sm: 10px;
  }
  input[type=number]::-webkit-inner-spin-button,
  input[type=number]::-webkit-outer-spin-button { -webkit-appearance: none; }
  input { outline: none; font-family: 'DM Sans', sans-serif; }
  button { font-family: 'DM Sans', sans-serif; }
  .tab-btn { transition: all 0.15s ease; }
  .tab-btn:active { transform: scale(0.95); }
  .preset-pill { transition: all 0.15s ease; }
  .preset-pill:active { transform: scale(0.97); }
  .player-chip { transition: all 0.18s ease; }
  .player-chip:active { transform: scale(0.96); }
  .primary-btn { transition: all 0.15s ease; }
  .primary-btn:active { transform: scale(0.98); opacity: 0.92; }
  .remove-btn:active { transform: scale(0.9); }
`

function Avatar({ name, size = 36 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: colorFor(name), color: '#fff',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size * 0.33, fontWeight: 600, flexShrink: 0,
      letterSpacing: '-0.3px',
    }}>{initials(name)}</div>
  )
}

function Card({ children, style }) {
  return (
    <div style={{
      background: 'var(--surface)', borderRadius: 'var(--radius)',
      border: '1px solid var(--border)', padding: '1.25rem',
      marginBottom: 10, ...style
    }}>{children}</div>
  )
}

function SectionLabel({ children }) {
  return (
    <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text3)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>
      {children}
    </div>
  )
}

function PrimaryBtn({ onClick, children, secondary }) {
  return (
    <button className="primary-btn" onClick={onClick} style={{
      width: '100%', padding: '14px', borderRadius: 'var(--radius)',
      border: secondary ? '1px solid var(--border2)' : 'none',
      background: secondary ? 'var(--surface)' : 'var(--text)',
      color: secondary ? 'var(--text2)' : '#fff',
      fontSize: 15, fontWeight: 500, cursor: 'pointer',
      marginTop: 8, letterSpacing: '-0.1px',
    }}>{children}</button>
  )
}

function NumStepper({ value, onChange, min = 0 }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'var(--surface2)', borderRadius: 'var(--radius-sm)', padding: '4px 6px' }}>
      <button onClick={() => onChange(Math.max(min, value - 1))} style={{ width: 28, height: 28, borderRadius: 8, border: '1px solid var(--border2)', background: 'var(--surface)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text2)' }}>
        <Minus size={13} />
      </button>
      <span style={{ fontSize: 14, fontWeight: 600, minWidth: 24, textAlign: 'center', color: 'var(--text)' }}>{value}</span>
      <button onClick={() => onChange(value + 1)} style={{ width: 28, height: 28, borderRadius: 8, border: '1px solid var(--border2)', background: 'var(--surface)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text2)' }}>
        <Plus size={13} />
      </button>
    </div>
  )
}

function ChipInput({ value, onChange }) {
  return (
    <input type="number" value={value} min={0}
      onChange={e => onChange(parseFloat(e.target.value) || 0)}
      style={{ width: 80, padding: '7px 10px', border: '1px solid var(--border2)', borderRadius: 'var(--radius-sm)', fontSize: 14, fontWeight: 500, textAlign: 'center', background: 'var(--surface)', color: 'var(--text)' }}
    />
  )
}

function StatCard({ label, value }) {
  return (
    <div style={{ background: 'var(--surface)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', padding: '12px 14px', flex: 1 }}>
      <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 5, fontWeight: 500 }}>{label}</div>
      <div style={{ fontSize: 18, fontWeight: 600, color: 'var(--text)', letterSpacing: '-0.5px' }}>{value}</div>
    </div>
  )
}

function Badge({ positive, children }) {
  return (
    <span style={{ fontSize: 11, fontWeight: 600, padding: '3px 9px', borderRadius: 99, background: positive ? 'var(--green-light)' : 'var(--red-light)', color: positive ? 'var(--green)' : 'var(--red)', letterSpacing: '0.02em' }}>
      {children}
    </span>
  )
}

function AddPlayerInput({ onAdd }) {
  const [val, setVal] = useState('')
  return (
    <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
      <input value={val} onChange={e => setVal(e.target.value)}
        onKeyDown={e => { if (e.key === 'Enter' && val.trim()) { onAdd(val.trim()); setVal('') } }}
        placeholder="Enter player name" maxLength={20}
        style={{ flex: 1, padding: '10px 12px', border: '1px solid var(--border2)', borderRadius: 'var(--radius-sm)', fontSize: 14, background: 'var(--surface)', color: 'var(--text)' }} />
      <button onClick={() => { if (val.trim()) { onAdd(val.trim()); setVal('') } }}
        style={{ padding: '10px 16px', borderRadius: 'var(--radius-sm)', border: 'none', background: 'var(--text)', color: '#fff', fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
        Add
      </button>
    </div>
  )
}

export default function App() {
  const [tab, setTab] = useState('game')
  const [savedPlayers, setSavedPlayers] = useState(() => load('poker_players'))
  const [history, setHistory] = useState(() => load('poker_history'))
  const [bindPrice, setBindPrice] = useState(500)
  const [chipsPerBind, setChipsPerBind] = useState(1000)
  const [activePlayers, setActivePlayers] = useState([])
  const [gamePhase, setGamePhase] = useState('setup')
  const [results, setResults] = useState(null)

  const chipValue = bindPrice / chipsPerBind

  function savePlayers(p) { setSavedPlayers(p); save('poker_players', p) }
  function saveHistory(h) { setHistory(h); save('poker_history', h) }

  function togglePlayer(name) {
    setActivePlayers(prev =>
      prev.find(p => p.name === name)
        ? prev.filter(p => p.name !== name)
        : [...prev, { name, binds: 1, chipsLeft: 0 }]
    )
  }

  function updateBinds(name, val) {
    setActivePlayers(prev => prev.map(p => p.name === name ? { ...p, binds: Math.max(0, val) } : p))
  }

  function updateChips(name, val) {
    setActivePlayers(prev => prev.map(p => p.name === name ? { ...p, chipsLeft: Math.max(0, val) } : p))
  }

  function calculate() {
    const balances = activePlayers.map(p => ({
      name: p.name, binds: p.binds,
      buyIn: p.binds * bindPrice,
      cashOut: p.chipsLeft * chipValue,
      net: (p.chipsLeft * chipValue) - (p.binds * bindPrice),
    }))
    let creds = balances.filter(b => b.net > 0.5).map(b => ({ ...b })).sort((a, b) => b.net - a.net)
    let debts = balances.filter(b => b.net < -0.5).map(b => ({ ...b })).sort((a, b) => a.net - b.net)
    const txns = []; let ci = 0, di = 0
    while (ci < creds.length && di < debts.length) {
      const amt = Math.min(creds[ci].net, -debts[di].net)
      txns.push({ from: debts[di].name, to: creds[ci].name, amt })
      creds[ci].net -= amt; debts[di].net += amt
      if (creds[ci].net < 0.5) ci++
      if (-debts[di].net < 0.5) di++
    }
    const record = {
      id: Date.now(),
      date: new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      totalPot: balances.reduce((s, b) => s + b.buyIn, 0),
      bindPrice, chipsPerBind, players: balances, transactions: txns,
    }
    saveHistory([record, ...history].slice(0, 50))
    setResults({ balances, txns, record })
    setGamePhase('results')
  }

  function newGame() { setActivePlayers([]); setResults(null); setGamePhase('setup') }

  const lbStats = {}
  history.forEach(g => g.players.forEach(p => {
    if (!lbStats[p.name]) lbStats[p.name] = { name: p.name, games: 0, wins: 0, totalNet: 0 }
    lbStats[p.name].games++; lbStats[p.name].totalNet += p.net
    if (p.net > 0) lbStats[p.name].wins++
  }))
  const leaderboard = Object.values(lbStats).sort((a, b) => b.totalNet - a.totalNet)

  const PRESETS = [[500, 1000], [1000, 1000], [500, 500]]

  return (
    <>
      <style>{css}</style>
      <div style={{ maxWidth: 430, margin: '0 auto', minHeight: '100dvh', display: 'flex', flexDirection: 'column', background: 'var(--bg)' }}>

        {/* Header */}
        <div style={{ padding: '1.1rem 1.25rem 1rem', background: 'var(--surface)', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontFamily: 'Instrument Serif, serif', fontSize: 22, color: 'var(--text)', letterSpacing: '-0.3px', lineHeight: 1.1 }}>Poker Tracker</div>
            <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 1, fontWeight: 400 }}>by your poker crew</div>
          </div>
          <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--accent-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: 18 }}>🃏</span>
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1rem' }}>

          {/* ── GAME ── */}
          {tab === 'game' && gamePhase === 'setup' && (
            <>
              <Card>
                <SectionLabel>Bind configuration</SectionLabel>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 14 }}>
                  {PRESETS.map(([p, c]) => (
                    <button key={`${p}-${c}`} className="preset-pill" onClick={() => { setBindPrice(p); setChipsPerBind(c) }}
                      style={{ fontSize: 12, padding: '5px 12px', borderRadius: 99, border: `1px solid ${bindPrice === p && chipsPerBind === c ? 'var(--accent)' : 'var(--border2)'}`, background: bindPrice === p && chipsPerBind === c ? 'var(--accent-light)' : 'var(--surface2)', color: bindPrice === p && chipsPerBind === c ? 'var(--accent)' : 'var(--text2)', cursor: 'pointer', fontWeight: 500 }}>
                      ₹{p} → {c} chips
                    </button>
                  ))}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
                  {[
                    { label: 'Bind price', value: bindPrice, onChange: v => setBindPrice(v), readOnly: false },
                    { label: 'Chips / bind', value: chipsPerBind, onChange: v => setChipsPerBind(v), readOnly: false },
                    { label: 'Chip value', value: chipValue.toFixed(2), readOnly: true },
                  ].map(f => (
                    <div key={f.label}>
                      <div style={{ fontSize: 11, color: 'var(--text3)', marginBottom: 5, fontWeight: 500 }}>{f.label}</div>
                      <input type="number" value={f.value} readOnly={f.readOnly}
                        onChange={e => f.onChange && f.onChange(parseFloat(e.target.value) || 0)}
                        style={{ width: '100%', padding: '8px 10px', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', fontSize: 14, fontWeight: 500, textAlign: 'center', background: f.readOnly ? 'var(--surface2)' : 'var(--surface)', color: f.readOnly ? 'var(--text3)' : 'var(--text)' }} />
                    </div>
                  ))}
                </div>
                <div style={{ marginTop: 12, padding: '10px 12px', background: 'var(--surface2)', borderRadius: 'var(--radius-sm)', fontSize: 12, color: 'var(--text2)' }}>
                  1 bind = <b style={{ color: 'var(--text)' }}>₹{bindPrice}</b> · {chipsPerBind} chips · chip value = <b style={{ color: 'var(--accent)' }}>₹{chipValue.toFixed(2)}</b>
                </div>
              </Card>

              <Card>
                <SectionLabel>Select players</SectionLabel>
                {savedPlayers.length === 0
                  ? <p style={{ fontSize: 13, color: 'var(--text3)', lineHeight: 1.6 }}>No players saved yet. Head to the Players tab to add your regular crew.</p>
                  : <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: activePlayers.length ? 16 : 0 }}>
                    {savedPlayers.map(name => {
                      const active = activePlayers.find(p => p.name === name)
                      return (
                        <button key={name} className="player-chip" onClick={() => togglePlayer(name)}
                          style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '5px 11px 5px 7px', borderRadius: 99, border: `1.5px solid ${active ? colorFor(name) + '50' : 'var(--border)'}`, background: active ? colorFor(name) + '12' : 'var(--surface)', cursor: 'pointer', fontSize: 13, fontWeight: 500, color: active ? 'var(--text)' : 'var(--text2)' }}>
                          <Avatar name={name} size={22} />
                          {name}
                          {active && <span style={{ color: colorFor(name), fontSize: 11 }}>✓</span>}
                        </button>
                      )
                    })}
                  </div>
                }

                {activePlayers.length > 0 && (
                  <>
                    <div style={{ height: 1, background: 'var(--border)', marginBottom: 14 }} />
                    <SectionLabel>Binds per player</SectionLabel>
                    {activePlayers.map(p => (
                      <div key={p.name} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                        <Avatar name={p.name} />
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text)' }}>{p.name}</div>
                          <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 1 }}>₹{(p.binds * bindPrice).toLocaleString()} total</div>
                        </div>
                        <NumStepper value={p.binds} onChange={v => updateBinds(p.name, v)} min={1} />
                      </div>
                    ))}
                  </>
                )}
              </Card>

              <PrimaryBtn onClick={() => { if (activePlayers.length < 2) { alert('Select at least 2 players'); return } setGamePhase('chips') }}>
                End game & enter chips →
              </PrimaryBtn>
            </>
          )}

          {tab === 'game' && gamePhase === 'chips' && (
            <>
              <Card>
                <SectionLabel>Chips remaining</SectionLabel>
                {activePlayers.map(p => (
                  <div key={p.name} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                    <Avatar name={p.name} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text)' }}>{p.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 1 }}>{p.binds} bind{p.binds !== 1 ? 's' : ''} · bought in ₹{(p.binds * bindPrice).toLocaleString()}</div>
                    </div>
                    <ChipInput value={p.chipsLeft} onChange={v => updateChips(p.name, v)} />
                  </div>
                ))}
              </Card>
              <PrimaryBtn onClick={calculate}>Calculate settlement</PrimaryBtn>
              <PrimaryBtn secondary onClick={() => setGamePhase('setup')}>← Back</PrimaryBtn>
            </>
          )}

          {tab === 'game' && gamePhase === 'results' && results && (
            <>
              <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
                <StatCard label="Total pot" value={`₹${results.record.totalPot.toLocaleString()}`} />
                <StatCard label="Players" value={activePlayers.length} />
                <StatCard label="Chip value" value={`₹${chipValue.toFixed(2)}`} />
              </div>

              <Card>
                <SectionLabel>Settlement</SectionLabel>
                {results.txns.length === 0
                  ? <div style={{ textAlign: 'center', padding: '1rem 0' }}>
                    <div style={{ fontSize: 28, marginBottom: 6 }}>🎉</div>
                    <div style={{ fontSize: 14, color: 'var(--text2)' }}>Everyone is even — no transfers needed!</div>
                  </div>
                  : results.txns.map((t, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13, color: 'var(--text2)' }}>
                        <Avatar name={t.from} size={26} />
                        <span style={{ fontWeight: 500, color: 'var(--text)' }}>{t.from}</span>
                        <ChevronRight size={13} style={{ color: 'var(--text3)' }} />
                        <Avatar name={t.to} size={26} />
                        <span style={{ fontWeight: 500, color: 'var(--text)' }}>{t.to}</span>
                      </div>
                      <span style={{ fontWeight: 700, fontSize: 16, color: 'var(--text)', letterSpacing: '-0.5px' }}>₹{Math.round(t.amt).toLocaleString()}</span>
                    </div>
                  ))
                }
              </Card>

              <Card>
                <SectionLabel>Net result</SectionLabel>
                {results.balances.map(b => (
                  <div key={b.name} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                    <Avatar name={b.name} />
                    <div style={{ flex: 1, fontSize: 14, fontWeight: 500, color: 'var(--text)' }}>{b.name}</div>
                    <Badge positive={b.net >= 0}>{b.net >= 0 ? 'won' : 'lost'}</Badge>
                    <span style={{ fontWeight: 700, fontSize: 15, color: b.net >= 0 ? 'var(--green)' : 'var(--red)', letterSpacing: '-0.5px', minWidth: 64, textAlign: 'right' }}>
                      {b.net >= 0 ? '+' : ''}₹{Math.abs(Math.round(b.net)).toLocaleString()}
                    </span>
                  </div>
                ))}
              </Card>

              <PrimaryBtn onClick={newGame}>Start new game</PrimaryBtn>
            </>
          )}

          {/* ── PLAYERS ── */}
          {tab === 'players' && (
            <Card>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <SectionLabel style={{ margin: 0 }}>Your crew</SectionLabel>
                <span style={{ fontSize: 12, color: 'var(--text3)', fontWeight: 500 }}>{savedPlayers.length}/10</span>
              </div>
              {savedPlayers.length === 0 && <p style={{ fontSize: 13, color: 'var(--text3)', lineHeight: 1.6, marginBottom: 8 }}>No players yet. Add your regular crew below.</p>}
              {savedPlayers.map((name, i) => (
                <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                  <Avatar name={name} />
                  <div style={{ flex: 1, fontSize: 14, fontWeight: 500, color: 'var(--text)' }}>{name}</div>
                  <button className="remove-btn" onClick={() => savePlayers(savedPlayers.filter((_, j) => j !== i))}
                    style={{ width: 28, height: 28, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface2)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text3)' }}>
                    <X size={13} />
                  </button>
                </div>
              ))}
              {savedPlayers.length < 10
                ? <AddPlayerInput onAdd={name => { if (!savedPlayers.includes(name)) savePlayers([...savedPlayers, name]) }} />
                : <p style={{ fontSize: 12, color: 'var(--text3)', marginTop: 12 }}>Maximum 10 players. Remove one to add another.</p>
              }
            </Card>
          )}

          {/* ── HISTORY ── */}
          {tab === 'history' && (
            <Card>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
                <SectionLabel style={{ margin: 0 }}>Past games</SectionLabel>
                {history.length > 0 && (
                  <button onClick={() => { if (window.confirm('Clear all history?')) saveHistory([]) }}
                    style={{ fontSize: 12, color: 'var(--red)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 500 }}>Clear all</button>
                )}
              </div>
              {history.length === 0
                ? <p style={{ fontSize: 13, color: 'var(--text3)', lineHeight: 1.6 }}>No games recorded yet. Play your first game!</p>
                : history.map(g => (
                  <div key={g.id} style={{ padding: '14px 0', borderBottom: '1px solid var(--border)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                      <div>
                        <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>{g.date}</span>
                        <span style={{ fontSize: 12, color: 'var(--text3)', marginLeft: 6 }}>{g.time}</span>
                      </div>
                      <span style={{ fontSize: 12, color: 'var(--text3)', background: 'var(--surface2)', padding: '3px 8px', borderRadius: 99 }}>₹{g.totalPot.toLocaleString()}</span>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                      {g.players.map(p => (
                        <span key={p.name} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, padding: '3px 8px 3px 5px', borderRadius: 99, background: p.net >= 0 ? 'var(--green-light)' : 'var(--red-light)', color: p.net >= 0 ? 'var(--green)' : 'var(--red)', fontWeight: 500 }}>
                          <Avatar name={p.name} size={16} />
                          {p.name} {p.net >= 0 ? '+' : ''}₹{Math.round(p.net).toLocaleString()}
                        </span>
                      ))}
                    </div>
                  </div>
                ))
              }
            </Card>
          )}

          {/* ── LEADERBOARD ── */}
          {tab === 'leaderboard' && (
            <>
              <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
                <StatCard label="Total games" value={history.length} />
                <StatCard label="Players tracked" value={leaderboard.length} />
              </div>
              <Card>
                <SectionLabel>All-time standings</SectionLabel>
                {leaderboard.length === 0
                  ? <p style={{ fontSize: 13, color: 'var(--text3)', lineHeight: 1.6 }}>No games recorded yet.</p>
                  : leaderboard.map((p, i) => (
                    <div key={p.name} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 0', borderBottom: '1px solid var(--border)' }}>
                      <div style={{ fontSize: 15, fontWeight: 700, width: 24, textAlign: 'center', color: i === 0 ? '#F59E0B' : i === 1 ? '#9CA3AF' : i === 2 ? '#C96442' : 'var(--border2)' }}>
                        {i + 1}
                      </div>
                      <Avatar name={p.name} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)' }}>{p.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 1 }}>{p.games} games · {Math.round(p.wins / p.games * 100)}% win rate</div>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: 16, fontWeight: 700, color: p.totalNet >= 0 ? 'var(--green)' : 'var(--red)', letterSpacing: '-0.5px' }}>
                          {p.totalNet >= 0 ? '+' : ''}₹{Math.round(p.totalNet).toLocaleString()}
                        </div>
                        <div style={{ fontSize: 11, color: 'var(--text3)' }}>all-time</div>
                      </div>
                    </div>
                  ))
                }
              </Card>
            </>
          )}
        </div>

        {/* Bottom Nav */}
        <div style={{ background: 'var(--surface)', borderTop: '1px solid var(--border)', display: 'flex', paddingBottom: 'env(safe-area-inset-bottom)' }}>
          {TABS.map(({ id, label, icon: Icon }) => (
            <button key={id} className="tab-btn" onClick={() => setTab(id)}
              style={{ flex: 1, padding: '10px 0 9px', border: 'none', background: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, color: tab === id ? 'var(--accent)' : 'var(--text3)' }}>
              <Icon size={19} strokeWidth={tab === id ? 2.2 : 1.6} />
              <span style={{ fontSize: 10, fontWeight: tab === id ? 600 : 400, letterSpacing: '0.02em' }}>{label}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  )
}