import { LoginForm } from '@/components/auth/login-form';
import { Logo } from '@/components/icons/logo';
import Link from 'next/link';

export default function LoginPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-background">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center gap-4 mb-8">
          <Logo />
          <h1 className="text-3xl font-bold font-headline text-center">
            Welcome Back
          </h1>
          <p className="text-muted-foreground text-center">
            Enter your credentials to access your dashboard.
          </p>
        </div>
        <LoginForm />
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{' '}
          <Link
            href="/signup"
            className="font-semibold text-primary hover:underline"
          >
            Sign up
          </Link>
        </p>
      </div>
    </main>
  );
}
