import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import AuthCard from '../components/AuthCard.jsx'
import TextField from '../components/TextField.jsx'
import { signIn, useUser } from '../lib/auth.jsx'

function friendlyError(message) {
  if (message?.toLower().includes('invalid login credentials')) {
    return 'That email or password is not right. Please try again.'
  }
  if (message?.toLower().includes('email not confirmed')) {
    return 'Your email still needs to be confirmed. In Supabase, turn off "Confirm email" for this project, then try again.'
  }
  return message || 'Something went wrong. Please try again.'
}

export default function SignInPage() {
  const user = useUser()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  if (user === undefined) return <p className="p-8 text-center text-slate-600">Loading...</p>
  if (user) return <Navigate to="/" replace />

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await signIn(email, password)
      navigate('/')
    } catch (err) {
      setError(friendlyError(err.message))
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthCard title="Sign in">
      <form onSubmit={handleSubmit}>
        <TextField label="Email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        <TextField label="Password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <p className="mb-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
        <button disabled={loading} className="w-full rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-60">
          {loading ? 'Signing in...' : 'Sign in'}
        </button>
      </form>
      <p className="mt-4 text-center text-sm text-slate-600">
        New here?{' '}
        <Link to="/signup" className="font-medium text-indigo-600 hover:underline">
          Create an account
        </Link>
      </p>
    </AuthCard>
  )
}
