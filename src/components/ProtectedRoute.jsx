import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabaseClient'

export default function ProtectedRoute({ children }) {
  const [loading, setLoading] = useState(true)
  const [session, setSession] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setLoading(false)
      if (!session) {
        navigate('/login')
      }
    })

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
      if (!session) {
        navigate('/login')
      }
    })

    return () => subscription.unsubscribe()
  }, [navigate])

  if (loading) {
    return (
      <div style={{ display: 'flex', minHeight: '100vh', background: '#09080a', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ color: '#7a7480', fontFamily: "'Space Mono', monospace", fontSize: 12 }}>Checking authentication...</div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  return children
}
