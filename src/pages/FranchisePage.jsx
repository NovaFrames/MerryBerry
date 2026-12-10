import { useState } from "react";
import { Mail, Phone, Send } from "lucide-react";
import { addDoc, collection } from "firebase/firestore";
import { db } from "../utils/firebaseConfig";
import { MODELS } from "../utils/franchiseData";
import HeroSection from "../components/Franchise/HeroSection";
import ModelsComparison from "../components/Franchise/ModelsComparison";
import ROISection from "../components/Franchise/ROISection";
import ProcessTimeline from "../components/Franchise/ProcessTimeline";
import FranchiseVideos from "../components/FranchiseVideos";

const fieldClass = "mt-1 block min-h-11 w-full min-w-0 rounded-xl border border-[#dfceb7] bg-white px-3 py-2 text-base font-normal focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#9a421f]";
const contactClass = "flex min-h-10 items-center gap-2 rounded-sm break-all text-sm font-semibold text-[#73321b] underline underline-offset-3 focus-visible:outline-2 focus-visible:outline-offset-2";

export default function FranchisePage() {
  const [selectedModel, setSelectedModel] = useState("");
  const [status, setStatus] = useState("idle");

  async function submitEnquiry(event) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const enquiry = Object.fromEntries(new FormData(form).entries());
    for (const name of Object.keys(enquiry)) enquiry[name] = enquiry[name].trim();

    setStatus("sending");
    try {
      await addDoc(collection(db, "franchiseEnquiries"), {
        ...enquiry,
        createdAt: new Date(),
      });
      form.reset();
      setSelectedModel("");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function selectModel(model) {
    setSelectedModel(model);
    if (status === "success") setStatus("idle");
  }

  return (
    <main className="min-h-screen bg-[#fff9ef] text-[#2d211b]">
      <HeroSection />
      <ModelsComparison models={MODELS} onEnquire={selectModel} />
      <ROISection models={MODELS} />
      <ProcessTimeline />
      <FranchiseVideos />

      <section id="enquiry" aria-labelledby="franchise-enquiry-heading" className="scroll-mt-28 bg-[#ffedc1] py-9 sm:py-12">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 md:grid-cols-[0.85fr_1.15fr] lg:gap-12 lg:px-8">
          <div>
            <h2 id="franchise-enquiry-heading" className="text-3xl font-extrabold tracking-tight sm:text-4xl">Talk to our franchise team</h2>
            <p className="mt-3 max-w-sm leading-relaxed text-[#634735]">Share where you’d like to open and which format interests you. We’ll follow up using the contact details you provide.</p>
            <div className="mt-3">
              <a href="mailto:franchise@merryberry.co.in" className={contactClass}>
                <Mail size={17} aria-hidden="true" className="shrink-0" /> franchise@merryberry.co.in
              </a>
              <a href="tel:+919787730500" className={contactClass}>
                <Phone size={17} aria-hidden="true" className="shrink-0" /> +91 97877 30500
              </a>
            </div>
          </div>

          <form onSubmit={submitEnquiry} className="min-w-0 rounded-3xl border border-[#eadcc7] bg-white p-5 sm:p-7">
            <fieldset disabled={status === "sending"} className="grid min-w-0 gap-4 sm:grid-cols-2">
              <label className="min-w-0 text-sm font-semibold">
                Full name
                <input name="name" autoComplete="name" required className={fieldClass} />
              </label>
              <label className="min-w-0 text-sm font-semibold">
                City
                <input name="city" autoComplete="address-level2" required className={fieldClass} />
              </label>
              <label className="min-w-0 text-sm font-semibold">
                Email
                <input type="email" name="email" autoComplete="email" required className={fieldClass} />
              </label>
              <label className="min-w-0 text-sm font-semibold">
                Phone
                <input type="tel" name="phone" autoComplete="tel" required className={fieldClass} />
              </label>
              <label className="min-w-0 text-sm font-semibold">
                Preferred format
                <select name="model" value={selectedModel} onChange={(event) => selectModel(event.target.value)} className={fieldClass}>
                  <option value="">Undecided</option>
                  {MODELS.map(({ key, name }) => <option key={key} value={key}>{name}</option>)}
                </select>
              </label>
              <label className="min-w-0 text-sm font-semibold">
                Budget <span className="font-normal text-stone-600">(optional)</span>
                <input name="budget" className={fieldClass} />
              </label>
              <label className="min-w-0 text-sm font-semibold sm:col-span-2">
                Message <span className="font-normal text-stone-600">(optional)</span>
                <textarea name="message" rows={3} className={fieldClass} />
              </label>
              <button type="submit" className="inline-flex min-h-11 w-fit cursor-pointer items-center gap-2 rounded-full bg-[#73321b] px-5 py-2.5 font-semibold text-white hover:bg-[#542515] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#73321b] disabled:cursor-wait disabled:opacity-65">
                {status === "sending" ? "Sending…" : "Send enquiry"} <Send size={16} aria-hidden="true" />
              </button>
            </fieldset>
            {status === "success" && <p role="status" className="mt-4 font-medium text-green-800">Thanks. Your franchise enquiry has been sent.</p>}
            {status === "error" && <p role="alert" className="mt-4 text-red-800">We couldn’t send your enquiry. Try again or email our franchise team.</p>}
          </form>
        </div>
      </section>
    </main>
  );
}
