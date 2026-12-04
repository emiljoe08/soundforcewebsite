import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'

export default function PortalLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })

    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      navigate('/portal')
    }
  }

  return (
    <div style={{
      display: 'flex', minHeight: '100vh', background: '#09080a',
      fontFamily: "'Space Mono', monospace", alignItems: 'center', justifyContent: 'center'
    }}>
      <div style={{
        background: '#111013', border: '1px solid rgba(255,255,255,0.07)',
        borderRadius: 12, padding: '40px 32px', width: '100%', maxWidth: 400
      }}>
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <img src="/logo.png" alt="SoundForce" style={{ height: '56px', objectFit: 'contain', filter: 'brightness(0) invert(1)' }} />
          </div>
          <div style={{ fontSize: 10, color: '#7a7480', letterSpacing: '0.1em', marginTop: 4 }}>
            STAFF PORTAL LOGIN
          </div>
        </div>

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {error && (
            <div style={{ background: 'rgba(201,31,31,0.15)', color: '#ff6666', padding: '10px 14px', borderRadius: 6, fontSize: 12 }}>
              {error}
            </div>
          )}
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: 11, color: '#7a7480', letterSpacing: '0.05em' }}>Email</label>
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                background: '#1a181d', border: '1px solid rgba(255,255,255,0.07)',
                color: '#f5f0e8', padding: '12px 14px', borderRadius: 6,
                fontFamily: "'Space Mono', monospace", fontSize: 14, outline: 'none'
              }} 
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <label style={{ fontSize: 11, color: '#7a7480', letterSpacing: '0.05em' }}>Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{
                background: '#1a181d', border: '1px solid rgba(255,255,255,0.07)',
                color: '#f5f0e8', padding: '12px 14px', borderRadius: 6,
                fontFamily: "'Space Mono', monospace", fontSize: 14, outline: 'none'
              }} 
            />
          </div>

          <button 
            type="submit" 
            disabled={loading}
            style={{
              background: '#c91f1f', color: '#fff', border: 'none',
              padding: '12px', borderRadius: 6, cursor: loading ? 'not-allowed' : 'pointer',
              fontFamily: "'Space Mono', monospace", fontWeight: 700, fontSize: 13,
              letterSpacing: '0.08em', textTransform: 'uppercase', marginTop: 8,
              opacity: loading ? 0.7 : 1, transition: 'opacity 0.2s'
            }}
          >
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  )
}
