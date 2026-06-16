// ─────────────────────────────────────────────
//  CARENEXUS HMS — Login Page
// ─────────────────────────────────────────────
import { useState } from 'react';
import { Heart, Shield, Stethoscope, UserCheck, Pill, Microscope } from 'lucide-react';
import { C } from '../constants/colors.js';
import { Btn, Field } from '../components/shared/index.jsx';
import { useStore } from '../store/useStore.js';
import { DEMO_CREDS, ROLES } from '../constants/data.js';
import toast from 'react-hot-toast';

const ROLE_ICONS = {
  admin:     Shield,
  doctor:    Stethoscope,
  reception: UserCheck,
  pharmacy:  Pill,
  lab:       Microscope,
};

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const login = useStore((s) => s.login);

  const handleLogin = () => {
    setError('');
    if (!selectedRole) { setError('Please select your role.'); return; }
    if (!password.trim()) { setError('Password is required.'); return; }
    const cred = DEMO_CREDS[selectedRole];
    if (!cred || password !== cred.password) {
      setError('Incorrect password. Hint: role + 123  (e.g. admin123)');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      login(selectedRole, { name: cred.name, email: cred.email });
      toast.success(`Welcome back, ${cred.name}!`);
      setLoading(false);
    }, 700);
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: `linear-gradient(135deg, ${C.sb} 0%, #0A5050 50%, #0D7070 100%)`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: 16, position: 'relative', overflow: 'hidden',
    }}>
      {/* Decorative blobs */}
      {[
        { top: -120, right: -120, size: 400 },
        { bottom: -160, left: -160, size: 500 },
        { top: '40%', right: '10%', size: 200 },
      ].map((b, i) => (
        <div key={i} style={{
          position: 'absolute', width: b.size, height: b.size,
          borderRadius: '50%', background: 'rgba(255,255,255,0.04)',
          top: b.top, bottom: b.bottom, left: b.left, right: b.right,
          pointerEvents: 'none',
        }} />
      ))}

      <div style={{ width: '100%', maxWidth: 460, position: 'relative', zIndex: 1 }}>
        {/* Hero */}
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <div style={{
            width: 70, height: 70, borderRadius: 20,
            background: 'rgba(255,255,255,0.12)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 14px', border: '1px solid rgba(255,255,255,0.2)',
            backdropFilter: 'blur(8px)',
          }}>
            <Heart size={34} color="#fff" fill="#fff" />
          </div>
          <h1 style={{ margin: 0, fontSize: 26, fontWeight: 900, color: '#fff', letterSpacing: '-0.5px' }}>
            CareNexus HMS
          </h1>
          <p style={{ margin: '5px 0 0', color: 'rgba(255,255,255,0.5)', fontSize: 13 }}>
            Hospital Management System
          </p>
        </div>

        {/* Card */}
        <div style={{
          background: 'rgba(255,255,255,0.97)',
          borderRadius: 18, padding: 28,
          boxShadow: '0 32px 80px rgba(0,0,0,0.3)',
        }}>
          <h2 style={{ margin: '0 0 4px', fontSize: 18, fontWeight: 800, color: C.text }}>
            Welcome back
          </h2>
          <p style={{ margin: '0 0 22px', fontSize: 12, color: C.textLight }}>
            Select your role and sign in to continue
          </p>

          {/* Role grid */}
          <div style={{ marginBottom: 18 }}>
            <label style={{
              fontSize: 11, fontWeight: 700, color: C.textMid,
              display: 'block', marginBottom: 8, letterSpacing: '0.3px',
            }}>
              YOUR ROLE <span style={{ color: C.danger }}>*</span>
            </label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {ROLES.map((r) => {
                const Icon = ROLE_ICONS[r.key];
                const active = selectedRole === r.key;
                return (
                  <button
                    key={r.key}
                    onClick={() => { setSelectedRole(r.key); setError(''); }}
                    style={{
                      padding: '10px 12px', borderRadius: 8,
                      border: `2px solid ${active ? r.color : C.border}`,
                      background: active ? r.color + '18' : 'transparent',
                      cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8,
                      fontFamily: 'inherit', transition: 'all 0.15s',
                    }}
                  >
                    {Icon && (
                      <Icon size={15} color={active ? r.color : C.textLight} />
                    )}
                    <span style={{
                      fontSize: 12,
                      fontWeight: active ? 700 : 500,
                      color: active ? r.color : C.textMid,
                    }}>
                      {r.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Password */}
          <div style={{ marginBottom: 10 }}>
            <Field
              label="Password"
              value={password}
              onChange={setPassword}
              type="password"
              placeholder="Enter your password"
              required
            />
          </div>

          {/* Error */}
          {error && (
            <div style={{
              background: C.dangerBg, color: C.danger,
              padding: '8px 12px', borderRadius: 7,
              fontSize: 12, marginBottom: 14,
            }}>
              {error}
            </div>
          )}

          {/* Hint */}
          <div style={{
            background: '#F0FAFA', borderRadius: 8,
            padding: '8px 12px', marginBottom: 18, fontSize: 11, color: C.textMid,
          }}>
            💡 <strong>Demo passwords:</strong>&nbsp;
            admin→ admin123 &nbsp;|&nbsp; doctor→ doc123 &nbsp;|&nbsp; reception→ rec123
          </div>

          <Btn
            variant="primary"
            onClick={handleLogin}
            disabled={loading}
            size="lg"
            style={{ width: '100%', justifyContent: 'center' }}
          >
            {loading ? 'Signing in…' : 'Sign In →'}
          </Btn>
        </div>
      </div>
    </div>
  );
}
