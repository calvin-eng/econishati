import { createFileRoute } from "@/lib/pages";
import { useState, type FormEvent } from "react";
import emailjs from "@emailjs/browser";
import { Mail, MapPin, Phone, MessageCircle, Send, Loader2, CheckCircle2, Instagram } from "lucide-react";
import { PageHero } from "@/components/site/PageHero";
import { SITE, EMAILJS, emailConfigured } from "@/lib/site-config";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Us — Eco-Nishati International Tanzania Ltd" },
      {
        name: "description",
        content:
          "Get in touch with Eco-Nishati for renewable energy and electrical solutions. Phone, email, WhatsApp and on-site consultation available.",
      },
      { property: "og:title", content: "Contact Eco-Nishati Tanzania" },
      {
        property: "og:description",
        content:
          "Talk to our engineers about solar, wind, biomass or electrical solutions for your project.",
      },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

interface FormState {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

const INITIAL: FormState = { name: "", email: "", phone: "", subject: "", message: "" };

function ContactPage() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error" | "draft">("idle");
  const [error, setError] = useState<string | null>(null);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    // Basic validation
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please complete name, email and message.");
      return;
    }
    if (form.name.length > 100 || form.subject.length > 200 || form.message.length > 2000) {
      setError("One of the fields exceeds its length limit.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!emailConfigured) {
      const body = [form.message, "", "Name: " + form.name, "Email: " + form.email, "Phone: " + form.phone].join("\n");
      window.location.href = "mailto:" + SITE.email + "?subject=" + encodeURIComponent(form.subject || "Energy enquiry") + "&body=" + encodeURIComponent(body);
      setStatus("draft");
      return;
    }
    setStatus("sending");
    try {
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        {
          from_name: form.name,
          reply_to: form.email,
          phone: form.phone,
          subject: form.subject,
          message: form.message,
        },
        { publicKey: EMAILJS.publicKey },
      );
      setStatus("success");
      setForm(INITIAL);
    } catch (err) {
      console.error(err);
      setStatus("error");
      setError(
        "We couldn't send your message right now. Please try again, or reach us via phone or WhatsApp.",
      );
    }
  }

  const whatsappHref = `https://wa.me/${encodeURIComponent(SITE.whatsappNumber)}`;

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's power your next project"
        description="Tell us about your site, energy needs or project goals — our engineers will respond with a tailored proposal."
      />

      <section className="section-y">
        <div className="container-x grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          {/* Form */}
          <div className="rounded-3xl bg-white p-6 ring-1 ring-border md:p-10">
            <h2 className="text-2xl font-bold tracking-tight text-navy md:text-3xl">Send us a message</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              We typically respond within one business day.
            </p>

            <form id="contact-form" onSubmit={onSubmit} className="mt-8 grid gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Full name"
                  value={form.name}
                  onChange={(v) => update("name", v)}
                  required
                  maxLength={100}
                  autoComplete="name"
                />
                <Field
                  label="Email"
                  type="email"
                  value={form.email}
                  onChange={(v) => update("email", v)}
                  required
                  maxLength={255}
                  autoComplete="email"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field
                  label="Phone"
                  type="tel"
                  value={form.phone}
                  onChange={(v) => update("phone", v)}
                  maxLength={30}
                  autoComplete="tel"
                />
                <Field
                  label="Subject"
                  value={form.subject}
                  onChange={(v) => update("subject", v)}
                  maxLength={200}
                />
              </div>
              <div>
                <label className="text-sm font-medium text-navy">Message</label>
                <textarea
                  value={form.message}
                  onChange={(e) => update("message", e.target.value)}
                  required
                  rows={6}
                  maxLength={2000}
                  className="mt-1.5 w-full rounded-xl bg-surface px-4 py-3 text-sm ring-1 ring-border placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Tell us about your project, site location and energy needs…"
                />
              </div>

              {error ? (
                <p className="rounded-lg bg-destructive/10 px-4 py-2.5 text-sm text-destructive">{error}</p>
              ) : null}
              {status === "draft" && <p role="status" className="text-sm text-primary">Your email draft is ready in your email application. Please send it there.</p>}
              {status === "success" ? (
                <p className="flex items-center gap-2 rounded-lg bg-primary/10 px-4 py-2.5 text-sm text-primary">
                  <CheckCircle2 className="h-4 w-4" /> Thank you — your message has been sent.
                </p>
              ) : null}

              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-soft transition-all hover:translate-y-[-1px] hover:shadow-elevated disabled:opacity-70"
              >
                {status === "sending" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Sending…
                  </>
                ) : (
                  <>
                    {emailConfigured ? "Send Message" : "Open Email Draft"} <Send className="h-4 w-4" />
                  </>
                )}
              </button>
              {!emailConfigured && <p className="text-xs text-muted-foreground">Opens your email application with the enquiry filled in.</p>}
            </form>
          </div>

          {/* Contact info */}
          <div className="flex flex-col gap-5">
            <InfoCard icon={Phone} label="Phone" value={SITE.phone} href={`tel:${SITE.phoneTel}`} />
            <InfoCard icon={Mail} label="Email" value={SITE.email} href={`mailto:${SITE.email}`} />
            <InfoCard icon={MapPin} label="Office" value={SITE.address} />
            <InfoCard
              icon={MessageCircle}
              label="WhatsApp"
              value="Chat with our team"
              href={whatsappHref}
              external
              accent
            />
            <InfoCard
              icon={Instagram}
              label="Instagram"
              value={SITE.instagramHandle}
              href={SITE.instagram}
              external
            />

            <div className="overflow-hidden rounded-3xl bg-surface ring-1 ring-border">
              <iframe
                title="Office location — Mwenge Tower, Dar es Salaam"
                src={SITE.mapsEmbedSrc}
                width="100%"
                height="300"
                referrerPolicy="no-referrer-when-downgrade"
                className="block w-full"
              />
              <a className="map-link" href={`https://www.google.com/maps/search/?api=1&query=${SITE.mapCoordinates}`} target="_blank" rel="noopener noreferrer">
                Open Mwenge Tower in Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
  maxLength,
  autoComplete,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  maxLength?: number;
  autoComplete?: string;
}) {
  return (
    <div>
      <label className="text-sm font-medium text-navy">
        {label} {required ? <span className="text-primary">*</span> : null}
      </label>
      <input
        type={type}
        required={required}
        maxLength={maxLength}
        autoComplete={autoComplete}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 h-12 w-full rounded-xl bg-surface px-4 text-sm ring-1 ring-border placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
      />
    </div>
  );
}

function InfoCard({
  icon: Icon,
  label,
  value,
  href,
  external,
  accent,
}: {
  icon: typeof Phone;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
  accent?: boolean;
}) {
  const className = `group flex items-start gap-4 rounded-2xl p-5 ring-1 transition-colors ${
    accent
      ? "bg-primary text-primary-foreground ring-primary hover:bg-primary/95"
      : "bg-white ring-border hover:bg-surface"
  }`;
  const inner = (
    <>
      <div
        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
          accent ? "bg-white/15 text-white" : "bg-primary/10 text-primary"
        }`}
      >
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <div className={`text-xs font-semibold uppercase tracking-[0.18em] ${accent ? "text-white/80" : "text-muted-foreground"}`}>
          {label}
        </div>
        <div className={`mt-1 break-words font-semibold ${accent ? "text-white" : "text-navy"}`}>
          {value}
        </div>
      </div>
    </>
  );
  return href ? (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={className}
    >
      {inner}
    </a>
  ) : (
    <div className={className}>{inner}</div>
  );
}
