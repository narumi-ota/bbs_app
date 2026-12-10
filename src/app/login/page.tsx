'use client';

import Link from 'next/link';
import { useState } from 'react';
import { login } from '@/actions/auth';

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (formData: FormData) => {
    setError(null);
    const result = await login(formData);
    if (result && result.error) {
      setError(result.error);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-sky-100 to-sky-300">
      <div className="w-full max-w-md bg-white bg-opacity-80 rounded-2xl shadow-lg p-8 border border-sky-200">
        <h2 className="mb-8 text-3xl font-bold text-center text-sky-700">ログイン</h2>
        <form action={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="email" className="block mb-2 text-sm font-medium text-sky-800">
              メールアドレス
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className="w-full px-4 py-2 rounded-lg border border-sky-200 focus:border-sky-400 focus:ring-2 focus:ring-sky-200 outline-none text-sky-900 bg-white"
              placeholder="example@email.com"
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="block mb-2 text-sm font-medium text-sky-800">
              パスワード
            </label>
            <input
              type="password"
              id="password"
              name="password"
              className="w-full px-4 py-2 rounded-lg border border-sky-200 focus:border-sky-400 focus:ring-2 focus:ring-sky-200 outline-none text-sky-900 bg-white"
              placeholder="********"
              required
            />
          </div>
          {error && (
            <p className="mt-2 text-sm text-red-600 text-center">{error}</p>
          )}
          <button
            type="submit"
            className="w-full py-2 mt-4 bg-sky-500 hover:bg-sky-600 text-white font-bold rounded-lg shadow transition duration-150"
          >
            ログイン
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-sky-700">
          アカウントをお持ちでないですか？
          <br />
          <Link href="/signup" className="text-sky-600 hover:underline font-semibold">
            新規登録はこちら
          </Link>
        </p>
      </div>
    </div>
  );
}
