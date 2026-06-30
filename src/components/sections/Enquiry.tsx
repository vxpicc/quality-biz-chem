'use client'

import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { Icon, type IconName } from '@/components/ui/Icon'
import { enquiryCategories } from '@/lib/products'
import { salesContacts, type SalesContact } from '@/lib/site'

const LUX = [0.32, 0.72, 0, 1] as const
const ERR = 'text-[#c0392b]'

interface FormState {
  name: string
  email: string
  mobile: string
  category: string
  message: string
}

type FieldErrors = Partial<Record<keyof FormState, string>>

const emptyForm: FormState = {
  name: '',
  email: '',
  mobile: '',
  category: '',
  message: '',
}

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(form: FormState): FieldErrors {
  const errors: FieldErrors = {}
  if (!form.name.trim()) errors.name = 'Please enter your name.'
  if (!form.email.trim()) errors.email = 'Please enter your email.'
  else if (!emailRe.test(form.email.trim())) errors.email = 'Please enter a valid email address.'
  if (!form.mobile.trim()) errors.mobile = 'Please enter your mobile number.'
  else if ((form.mobile.match(/\d/g) ?? []).length < 7)
    errors.mobile = 'Please enter a valid number (at least 7 digits).'
  if (!form.category) errors.category = 'Please select a product category.'
  return errors
}

/* ---- One mini contact row in the left rail ---- */
function ContactRow({ contact }: { contact: SalesContact }) {
  const links: { icon: IconName; label: string; href: string }[] = [
    { icon: 'phone', label: contact.phone, href: contact.phoneHref },
    { icon: 'mail', label: contact.email, href: contact.emailHref },
  ]
  return (
    <div className="card-shell">
      <div className="card-core p-5">
        <div className="font-serif text-lg font-light leading-snug text-navy-900">
          {contact.name}
        </div>
        <div className="mt-1 font-mono text-[10px] uppercase tracking-eyebrow text-ink-500">
          {contact.role}
        </div>
        <div className="mt-4 flex flex-col gap-2.5">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group inline-flex items-center gap-2.5 text-sm text-ink-700 transition-colors duration-500 ease-lux hover:text-gold-600"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink-900/[0.05] text-teal-600 transition-colors duration-500 ease-lux group-hover:bg-gold-500/15 group-hover:text-gold-600">
                <Icon name={l.icon} size={14} />
              </span>
              <span className="link-underline">{l.label}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ---- Reusable labelled text field ---- */
function Field({
  id,
  label,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  autoComplete,
}: {
  id: keyof FormState
  label: string
  type?: string
  value: string
  onChange: (v: string) => void
  error?: string
  placeholder?: string
  autoComplete?: string
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block font-mono text-[10px] uppercase tracking-eyebrow text-ink-500"
      >
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        className="w-full rounded-xl border border-ink-900/10 bg-white px-4 py-3 text-sm text-navy-900 outline-none transition-colors duration-300 ease-lux placeholder:text-ink-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20"
      />
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.3, ease: LUX }}
            className={`mt-1.5 text-xs ${ERR}`}
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export function Enquiry() {
  const [form, setForm] = useState<FormState>(emptyForm)
  const [errors, setErrors] = useState<FieldErrors>({})
  const [sent, setSent] = useState(false)

  const set = (key: keyof FormState) => (value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }))
    // Clear a field's error as the user corrects it.
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev))
  }

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const found = validate(form)
    if (Object.keys(found).length > 0) {
      setErrors(found)
      return
    }
    setErrors({})
    // Client-side stub — no backend. Simulate a successful submission.
    setSent(true)
  }

  const reset = () => {
    setForm(emptyForm)
    setErrors({})
    setSent(false)
  }

  return (
    <Section id="contact" className="overflow-hidden bg-paper-200 py-24 md:py-32">
      <div className="absolute inset-0 bg-grid-ink opacity-50" />

      <Container className="relative">
        <div className="grid items-start gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          {/* ----- LEFT: heading, supporting copy & sales contacts ----- */}
          <div>
            <SectionHeading
              eyebrow="Quick Enquiry"
              title={
                <>
                  Tell us what you need —{' '}
                  <span className="text-teal-600">we&rsquo;ll respond fast</span>.
                </>
              }
              intro="Share your requirement and our international business team will revert with availability, specifications and a competitive quotation — typically within one working day."
            />

            <Reveal delay={0.1} className="mt-8 max-w-xl">
              <p className="text-base leading-relaxed text-ink-500 text-pretty">
                Whether you need technical-grade actives, branded formulations or export-grade
                packaging, we source only from recognized manufacturers and ship worldwide. Prefer
                to speak directly? Reach our directors below.
              </p>
            </Reveal>

            <Reveal delay={0.18} className="mt-10">
              <div className="mb-4 font-mono text-[10px] uppercase tracking-eyebrow text-ink-500">
                Speak to our team
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {salesContacts.map((contact) => (
                  <ContactRow key={contact.email} contact={contact} />
                ))}
              </div>
            </Reveal>
          </div>

          {/* ----- RIGHT: premium form in a double-bezel container ----- */}
          <Reveal delay={0.12} y={34}>
            <div className="card-shell">
              <div className="card-core p-8 md:p-10">
                <AnimatePresence mode="wait" initial={false}>
                  {sent ? (
                    /* ----- Success state ----- */
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -16 }}
                      transition={{ duration: 0.6, ease: LUX }}
                      className="flex min-h-[26rem] flex-col items-center justify-center text-center"
                    >
                      <motion.span
                        initial={{ scale: 0, rotate: -12 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{ delay: 0.12, duration: 0.7, ease: LUX }}
                        className="flex h-20 w-20 items-center justify-center rounded-full bg-teal-600/10 text-teal-600 ring-1 ring-teal-600/20"
                      >
                        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gold-500 text-navy-900">
                          <Icon name="check" size={28} strokeWidth={1.6} />
                        </span>
                      </motion.span>

                      <motion.h3
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.32, duration: 0.6, ease: LUX }}
                        className="mt-8 font-serif text-3xl font-light tracking-tight text-navy-900"
                      >
                        Thank you
                      </motion.h3>
                      <motion.p
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.42, duration: 0.6, ease: LUX }}
                        className="mt-3 max-w-sm text-base leading-relaxed text-ink-500 text-pretty"
                      >
                        Your enquiry has been received. Our team will be in touch shortly.
                      </motion.p>

                      <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.54, duration: 0.6, ease: LUX }}
                        className="mt-8"
                      >
                        <MagneticButton variant="ghost" icon="arrow-right" onClick={reset}>
                          Send another
                        </MagneticButton>
                      </motion.div>
                    </motion.div>
                  ) : (
                    /* ----- Form state ----- */
                    <motion.form
                      key="form"
                      noValidate
                      onSubmit={onSubmit}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, y: -16 }}
                      transition={{ duration: 0.5, ease: LUX }}
                    >
                      <div className="grid gap-5 sm:grid-cols-2">
                        <Field
                          id="name"
                          label="Name *"
                          value={form.name}
                          onChange={set('name')}
                          error={errors.name}
                          placeholder="Your full name"
                          autoComplete="name"
                        />
                        <Field
                          id="email"
                          label="Email *"
                          type="email"
                          value={form.email}
                          onChange={set('email')}
                          error={errors.email}
                          placeholder="you@company.com"
                          autoComplete="email"
                        />
                        <Field
                          id="mobile"
                          label="Mobile *"
                          type="tel"
                          value={form.mobile}
                          onChange={set('mobile')}
                          error={errors.mobile}
                          placeholder="+91 00000 00000"
                          autoComplete="tel"
                        />

                        {/* Product category select */}
                        <div>
                          <label
                            htmlFor="category"
                            className="mb-2 block font-mono text-[10px] uppercase tracking-eyebrow text-ink-500"
                          >
                            Product Category *
                          </label>
                          <div className="relative">
                            <select
                              id="category"
                              name="category"
                              value={form.category}
                              onChange={(e) => set('category')(e.target.value)}
                              aria-invalid={Boolean(errors.category)}
                              className={`w-full appearance-none rounded-xl border border-ink-900/10 bg-white px-4 py-3 pr-10 text-sm outline-none transition-colors duration-300 ease-lux focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20 ${
                                form.category ? 'text-navy-900' : 'text-ink-400'
                              }`}
                            >
                              <option value="" disabled>
                                Select a category
                              </option>
                              {enquiryCategories.map((cat) => (
                                <option key={cat} value={cat} className="text-navy-900">
                                  {cat}
                                </option>
                              ))}
                            </select>
                            <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-400">
                              <Icon name="chevron-down" size={16} />
                            </span>
                          </div>
                          <AnimatePresence>
                            {errors.category && (
                              <motion.p
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                transition={{ duration: 0.3, ease: LUX }}
                                className={`mt-1.5 text-xs ${ERR}`}
                              >
                                {errors.category}
                              </motion.p>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>

                      {/* Message */}
                      <div className="mt-5">
                        <label
                          htmlFor="message"
                          className="mb-2 block font-mono text-[10px] uppercase tracking-eyebrow text-ink-500"
                        >
                          Message
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          value={form.message}
                          onChange={(e) => set('message')(e.target.value)}
                          rows={4}
                          placeholder="Tell us about quantities, target markets or specifications…"
                          className="w-full resize-none rounded-xl border border-ink-900/10 bg-white px-4 py-3 text-sm text-navy-900 outline-none transition-colors duration-300 ease-lux placeholder:text-ink-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20"
                        />
                      </div>

                      <div className="mt-7 flex flex-wrap items-center gap-4">
                        <MagneticButton type="submit" variant="primary" icon="send">
                          Send Enquiry
                        </MagneticButton>
                        <p className="text-xs leading-relaxed text-ink-400">
                          Fields marked * are required.
                        </p>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  )
}
