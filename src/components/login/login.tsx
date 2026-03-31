import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import styles from './login.module.css'

export default function Login() {
  const { login, signup } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)

  async function handleSubmit(e: any) {
    e.preventDefault()
    setError('')
    try {
      if (isSignUp) {
        await signup(email, password)
      } else {
        await login(email, password)
      }
    } catch (err: any) {
      const msg: Record<string, string> = {
        'auth/user-not-found':      'No account found with this email.',
        'auth/wrong-password':      'Incorrect password.',
        'auth/invalid-email':       'Please enter a valid email.',
        'auth/email-already-in-use':'An account with this email already exists.',
        'auth/weak-password':       'Password must be at least 6 characters.',
        'auth/invalid-credential':  'Incorrect email or password.',
      }
      setError(msg[err.code] || 'Something went wrong. Please try again.')
    }
  }

  return (
    <div className={styles.root}>
      <div className={styles.bg} />
      <div className={styles.bgOverlay} />

      <header className={styles.header}>
        <img src="https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" alt="Netflix" className={styles.logo} />
      </header>

      <main className={styles.main}>
        <div className={styles.card}>
          <h1 className={styles.heading}>{isSignUp ? 'Sign Up' : 'Sign In'}</h1>
          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={`${styles.field} ${email ? styles.filled : ''}`}>
              <input
                id="email"
                type="text"
                value={email}
                onChange={e => { setEmail(e.target.value); setError('') }}
                className={styles.input}
                autoComplete="email"
              />
              <label htmlFor="email" className={styles.label}>Email</label>
            </div>
            <div className={`${styles.field} ${password ? styles.filled : ''}`}>
              <input
                id="password"
                type="password"
                value={password}
                onChange={e => { setPassword(e.target.value); setError('') }}
                className={styles.input}
                autoComplete="current-password"
              />
              <label htmlFor="password" className={styles.label}>Password</label>
            </div>
            {error && <p className={styles.error}>{error}</p>}
            <button type="submit" className={styles.btn}>{isSignUp ? 'Sign Up' : 'Sign In'}</button>
          </form>
          <p className={styles.help}>
            <span className={styles.muted}>{isSignUp ? 'Already have an account? ' : 'New to Netflix? '}</span>
            <span className={styles.link} onClick={() => { setIsSignUp(!isSignUp); setError('') }}>
              {isSignUp ? 'Sign in.' : 'Sign up now.'}
            </span>
          </p>
        </div>
      </main>
    </div>
  )
}
