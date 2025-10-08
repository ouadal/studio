import { SignupForm } from '@/components/auth/signup-form';
import { Logo } from '@/components/icons/logo';
import Link from 'next/link';

export default function SignupPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-background">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center gap-4 mb-8">
          <Logo />
          <h1 className="text-3xl font-bold font-headline text-center">
            Create an Account
          </h1>
          <p className="text-muted-foreground text-center">
            Join IoT Central to manage your devices.
          </p>
        </div>
        <SignupForm />
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{' '}
          <Link
            href="/login"
            className="font-semibold text-primary hover:underline"
          >
            Log in
          </Link>
        </p>
      </div>
    </main>
  );
}
