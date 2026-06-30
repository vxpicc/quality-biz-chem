'use client'

import { Section } from '@/components/ui/Section'
import { Container } from '@/components/ui/Container'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { MagneticButton } from '@/components/ui/MagneticButton'
import { Icon, type IconName } from '@/components/ui/Icon'
import { site, salesContacts, type SalesContact } from '@/lib/site'

/* ----------------------------------------------------------------
   Small framed icon badge — sits at the head of every info card.
   ---------------------------------------------------------------- */
function CardBadge({ name }: { name: IconName }) {
  return (
    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-teal-600/[0.08] text-teal-600 ring-1 ring-teal-600/15">
      <Icon name={name} size={20} strokeWidth={1.4} />
    </span>
  )
}

/* ----------------------------------------------------------------
   Sales contact card — name, role and direct phone/email links.
   ---------------------------------------------------------------- */
function SalesCard({ contact }: { contact: SalesContact }) {
  return (
    <div className="card-shell h-full">
      <div className="card-core h-full p-6">
        <div className="font-mono text-[10px] uppercase tracking-eyebrow text-teal-600">
          {contact.role}
        </div>
        <div className="mt-2 font-serif text-xl font-light tracking-tight text-navy-900">
          {contact.name}
        </div>
        <div className="mt-4 space-y-2.5 text-sm">
          <a
            href={contact.phoneHref}
            className="flex items-center gap-2.5 text-ink-700 transition-colors duration-300 ease-lux hover:text-teal-600"
          >
            <Icon name="phone" size={15} strokeWidth={1.5} className="text-ink-400" />
            <span className="link-underline">{contact.phone}</span>
          </a>
          <a
            href={contact.emailHref}
            className="flex items-center gap-2.5 text-ink-700 transition-colors duration-300 ease-lux hover:text-teal-600"
          >
            <Icon name="mail" size={15} strokeWidth={1.5} className="text-ink-400" />
            <span className="link-underline break-all">{contact.email}</span>
          </a>
        </div>
      </div>
    </div>
  )
}

export function Contact() {
  return (
    <Section id="contact" className="overflow-hidden bg-paper-100 py-24 md:py-32">
      {/* faint editorial grid wash */}
      <div className="pointer-events-none absolute inset-0 bg-grid-ink opacity-[0.5]" aria-hidden />

      <Container className="relative">
        <SectionHeading
          eyebrow="Contact"
          title={
            <>
              Visit, call, or <span className="text-teal-600">write to us</span>.
            </>
          }
          intro="Our Mumbai head office handles export enquiries from buyers worldwide. Reach the right desk directly, or drop in — we are always glad to talk quality."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          {/* ===================== LEFT — contact info ===================== */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-1 gap-6">
              {/* Head office */}
              <Reveal>
                <div className="card-shell">
                  <div className="card-core p-7 sm:p-8">
                    <div className="flex items-start gap-4">
                      <CardBadge name="map-pin" />
                      <div>
                        <h3 className="font-mono text-[10px] uppercase tracking-eyebrow text-ink-500">
                          Head Office
                        </h3>
                        <address className="mt-3 not-italic leading-relaxed text-ink-700">
                          <span className="block font-medium text-navy-900">{site.legalName}</span>
                          <span className="mt-1 block">{site.address.line1}</span>
                          <span className="block">{site.address.line2}</span>
                          <span className="block">{site.address.line3}</span>
                          <span className="mt-2 block text-sm text-ink-500">
                            {site.address.landmark}
                          </span>
                        </address>
                        <div className="mt-6">
                          <MagneticButton
                            href={site.mapDirections}
                            variant="ghost"
                            icon="arrow-up-right"
                            newTab
                          >
                            Get Directions
                          </MagneticButton>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Phone + Email — paired row */}
              <Reveal delay={0.08}>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <a href={site.phoneHref} className="group block">
                    <div className="card-shell h-full transition-transform duration-500 ease-lux group-hover:-translate-y-0.5">
                      <div className="card-core flex h-full flex-col p-7">
                        <CardBadge name="phone" />
                        <h3 className="mt-5 font-mono text-[10px] uppercase tracking-eyebrow text-ink-500">
                          Call Us
                        </h3>
                        <span className="mt-2 font-serif text-lg font-light tracking-tight text-navy-900 transition-colors duration-300 ease-lux group-hover:text-teal-600">
                          {site.phone}
                        </span>
                      </div>
                    </div>
                  </a>

                  <a href={site.emailHref} className="group block">
                    <div className="card-shell h-full transition-transform duration-500 ease-lux group-hover:-translate-y-0.5">
                      <div className="card-core flex h-full flex-col p-7">
                        <CardBadge name="mail" />
                        <h3 className="mt-5 font-mono text-[10px] uppercase tracking-eyebrow text-ink-500">
                          Email Us
                        </h3>
                        <span className="mt-2 break-all font-serif text-lg font-light tracking-tight text-navy-900 transition-colors duration-300 ease-lux group-hover:text-teal-600">
                          {site.email}
                        </span>
                      </div>
                    </div>
                  </a>
                </div>
              </Reveal>

              {/* Sales / leadership contacts */}
              <Reveal delay={0.16}>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {salesContacts.map((contact) => (
                    <SalesCard key={contact.email} contact={contact} />
                  ))}
                </div>
              </Reveal>
            </div>
          </div>

          {/* ===================== RIGHT — map embed ===================== */}
          <div className="lg:col-span-7">
            <Reveal delay={0.12} className="h-full">
              <div className="card-shell h-full">
                <div className="card-core h-full overflow-hidden p-1.5">
                  <iframe
                    src={site.mapEmbed}
                    title="Quality Biz Chem location"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full min-h-[420px] w-full rounded-[calc(2rem-0.75rem)] border-0 grayscale-[0.2] transition-all duration-700 ease-lux hover:grayscale-0 lg:min-h-[560px]"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  )
}
