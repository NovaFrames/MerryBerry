import { createElement, useState } from "react";
import { ArrowUpRight, Clock, Mail, MapPin, Phone, Send } from "lucide-react";

const enquiryUrl = import.meta.env.VITE_ENQUIRY_URL ||
  (import.meta.env.DEV ? "http://localhost:5000/api/enquiry" : "/api/enquiry");
const address = "Raj Towers, Brindavan Rd, near HDFC Bank, Fairlands, Salem, Tamil Nadu 636016";
const details = [
  { icon: Mail, title: "Email", value: "franchise@merryberry.co.in", href: "mailto:franchise@merryberry.co.in" },
  { icon: Phone, title: "Phone", value: "+91 97877 30500", href: "tel:+919787730500" },
  { icon: Clock, title: "Business hours", value: "Mon–Fri: 9 AM–6 PM\nSat: 10 AM–4 PM" },
];
const fieldClass = "mt-1 block min-h-11 w-full min-w-0 rounded-xl border border-[#dfceb7] bg-white px-3 py-2 text-base font-normal focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#9a421f]";

export default function Enquiry() {
  const [status, setStatus] = useState("idle");

  async function submitEnquiry(event) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");

    try {
      const response = await fetch(enquiryUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (!response.ok || !result.success) {
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <main className="bg-[#fff9ef] text-[#2d211b]">
      <header className="bg-[#ffedc1] py-8 sm:py-11 lg:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-[clamp(2.5rem,6vw,4.75rem)] font-extrabold leading-tight tracking-tight">Get in touch</h1>
          <p className="mt-2 max-w-xl leading-relaxed text-[#634735] sm:text-lg">Send us a message about franchises, jobs or a general enquiry.</p>
        </div>
      </header>

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-7 sm:px-6 sm:py-10 md:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-10 lg:px-8">
        <section aria-labelledby="enquiry-form-heading" className="min-w-0 rounded-3xl border border-[#eadcc7] bg-white p-4 sm:p-6">
          <h2 id="enquiry-form-heading" className="mb-4 text-2xl font-bold tracking-tight sm:text-3xl">Send a message</h2>
          <form onSubmit={submitEnquiry}>
            <fieldset disabled={status === "sending"} className="grid min-w-0 gap-4 sm:grid-cols-2">
              <label className="min-w-0 text-sm font-semibold">
                Full name
                <input name="name" autoComplete="name" required className={fieldClass} />
              </label>
              <label className="min-w-0 text-sm font-semibold">
                Email
                <input name="email" type="email" autoComplete="email" required className={fieldClass} />
              </label>
              <label className="min-w-0 text-sm font-semibold">
                Phone
                <input name="phone" type="tel" autoComplete="tel" required className={fieldClass} />
              </label>
              <label className="min-w-0 text-sm font-semibold">
                Enquiry type
                <select name="service" required defaultValue="" className={fieldClass}>
                  <option value="">Select a topic</option>
                  <option value="Franchise">Franchise</option>
                  <option value="Job">Job</option>
                  <option value="Others">Other</option>
                </select>
              </label>
              <label className="min-w-0 text-sm font-semibold sm:col-span-2">
                Message
                <textarea name="message" rows={4} required className={fieldClass} />
              </label>
              <button type="submit" className="inline-flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#73321b] px-5 py-2 font-semibold text-white hover:bg-[#542515] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#73321b] disabled:cursor-wait disabled:opacity-65 sm:w-fit">
                <Send size={17} aria-hidden="true" /> {status === "sending" ? "Sending…" : "Send message"}
              </button>
            </fieldset>
            {status === "success" && <p role="status" className="mt-4 text-sm font-semibold text-green-800">Thanks. Your message has been sent.</p>}
            {status === "error" && <p role="alert" className="mt-4 text-sm font-semibold text-red-800">We couldn’t send your message. Please try again or contact us by phone or email.</p>}
          </form>
        </section>

        <section aria-labelledby="enquiry-contact-heading" className="min-w-0">
          <h2 id="enquiry-contact-heading" className="mb-3 text-2xl font-bold tracking-tight">Contact details</h2>
          <dl className="grid grid-cols-1 gap-2.5 min-[375px]:grid-cols-2 md:grid-cols-1">
            {details.map(({ icon, title, value, href }) => (
              <div key={title} className={`min-w-0 rounded-2xl border border-[#eadcc7] bg-white p-3.5 sm:p-4 ${title === "Email" ? "min-[375px]:col-span-2 md:col-span-1" : ""}`}>
                <dt className="flex items-center gap-2 text-sm font-bold">{createElement(icon, { size: 17, "aria-hidden": true, className: "shrink-0 text-[#954421]" })} {title}</dt>
                <dd className="mt-1 whitespace-pre-line text-sm text-[#634735] [overflow-wrap:anywhere]">
                  {href ? <a href={href} className="inline-flex min-h-11 items-center rounded-sm font-semibold text-[#73321b] underline underline-offset-3 focus-visible:outline-2 focus-visible:outline-offset-2">{value}</a> : value}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section id="visit" aria-labelledby="enquiry-visit-heading" className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-8 sm:px-6 sm:pb-12 lg:scroll-mt-28 lg:px-8">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-2">
          <div className="min-w-0">
            <h2 id="enquiry-visit-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">Visit Merry Berry</h2>
            <p className="mt-1 flex items-start gap-1.5 text-sm leading-relaxed text-[#634735]"><MapPin size={17} aria-hidden="true" className="mt-0.5 shrink-0" /> {address}</p>
          </div>
          <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Merry Berry " + address)}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 rounded-sm text-sm font-semibold text-[#73321b] underline underline-offset-3 focus-visible:outline-2 focus-visible:outline-offset-2">
            Get directions <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <iframe
          title="Map of Merry Berry in Salem"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3713.9276771376644!2d78.1453082!3d11.676302!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3babf1bfe3701fed%3A0xd93817a4d6fa69a!2sMerry%20Berry!5e1!3m2!1sen!2sin!4v1754483765217!5m2!1sen!2sin"
          className="h-64 w-full rounded-2xl border border-[#eadcc7] sm:h-80"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </main>
  );
}
