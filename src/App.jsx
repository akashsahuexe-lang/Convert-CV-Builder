import { useState, useEffect, useRef } from 'react'

// ─── Default State ─────────────────────────────────────────────────────────
const DEFAULT_DESIGN = {
  themeColor: '#059669',
  lineHeight: 1.5,
  sectionSpacing: 24,
  itemSpacing: 16,
  pageMargin: 48,
  fontSize: 10.5,
  headingSize: 11,
}

const DEFAULT_CV = {
  name: '', title: '', email: '', phone: '', address: '', url: '', summary: '', photo: '',
  sections: [
    { id: 1, title: 'Skills', type: 'bullets', text: '', isGrid: true, bullets: ['Running', 'Walking', 'Reading', 'Singing'], items: [] },
    { id: 2, title: 'Experience', type: 'advanced', text: '', isGrid: false, bullets: [], items: [{ id: 101, title: '', subtitle: '', timeline: '', bullets: [] }] }
  ]
}

const COLOR_PRESETS = [
  { color: '#059669', label: 'Green' },
  { color: '#1e3a5f', label: 'Navy' },
  { color: '#7f1d1d', label: 'Maroon' },
  { color: '#0d9488', label: 'Teal' },
  { color: '#6d28d9', label: 'Purple' },
  { color: '#111827', label: 'Black' },
]

// ─── Template Definitions ──────────────────────────────────────────────────
const TEMPLATES = [
  {
    id: 'default', name: 'Default', tag: 'Classic', colorSensitive: true,
    desc: 'Colored accent, bold name, section titles in theme color',
    thumb: (color) => (
      <div style={{ fontFamily: 'Arial, sans-serif', padding: '12px', height: '100%', background: '#fff' }}>
        <div style={{ borderBottom: `3px solid ${color}`, paddingBottom: '8px', marginBottom: '10px' }}>
          <div style={{ fontSize: '15px', fontWeight: 900, color, textTransform: 'uppercase' }}>JOHN DOE</div>
          <div style={{ fontSize: '8px', color: '#64748b', textTransform: 'uppercase', marginTop: '3px' }}>Software Engineer</div>
          <div style={{ fontSize: '7px', color: '#94a3b8', marginTop: '3px' }}>john@email.com | +91 98765 00000</div>
        </div>
        {['Summary', 'Skills', 'Experience'].map(s => (
          <div key={s} style={{ marginBottom: '8px' }}>
            <div style={{ fontSize: '8px', fontWeight: 700, color, textTransform: 'uppercase', borderBottom: `1px solid #e2e8f0`, paddingBottom: '2px', marginBottom: '4px' }}>{s}</div>
            <div style={{ fontSize: '7px', color: '#475569', lineHeight: 1.5 }}>Lorem ipsum dolor sit amet</div>
          </div>
        ))}
      </div>
    )
  },
  {
    id: 'classic', name: 'Classic', tag: 'Professional', colorSensitive: false,
    desc: 'Black & white, centered header, Georgia serif — safe for any industry',
    thumb: () => (
      <div style={{ fontFamily: 'Georgia, serif', padding: '12px', height: '100%', background: '#fff' }}>
        <div style={{ textAlign: 'center', borderBottom: '2px solid #1e293b', paddingBottom: '10px', marginBottom: '10px' }}>
          <div style={{ fontSize: '15px', fontWeight: 700, color: '#0f172a', textTransform: 'uppercase', letterSpacing: '2px' }}>JOHN DOE</div>
          <div style={{ fontSize: '8px', color: '#475569', marginTop: '3px', letterSpacing: '1px' }}>SOFTWARE ENGINEER</div>
          <div style={{ fontSize: '7px', color: '#94a3b8', marginTop: '3px' }}>john@email.com | +91 98765 00000</div>
        </div>
        {['Summary', 'Skills', 'Experience'].map(s => (
          <div key={s} style={{ marginBottom: '8px' }}>
            <div style={{ fontSize: '8px', fontWeight: 700, color: '#0f172a', textTransform: 'uppercase', letterSpacing: '1px', borderBottom: '1px solid #cbd5e1', paddingBottom: '2px', marginBottom: '4px' }}>{s}</div>
            <div style={{ fontSize: '7px', color: '#475569', lineHeight: 1.5 }}>Lorem ipsum dolor sit amet</div>
          </div>
        ))}
      </div>
    )
  },
  {
    id: 'executive', name: 'Sharp', tag: 'Modern', colorSensitive: true,
    desc: 'Bold name, colored job title, left-border section accents',
    thumb: (color) => (
      <div style={{ fontFamily: 'Arial, sans-serif', height: '100%', background: '#fff', padding: '12px', display: 'flex', flexDirection: 'column' }}>
        <div style={{ borderBottom: `2px solid ${color}`, paddingBottom: '10px', marginBottom: '10px' }}>
          <div style={{ fontSize: '14px', fontWeight: 900, color: '#0f172a', textTransform: 'uppercase', letterSpacing: '1px' }}>JOHN DOE</div>
          <div style={{ fontSize: '8px', fontWeight: 600, color, textTransform: 'uppercase', letterSpacing: '1px', marginTop: '3px' }}>SOFTWARE ENGINEER</div>
          <div style={{ fontSize: '7px', color: '#64748b', marginTop: '4px' }}>✉ john@email.com  📞 +91 98765 00000</div>
        </div>
        {['Summary', 'Skills', 'Experience'].map(s => (
          <div key={s} style={{ marginBottom: '8px' }}>
            <div style={{ fontSize: '8px', fontWeight: 700, color, textTransform: 'uppercase', borderLeft: `3px solid ${color}`, paddingLeft: '6px', marginBottom: '4px' }}>{s}</div>
            <div style={{ fontSize: '7px', color: '#475569', lineHeight: 1.5 }}>Lorem ipsum dolor sit amet</div>
          </div>
        ))}
      </div>
    )
  },
  {
    id: 'ats', name: 'ATS-Friendly', tag: 'Best for Portals', colorSensitive: false,
    desc: 'Plain text, no colors — maximum ATS scanner compatibility',
    thumb: () => (
      <div style={{ fontFamily: 'Arial, sans-serif', padding: '12px', height: '100%', background: '#fff' }}>
        <div style={{ borderBottom: '1.5px solid #000', paddingBottom: '8px', marginBottom: '10px' }}>
          <div style={{ fontSize: '15px', fontWeight: 700, color: '#000', textTransform: 'uppercase' }}>JOHN DOE</div>
          <div style={{ fontSize: '8px', color: '#000', marginTop: '3px' }}>Software Engineer</div>
          <div style={{ fontSize: '7px', color: '#333', marginTop: '3px' }}>john@email.com | +91 98765 00000</div>
        </div>
        {['Summary', 'Skills', 'Experience'].map(s => (
          <div key={s} style={{ marginBottom: '8px' }}>
            <div style={{ fontSize: '8px', fontWeight: 700, color: '#000', textTransform: 'uppercase', marginBottom: '4px', borderBottom: '1px solid #555', paddingBottom: '2px' }}>{s}</div>
            <div style={{ fontSize: '7px', color: '#333', lineHeight: 1.5 }}>Lorem ipsum dolor sit amet</div>
          </div>
        ))}
      </div>
    )
  }
]

// ─── Template: Default ─────────────────────────────────────────────────────
function TemplateDefault({ cvData, design }) {
  return (
    <>
      <header style={{ borderBottom: `3px solid ${design.themeColor}`, paddingBottom: '12px', marginBottom: `${design.sectionSpacing}px` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          {/* Name + contact on left */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <h1 style={{ fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.5px', color: design.themeColor, fontSize: '2.6em', margin: 0, lineHeight: 1.1 }}>{cvData.name || 'YOUR NAME'}</h1>
            <div style={{ fontWeight: 700, marginTop: '4px', textTransform: 'uppercase', letterSpacing: '2px', color: '#475569', fontSize: '1.05em' }}>{cvData.title || 'Professional Title'}</div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '6px', color: '#64748b', fontSize: '0.9em', flexWrap: 'wrap' }}>
              <span>{cvData.email || 'email@example.com'}</span><span>|</span><span>{cvData.phone || '+91 00000 00000'}</span>
              {cvData.address && <><span>|</span><span>{cvData.address}</span></>}
              {cvData.url && <><span>|</span><span>{cvData.url}</span></>}
            </div>
          </div>
          {/* Photo passport frame on right */}
          {cvData.photo ? (
            <div style={{ flexShrink: 0, border: `3px solid ${design.themeColor}`, padding: '3px', background: '#fff' }}>
              <img src={cvData.photo} alt="Profile" style={{ width: '90px', height: '110px', objectFit: 'cover', display: 'block' }} />
            </div>
          ) : null}
        </div>
      </header>
      <main>
        <section style={{ marginBottom: `${design.sectionSpacing}px` }}>
          <h3 className="font-bold uppercase tracking-widest mb-2 border-b pb-1" style={{ color: design.themeColor, borderColor: '#e2e8f0', fontSize: `${design.headingSize}pt` }}>Professional Summary</h3>
          <p className="text-justify">{cvData.summary || 'Your professional summary will appear here...'}</p>
        </section>
        {cvData.sections.map((section) => (
          <SectionRenderer key={section.id} section={section} design={design} titleStyle={{ color: design.themeColor }} cvData={cvData} />
        ))}
      </main>
    </>
  )
}

// ─── Template: Classic ─────────────────────────────────────────────────────
function TemplateClassic({ cvData, design }) {
  const titleStyle = { color: '#0f172a', borderColor: '#94a3b8' }
  return (
    <>
      <header style={{ textAlign: 'center', borderBottom: '2px solid #0f172a', paddingBottom: '12px', marginBottom: `${design.sectionSpacing}px` }}>
        {cvData.photo ? (
          <img src={cvData.photo} alt="Profile" style={{ width: '80px', height: '80px', borderRadius: '50%', objectFit: 'cover', border: '3px solid #0f172a', margin: '0 auto 10px', display: 'block' }} />
        ) : null}
        <h1 style={{ fontSize: '2.8em', fontWeight: 700, color: '#0f172a', textTransform: 'uppercase', letterSpacing: '3px', fontFamily: 'Georgia, serif' }}>{cvData.name || 'YOUR NAME'}</h1>
        <div style={{ fontSize: '1em', color: '#475569', textTransform: 'uppercase', letterSpacing: '2px', marginTop: '4px' }}>{cvData.title || 'Professional Title'}</div>
        <div style={{ fontSize: '0.9em', color: '#64748b', marginTop: '6px', display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <span>{cvData.email || 'email@example.com'}</span><span>|</span><span>{cvData.phone || '+91 00000 00000'}</span>
          {cvData.address && <><span>|</span><span>{cvData.address}</span></>}
          {cvData.url && <><span>|</span><span>{cvData.url}</span></>}
        </div>
      </header>
      <main>
        <section style={{ marginBottom: `${design.sectionSpacing}px` }}>
          <h3 style={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1.5px', borderBottom: '1px solid #cbd5e1', paddingBottom: '4px', marginBottom: '8px', color: '#0f172a', fontSize: `${design.headingSize}pt`, fontFamily: 'Georgia, serif' }}>Professional Summary</h3>
          <p className="text-justify">{cvData.summary || 'Your professional summary will appear here...'}</p>
        </section>
        {cvData.sections.map((section) => (
          <SectionRenderer key={section.id} section={section} design={design} titleStyle={titleStyle} headingFont="Georgia, serif" cvData={cvData} />
        ))}
      </main>
    </>
  )
}

// ─── Template: Sharp (clean two-column header, left-border sections) ──────
function TemplateExecutive({ cvData, design }) {
  const color = design.themeColor
  return (
    <>
      <header style={{ marginBottom: `${design.sectionSpacing}px`, paddingBottom: '12px', borderBottom: `2px solid ${color}` }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px' }}>
          {/* Left: name + contact */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <h1 style={{ fontSize: '2.5em', fontWeight: 900, color: '#0f172a', textTransform: 'uppercase', letterSpacing: '1px', margin: 0, lineHeight: 1.1 }}>{cvData.name || 'YOUR NAME'}</h1>
            <div style={{ fontSize: '1.05em', fontWeight: 600, color: color, textTransform: 'uppercase', letterSpacing: '2px', marginTop: '5px' }}>{cvData.title || 'Professional Title'}</div>
            <div style={{ display: 'flex', gap: '16px', marginTop: '8px', fontSize: '0.88em', color: '#475569', flexWrap: 'wrap' }}>
              <span>✉ {cvData.email || 'email@example.com'}</span>
              <span>📞 {cvData.phone || '+91 00000 00000'}</span>
              {cvData.address && <span>📍 {cvData.address}</span>}
              {cvData.url && <span>🔗 {cvData.url}</span>}
            </div>
          </div>
          {/* Right: passport photo */}
          {cvData.photo ? (
            <div style={{ flexShrink: 0, border: `3px solid ${color}`, padding: '3px', background: '#fff' }}>
              <img src={cvData.photo} alt="Profile" style={{ width: '90px', height: '110px', objectFit: 'cover', display: 'block' }} />
            </div>
          ) : null}
        </div>
      </header>
      <main>
        <section style={{ marginBottom: `${design.sectionSpacing}px` }}>
          <h3 style={{ fontWeight: 700, textTransform: 'uppercase', borderLeft: `4px solid ${color}`, paddingLeft: '10px', marginBottom: '8px', color: color, fontSize: `${design.headingSize}pt`, lineHeight: 1.3 }}>Professional Summary</h3>
          <p style={{ textAlign: 'justify', color: '#374151' }}>{cvData.summary || 'Your professional summary will appear here...'}</p>
        </section>
        {cvData.sections.map((section) => (
          <SectionRenderer key={section.id} section={section} design={design} titleStyle={{ color, borderLeft: `4px solid ${color}`, paddingLeft: '10px', borderBottom: 'none' }} cvData={cvData} executiveMode />
        ))}
      </main>
    </>
  )
}

// ─── Template: ATS ────────────────────────────────────────────────────────
function TemplateATS({ cvData, design }) {
  const titleStyle = { color: '#000', borderColor: '#000' }
  return (
    <>
      <header style={{ borderBottom: '1.5px solid #000', paddingBottom: '8px', marginBottom: `${design.sectionSpacing}px` }}>
        <h1 style={{ fontSize: '2.2em', fontWeight: 700, color: '#000', textTransform: 'uppercase' }}>{cvData.name || 'YOUR NAME'}</h1>
        <div style={{ fontSize: '1em', color: '#000', marginTop: '2px' }}>{cvData.title || 'Professional Title'}</div>
        <div style={{ fontSize: '0.9em', color: '#111', marginTop: '4px' }}>
          {cvData.email || 'email@example.com'} | {cvData.phone || '+91 00000 00000'}
          {cvData.address && ` | ${cvData.address}`}
          {cvData.url && ` | ${cvData.url}`}
        </div>
      </header>
      <main>
        <section style={{ marginBottom: `${design.sectionSpacing}px` }}>
          <h3 style={{ fontWeight: 700, textTransform: 'uppercase', borderBottom: '1px solid #000', paddingBottom: '2px', marginBottom: '6px', color: '#000', fontSize: `${design.headingSize}pt` }}>PROFESSIONAL SUMMARY</h3>
          <p style={{ textAlign: 'justify', color: '#111' }}>{cvData.summary || 'Your professional summary will appear here...'}</p>
        </section>
        {cvData.sections.map((section) => (
          <SectionRenderer key={section.id} section={section} design={design} titleStyle={titleStyle} atsMode cvData={cvData} />
        ))}
      </main>
    </>
  )
}

// ─── Shared Section Renderer ───────────────────────────────────────────────
function SectionRenderer({ section, design, titleStyle, headingFont, atsMode, executiveMode, cvData }) {
  const headingStyle = {
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: atsMode ? '0' : '1px',
    borderBottom: executiveMode ? 'none' : `1px solid ${titleStyle.borderColor || titleStyle.borderBottomColor || '#e2e8f0'}`,
    borderLeft: titleStyle.borderLeft || 'none',
    paddingLeft: titleStyle.paddingLeft || '0',
    paddingBottom: executiveMode ? '0' : '4px',
    marginBottom: '8px',
    color: titleStyle.color || '#0f172a',
    fontSize: `${design.headingSize}pt`,
    fontFamily: headingFont || 'inherit',
  }

  return (
    <section style={{ marginBottom: `${design.sectionSpacing}px` }} className="break-inside-avoid">
      <h3 style={headingStyle}>{section.title || 'Section Title'}</h3>

      {section.type === 'text' && (
        <p style={{ textAlign: 'justify', whiteSpace: 'pre-wrap', color: atsMode ? '#111' : '#374151' }}>{section.text || 'Paragraph text will appear here...'}</p>
      )}

      {section.type === 'bullets' && (
        <ul className={`${section.isGrid && !atsMode ? 'grid grid-cols-2 gap-x-6 gap-y-1' : 'space-y-1.5'}`} style={{ paddingLeft: '1.4em' }}>
          {section.bullets.map((bullet, i) => (
            <li key={i} className="pl-1 text-justify" style={{ display: 'list-item', listStyleType: 'disc', color: atsMode ? '#111' : '#374151' }}>{bullet || 'Bullet point item...'}</li>
          ))}
        </ul>
      )}

      {section.type === 'advanced' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: `${design.itemSpacing}px` }}>
          {(section.items || []).map(item => (
            <div key={item.id} className="break-inside-avoid">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', fontWeight: 700, marginBottom: '2px' }}>
                <span style={{ fontSize: '1.05em', color: atsMode ? '#000' : '#1e293b' }}>{item.title || 'Role/Degree'}</span>
                <span style={{ fontSize: '0.9em', color: atsMode ? '#000' : titleStyle.color, fontWeight: 600 }}>{item.timeline || 'Timeline'}</span>
              </div>
              {item.subtitle && <div style={{ fontStyle: 'italic', color: atsMode ? '#333' : '#64748b', fontSize: '0.95em' }}>{item.subtitle}</div>}
              {item.bullets.length > 0 && (
                <ul style={{ paddingLeft: '1.4em', fontSize: '0.95em', marginTop: '4px' }}>
                  {item.bullets.map((bullet, i) => (
                    <li key={i} className="pl-1 text-justify" style={{ display: 'list-item', listStyleType: 'disc', color: atsMode ? '#111' : '#374151' }}>{bullet || 'Detail...'}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {section.type === 'declaration' && (
        <div className="break-inside-avoid" style={{ marginTop: '8px' }}>
          <p style={{ textAlign: 'justify', marginBottom: '16px', color: atsMode ? '#111' : '#374151' }}>{section.text}</p>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ fontWeight: 600, display: 'flex', alignItems: 'flex-end' }}>
                <span style={{ width: '48px' }}>Date:</span>
                <span style={{ color: '#cbd5e1', letterSpacing: '0.2em', position: 'relative', top: '4px' }}>..............................</span>
              </div>
              <div style={{ fontWeight: 600, display: 'flex', alignItems: 'flex-end' }}>
                <span style={{ width: '48px' }}>Place:</span>
                <span style={{ color: '#cbd5e1', letterSpacing: '0.2em', position: 'relative', top: '4px' }}>..............................</span>
              </div>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ color: '#cbd5e1', letterSpacing: '0.2em', marginBottom: '8px' }}>......................................................</div>
              <div style={{ fontWeight: 700, fontSize: '1.1em' }}>( {cvData && cvData.name ? cvData.name.toLowerCase() : 'your name'} )</div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

// ─── Template Modal ────────────────────────────────────────────────────────
function TemplateModal({ current, onSelect, onClose, themeColor }) {
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}>
      <div style={{ background: '#fff', borderRadius: '16px', padding: '28px', width: '100%', maxWidth: '720px', maxHeight: '90vh', overflowY: 'auto', boxShadow: '0 25px 60px rgba(0,0,0,0.3)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: 700, color: '#0f172a', margin: 0 }}>Choose a Template</h2>
            <p style={{ fontSize: '13px', color: '#64748b', margin: '4px 0 0' }}>Your data stays the same — only the design changes</p>
          </div>
          <button onClick={onClose} style={{ background: '#f1f5f9', border: 'none', borderRadius: '8px', width: '34px', height: '34px', cursor: 'pointer', fontSize: '16px', color: '#64748b', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>✕</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(155px, 1fr))', gap: '16px' }}>
          {TEMPLATES.map(t => (
            <button key={t.id} onClick={() => { onSelect(t.id); onClose() }}
              style={{ border: current === t.id ? `2px solid ${themeColor}` : '2px solid #e2e8f0', borderRadius: '12px', padding: 0, background: '#fff', cursor: 'pointer', textAlign: 'left', overflow: 'hidden', boxShadow: current === t.id ? `0 0 0 3px ${themeColor}22` : '0 1px 4px rgba(0,0,0,0.08)' }}>
              <div style={{ height: '160px', overflow: 'hidden', background: '#f8fafc', borderBottom: '1px solid #f1f5f9', position: 'relative' }}>
                {t.thumb(themeColor)}
                {current === t.id && (
                  <div style={{ position: 'absolute', top: '8px', right: '8px', background: themeColor, color: '#fff', fontSize: '10px', fontWeight: 700, padding: '2px 8px', borderRadius: '20px' }}>✓ Active</div>
                )}
              </div>
              <div style={{ padding: '10px 12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                  <span style={{ fontSize: '13px', fontWeight: 700, color: '#0f172a' }}>{t.name}</span>
                  {current !== t.id && <span style={{ fontSize: '10px', background: '#f1f5f9', color: '#64748b', borderRadius: '4px', padding: '1px 6px' }}>{t.tag}</span>}
                </div>
                <p style={{ fontSize: '11px', color: '#64748b', margin: 0, lineHeight: 1.4 }}>{t.desc}</p>
                {!t.colorSensitive && <p style={{ fontSize: '10px', color: '#94a3b8', margin: '4px 0 0', fontStyle: 'italic' }}>Color-independent design</p>}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── Main App ──────────────────────────────────────────────────────────────
function App() {
  const [design, setDesign] = useState(DEFAULT_DESIGN)
  const [cvData, setCvData] = useState(DEFAULT_CV)
  const [activeTemplate, setActiveTemplate] = useState('default')
  const [showTemplateModal, setShowTemplateModal] = useState(false)
  const [leftWidth, setLeftWidth] = useState(45)
  const [isResizing, setIsResizing] = useState(false)
  const [mobileTab, setMobileTab] = useState('editor')
  const [mobileZoom, setMobileZoom] = useState(1)
  const [copied, setCopied] = useState(false)
  const [saveStatus, setSaveStatus] = useState('saved')
  const [delConfirm, setDelConfirm] = useState(null)
  const leftPaneRef = useRef(null)
  const rightPaneRef = useRef(null)
  const photoInputRef = useRef(null)

  // ─── Restore ────────────────────────────────────────────────────────────
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search)
      const d = params.get('d')
      if (d) {
        const decoded = JSON.parse(decodeURIComponent(escape(atob(d))))
        if (decoded.cvData) setCvData(decoded.cvData)
        if (decoded.design) setDesign({ ...DEFAULT_DESIGN, ...decoded.design })
        if (decoded.activeTemplate) setActiveTemplate(decoded.activeTemplate)
        return
      }
      const saved = localStorage.getItem('ck_cv_draft')
      if (saved) {
        const parsed = JSON.parse(saved)
        if (parsed.cvData) setCvData(parsed.cvData)
        if (parsed.design) setDesign({ ...DEFAULT_DESIGN, ...parsed.design })
        if (parsed.activeTemplate) setActiveTemplate(parsed.activeTemplate)
      }
    } catch (e) {}
  }, [])

  // ─── Auto-save ──────────────────────────────────────────────────────────
  useEffect(() => {
    try {
      localStorage.setItem('ck_cv_draft', JSON.stringify({ cvData, design, activeTemplate }))
      setSaveStatus('saved')
    } catch (e) {}
  }, [cvData, design, activeTemplate])

  const markUnsaved = () => setSaveStatus('unsaved')

  // ─── Photo upload ────────────────────────────────────────────────────────
  const handlePhotoUpload = (e) => {
    const file = e.target.files[0]
    if (!file) return
    if (file.size > 2 * 1024 * 1024) { alert('Photo must be under 2MB.'); return }
    const reader = new FileReader()
    reader.onload = (ev) => { markUnsaved(); setCvData(prev => ({ ...prev, photo: ev.target.result })) }
    reader.readAsDataURL(file)
  }

  const removePhoto = () => { markUnsaved(); setCvData(prev => ({ ...prev, photo: '' })); if (photoInputRef.current) photoInputRef.current.value = '' }

  // ─── Save & Get Link ────────────────────────────────────────────────────
  const handleSaveLink = () => {
    try {
      // Strip photo from URL (too large), warn user
      const payload = JSON.stringify({ cvData: { ...cvData, photo: '' }, design, activeTemplate })
      const encoded = btoa(unescape(encodeURIComponent(payload)))
      if (encoded.length > 6000) { alert('CV data is too large. Shorten some descriptions and try again.'); return }
      const link = `${window.location.origin}${window.location.pathname}?d=${encoded}`
      navigator.clipboard.writeText(link)
        .then(() => { setCopied(true); setTimeout(() => setCopied(false), 3000) })
        .catch(() => prompt('Copy your CV link (photo not included in link):', link))
      if (cvData.photo) alert('Note: Your profile photo is saved locally but not included in the shareable link (too large). Re-upload on other devices.')
    } catch (e) { alert('Could not generate link. Please try again.') }
  }

  // ─── Start Over ─────────────────────────────────────────────────────────
  const handleReset = () => {
    if (window.confirm('This will clear your current CV and start fresh. Are you sure?')) {
      localStorage.removeItem('ck_cv_draft')
      window.history.replaceState(null, '', window.location.pathname)
      setCvData(DEFAULT_CV); setDesign(DEFAULT_DESIGN); setActiveTemplate('default')
      if (photoInputRef.current) photoInputRef.current.value = ''
    }
  }

  // ─── DEL inline confirm ──────────────────────────────────────────────────
  const handleDelClick = (sectionId) => {
    if (delConfirm?.id === sectionId) {
      markUnsaved()
      setCvData(prev => ({ ...prev, sections: prev.sections.filter(s => s.id !== sectionId) }))
      setDelConfirm(null)
    } else {
      if (delConfirm?.timer) clearTimeout(delConfirm.timer)
      const timer = setTimeout(() => setDelConfirm(null), 3000)
      setDelConfirm({ id: sectionId, timer })
    }
  }

  // ─── Downloads ──────────────────────────────────────────────────────────
  const downloadPDF = () => {
    if (!cvData.name.trim()) { alert('⚠️ Please add your name before downloading.'); return }
    window.print()
  }
  const downloadWord = () => {
    if (!cvData.name.trim()) { alert('⚠️ Please add your name before downloading.'); return }
    const previewContent = document.getElementById('cv-print-area').innerHTML
    const isATS = activeTemplate === 'ats'
    const isClassic = activeTemplate === 'classic'
    const headingColor = (isATS || isClassic) ? '#000000' : design.themeColor
    const bodyFont = isClassic ? 'Georgia, serif' : 'Arial, sans-serif'
    const header = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><title>CV</title><style>body{font-family:${bodyFont};font-size:${design.fontSize}pt;line-height:${design.lineHeight};color:${isATS ? '#000' : '#1e293b'};}h1{font-size:24pt;text-transform:uppercase;margin:0;color:${headingColor};}h3{color:${headingColor};font-size:${design.headingSize}pt;text-transform:uppercase;border-bottom:1px solid ${isATS ? '#000' : '#e2e8f0'};padding-bottom:2px;margin-bottom:8px;}</style></head><body>`
    const blob = new Blob(['\ufeff' + header + previewContent + '</body></html>'], { type: 'application/msword' })
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = `${cvData.name.replace(/\s+/g, '_')}_CV.doc`
    document.body.appendChild(a); a.click(); document.body.removeChild(a)
  }

  const scrollToBottom = () => {
    setTimeout(() => {
      if (leftPaneRef.current) leftPaneRef.current.scrollTo({ top: leftPaneRef.current.scrollHeight, behavior: 'smooth' })
      if (rightPaneRef.current) rightPaneRef.current.scrollTo({ top: rightPaneRef.current.scrollHeight, behavior: 'smooth' })
    }, 50)
  }

  // ─── Resize ─────────────────────────────────────────────────────────────
  useEffect(() => {
    const h = () => setMobileZoom(window.innerWidth < 1024 ? (window.innerWidth - 32) / 794 : 1)
    h(); window.addEventListener('resize', h); return () => window.removeEventListener('resize', h)
  }, [])
  useEffect(() => {
    const mm = (e) => { if (!isResizing) return; const nw = (e.clientX / window.innerWidth) * 100; if (nw >= 25 && nw <= 75) setLeftWidth(nw) }
    const mu = () => setIsResizing(false)
    if (isResizing) { window.addEventListener('mousemove', mm); window.addEventListener('mouseup', mu) }
    return () => { window.removeEventListener('mousemove', mm); window.removeEventListener('mouseup', mu) }
  }, [isResizing])

  // ─── Data handlers ───────────────────────────────────────────────────────
  const handleDesignChange = (e) => { markUnsaved(); setDesign({ ...design, [e.target.name]: parseFloat(e.target.value) || e.target.value }) }
  const handleBasicInfoChange = (e) => { markUnsaved(); setCvData({ ...cvData, [e.target.name]: e.target.value }) }
  const addSection = () => { markUnsaved(); setCvData({ ...cvData, sections: [...cvData.sections, { id: Date.now(), title: 'New Section', type: 'advanced', text: '', isGrid: false, bullets: [''], items: [] }] }); scrollToBottom() }
  const addDeclaration = () => { markUnsaved(); setCvData({ ...cvData, sections: [...cvData.sections, { id: Date.now(), title: 'Declaration', type: 'declaration', text: 'I hereby declare that the information provided above is true and correct to the best of my knowledge.', isGrid: false, bullets: [], items: [] }] }); scrollToBottom() }

  // Section move
  const moveSection = (index, dir) => {
    markUnsaved(); const ns = [...cvData.sections]
    if (dir === 'up' && index > 0) [ns[index - 1], ns[index]] = [ns[index], ns[index - 1]]
    else if (dir === 'down' && index < ns.length - 1) [ns[index + 1], ns[index]] = [ns[index], ns[index + 1]]
    setCvData({ ...cvData, sections: ns })
  }

  // Card (item) move within a section
  const moveItem = (sectionId, itemIndex, dir) => {
    markUnsaved()
    setCvData(prev => ({
      ...prev,
      sections: prev.sections.map(sec => {
        if (sec.id !== sectionId) return sec
        const items = [...sec.items]
        if (dir === 'up' && itemIndex > 0) [items[itemIndex - 1], items[itemIndex]] = [items[itemIndex], items[itemIndex - 1]]
        else if (dir === 'down' && itemIndex < items.length - 1) [items[itemIndex + 1], items[itemIndex]] = [items[itemIndex], items[itemIndex + 1]]
        return { ...sec, items }
      })
    }))
  }

  const updateSection = (id, field, value) => { markUnsaved(); setCvData({ ...cvData, sections: cvData.sections.map(s => s.id === id ? { ...s, [field]: value } : s) }) }
  const toggleGrid = (id) => { markUnsaved(); setCvData({ ...cvData, sections: cvData.sections.map(s => s.id === id ? { ...s, isGrid: !s.isGrid } : s) }) }
  const addItem = (sid) => { markUnsaved(); setCvData({ ...cvData, sections: cvData.sections.map(s => s.id === sid ? { ...s, items: [...(s.items || []), { id: Date.now(), title: '', subtitle: '', timeline: '', bullets: [] }] } : s) }) }
  const updateItem = (sid, iid, field, value) => { markUnsaved(); setCvData({ ...cvData, sections: cvData.sections.map(s => s.id === sid ? { ...s, items: s.items.map(i => i.id === iid ? { ...i, [field]: value } : i) } : s) }) }
  const removeItem = (sid, iid) => { markUnsaved(); setCvData({ ...cvData, sections: cvData.sections.map(s => s.id === sid ? { ...s, items: s.items.filter(i => i.id !== iid) } : s) }) }
  const addBullet = (sid) => { markUnsaved(); setCvData({ ...cvData, sections: cvData.sections.map(s => s.id === sid ? { ...s, bullets: [...s.bullets, ''] } : s) }) }
  const updateBullet = (sid, idx, val) => { markUnsaved(); setCvData({ ...cvData, sections: cvData.sections.map(s => s.id === sid ? { ...s, bullets: s.bullets.map((b, i) => i === idx ? val : b) } : s) }) }
  const removeBullet = (sid, idx) => { markUnsaved(); setCvData({ ...cvData, sections: cvData.sections.map(s => s.id === sid ? { ...s, bullets: s.bullets.filter((_, i) => i !== idx) } : s) }) }
  const addItemBullet = (sid, iid) => { markUnsaved(); setCvData({ ...cvData, sections: cvData.sections.map(s => s.id === sid ? { ...s, items: s.items.map(i => i.id === iid ? { ...i, bullets: [...i.bullets, ''] } : i) } : s) }) }
  const updateItemBullet = (sid, iid, bi, val) => { markUnsaved(); setCvData({ ...cvData, sections: cvData.sections.map(s => s.id === sid ? { ...s, items: s.items.map(i => i.id === iid ? { ...i, bullets: i.bullets.map((b, j) => j === bi ? val : b) } : i) } : s) }) }
  const removeItemBullet = (sid, iid, bi) => { markUnsaved(); setCvData({ ...cvData, sections: cvData.sections.map(s => s.id === sid ? { ...s, items: s.items.map(i => i.id === iid ? { ...i, bullets: i.bullets.filter((_, j) => j !== bi) } : i) } : s) }) }

  const currentTemplateName = TEMPLATES.find(t => t.id === activeTemplate)?.name || 'Default'
  const isColorSensitive = TEMPLATES.find(t => t.id === activeTemplate)?.colorSensitive ?? true

  // ─── Sliders ──────────────────────────────────────────────────────────────
  const slidersJSX = (
    <>
      <div><div className="flex justify-between mb-1"><label className="text-[10px] font-bold text-slate-500 uppercase">Font Size</label><span className="text-[10px] text-slate-700 font-mono">{design.fontSize.toFixed(1)} pt</span></div><input type="range" name="fontSize" min="8" max="14" step="0.2" value={design.fontSize} onChange={handleDesignChange} className="w-full accent-red-600" /></div>
      <div><div className="flex justify-between mb-1"><label className="text-[10px] font-bold text-slate-500 uppercase">Heading Size</label><span className="text-[10px] text-slate-700 font-mono">{design.headingSize.toFixed(1)} pt</span></div><input type="range" name="headingSize" min="8" max="16" step="0.5" value={design.headingSize} onChange={handleDesignChange} className="w-full accent-red-600" /></div>
      <div><div className="flex justify-between mb-1"><label className="text-[10px] font-bold text-slate-500 uppercase">Page Margin</label><span className="text-[10px] text-slate-700 font-mono">{design.pageMargin} px</span></div><input type="range" name="pageMargin" min="20" max="80" step="2" value={design.pageMargin} onChange={handleDesignChange} className="w-full accent-red-600" /></div>
      <div><div className="flex justify-between mb-1"><label className="text-[10px] font-bold text-slate-500 uppercase">Line Spacing</label><span className="text-[10px] text-slate-700 font-mono">{design.lineHeight}</span></div><input type="range" name="lineHeight" min="1.2" max="2.3" step="0.1" value={design.lineHeight} onChange={handleDesignChange} className="w-full accent-red-600" /></div>
      <div><div className="flex justify-between mb-1"><label className="text-[10px] font-bold text-slate-500 uppercase">Section Gap</label><span className="text-[10px] text-slate-700 font-mono">{design.sectionSpacing} px</span></div><input type="range" name="sectionSpacing" min="10" max="60" step="2" value={design.sectionSpacing} onChange={handleDesignChange} className="w-full accent-red-600" /></div>
      <div><div className="flex justify-between mb-1"><label className="text-[10px] font-bold text-slate-500 uppercase">Item Gap</label><span className="text-[10px] text-slate-700 font-mono">{design.itemSpacing} px</span></div><input type="range" name="itemSpacing" min="5" max="40" step="2" value={design.itemSpacing} onChange={handleDesignChange} className="w-full accent-red-600" /></div>
    </>
  )

  return (
    <div className="flex flex-col lg:flex-row h-screen w-full bg-slate-100 font-sans overflow-hidden print:block print:h-auto print:bg-white print:overflow-visible">

      {showTemplateModal && (
        <TemplateModal current={activeTemplate} onSelect={(id) => { setActiveTemplate(id); markUnsaved() }} onClose={() => setShowTemplateModal(false)} themeColor={design.themeColor} />
      )}

      <style>{`
        @media screen {
          .page-break-overlay { position: absolute; top: 0; left: 0; right: 0; bottom: 0; pointer-events: none; z-index: 5; background-image: repeating-linear-gradient(to bottom, transparent 0mm, transparent 296.5mm, rgba(239,68,68,0.5) 296.5mm, rgba(239,68,68,0.5) 297.5mm); }
          .page-break-label { position: absolute; right: 8px; z-index: 6; pointer-events: none; font-size: 10px; color: rgba(239,68,68,0.8); font-weight: 600; background: rgba(255,255,255,0.9); padding: 1px 6px; border-radius: 4px; }
        }
        @media print {
          @page { size: A4; margin: 0; }
          body { -webkit-print-color-adjust: exact; print-color-adjust: exact; background: white !important; }
          #editor-pane, #mobile-slider-pane, .no-print, .no-print-strict, .page-break-overlay, .page-break-label { display: none !important; }
          html, body, #root, #preview-pane { display: block !important; height: auto !important; min-height: auto !important; overflow: visible !important; width: auto !important; position: static !important; }
          #cv-print-area { position: relative !important; width: 210mm !important; max-width: 210mm !important; margin: 0 auto !important; padding: ${design.pageMargin}px !important; box-shadow: none !important; zoom: 1 !important; transform: none !important; overflow: visible !important; }
          .break-inside-avoid { page-break-inside: avoid; break-inside: avoid; }
        }
      `}</style>

      {/* ── LEFT PANE ──────────────────────────────────────────────────────── */}
      <div id="editor-pane" style={{ width: window.innerWidth > 1024 ? `${leftWidth}%` : '100%' }}
        className={`h-[100dvh] bg-slate-50 flex-col relative shrink-0 z-10 border-r border-slate-300 no-print-strict print:hidden ${mobileTab === 'preview' ? 'hidden lg:flex' : 'flex'}`}>

        {/* Header */}
        <div className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm pb-4 pt-4 px-6 shrink-0">
          <div className="flex justify-between items-center mb-4 lg:mb-5">
            <h1 className="text-lg lg:text-xl font-extrabold text-slate-900 tracking-tight">ConvertKaro <span className="text-red-600">CV Builder</span></h1>
            <div className="hidden lg:flex gap-2 items-center">
              <span className={`text-[10px] font-semibold px-2 py-1 rounded-full ${saveStatus === 'saved' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                {saveStatus === 'saved' ? '✓ Auto-saved' : '● Unsaved'}
              </span>
              <button onClick={downloadWord} className="text-xs bg-slate-600 text-white px-4 py-2 rounded-md font-bold hover:bg-slate-700 shadow">Word</button>
              <button onClick={downloadPDF} className="text-xs bg-red-600 text-white px-4 py-2 rounded-md font-bold hover:bg-red-700 shadow">PDF</button>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3">{slidersJSX}</div>
        </div>

        {/* Scrollable */}
        <div ref={leftPaneRef} className="overflow-y-auto flex-1 p-4 lg:p-6 space-y-6 pb-6">

          {/* Basic Info */}
          <section className="bg-white p-4 lg:p-5 rounded-xl shadow-sm border border-slate-200">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 border-b pb-2">👤 Basic Information</h2>
            <div className="space-y-4">
              {/* Photo upload */}
              <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-lg border border-slate-200">
                <div className="shrink-0">
                  {cvData.photo ? (
                    <img src={cvData.photo} alt="Profile" className="w-16 h-16 rounded-full object-cover border-2 border-slate-300" />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-slate-200 flex items-center justify-center text-slate-400 text-2xl font-bold border-2 border-dashed border-slate-300">
                      {cvData.name ? cvData.name.charAt(0).toUpperCase() : '?'}
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] font-bold text-slate-600 mb-1">Profile Photo <span className="text-slate-400 font-normal">(optional)</span></div>
                  <div className="flex gap-2 flex-wrap">
                    <button onClick={() => photoInputRef.current?.click()} className="text-[11px] bg-slate-700 text-white px-3 py-1.5 rounded font-bold hover:bg-slate-800">
                      {cvData.photo ? '🔄 Change' : '📷 Upload'}
                    </button>
                    {cvData.photo && (
                      <button onClick={removePhoto} className="text-[11px] bg-white border border-red-200 text-red-500 px-3 py-1.5 rounded font-bold hover:bg-red-50">Remove</button>
                    )}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1">JPG, PNG · Max 2MB</div>
                </div>
                <input ref={photoInputRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={handlePhotoUpload} className="hidden" />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase mb-1 block">Full Name <span className="text-red-500">*</span></label>
                  <input type="text" name="name" value={cvData.name} onChange={handleBasicInfoChange} placeholder="John Doe" className={`w-full p-2.5 text-sm border rounded-md outline-none focus:border-red-500 font-bold ${!cvData.name.trim() ? 'border-red-300 bg-red-50' : ''}`} />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase mb-1 block">Job Title</label>
                  <input type="text" name="title" value={cvData.title} onChange={handleBasicInfoChange} placeholder="Software Engineer" className="w-full p-2.5 text-sm border rounded-md outline-none focus:border-red-500" />
                </div>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase mb-1 block">Email <span className="text-red-500">*</span></label>
                  <input type="email" name="email" value={cvData.email} onChange={handleBasicInfoChange} placeholder="john@example.com" className={`w-full p-2.5 text-sm border rounded-md outline-none focus:border-red-500 ${!cvData.email.trim() ? 'border-red-300 bg-red-50' : ''}`} />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase mb-1 block">Phone</label>
                  <input type="text" name="phone" value={cvData.phone} onChange={handleBasicInfoChange} placeholder="+91 98765 00000" className="w-full p-2.5 text-sm border rounded-md outline-none focus:border-red-500" />
                </div>
              </div>
              <textarea name="summary" value={cvData.summary} onChange={handleBasicInfoChange} rows="3" placeholder="A highly motivated professional with experience in..." className="w-full p-3 text-sm border rounded-md outline-none focus:border-red-500 resize-none"></textarea>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase mb-1 block">Address <span className="text-slate-400 font-normal">(optional)</span></label>
                  <input type="text" name="address" value={cvData.address || ''} onChange={handleBasicInfoChange} placeholder="Delhi, India" className="w-full p-2.5 text-sm border rounded-md outline-none focus:border-red-500" />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase mb-1 block">LinkedIn / Portfolio URL <span className="text-slate-400 font-normal">(optional)</span></label>
                  <input type="text" name="url" value={cvData.url || ''} onChange={handleBasicInfoChange} placeholder="linkedin.com/in/yourname" className="w-full p-2.5 text-sm border rounded-md outline-none focus:border-red-500" />
                </div>
              </div>
            </div>
          </section>

          {/* Color picker */}
          <section className="bg-white p-4 rounded-xl shadow-sm border border-slate-200">
            <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 border-b pb-2">🎨 Theme Color</h2>
            {!isColorSensitive && (
              <p className="text-[11px] text-slate-400 italic mb-3">The <strong>{currentTemplateName}</strong> template is color-independent.</p>
            )}
            <div className="flex items-center gap-3 flex-wrap">
              {COLOR_PRESETS.map(p => (
                <button key={p.color} onClick={() => { markUnsaved(); setDesign({ ...design, themeColor: p.color }) }} title={p.label}
                  style={{ background: p.color, width: '28px', height: '28px', borderRadius: '50%', border: design.themeColor === p.color ? '3px solid #fff' : '2px solid transparent', boxShadow: design.themeColor === p.color ? `0 0 0 2px ${p.color}` : '0 1px 3px rgba(0,0,0,0.2)', cursor: 'pointer', flexShrink: 0 }} />
              ))}
              <div className="flex items-center gap-2 ml-1">
                <input type="color" value={design.themeColor} onChange={(e) => { markUnsaved(); setDesign({ ...design, themeColor: e.target.value }) }} className="w-8 h-8 rounded cursor-pointer border border-slate-200 p-0.5 bg-white" />
                <span className="text-[10px] text-slate-400">Custom</span>
              </div>
            </div>
          </section>

          {/* Sections */}
          <div className="space-y-5">
            {cvData.sections.map((section, index) => (
              <section key={section.id} className="bg-white p-4 lg:p-5 rounded-xl shadow-sm border border-slate-200">
                {/* Section header row */}
                <div className="flex flex-wrap lg:flex-nowrap items-center gap-2 mb-4">
                  <input type="text" value={section.title} onChange={(e) => updateSection(section.id, 'title', e.target.value)} placeholder="Section Title" className="flex-1 w-full lg:w-auto p-2 text-sm border border-slate-300 rounded-md font-bold focus:border-red-500 outline-none" />
                  <div className="flex w-full lg:w-auto items-center gap-2">
                    <select value={section.type} onChange={(e) => updateSection(section.id, 'type', e.target.value)} className="flex-1 lg:w-40 p-2 text-xs border border-slate-300 rounded-md bg-slate-50 font-semibold focus:border-red-500 outline-none">
                      <option value="text">Paragraph text</option>
                      <option value="bullets">Skill tags / bullets</option>
                      <option value="advanced">Job or education entry</option>
                      <option value="declaration">Declaration</option>
                    </select>
                    {/* Section up/down */}
                    <div className="flex bg-slate-50 rounded border border-slate-200 h-[34px] items-center shrink-0">
                      <button onClick={() => moveSection(index, 'up')} disabled={index === 0} title={index === 0 ? 'Already at top' : 'Move section up'} className="px-2 h-full flex items-center text-slate-400 hover:bg-slate-100 hover:text-blue-500 disabled:opacity-30 disabled:cursor-not-allowed font-bold">↑</button>
                      <div className="w-[1px] h-full bg-slate-200"></div>
                      <button onClick={() => moveSection(index, 'down')} disabled={index === cvData.sections.length - 1} title={index === cvData.sections.length - 1 ? 'Already at bottom' : 'Move section down'} className="px-2 h-full flex items-center text-slate-400 hover:bg-slate-100 hover:text-blue-500 disabled:opacity-30 disabled:cursor-not-allowed font-bold">↓</button>
                    </div>
                    {delConfirm?.id === section.id ? (
                      <div className="flex items-center gap-1 shrink-0">
                        <span className="text-[10px] text-red-600 font-bold">Sure?</span>
                        <button onClick={() => handleDelClick(section.id)} className="text-[10px] bg-red-600 text-white px-2 py-1 rounded font-bold hover:bg-red-700">Yes</button>
                        <button onClick={() => setDelConfirm(null)} className="text-[10px] bg-slate-200 text-slate-600 px-2 py-1 rounded font-bold hover:bg-slate-300">No</button>
                      </div>
                    ) : (
                      <button onClick={() => handleDelClick(section.id)} className="text-red-500 text-xs font-bold tracking-wider hover:underline px-1 shrink-0">DEL</button>
                    )}
                  </div>
                </div>

                {section.type === 'text' && (
                  <textarea value={section.text} onChange={(e) => updateSection(section.id, 'text', e.target.value)} rows="3" placeholder="Start typing your paragraph here..." className="w-full p-3 text-sm border rounded-md outline-none focus:border-red-500 bg-slate-50 resize-none"></textarea>
                )}

                {section.type === 'bullets' && (
                  <div className="bg-slate-50 p-3 rounded-md border border-slate-200">
                    <div className="flex justify-between items-center mb-3 border-b border-slate-200 pb-2">
                      <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Layout Style</span>
                      <button onClick={() => toggleGrid(section.id)} className={`text-[10px] font-bold px-2 py-1 rounded transition-colors ${section.isGrid ? 'bg-red-100 text-red-600' : 'bg-slate-200 text-slate-600'}`}>
                        {section.isGrid ? '⊞ Grid View Active' : '☰ List View Active'}
                      </button>
                    </div>
                    <div className="space-y-2">
                      {section.bullets.map((bullet, idx) => (
                        <div key={idx} className="flex gap-2 items-center">
                          <span className="text-slate-400 text-sm">•</span>
                          <input type="text" value={bullet} onChange={(e) => updateBullet(section.id, idx, e.target.value)} placeholder="Enter bullet point..." className="w-full p-2 text-sm border border-slate-300 rounded focus:border-red-500 outline-none" />
                          <button onClick={() => removeBullet(section.id, idx)} className="text-slate-400 hover:text-red-500 text-lg px-2 py-1">&times;</button>
                        </div>
                      ))}
                    </div>
                    <button onClick={() => addBullet(section.id)} className="text-[11px] font-bold text-red-600 hover:underline mt-2">+ Add Bullet Point</button>
                  </div>
                )}

                {section.type === 'advanced' && (
                  <div className="space-y-4">
                    {(section.items || []).map((item, itemIndex) => (
                      <div key={item.id} className="bg-slate-50 p-4 rounded-md border relative">
                        {/* Card controls: up/down + remove */}
                        <div className="absolute top-2 right-2 flex items-center gap-1">
                          <div className="flex bg-white rounded border border-slate-200 h-[26px] items-center">
                            <button onClick={() => moveItem(section.id, itemIndex, 'up')} disabled={itemIndex === 0} title="Move card up" className="px-1.5 h-full flex items-center text-slate-400 hover:bg-slate-100 hover:text-blue-500 disabled:opacity-30 disabled:cursor-not-allowed text-xs font-bold rounded-l">↑</button>
                            <div className="w-[1px] h-full bg-slate-200"></div>
                            <button onClick={() => moveItem(section.id, itemIndex, 'down')} disabled={itemIndex === section.items.length - 1} title="Move card down" className="px-1.5 h-full flex items-center text-slate-400 hover:bg-slate-100 hover:text-blue-500 disabled:opacity-30 disabled:cursor-not-allowed text-xs font-bold rounded-r">↓</button>
                          </div>
                          <button onClick={() => removeItem(section.id, item.id)} className="text-slate-400 hover:text-red-500 text-lg leading-none w-6 h-6 flex items-center justify-center">&times;</button>
                        </div>

                        <div className="grid grid-cols-2 gap-3 mb-3 pr-16">
                          <input type="text" value={item.title} onChange={(e) => updateItem(section.id, item.id, 'title', e.target.value)} placeholder="Role or Degree" className="w-full p-2 text-sm border rounded font-semibold outline-none focus:border-red-500" />
                          <input type="text" value={item.timeline} onChange={(e) => updateItem(section.id, item.id, 'timeline', e.target.value)} placeholder="e.g. 2022 – 2024" className="w-full p-2 text-sm border rounded outline-none focus:border-red-500" />
                          <input type="text" value={item.subtitle} onChange={(e) => updateItem(section.id, item.id, 'subtitle', e.target.value)} placeholder="Company or University" className="w-full p-2 text-sm border rounded col-span-2 italic outline-none focus:border-red-500" />
                        </div>
                        <div className="space-y-2 mt-2 pl-2 border-l-2 border-slate-200">
                          {item.bullets.map((b, bi) => (
                            <div key={bi} className="flex gap-2 items-center">
                              <span className="text-slate-400 text-xs">•</span>
                              <input type="text" value={b} onChange={(e) => updateItemBullet(section.id, item.id, bi, e.target.value)} className="w-full p-1.5 text-xs border border-slate-300 rounded outline-none focus:border-red-500" placeholder="Add detail or achievement..." />
                              <button onClick={() => removeItemBullet(section.id, item.id, bi)} className="text-slate-400 hover:text-red-500 text-sm px-1">&times;</button>
                            </div>
                          ))}
                          <button onClick={() => addItemBullet(section.id, item.id)} className="text-[10px] text-red-600 font-bold hover:underline">+ Add Detail</button>
                        </div>
                      </div>
                    ))}
                    <button onClick={() => addItem(section.id)} className="text-[11px] font-bold bg-slate-200 text-slate-700 py-2 rounded-md w-full hover:bg-slate-300">+ Add Card</button>
                  </div>
                )}

                {section.type === 'declaration' && (
                  <div className="bg-slate-50 p-4 rounded-md border">
                    <textarea value={section.text} onChange={(e) => updateSection(section.id, 'text', e.target.value)} rows="2" className="w-full p-3 text-sm border rounded-md outline-none focus:border-red-500 resize-none"></textarea>
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>

        {/* Bottom Action Bar */}
        <div className="sticky bottom-0 z-40 bg-white border-t border-slate-200 p-3 lg:p-4 shadow-[0_-10px_15px_-3px_rgba(0,0,0,0.05)]">
          <div className="hidden lg:flex gap-3">
            <button onClick={addSection} className="flex-1 bg-slate-900 text-white py-2.5 rounded-md text-sm font-bold hover:bg-slate-800 shadow-md">+ Add Section</button>
            <button onClick={addDeclaration} title="For govt/PSU applications" className="flex-1 bg-white border-2 border-slate-200 text-slate-700 py-2.5 rounded-md text-sm font-bold hover:bg-slate-50">✎ Declaration <span className="text-[10px] text-slate-400 font-normal">(Govt/PSU)</span></button>
          </div>
          <div className="hidden lg:flex gap-3 mt-3">
            <button onClick={() => setShowTemplateModal(true)} className="flex-1 py-2 rounded-md text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200 flex items-center justify-center gap-2">
              🎨 Template: <span className="text-red-600">{currentTemplateName}</span>
            </button>
            <button onClick={handleSaveLink} className={`flex-1 py-2 rounded-md text-xs font-bold shadow transition-colors ${copied ? 'bg-green-600 text-white' : 'bg-blue-600 text-white hover:bg-blue-700'}`}>
              {copied ? '✓ Link Copied!' : '🔗 Save & Get Link'}
            </button>
            <button onClick={handleReset} className="px-4 py-2 rounded-md text-xs font-bold bg-white border border-slate-200 text-slate-500 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors">↺ Start Over</button>
          </div>
          {/* Mobile */}
          <div className="flex lg:hidden flex-col gap-2">
            <div className="flex gap-2">
              <button onClick={addSection} className="flex-1 bg-slate-900 text-white py-2 rounded text-xs font-bold shadow">+ Section</button>
              <button onClick={addDeclaration} className="flex-1 bg-white border border-slate-300 text-slate-700 py-2 rounded text-xs font-bold">✎ Declaration</button>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setShowTemplateModal(true)} className="flex-1 py-2 rounded text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">🎨 {currentTemplateName}</button>
              <button onClick={handleSaveLink} className={`flex-1 py-2 rounded text-xs font-bold ${copied ? 'bg-green-600 text-white' : 'bg-blue-600 text-white'}`}>{copied ? '✓ Copied!' : '🔗 Save Link'}</button>
              <button onClick={handleReset} className="px-3 py-2 rounded text-xs font-bold bg-white border border-slate-200 text-slate-500">↺</button>
            </div>
            <button onClick={() => setMobileTab('preview')} className="w-full bg-red-600 text-white py-2.5 rounded text-sm font-bold shadow-md shadow-red-200">👁️ View Preview & Download</button>
          </div>
        </div>
      </div>

      {/* Resizer */}
      <div onMouseDown={(e) => { e.preventDefault(); setIsResizing(true) }}
        className={`hidden lg:flex w-1.5 shrink-0 cursor-col-resize flex-col justify-center items-center z-20 no-print-strict print:hidden ${isResizing ? 'bg-red-500' : 'bg-slate-300 hover:bg-slate-400'}`}>
        <div className="h-8 w-0.5 bg-slate-500 rounded-full opacity-50"></div>
      </div>

      {/* ── RIGHT PANE ──────────────────────────────────────────────────────── */}
      <div id="preview-pane" ref={rightPaneRef} style={{ width: window.innerWidth > 1024 ? `${100 - leftWidth}%` : '100%' }}
        className={`h-[100dvh] bg-slate-300 flex-col overflow-y-auto scroll-smooth print:block print:h-auto print:bg-white print:overflow-visible ${mobileTab === 'editor' ? 'hidden lg:flex' : 'flex'}`}>

        <div className="no-print-strict lg:hidden sticky top-0 z-50 w-full flex justify-between items-center bg-[#0f172a] text-white p-3 shadow-md print:hidden">
          <button onClick={() => setMobileTab('editor')} className="text-xs font-bold bg-slate-700 px-3 py-1.5 rounded hover:bg-slate-600 border border-slate-600 flex items-center gap-1.5">
            <span className="text-[10px]">⬅</span> Back to Edit
          </button>
          <div className="flex gap-2">
            <button onClick={downloadWord} className="text-xs font-bold bg-slate-500 px-4 py-1.5 rounded">Word</button>
            <button onClick={downloadPDF} className="text-xs font-bold bg-red-600 px-4 py-1.5 rounded">PDF</button>
          </div>
        </div>

        <div className="w-full flex flex-col items-center p-4 lg:p-8 relative min-h-full print:block print:p-0">
          <div id="cv-print-area" className="bg-white shadow-2xl shrink-0 text-slate-900 break-words relative"
            style={{ width: '210mm', minHeight: '297mm', overflow: 'hidden', padding: `${design.pageMargin}px`, lineHeight: design.lineHeight, fontSize: `${design.fontSize}pt`, zoom: mobileZoom }}>

            <div className="page-break-overlay no-print-strict" />
            <div className="page-break-label no-print-strict" style={{ top: 'calc(297mm - 16px)' }}>↑ Page 2 starts here</div>

            {activeTemplate === 'default'   && <TemplateDefault   cvData={cvData} design={design} />}
            {activeTemplate === 'classic'   && <TemplateClassic   cvData={cvData} design={design} />}
            {activeTemplate === 'executive' && <TemplateExecutive cvData={cvData} design={design} />}
            {activeTemplate === 'ats'       && <TemplateATS       cvData={cvData} design={design} />}
          </div>

          <div id="mobile-slider-pane" className="no-print-strict print:hidden lg:hidden sticky bottom-4 z-50 w-[calc(100%-2rem)] max-w-[210mm] mt-auto bg-white p-4 rounded-xl shadow-[0_0_20px_rgba(0,0,0,0.15)] border border-slate-200">
            <div className="grid grid-cols-2 gap-x-6 gap-y-4 w-full">{slidersJSX}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
