import { BookOpen, BookPlus, CalendarCheck } from "lucide-react";

const steps = [
  {
    title: "Add a Book",
    description:
      "List a book from your own shelf with its title, author, category, and number of available copies.",
    icon: BookPlus,
    iconClassName: "text-[#08745d]",
  },
  {
    title: "Borrow for 14 Days",
    description:
      "Click Borrow This Book on any available title to reserve a copy under your member account.",
    icon: BookOpen,
    iconClassName: "text-[#b44b30]",
  },
  {
    title: "Return When Done",
    description:
      "Track your due dates in My Borrows and mark a book returned so the copy count updates right away.",
    icon: CalendarCheck,
    iconClassName: "text-[#08745d]",
  },
];

export default function HowBorrowingWorks() {
  return (
    <section
      aria-labelledby="borrowing-steps-heading"
      className="mx-auto mt-8 w-full max-w-[1440px] pb-8"
    >
      <div className="mb-4">
        <h2
          id="borrowing-steps-heading"
          className="text-xl font-bold tracking-tight text-[#101917] sm:text-2xl"
        >
          How Borrowing Works
        </h2>
        <p className="mt-0.5 text-xs text-[#59615d]">
          Three simple steps to keep books circulating in our community.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        {steps.map((step) => {
          const Icon = step.icon;

          return (
            <article
              key={step.title}
              className="min-h-[132px] rounded-md border border-[#d9d8d1] bg-white p-5"
            >
              <Icon
                aria-hidden="true"
                className={`mb-3 size-4 ${step.iconClassName}`}
                strokeWidth={2}
              />
              <h3 className="text-sm font-semibold text-[#101917]">
                {step.title}
              </h3>
              <p className="mt-2 text-[11px] leading-5 text-[#59615d]">
                {step.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
