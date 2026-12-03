const steps = [
  {
    title: "Add a Book",
    description:
      "List a book from your personal collection to share with others.",
  },
  {
    title: "Borrow for 14 Days",
    description: "Pick a book and borrow it for up to 14 days, if it's available.",
  },
  {
    title: "Return When Done",
    description:
      "Give the book back on time so another reader can enjoy it.",
  },
];

export default function HowBorrowingWorks() {
  return (
    <section
      aria-labelledby="borrowing-steps-heading"
      className="mx-auto mt-10 w-full max-w-[1440px] border-b border-[#e1ddd5] pb-10 sm:mt-12"
    >
      <div className="mb-6">
        <h2
          id="borrowing-steps-heading"
          className="flex items-center gap-4 text-2xl font-bold tracking-tight text-[#101917] sm:text-3xl"
        >
          <span aria-hidden="true" className="h-9 w-2 rounded-full bg-[#064b3c]" />
          How Borrowing Works
        </h2>
        <p className="mt-2 text-sm text-[#414944] sm:text-base">
          Three simple steps to bring books closer to your community.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {steps.map((step, index) => (
          <article
            key={step.title}
            className="min-h-[150px] rounded-xl border border-[#d9d8d1] bg-white p-5 shadow-sm sm:p-6"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#064b3c]">
              Step {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-3 text-base font-bold tracking-tight text-[#101917] sm:text-lg">
              {step.title}
            </h3>
            <p className="mt-2 text-xs leading-5 text-[#414944] sm:text-sm">
              {step.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
