const steps = [
  { title: "Send an enquiry", description: "Tell us your city, preferred format and investment budget." },
  { title: "Discuss your plans", description: "Talk through your goals, site requirements and the franchise agreement." },
  { title: "Set up your outlet", description: "Get guidance on location approval, store layout and equipment." },
  { title: "Train and open", description: "Prepare your team with training and get marketing support for launch." },
];

export default function ProcessTimeline() {
  return (
    <section aria-labelledby="process-heading" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-13 lg:px-8">
      <h2 id="process-heading" className="text-3xl font-extrabold tracking-tight sm:text-4xl">From enquiry to opening</h2>
      <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li key={step.title} className="flex items-start gap-3 rounded-2xl border border-[#eadcc7] bg-white p-4">
            <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-[#ffedc1] text-sm font-bold text-[#73321b]">{index + 1}</span>
            <div>
              <h3 className="font-bold">{step.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-[#634735]">{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
