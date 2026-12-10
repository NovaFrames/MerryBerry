import { useEffect, useRef, useState } from "react";
import { CheckCircle2, X } from "lucide-react";

const applicationUrl = import.meta.env.VITE_CAREER_APPLICATION_URL ||
  (import.meta.env.DEV ? "http://localhost:5000/api/apply" : "/api/apply");
const maxResumeSize = 2 * 1024 * 1024;
const fieldClass = "mt-1 block min-h-11 w-full min-w-0 rounded-xl border border-[#dfceb7] bg-white px-3 py-2 text-base font-normal focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#9a421f]";
const actionClass = "inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full bg-[#73321b] px-5 py-2 font-semibold text-white transition-colors hover:bg-[#542515] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#73321b] disabled:cursor-wait disabled:opacity-65";

export default function CareerFormModal({ onClose, jobTitle }) {
  const dialog = useRef(null);
  const closeButton = useRef(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [fileError, setFileError] = useState("");

  useEffect(() => {
    const element = dialog.current;
    if (!element.open) element.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    if (submitted) closeButton.current.focus();
  }, [submitted]);

  function handleResumeChange(event) {
    const input = event.currentTarget;
    const resume = input.files[0];

    if (resume && (!/\.(pdf|docx?)$/i.test(resume.name) || resume.size > maxResumeSize)) {
      input.value = "";
      setFileError("Choose a PDF, DOC or DOCX file up to 2 MB.");
    } else {
      setFileError("");
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting || submitted) return;
    setError("");

    const data = new FormData(event.currentTarget);
    for (const field of ["name", "email", "phone", "message"]) {
      data.set(field, data.get(field).trim());
    }

    if (!data.get("name") || !data.get("message")) {
      setError("Enter your full name and a short note about your experience.");
      return;
    }

    const phone = data.get("phone").replace(/[\s().-]/g, "");
    if (!/^\+?\d{7,15}$/.test(phone)) {
      setError("Enter a valid phone number, including the country code if needed.");
      return;
    }

    data.set("jobTitle", jobTitle);
    setIsSubmitting(true);
    try {
      const response = await fetch(applicationUrl, { method: "POST", body: data });
      const result = await response.json().catch(() => null);
      if (response.ok && result?.success === true) {
        setSubmitted(true);
      } else {
        setError("Your application couldn’t be sent. Please try again.");
      }
    } catch {
      setError("We couldn’t reach the application service. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="career-application-title"
      onClose={onClose}
      onCancel={(event) => {
        if (isSubmitting) event.preventDefault();
      }}
      onClick={(event) => {
        if (!isSubmitting && event.target === event.currentTarget) dialog.current.close();
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-3xl bg-[#fff9ef] p-0 text-[#2d211b] shadow-xl backdrop:bg-[#2d211b]/65"
    >
      <div className="relative">
        <div className="border-b border-[#eadcc7] bg-[#ffedc1] px-5 py-5 pr-16 sm:px-7 sm:pr-16">
          <h2 id="career-application-title" className="text-2xl font-bold sm:text-3xl">
            {submitted ? "Application sent" : "Apply for this role"}
          </h2>
          <p className="mt-1 text-sm font-medium text-[#75452c]">{jobTitle}</p>
          <button
            type="button"
            aria-label="Close application"
            disabled={isSubmitting}
            onClick={() => dialog.current.close()}
            className="absolute right-4 top-4 grid size-10 cursor-pointer place-items-center rounded-full bg-white hover:bg-amber-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#73321b] disabled:cursor-wait disabled:opacity-65"
          >
            <X size={21} aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="p-5 sm:p-7">
            <p role="status" className="flex items-start gap-2 text-stone-700">
              <CheckCircle2 aria-hidden="true" className="shrink-0 text-green-700" size={22} />
              Thank you for applying to Merry Berry.
            </p>
            <button ref={closeButton} type="button" onClick={() => dialog.current.close()} className={`mt-5 ${actionClass}`}>
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-5 sm:px-7 sm:py-6">
            <label className="block text-sm font-semibold">
              Full name
              <input name="name" autoComplete="name" required className={fieldClass} />
            </label>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block min-w-0 text-sm font-semibold">
                Email
                <input name="email" type="email" autoComplete="email" required className={fieldClass} />
              </label>
              <label className="block min-w-0 text-sm font-semibold">
                Phone
                <input name="phone" type="tel" autoComplete="tel" required className={fieldClass} />
              </label>
            </div>
            <label className="block text-sm font-semibold">
              A short note about your experience
              <textarea name="message" rows={3} required className={fieldClass} />
            </label>
            <div>
              <label htmlFor="career-resume" className="text-sm font-semibold">Resume or CV</label>
              <input
                id="career-resume"
                name="resume"
                type="file"
                accept=".pdf,.doc,.docx"
                aria-describedby="career-resume-hint"
                aria-invalid={Boolean(fileError)}
                required
                onChange={handleResumeChange}
                className={`${fieldClass} file:mr-2 file:cursor-pointer file:rounded-lg file:border-0 file:bg-amber-100 file:px-2 file:py-1 file:font-semibold file:text-[#542515] sm:text-sm`}
              />
              <p id="career-resume-hint" className="mt-1 text-xs text-stone-600">PDF, DOC or DOCX, up to 2 MB.</p>
              {fileError && <p role="alert" className="mt-2 text-sm text-red-800">{fileError}</p>}
            </div>
            {error && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-800">{error}</p>}
            <button type="submit" disabled={isSubmitting} className={`w-full sm:w-auto ${actionClass}`}>
              {isSubmitting ? "Sending application…" : "Send application"}
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}
