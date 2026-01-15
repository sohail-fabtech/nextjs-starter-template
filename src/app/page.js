
"use client";
import { useRouter } from 'next/navigation';

export default function Home() {
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
      <button
        className="rounded-lg bg-black px-8 py-4 text-white text-xl font-semibold shadow hover:bg-zinc-800 transition-colors"
        onClick={() => router.push('/dashboard')}
      >
        Go to Dashboard
      </button>
    </div>
  );
}
