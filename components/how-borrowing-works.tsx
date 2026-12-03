import { BookOpen, BookPlus, Clock, RotateCcw } from "lucide-react";

const steps = [
  {
    title: "Add a Book",
    description:
      "List a book from your personal collection to share with others.",
    icon: BookPlus,
  },
  {
    title: "Borrow for 14 Days",
    description: "Pick a book and borrow it for up to 14 days, if it's available.",
    icon: Clock,
  },
  {
    title: "Return When Done",
    description:
      "Give the book back on time so another reader can enjoy it.",
    icon: RotateCcw,
  },
];

export default function HowBorrowingWorks() {
  return (
    <section
      aria-labelledby="borrowing-steps-heading"
      className="mx-auto mt-10 w-full max-w-[1440px] border-b border-[#e1ddd5] pb-10 sm:mt-12"
    >
      <div className="mb-6 flex items-start gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#e8f3e3] text-[#064b3c]">
          <BookOpen aria-hidden="true" className="size-6" />
        </span>
        <div>
          <h2
            id="borrowing-steps-heading"
            className="text-2xl font-bold tracking-tight text-[#101917] sm:text-3xl"
          >
            How Borrowing Works
          </h2>
          <p className="mt-2 text-sm leading-6 text-[#414944] sm:text-base">
            Follow three simple steps to share books with your community.
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {steps.map(({ title, description, icon: Icon }, index) => (
          <article
            key={title}
            className="min-h-[190px] rounded-2xl border border-[#d9d8d1] bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6"
          >
            <div className="flex items-center justify-between">
              <span className="flex size-11 items-center justify-center rounded-full bg-[#e8f3e3] text-[#064b3c]">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <span className="rounded-full bg-[#f5f4f0] px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#064b3c]">
                Step {String(index + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-5 text-lg font-bold tracking-tight text-[#101917]">
              {title}
            </h3>
            <p className="mt-2 text-sm leading-6 text-[#414944]">
              {description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
