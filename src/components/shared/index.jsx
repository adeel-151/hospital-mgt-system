// ─────────────────────────────────────────────
//  CARENEXUS HMS — Shared UI Components
// ─────────────────────────────────────────────
import { useState } from 'react';
import { X, Save, Trash2 } from 'lucide-react';
import { C } from '../../constants/colors.js';
import { getInitials, getAvatarColor } from '../../utils/helpers.js';
import { Search } from 'lucide-react';

// ── Avatar ────────────────────────────────────────────────────────────
export function Avatar({ name = '', size = 36 }) {
  const bg = getAvatarColor(name);
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%',
      background: bg, color: '#fff',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontSize: size * 0.33, fontWeight: 700, flexShrink: 0, letterSpacing: '0.5px',
      userSelect: 'none',
    }}>
      {getInitials(name)}
    </div>
  );
}

// ── Badge ─────────────────────────────────────────────────────────────
export function Badge({ label = '', size = 'sm' }) {
  const key = label.toLowerCase();
  const map = {
    active:        { bg: C.successBg,  c: C.success  },
    available:     { bg: C.successBg,  c: C.success  },
    paid:          { bg: C.successBg,  c: C.success  },
    completed:     { bg: C.successBg,  c: C.success  },
    confirmed:     { bg: C.successBg,  c: C.success  },
    normal:        { bg: C.successBg,  c: C.success  },
    'in progress': { bg: C.infoBg,     c: C.info     },
    ipd:           { bg: C.infoBg,     c: C.info     },
    pending:       { bg: C.warningBg,  c: C.warning  },
    partial:       { bg: C.warningBg,  c: C.warning  },
    waiting:       { bg: C.warningBg,  c: C.warning  },
    busy:          { bg: C.warningBg,  c: C.warning  },
    'on leave':    { bg: C.warningBg,  c: C.warning  },
    maintenance:   { bg: C.warningBg,  c: C.warning  },
    critical:      { bg: C.dangerBg,   c: C.danger   },
    occupied:      { bg: C.dangerBg,   c: C.danger   },
    emergency:     { bg: C.dangerBg,   c: C.danger   },
    abnormal:      { bg: C.dangerBg,   c: C.danger   },
    discharged:    { bg: '#F1F5F9',    c: '#64748B'  },
    opd:           { bg: '#F0FAFA',    c: C.primary  },
    inactive:      { bg: '#F1F5F9',    c: '#64748B'  },
  };
  const s = map[key] || { bg: '#F1F5F9', c: '#64748B' };
  return (
    <span style={{
      background: s.bg, color: s.c,
      padding: size === 'sm' ? '2px 8px' : '4px 12px',
      borderRadius: 20,
      fontSize: size === 'sm' ? 11 : 12,
      fontWeight: 600, display: 'inline-block',
      whiteSpace: 'nowrap', textTransform: 'capitalize',
    }}>
      {label}
    </span>
  );
}

// ── Button ────────────────────────────────────────────────────────────
export function Btn({
  children, variant = 'primary', onClick, icon: Icon,
  size = 'md', disabled = false, style: sx = {}, type = 'button',
}) {
  const [hover, setHover] = useState(false);
  const variants = {
    primary:   { bg: hover ? C.primaryH : C.primary,  text: '#fff', border: 'none' },
    secondary: { bg: hover ? '#E0F5F5' : '#F0FAFA',   text: C.primary, border: `1px solid ${C.border}` },
    danger:    { bg: hover ? '#B91C1C' : C.danger,    text: '#fff', border: 'none' },
    ghost:     { bg: hover ? '#EFF8F8' : 'transparent', text: C.textMid, border: 'none' },
    outline:   { bg: 'transparent', text: C.primary, border: `1px solid ${C.primary}` },
  };
  const v = variants[variant] || variants.primary;
  const padMap   = { sm: '5px 10px', md: '8px 16px', lg: '11px 24px' };
  const fontMap  = { sm: 11, md: 13, lg: 14 };
  return (
    <button
      type={type}
      onClick={!disabled ? onClick : undefined}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      disabled={disabled}
      style={{
        background: v.bg, color: v.text, border: v.border,
        padding: padMap[size], borderRadius: 8,
        fontSize: fontMap[size], fontWeight: 600,
        display: 'inline-flex', alignItems: 'center', gap: 6,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.6 : 1, transition: 'all 0.15s',
        outline: 'none', fontFamily: 'inherit', whiteSpace: 'nowrap',
        ...sx,
      }}
    >
      {Icon && <Icon size={fontMap[size] + 1} />}
      {children}
    </button>
  );
}

// ── Form Field ────────────────────────────────────────────────────────
export function Field({
  label, value, onChange, type = 'text', placeholder = '',
  required = false, options, error, rows, disabled = false,
}) {
  const base = {
    width: '100%', padding: '8px 12px', borderRadius: 7,
    border: `1px solid ${error ? C.danger : C.border}`,
    fontSize: 13, color: C.text, background: disabled ? C.bg : '#fff',
    outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box',
    transition: 'border 0.15s',
  };
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      {label && (
        <label style={{ fontSize: 12, fontWeight: 600, color: C.textMid, letterSpacing: '0.3px' }}>
          {label}
          {required && <span style={{ color: C.danger }}> *</span>}
        </label>
      )}
      {options ? (
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          style={{ ...base, cursor: 'pointer' }}
        >
          <option value="">— Select —</option>
          {options.map((o) => (
            <option key={o.value ?? o} value={o.value ?? o}>
              {o.label ?? o}
            </option>
          ))}
        </select>
      ) : rows ? (
        <textarea
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          rows={rows}
          disabled={disabled}
          style={{ ...base, resize: 'vertical', lineHeight: 1.5 }}
        />
      ) : (
        <input
          type={type}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          style={base}
        />
      )}
      {error && <span style={{ fontSize: 11, color: C.danger }}>{error}</span>}
    </div>
  );
}

// ── Modal ─────────────────────────────────────────────────────────────
export function Modal({ open, onClose, title, children, width = 560 }) {
  if (!open) return null;
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, background: 'rgba(6,40,40,0.55)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 1000, padding: 16,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: C.card, borderRadius: 14,
          width: '100%', maxWidth: width,
          maxHeight: '90vh', overflow: 'auto',
          boxShadow: '0 24px 64px rgba(0,0,0,0.2)',
          animation: 'modalIn 0.18s ease',
        }}
      >
        <style>{`@keyframes modalIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}`}</style>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '18px 24px', borderBottom: `1px solid ${C.borderLt}`,
          position: 'sticky', top: 0, background: C.card, zIndex: 1,
        }}>
          <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700, color: C.text }}>{title}</h3>
          <button
            onClick={onClose}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: C.textLight, padding: 4, display: 'flex', borderRadius: 6,
            }}
          >
            <X size={18} />
          </button>
        </div>
        <div style={{ padding: '20px 24px' }}>{children}</div>
      </div>
    </div>
  );
}

// ── Confirm Dialog ────────────────────────────────────────────────────
export function Confirm({ open, onClose, onConfirm, message = 'Are you sure?' }) {
  if (!open) return null;
  return (
    <Modal open={open} onClose={onClose} title="Confirm Action" width={400}>
      <p style={{ margin: '0 0 20px', color: C.textMid, fontSize: 14, lineHeight: 1.6 }}>
        {message}
      </p>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
        <Btn variant="ghost" onClick={onClose}>Cancel</Btn>
        <Btn
          variant="danger"
          icon={Trash2}
          onClick={() => { onConfirm(); onClose(); }}
        >
          Delete
        </Btn>
      </div>
    </Modal>
  );
}

// ── Card ──────────────────────────────────────────────────────────────
export function Card({ children, style: sx = {}, pad = '20px', hover = false }) {
  const [h, setH] = useState(false);
  return (
    <div
      onMouseEnter={() => hover && setH(true)}
      onMouseLeave={() => hover && setH(false)}
      style={{
        background: C.card, borderRadius: 12,
        border: `1px solid ${C.borderLt}`,
        boxShadow: h ? '0 6px 24px rgba(10,110,110,0.1)' : '0 2px 8px rgba(10,110,110,0.05)',
        padding: pad, transition: 'box-shadow 0.2s, transform 0.15s',
        transform: h ? 'translateY(-2px)' : 'none',
        ...sx,
      }}
    >
      {children}
    </div>
  );
}

// ── Section Title ─────────────────────────────────────────────────────
export function SectionTitle({ children, action }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
      <h3 style={{ margin: 0, fontSize: 14, fontWeight: 700, color: C.text }}>{children}</h3>
      {action}
    </div>
  );
}

// ── Page Header ───────────────────────────────────────────────────────
export function PageHeader({ title, sub, action }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'flex-start',
      justifyContent: 'space-between',
      marginBottom: 22, flexWrap: 'wrap', gap: 12,
    }}>
      <div>
        <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: C.text }}>{title}</h2>
        {sub && <p style={{ margin: '3px 0 0', fontSize: 12, color: C.textLight }}>{sub}</p>}
      </div>
      {action}
    </div>
  );
}

// ── Search Bar ────────────────────────────────────────────────────────
export function SearchBar({ value, onChange, placeholder = 'Search...' }) {
  return (
    <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
      <Search
        size={14}
        color={C.textLight}
        style={{
          position: 'absolute', left: 10,
          top: '50%', transform: 'translateY(-50%)',
          pointerEvents: 'none',
        }}
      />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: '100%', padding: '8px 12px 8px 32px',
          borderRadius: 8, border: `1px solid ${C.border}`,
          fontSize: 13, color: C.text, background: '#fff',
          outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box',
        }}
      />
    </div>
  );
}

// ── Data Table ────────────────────────────────────────────────────────
export function Table({ cols, rows, emptyMsg = 'No records found.' }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
        <thead>
          <tr style={{ background: `${C.primary}0D` }}>
            {cols.map((c) => (
              <th
                key={c.key}
                style={{
                  padding: '10px 14px', textAlign: 'left',
                  fontWeight: 700, color: C.textMid, fontSize: 11,
                  textTransform: 'uppercase', letterSpacing: '0.5px',
                  whiteSpace: 'nowrap', borderBottom: `2px solid ${C.border}`,
                }}
              >
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={cols.length}
                style={{ padding: '40px 0', textAlign: 'center', color: C.textLight, fontSize: 13 }}>
                {emptyMsg}
              </td>
            </tr>
          ) : (
            rows.map((row, i) => (
              <tr
                key={row.id ?? i}
                style={{
                  borderBottom: `1px solid ${C.borderLt}`,
                  background: i % 2 === 0 ? C.card : '#FAFCFC',
                  transition: 'background 0.1s',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.background = `${C.primary}08`)}
                onMouseLeave={(e) => (e.currentTarget.style.background = i % 2 === 0 ? C.card : '#FAFCFC')}
              >
                {cols.map((c) => (
                  <td key={c.key} style={{ padding: '10px 14px', color: C.text, whiteSpace: 'nowrap' }}>
                    {c.render ? c.render(row) : row[c.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

// ── Stat Card ─────────────────────────────────────────────────────────
export function StatCard({
  label, value, sub, icon: Icon,
  color = C.primary, trend, trendUp,
}) {
  return (
    <div style={{
      background: C.card, borderRadius: 12, padding: '18px 20px',
      border: `1px solid ${C.borderLt}`,
      display: 'flex', flexDirection: 'column', gap: 10,
      boxShadow: '0 2px 8px rgba(10,110,110,0.06)',
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <span style={{
            fontSize: 11, fontWeight: 600, color: C.textLight,
            letterSpacing: '0.5px', textTransform: 'uppercase',
          }}>
            {label}
          </span>
          <span style={{ fontSize: 24, fontWeight: 800, color: C.text, lineHeight: 1 }}>
            {value}
          </span>
        </div>
        <div style={{
          width: 42, height: 42, borderRadius: 10,
          background: color + '18',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Icon size={20} color={color} />
        </div>
      </div>
      {(sub || trend) && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
          {trend && (
            <span style={{
              display: 'flex', alignItems: 'center', gap: 2,
              color: trendUp ? C.success : C.danger, fontWeight: 700,
            }}>
              {trendUp ? '↑' : '↓'} {trend}
            </span>
          )}
          {sub && <span style={{ color: C.textLight }}>{sub}</span>}
        </div>
      )}
    </div>
  );
}

// ── Divider ───────────────────────────────────────────────────────────
export function Divider({ style: sx = {} }) {
  return <div style={{ height: 1, background: C.borderLt, margin: '16px 0', ...sx }} />;
}

// ── Empty State ───────────────────────────────────────────────────────
export function EmptyState({ icon: Icon, message = 'Nothing to show', action }) {
  return (
    <div style={{
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', padding: '56px 24px', gap: 12,
    }}>
      {Icon && <Icon size={40} color={C.textMuted} strokeWidth={1.5} />}
      <p style={{ fontSize: 14, color: C.textLight, margin: 0 }}>{message}</p>
      {action}
    </div>
  );
}

// ── Form Footer ───────────────────────────────────────────────────────
export function FormFooter({ onCancel, onSave, saveLabel = 'Save Changes', loading = false }) {
  return (
    <div style={{
      display: 'flex', gap: 10, justifyContent: 'flex-end',
      marginTop: 20, paddingTop: 16, borderTop: `1px solid ${C.borderLt}`,
    }}>
      <Btn variant="ghost" onClick={onCancel}>Cancel</Btn>
      <Btn variant="primary" icon={Save} onClick={onSave} disabled={loading}>
        {loading ? 'Saving…' : saveLabel}
      </Btn>
    </div>
  );
}
