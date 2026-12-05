'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { registerWithEmail, signInWithGoogle } from '@/lib/auth';

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setLoading(true);
    try {
      await registerWithEmail(email.trim(), password, name.trim());
      router.push('/explore');
    } catch (err) {
      setError(err?.message || 'Unable to create account.');
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    setError('');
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
            Get started
          </span>
          <h1 className="text-3xl font-semibold tracking-tight text-[#f2f2ef] mt-2">
            Create your account
          </h1>
          <p className="text-sm text-white/60 mt-2">
            One account to borrow gear and lend what you own.
          </p>
        </div>

        {error ? (
          <div className="mb-6 p-3.5 bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
            {error}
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

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-wider text-white/60 mb-2">
              Full name
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full bg-[#121212] border border-white/15 px-4 py-3 text-sm text-[#f2f2ef] placeholder-white/35 focus:outline-none focus:border-white/40"
            />
          </div>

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

          <div>
            <label className="block text-xs uppercase tracking-wider text-white/60 mb-2">
              Password
            </label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              className="w-full bg-[#121212] border border-white/15 px-4 py-3 text-sm text-[#f2f2ef] placeholder-white/35 focus:outline-none focus:border-white/40"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 px-6 bg-[#f2f2ef] text-[#121212] text-sm font-semibold hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <ArrowRight size={16} />
            <span>{loading ? 'Creating account...' : 'Create account'}</span>
          </button>
        </form>

        <p className="text-center text-sm text-white/55 mt-8">
          Already have an account?{' '}
          <Link href="/login" className="text-[#f2f2ef] font-medium hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
