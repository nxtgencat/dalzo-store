import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { ArrowLeft, ArrowRight, Check, Smartphone, Mail } from 'lucide-react'
import { useAuth } from '@/state/auth'
import { brand } from '@/data/brand'
import { Button } from '@/ui/Button'
import { Input } from '@/ui/Input'
import { Field } from '@/ui/Field'
import { Logo } from '@/ui/Logo'
import { cn } from '@/lib/cn'
import { toast } from 'sonner'
import { announce } from '@/lib/a11y'

export default function LoginPage() {
  const navigate = useNavigate()
  const signIn = useAuth((s) => s.signIn)
  const [mode, setMode] = useState<'phone' | 'email'>('phone')
  const [phase, setPhase] = useState<'number' | 'otp' | 'name'>('number')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [name, setName] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [seconds, setSeconds] = useState(30)
  const [resending, setResending] = useState(false)

  const sendOtp = () => {
    setError(null)
    if (mode === 'phone') {
      if (!/^[6-9]\d{9}$/.test(phone.replace(/\s/g, ''))) {
        setError('Enter a 10-digit Indian mobile number.')
        return
      }
    } else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setError('Check the email address.')
      return
    }
    setPhase('otp')
    setSeconds(30)
    announce('Demo code sent: 1 2 3 4 5 6')
    toast('Demo code is 123456', { description: 'No SMS is sent. This is a prototype.' })
    const timer = window.setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          window.clearInterval(timer)
          return 0
        }
        return s - 1
      })
    }, 1000)
  }

  const verify = () => {
    if (otp !== brand.demoOtp) {
      setError('That code doesn’t match. The demo code is 123456.')
      return
    }
    setError(null)
    setPhase('name')
  }

  const finish = () => {
    signIn(phone.replace(/\s/g, '') || 'demo', name.trim() || 'Ananya')
    toast('Signed in for the demo')
    navigate('/account')
  }

  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="flex flex-col px-5 py-6 md:px-10">
        <div className="flex items-center justify-between">
          <Link to="/" aria-label="Back to the shop" className="inline-flex items-center gap-2">
            <Logo />
          </Link>
          <Link to="/" className="inline-flex items-center gap-1 text-[12px] font-semibold text-ink-2 hover:text-ink">
            <ArrowLeft size={13} strokeWidth={2} aria-hidden="true" />
            Shop
          </Link>
        </div>

        <div className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center py-10">
          <p className="text-[12px] font-semibold text-ink-3">{brand.name} account</p>
          <h1 className="t-h1 mt-1">{phase === 'name' ? 'What should we call you?' : 'Sign in'}</h1>
          <p className="t-small mt-2 text-ink-2">
            {phase === 'name'
              ? 'This is the name on your orders. You can change it later.'
              : 'Your number is your account. We text a code — no password to remember.'}
          </p>

          {phase === 'number' && (
            <div className="mt-6 space-y-3">
              <div className="flex gap-1.5">
                {(['phone', 'email'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMode(m)}
                    aria-pressed={mode === m}
                    className={cn(
                      'press inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-[12px] font-semibold',
                      mode === m ? 'bg-ink text-paper' : 'bg-paper text-ink-2 ring-line',
                    )}
                  >
                    {m === 'phone' ? <Smartphone size={12} strokeWidth={2} aria-hidden="true" /> : <Mail size={12} strokeWidth={2} aria-hidden="true" />}
                    {m === 'phone' ? 'Mobile' : 'Email'}
                  </button>
                ))}
              </div>

              {mode === 'phone' ? (
                <Field label="Mobile number" htmlFor="login-phone" error={error ?? undefined}>
                  <div className="flex">
                    <span className="grid h-11 place-items-center rounded-l-ctl bg-paper-2 px-3 text-[13px] font-semibold text-ink-2 ring-line">
                      +91
                    </span>
                    <Input
                      id="login-phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      placeholder="98450 12345"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))
                        setError(null)
                      }}
                      className="rounded-l-none"
                      invalid={Boolean(error)}
                      autoComplete="tel"
                    />
                  </div>
                </Field>
              ) : (
                <Field label="Email" htmlFor="login-email" error={error ?? undefined}>
                  <Input
                    id="login-email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      setError(null)
                    }}
                    invalid={Boolean(error)}
                    autoComplete="email"
                  />
                </Field>
              )}

              <Button block size="lg" onClick={sendOtp}>
                Send demo code
                <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
              </Button>
              <p className="rounded-inner bg-turmeric-200/50 px-3 py-2 text-[12px] text-ink-2">
                <strong className="font-semibold">Demo note:</strong> no SMS or email is sent. The code is{' '}
                <span className="tnum font-bold">{brand.demoOtp}</span>.
              </p>
            </div>
          )}

          {phase === 'otp' && (
            <div className="mt-6 space-y-3">
              <Field
                label="Six-digit code"
                htmlFor="login-otp"
                error={error ?? undefined}
                hint={`Sent to ${mode === 'phone' ? `+91 ${phone}` : email}. Demo code ${brand.demoOtp}.`}
              >
                <Input
                  id="login-otp"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="123456"
                  value={otp}
                  onChange={(e) => {
                    setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))
                    setError(null)
                  }}
                  className="tnum tracking-[0.35em]"
                  autoComplete="one-time-code"
                  aria-invalid={Boolean(error)}
                />
              </Field>
              <Button block size="lg" onClick={verify} disabled={otp.length !== 6}>
                Verify
                <Check size={15} strokeWidth={2.4} aria-hidden="true" />
              </Button>
              <div className="flex items-center justify-between text-[12px] text-ink-2">
                <button type="button" onClick={() => setPhase('number')} className="font-semibold underline underline-offset-2">
                  Change number
                </button>
                <button
                  type="button"
                  disabled={seconds > 0 || resending}
                  onClick={() => {
                    setResending(true)
                    window.setTimeout(() => {
                      setResending(false)
                      toast('Demo code sent again: 123456')
                    }, 700)
                    setSeconds(30)
                    const timer = window.setInterval(() => {
                      setSeconds((s) => {
                        if (s <= 1) {
                          window.clearInterval(timer)
                          return 0
                        }
                        return s - 1
                      })
                    }, 1000)
                  }}
                  className={cn('font-semibold underline underline-offset-2', seconds > 0 && 'text-ink-3 no-underline')}
                >
                  {seconds > 0 ? `Resend in ${seconds}s` : 'Resend code'}
                </button>
              </div>
            </div>
          )}

          {phase === 'name' && (
            <div className="mt-6 space-y-3">
              <Field label="Your name" htmlFor="login-name" hint="Only used on orders and invoices.">
                <Input
                  id="login-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ananya Rao"
                  autoComplete="name"
                  autoFocus
                />
              </Field>
              <Button block size="lg" onClick={finish} disabled={name.trim().length < 2}>
                Create account
              </Button>
              <button type="button" onClick={finish} className="w-full text-center text-[12px] text-ink-3 underline underline-offset-2">
                Skip for now
              </button>
            </div>
          )}
        </div>

        <p className="text-[12px] leading-relaxed text-ink-3">
          By continuing you agree to the demo terms and privacy note. This prototype stores a mock
          session on this device only.
        </p>
      </div>

      <aside className="relative hidden overflow-hidden bg-leaf-900 p-12 lg:flex lg:flex-col lg:justify-between">
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.14]" aria-hidden="true">
          <svg viewBox="0 0 400 400" className="size-[520px]" fill="none" stroke="#FBF7EE" strokeWidth="1.6">
            <circle cx="200" cy="200" r="170" />
            <circle cx="200" cy="200" r="120" />
            <path d="M200 30v340M30 200h340" />
          </svg>
        </div>
        <div className="relative">
          <p className="font-display text-[40px] font-extrabold leading-[0.95] tracking-[-0.04em] text-paper">
            The same basket,
            <br />
            every week.
          </p>
          <p className="mt-4 max-w-[34ch] text-[14px] leading-relaxed text-leaf-200">
            Sign in and your last order is one tap from the cart. Saved lists keep the weekly shop
            already packed.
          </p>
        </div>
        <div className="relative space-y-2">
          {['Orders and invoices in one place', 'Saved lists for the weekly shop', 'Addresses ready at checkout'].map((line) => (
            <p key={line} className="flex items-center gap-2 text-[12px] text-leaf-200">
              <Check size={13} strokeWidth={2.2} className="text-turmeric-500" aria-hidden="true" />
              {line}
            </p>
          ))}
        </div>
      </aside>
    </div>
  )
}
