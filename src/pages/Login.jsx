import { useState } from 'react';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from 'firebase/auth';
import { auth } from '../firebase';

// Firebase 에러 코드를 읽기 쉬운 문장으로 바꾸기
function friendlyError(code) {
  switch (code) {
    case 'auth/invalid-email':
      return 'Please enter a valid email.';
    case 'auth/invalid-credential':
      return 'Email or password is incorrect.';
    case 'auth/email-already-in-use':
      return 'An account with this email already exists.';
    case 'auth/weak-password':
      return 'Password should be at least 6 characters.';
    default:
      return 'Something went wrong. Please try again.';
  }
}

export default function Login() {
  const [mode, setMode] = useState('login'); // 'login' 또는 'signup'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      if (mode === 'signup') {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      // 성공하면 App.jsx가 자동으로 감지해서 페이지를 이동시켜요
    } catch (err) {
      setError(friendlyError(err.code));
    }
  }

  return (
    <div className="login-card">
      <h2>{mode === 'login' ? 'welcome back' : 'create an account'}</h2>

      <form onSubmit={handleSubmit} className="login-form">
        <label>
          email
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label>
          password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        {error && <p className="error">{error}</p>}

        <button type="submit">{mode === 'login' ? 'log in' : 'sign up'}</button>
      </form>

      <p className="switch">
        {mode === 'login' ? "don't have an account? " : 'already have an account? '}
        <span
          className="link"
          onClick={() => {
            setMode(mode === 'login' ? 'signup' : 'login');
            setError('');
          }}
        >
          {mode === 'login' ? 'sign up' : 'log in'}
        </span>
      </p>
    </div>
  );
}