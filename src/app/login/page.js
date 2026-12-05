'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Mail } from 'lucide-react';
import {
  completeEmailLinkSignIn,
  sendEmailSignInLink,
  signInWithEmail,
  signInWithGoogle,
} from '@/lib/auth';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mode, setMode] = useState('password'); // 'password' | 'link'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    completeEmailLinkSignIn()
      .then((user) => {
        if (user) router.push('/explore');
      })
      .catch((err) => {
        setError(err?.message || 'Failed to complete email link sign-in.');
      });
  }, [router]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setMessage('');
    setLoading(true);
    try {
      if (mode === 'link') {
        await sendEmailSignInLink(email.trim());
        setMessage('Sign-in link sent. Check your inbox to continue.');
      } else {
        await signInWithEmail(email.trim(), password);
        router.push('/explore');
      }
    } catch (err) {
      setError(err?.message || 'Unable to sign in. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    setError('');
    setMessage('');
    setLoading(true);
    try {
      await signInWithGoogle();
      router.push('/explore');
    } catch (err) {
      setError(err?.message || 'Google sign-in failed.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#121212] text-[#f2f2ef] flex items-center justify-center px-6 py-20">
      <div className="w-full max-w-md bg-[#181817] border border-white/10 p-8 md:p-10">
        <div className="mb-8">
          <span className="text-xs uppercase tracking-[0.2em] text-white/50 font-medium">
            Welcome back
          </span>
          <h1 className="text-3xl font-semibold tracking-tight text-[#f2f2ef] mt-2">
            Sign in to Borrowgrid
          </h1>
          <p className="text-sm text-white/60 mt-2">
            Borrow what you need, lend what you don&apos;t.
          </p>
        </div>

        {error ? (
          <div className="mb-6 p-3.5 bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
            {error}
          </div>
        ) : null}

        {message ? (
          <div className="mb-6 p-3.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm">
            {message}
          </div>
        ) : null}

        <button
          type="button"
          onClick={handleGoogle}
          disabled={loading}
          className="w-full py-3 px-4 bg-[#242423] border border-white/15 hover:border-white/35 text-[#f2f2ef] text-sm font-medium flex items-center justify-center gap-3 transition-colors disabled:opacity-50"
        >
          <span>Continue with Google</span>
        </button>

        <div className="flex items-center gap-3 my-6">
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-xs uppercase tracking-wider text-white/40">or</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <div className="grid grid-cols-2 gap-2 mb-6">
          <button
            type="button"
            onClick={() => setMode('password')}
            className={`py-2 text-xs font-medium border transition-colors ${
              mode === 'password'
                ? 'bg-[#f2f2ef] text-[#121212] border-[#f2f2ef]'
                : 'bg-[#121212] text-white/65 border-white/15 hover:text-white'
            }`}
          >
            Password
          </button>
          <button
            type="button"
            onClick={() => setMode('link')}
            className={`py-2 text-xs font-medium border transition-colors ${
              mode === 'link'
                ? 'bg-[#f2f2ef] text-[#121212] border-[#f2f2ef]'
                : 'bg-[#121212] text-white/65 border-white/15 hover:text-white'
            }`}
          >
            Email link
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-white/60 mb-2">
              Email
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full bg-[#121212] border border-white/15 px-4 py-3 text-sm text-[#f2f2ef] placeholder-white/35 focus:outline-none focus:border-white/40"
            />
          </div>

          {mode === 'password' ? (
            <div>
              <label className="block text-xs uppercase tracking-wider text-white/60 mb-2">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#121212] border border-white/15 px-4 py-3 text-sm text-[#f2f2ef] placeholder-white/35 focus:outline-none focus:border-white/40"
              />
            </div>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-6 bg-[#f2f2ef] text-[#121212] text-sm font-semibold hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {mode === 'link' ? <Mail size={16} /> : <ArrowRight size={16} />}
            <span>
              {loading
                ? 'Please wait...'
                : mode === 'link'
                ? 'Send sign-in link'
                : 'Sign in'}
            </span>
          </button>
        </form>

        <p className="text-center text-sm text-white/55 mt-8">
          Don&apos;t have an account?{' '}
          <Link href="/register" className="text-[#f2f2ef] font-medium hover:underline">
            Create account
          </Link>
        </p>
      </div>
    </div>
  );
}
