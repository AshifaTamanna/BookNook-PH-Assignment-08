import {
  BookPlus,
  CalendarDays,
  RotateCcw,
  Sparkles,
} from "lucide-react";

const steps = [
  {
    title: "Add a Book",
    description:
      "List a book from your personal collection to share with others.",
    icon: BookPlus,
    artwork: "books",
  },
  {
    title: "Borrow for 14 Days",
    description: "Pick a book and borrow it for up to 14 days, if it's available.",
    icon: CalendarDays,
    artwork: "calendar",
  },
  {
    title: "Return When Done",
    description:
      "Give the book back on time so another reader can enjoy it.",
    icon: RotateCcw,
    artwork: "return",
  },
] as const;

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
          <span aria-hidden="true" className="h-9 w-2 rounded-full bg-[#168443]" />
          How Borrowing Works
        </h2>
        <p className="mt-2 text-sm text-[#414944] sm:text-base">
          Three simple steps to bring books closer to your community.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {steps.map((step) => {
          const Icon = step.icon;

          return (
            <article
              key={step.title}
              className="relative flex min-h-[180px] items-center overflow-hidden rounded-xl border border-[#e1dfd8] bg-gradient-to-br from-white to-[#f2f7ed] p-5 shadow-sm sm:min-h-[190px] sm:p-6"
            >
              <div className="relative z-10 w-[66%]">
                <span className="flex size-12 items-center justify-center rounded-xl bg-[#e8f3e3] text-[#188344] sm:size-14">
                  <Icon aria-hidden="true" className="size-7" strokeWidth={2.2} />
                </span>
                <h3 className="mt-3 text-base font-bold tracking-tight text-[#101917] sm:text-lg">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-xs leading-5 text-[#414944] sm:text-sm">
                  {step.description}
                </p>
              </div>
              <StepArtwork kind={step.artwork} />
            </article>
          );
        })}
      </div>
    </section>
  );
}

function StepArtwork({ kind }: { kind: (typeof steps)[number]["artwork"] }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 right-0 flex w-[38%] items-center justify-center sm:w-[40%]"
    >
      <span className="absolute inset-3 rounded-full bg-[#e7f2e1]/80 blur-sm" />
      {kind === "calendar" ? (
        <div className="relative z-10 flex h-[112px] w-[90px] rotate-[5deg] flex-col items-center rounded-xl border border-[#e8d8ae] bg-[#fff9e8] shadow-md">
          <span className="absolute -top-2 left-5 h-5 w-2 rounded-full border-[3px] border-[#168443] bg-transparent" />
          <span className="absolute -top-2 right-5 h-5 w-2 rounded-full border-[3px] border-[#168443] bg-transparent" />
          <span className="h-7 w-full rounded-t-xl bg-[#168443]" />
          <span className="mt-2 text-4xl font-bold leading-none text-[#168443]">
            14
          </span>
          <span className="mt-1 text-sm font-bold italic text-[#168443]">
            Days
          </span>
        </div>
      ) : (
        <div className="relative z-10 flex w-[110px] flex-col items-center gap-1.5">
          {kind === "books" && (
            <Sparkles className="absolute -top-8 right-1 size-8 text-[#4caa59]" />
          )}
          {kind === "return" && (
            <RotateCcw className="absolute -top-8 right-1 size-9 rotate-[-35deg] text-[#168443]" />
          )}
          <span className="h-6 w-[84px] -rotate-6 rounded-md border-b-[5px] border-[#226b3a] bg-[#4b9b52] shadow-sm" />
          <span className="h-6 w-[105px] rotate-2 rounded-md border-b-[5px] border-[#c66e2d] bg-[#f4a24e] shadow-sm" />
          <span className="h-6 w-[96px] -rotate-2 rounded-md border-b-[5px] border-[#a84e24] bg-[#dc7b39] shadow-sm" />
          {kind === "return" && (
            <RotateCcw className="absolute -bottom-8 left-1 size-9 rotate-[145deg] text-[#168443]" />
          )}
        </div>
      )}
    </div>
  );
}
