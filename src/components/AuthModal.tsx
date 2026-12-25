import { useEffect, useRef, useState, type FormEvent } from 'react'
import GrassMark from './GrassMark'
import { useLanguage } from '../context/LanguageContext'

type AuthStep = 'phone' | 'code'

function normalizePhone(value: string) {
  const digits = value.replace(/\D/g, '')
  if (digits.length === 9) return `+998${digits}`
  if (digits.length === 12 && digits.startsWith('998')) return `+${digits}`
  return null
}

async function postAuth(path: string, body: Record<string, string>) {
  const response = await fetch(path, {
    method: 'POST',
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const result: unknown = response.headers.get('content-type')?.includes('application/json')
    ? await response.json().catch(() => null)
    : null
  if (!response.ok || !result || typeof result !== 'object' || !('success' in result) || result.success !== true) {
    const serverMessage = result && typeof result === 'object' && 'message' in result && typeof result.message === 'string'
      ? result.message
      : null
    throw new Error(serverMessage || 'SMS xizmati hozircha ulanmagan. Keyinroq urinib ko‘ring.')
  }
}

export default function AuthModal({ onClose }: { onClose: () => void }) {
  const { tr } = useLanguage()
  const [step, setStep] = useState<AuthStep>('phone')
  const [phone, setPhone] = useState('')
  const [code, setCode] = useState('')
  const [pending, setPending] = useState(false)
  const [message, setMessage] = useState('')
  const dialogRef = useRef<HTMLDivElement>(null)
  const firstFieldRef = useRef<HTMLInputElement>(null)
  const normalizedPhone = normalizePhone(phone)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    firstFieldRef.current?.focus()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key !== 'Tab' || !dialogRef.current) return
      const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('button:not(:disabled), input:not(:disabled)'))
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last?.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose])

  useEffect(() => { firstFieldRef.current?.focus() }, [step])

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!normalizedPhone || pending) return
    setPending(true)
    setMessage('')
    try {
      if (step === 'phone') {
        await postAuth('/api/auth/send-code', { phone: normalizedPhone })
        setCode('')
        setStep('code')
        setMessage(tr('SMS-код отправлен. Введите его ниже.', 'SMS kod yuborildi. Uni quyidagi maydonga kiriting.'))
      } else {
        await postAuth('/api/auth/verify-code', { phone: normalizedPhone, code })
        onClose()
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : tr('Произошла ошибка. Попробуйте ещё раз.', 'Xatolik yuz berdi. Qayta urinib ko‘ring.'))
    } finally {
      setPending(false)
    }
  }

  return <div className="auth-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <div ref={dialogRef} className="auth-dialog" role="dialog" aria-modal="true" aria-labelledby="auth-title">
      <button className="auth-close" type="button" onClick={onClose} aria-label={tr('Закрыть окно', 'Oynani yopish')}>×</button>
      <div className="auth-brand"><GrassMark className="auth-grass-mark" /><strong>GRASS <em>market</em></strong></div>
      <h2 id="auth-title">{step === 'phone' ? tr('Вход по телефону', 'Telefon orqali kirish') : tr('Введите SMS-код', 'SMS kodni kiriting')}</h2>
      <form className="auth-form" onSubmit={submit}>
        {step === 'phone' ? <>
          <label className="auth-field"><span>{tr('Номер телефона', 'Telefon raqami')}</span><input ref={firstFieldRef} type="tel" inputMode="tel" autoComplete="tel" placeholder="+998 90 123 45 67" value={phone} onChange={(event) => { setPhone(event.target.value); setMessage('') }} required /></label>
          <div className="auth-info"><span className="auth-info-icon" aria-hidden="true">✉</span><div><strong>{tr('Подтверждение по SMS', 'SMS orqali tasdiqlash')}</strong><small>{tr('На ваш номер придёт одноразовый код.', 'Raqamingizga bir martalik kod yuboriladi.')}</small></div></div>
          <button className="auth-submit" type="submit" disabled={!normalizedPhone || pending}>{pending ? tr('Отправка...', 'Yuborilmoqda...') : tr('Получить SMS-код', 'SMS kod olish')}</button>
        </> : <>
          <p className="auth-code-hint">{tr(`Введите код, отправленный на номер ${normalizedPhone}.`, `${normalizedPhone} raqamiga yuborilgan kodni kiriting.`)}</p>
          <label className="auth-field"><span>{tr('SMS-код', 'SMS kod')}</span><input ref={firstFieldRef} className="auth-code-input" type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{4,6}" maxLength={6} placeholder="••••••" value={code} onChange={(event) => { setCode(event.target.value.replace(/\D/g, '').slice(0, 6)); setMessage('') }} required /></label>
          <button className="auth-submit" type="submit" disabled={code.length < 4 || pending}>{pending ? tr('Проверка...', 'Tekshirilmoqda...') : tr('Войти', 'Kirish')}</button>
          <button className="auth-change-phone" type="button" onClick={() => { setStep('phone'); setCode(''); setMessage('') }}>{tr('Изменить номер телефона', 'Telefon raqamini o‘zgartirish')}</button>
        </>}
      </form>
      {message && <p className="auth-message" role="status">{message}</p>}
    </div>
  </div>
}
