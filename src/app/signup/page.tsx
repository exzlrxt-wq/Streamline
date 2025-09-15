'use client';

import { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import MainLayout from '@/components/layout/MainLayout';

function SignupForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const plan = searchParams.get('plan') || 'free';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    
    // Validate passwords match
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    
    // Validate password strength
    if (password.length < 8) {
      setError('Password must be at least 8 characters long');
      return;
    }
    
    setLoading(true);

    try {
      const { error } = await signUp(email, password, name);
      
      if (error) {
        setError(error.message);
        setLoading(false);
        return;
      }
      
      // Redirect to dashboard or onboarding
      router.push('/dashboard');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An error occurred during signup');
      setLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="min-h-[calc(100vh-64px)] flex relative overflow-hidden">
        {/* Left side - Textured background */}
        <div className="hidden md:flex md:w-1/2 bg-forest-green relative overflow-hidden z-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMzRjU3NDQiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIgMS44LTQgNC00czQgMS44IDQgNC0xLjggNC00IDQtNC0xLjgtNC00ek0xNiAxNGMwLTIuMiAxLjgtNCA0LTRzNCAxLjggNCA0LTEuOCA0LTQgNC00LTEuOC00LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-30" />
          
          <div className="relative z-10 flex flex-col justify-center items-center w-full p-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <h2 className="text-4xl font-heading font-bold text-cream mb-6">
                Join Streamline Today
              </h2>
              <p className="text-xl text-cream/80 max-w-md mx-auto">
                Start your journey towards a more sustainable business operation.
              </p>
              
              <div className="mt-12">
                <div className="relative">
                  <div className="w-24 h-24 bg-cream/10 rounded-full mx-auto flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={1.5}
                      stroke="currentColor"
                      className="w-12 h-12 text-cream"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
                      />
                    </svg>
                  </div>
                  {plan !== 'free' && (
                    <div className="absolute -right-4 -top-4 bg-orange-red text-cream px-3 py-1 rounded-full text-sm font-semibold">
                      {plan.charAt(0).toUpperCase() + plan.slice(1)} Plan
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        
        {/* Right side - Signup form */}
        <div className="w-full md:w-1/2 bg-cream flex flex-col justify-center items-center p-6 relative z-10">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md"
          >
            <div className="text-center mb-8">
              <h1 className="text-3xl font-heading font-bold text-deep-brown">
                Create Your Account
              </h1>
              <p className="mt-2 text-deep-brown/70">
                {plan !== 'free' 
                  ? `Sign up for the ${plan.charAt(0).toUpperCase() + plan.slice(1)} plan`
                  : 'Get started with your free account'}
              </p>
            </div>
            
            {error && (
              <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
                {error}
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-deep-brown mb-1">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-deep-brown/20 rounded-md focus:outline-none focus:ring-2 focus:ring-forest-green"
                  placeholder="John Doe"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-deep-brown mb-1">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-deep-brown/20 rounded-md focus:outline-none focus:ring-2 focus:ring-forest-green"
                  placeholder="you@example.com"
                />
              </div>
              
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-deep-brown mb-1">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-deep-brown/20 rounded-md focus:outline-none focus:ring-2 focus:ring-forest-green"
                  placeholder="••••••••"
                />
                <p className="mt-1 text-xs text-deep-brown/60">
                  Must be at least 8 characters long
                </p>
              </div>
              
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-deep-brown mb-1">
                  Confirm Password
                </label>
                <input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3 border border-deep-brown/20 rounded-md focus:outline-none focus:ring-2 focus:ring-forest-green"
                  placeholder="••••••••"
                />
              </div>
              
              <div className="flex items-center">
                <input
                  id="terms"
                  type="checkbox"
                  required
                  className="h-4 w-4 text-forest-green focus:ring-forest-green border-deep-brown/20 rounded"
                />
                <label htmlFor="terms" className="ml-2 block text-sm text-deep-brown/80">
                  I agree to the{' '}
                  <Link href="/terms" className="text-orange-red hover:underline">
                    Terms of Service
                  </Link>{' '}
                  and{' '}
                  <Link href="/privacy" className="text-orange-red hover:underline">
                    Privacy Policy
                  </Link>
                </label>
              </div>
              
              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-forest-green text-cream py-3 px-4 rounded-md hover:bg-opacity-90 transition-colors flex justify-center items-center"
                >
                  {loading ? (
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  ) : (
                    'Create Account'
                  )}
                </button>
              </div>
            </form>
            
            <div className="mt-8 text-center">
              <p className="text-deep-brown/70">
                Already have an account?{' '}
                <Link href="/login" className="text-orange-red hover:underline">
                  Log in
                </Link>
              </p>
            </div>
            
            <div className="mt-8">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-deep-brown/20"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-cream text-deep-brown/60">Or sign up with</span>
                </div>
              </div>
              
              <div className="mt-6 grid grid-cols-2 gap-4">
                <button
                  type="button"
                  className="w-full inline-flex justify-center py-3 px-4 border border-deep-brown/20 rounded-md shadow-sm bg-white text-sm font-medium text-deep-brown hover:bg-gray-50"
                >
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
                    />
                    <path
                      fill="#34A853"
                      d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09c1.97 3.92 6.02 6.62 10.71 6.62z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29v-3.09h-3.98c-.82 1.62-1.29 3.44-1.29 5.38s.47 3.76 1.29 5.38l3.98-3.09z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42c-2.07-1.94-4.78-3.13-8.02-3.13-4.69 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
                    />
                  </svg>
                  Google
                </button>
                <button
                  type="button"
                  className="w-full inline-flex justify-center py-3 px-4 border border-deep-brown/20 rounded-md shadow-sm bg-white text-sm font-medium text-deep-brown hover:bg-gray-50"
                >
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M22.2125 12.1455C22.2125 9.55964 21.2351 7.29413 19.5 5.72681V18.5642C21.2351 16.9969 22.2125 14.7314 22.2125 12.1455ZM18.0938 19.7772C17.625 20.0731 17.1 20.3113 16.5375 20.4642V3.82681C17.1 3.97964 17.625 4.21789 18.0938 4.51375V19.7772ZM4.5 19.7772V4.51375C4.96875 4.21789 5.49375 3.97964 6.05625 3.82681V20.4642C5.49375 20.3113 4.96875 20.0731 4.5 19.7772ZM3.09375 18.5642V5.72681C1.35938 7.29413 0.375 9.55964 0.375 12.1455C0.375 14.7314 1.35938 16.9969 3.09375 18.5642ZM11.2969 0.145508C5.10938 0.145508 0.09375 5.56375 0.09375 12.1455C0.09375 18.7272 5.10938 24.1455 11.2969 24.1455C17.4844 24.1455 22.5 18.7272 22.5 12.1455C22.5 5.56375 17.4844 0.145508 11.2969 0.145508Z"
                      fill="black"
                    />
                  </svg>
                  GitHub
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </MainLayout>
  );
}
export default function Signup() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SignupForm />
    </Suspense>
  );
}

