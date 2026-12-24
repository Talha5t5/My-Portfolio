"use client";

import { useEffect, useRef, useState } from "react";
import { Mail, Github, Linkedin, Phone, Send, ArrowUpRight, Copy, Check } from "lucide-react";
import { toast } from "sonner";
import { profile } from "../data/site";

const heading = "Have an app or a role in mind? Write to me.";

const channels = [
  { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { icon: Linkedin, label: "LinkedIn", value: "Rana Talha", href: profile.linkedin, external: true },
  { icon: Phone, label: "Phone", value: profile.phone, href: `tel:${profile.phone}` },
  { icon: Github, label: "GitHub", value: "github.com/Talha5t5", href: profile.github, external: true },
];

function Field({ id, label, type = "text", value, onChange, autoComplete, textarea }) {
  const Tag = textarea ? "textarea" : "input";
  return (
    <div className="relative">
      <Tag
        id={id}
        name={id}
        type={textarea ? undefined : type}
        rows={textarea ? 5 : undefined}
        value={value}
        onChange={onChange}
        required
        autoComplete={autoComplete}
        placeholder=" "
        className={`peer w-full rounded-2xl border border-line bg-paper/60 px-4 pb-2.5 pt-6 text-base text-ink transition-colors focus:border-cobalt focus:bg-white focus:outline-none ${textarea ? "resize-none" : ""}`}
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-4 top-4 origin-left text-base text-soft transition-all duration-200 peer-focus:top-2 peer-focus:text-xs peer-focus:font-semibold peer-focus:text-cobalt peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:font-semibold"
      >
        {label}
      </label>
    </div>
  );
}

export default function Contact() {
  const section = useRef(null);
  const [inView, setInView] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const [copied, setCopied] = useState(false);

  // Start the entrance once, when the section scrolls into view.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Soft light that follows the pointer across the section.
  const onPointerMove = (e) => {
    const el = section.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.error || "Unknown error");
      setFormData({ name: "", email: "", message: "" });
      setStatus("sent");
    } catch (err) {
      console.error("Contact form error:", err);
      toast.error("Message not sent", {
        description: `${err.message}. You can email me directly at ${profile.email}.`,
      });
      setStatus("idle");
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Email not copied", { description: `Copy it by hand: ${profile.email}` });
    }
  };

  let wordIndex = 0;

  return (
    <section
      id="contact"
      ref={section}
      onPointerMove={onPointerMove}
      className={`contact-stage relative isolate overflow-hidden bg-[#0b1136] text-white ${inView ? "in-view" : ""}`}
    >
      {/* moving colour, pointer light and grid sit behind the content */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="aurora aurora-a" />
        <div className="aurora aurora-b" />
        <div className="aurora aurora-c" />
        <div className="contact-grid absolute inset-0" />
        <div className="contact-spot absolute inset-0" />
      </div>

      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_minmax(0,460px)] lg:items-center lg:gap-16 lg:py-28">
        <div>
          <h2 className="text-4xl font-extrabold leading-[1.05] sm:text-5xl lg:text-6xl" aria-label={heading}>
            {heading.split(" ").map((word) => {
              const i = wordIndex++;
              return (
                <span key={i} aria-hidden="true" className="inline-block overflow-hidden pb-1 align-bottom">
                  <span className="word-rise inline-block" style={{ "--d": `${i * 55}ms` }}>
                    {word}&nbsp;
                  </span>
                </span>
              );
            })}
          </h2>
          <p className="reveal mt-5 max-w-md text-lg leading-relaxed text-white/75" style={{ "--d": "500ms" }}>
            Tell me what you are building and I will reply by email.
          </p>

          <ul className="mt-9 grid gap-3 sm:grid-cols-2">
            {channels.map((c, i) => (
              <li key={c.label} className={`reveal ${c.label === "Email" || c.label === "GitHub" ? "sm:col-span-2" : ""}`} style={{ "--d": `${600 + i * 90}ms` }}>
                <div className="group relative flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.07] p-3 backdrop-blur-md transition-colors hover:border-white/40 hover:bg-white/[0.13]">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-cobalt transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                    <c.icon size={20} aria-hidden="true" />
                  </span>
                  <a
                    href={c.href}
                    target={c.external ? "_blank" : undefined}
                    rel={c.external ? "noopener noreferrer" : undefined}
                    className="min-w-0 flex-1 after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:outline-white"
                  >
                    <span className="block text-xs font-medium text-white/60">{c.label}</span>
                    <span className="block truncate text-[15px] font-semibold">{c.value}</span>
                  </a>
                  {c.label === "Email" ? (
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label={copied ? "Email copied" : "Copy email address"}
                      className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white/70 transition-colors hover:bg-white/15 hover:text-white focus-visible:outline-white"
                    >
                      {copied ? <Check size={16} /> : <Copy size={16} />}
                    </button>
                  ) : (
                    <ArrowUpRight size={18} aria-hidden="true" className="mr-2 shrink-0 text-white/50 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal card-glow relative" style={{ "--d": "350ms" }}>
          <div className="relative rounded-[1.75rem] bg-white p-6 text-ink shadow-[0_40px_80px_-30px_rgb(0_0_0/0.6)] sm:p-8">
            {status === "sent" ? (
              <div className="flex min-h-[436px] flex-col items-center justify-center text-center" role="status">
                <svg viewBox="0 0 80 80" className="h-20 w-20" aria-hidden="true">
                  <circle cx="40" cy="40" r="36" fill="none" stroke="#12996b" strokeWidth="5" className="check-ring" />
                  <path d="M25 41.5 36 52l20-23" fill="none" stroke="#12996b" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" className="check-mark" />
                </svg>
                <h3 className="mt-6 text-2xl font-bold">Message sent</h3>
                <p className="mt-2 max-w-xs text-soft">Thanks. I&apos;ll reply to the email address you gave.</p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-7 rounded-full border border-ink/20 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-ink"
                >
                  Write another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-2xl font-bold">Send a message</h3>
                <Field id="name" label="Your name" value={formData.name} onChange={handleChange} autoComplete="name" />
                <Field id="email" label="Your email" type="email" value={formData.email} onChange={handleChange} autoComplete="email" />
                <Field id="message" label="What are you building?" value={formData.message} onChange={handleChange} textarea />
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="send-btn group relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-full bg-cobalt px-6 py-4 text-base font-bold text-white transition-colors hover:bg-cobalt-deep disabled:cursor-wait"
                >
                  <span className="send-shine" aria-hidden="true" />
                  <span className="relative">{status === "sending" ? "Sending message…" : "Send message"}</span>
                  <Send
                    size={18}
                    aria-hidden="true"
                    className={`relative transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1 ${status === "sending" ? "plane-fly" : ""}`}
                  />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
