// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { useEffect, useState } from "react";
// import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
// import {
//   Carousel,
//   CarouselContent,
//   CarouselItem,
//   type CarouselApi,
// } from "@/components/ui/carousel";
// import { requestAddBookFormReset } from "@/lib/add-book-form-events";

// const slides = [
//   {
//     badge: "Neighborhood Book Exchange",
//     title: "Add a book, borrow a book, return a book.",
//     description:
//       "Discover curated fiction, science, and history shared by readers in your community. Pick up your next read for 14 days with zero late fees.",
//     image: "/assets/banner.png",
//     alt: "A reader enjoying a book in a warm community library nook",
//     secondaryAction: { href: "/add-book", label: "Share a Book" },
//   },
//   {
//     badge: "Effortless Returns",
//     title: "Keep track of every book you borrow.",
//     description:
//       "See your active due dates in My Borrows and return titles with one click so the next reader can enjoy them.",
//     image: "/assets/banner2.png",
//     alt: "A laptop displaying a list of borrowed books beside a stack of books",
//   },
//   {
//     badge: "Find Your Nook",
//     title: "Make room for your next great read.",
//     description:
//       "Settle into a cozy corner, discover a new favorite, and share the joy of reading with your community.",
//     image: "/assets/banner3.png",
//     alt: "An open book, coffee, and a stack of books in a sunny reading nook",
//   },
// ] as const;

// export default function Banner() {
//   const [api, setApi] = useState<CarouselApi>();
//   const [activeSlide, setActiveSlide] = useState(0);

//   useEffect(() => {
//     if (!api) return;

//     const updateActiveSlide = () => setActiveSlide(api.selectedScrollSnap());
//     api.on("select", updateActiveSlide);

//     return () => {
//       api.off("select", updateActiveSlide);
//     };
//   }, [api]);

//   return (
//     <section
//       aria-label="Featured books and community highlights"
//       className="mx-auto w-full max-w-[1440px] overflow-hidden rounded-xl border border-[#d9d8d1] bg-white"
//     >
//       <Carousel setApi={setApi} opts={{ loop: true }}>
//         <CarouselContent className="ml-0">
//           {slides.map((slide, index) => (
//             <CarouselItem
//               key={slide.title}
//               className="basis-full pl-0"
//               aria-label={`${index + 1} of ${slides.length}: ${slide.title}`}
//             >
//               <div className="relative flex min-h-[330px] items-center px-6 py-9 sm:px-10 md:min-h-[390px] md:px-12">
//                 <Image
//                   src={slide.image}
//                   alt={slide.alt}
//                   fill
//                   priority={index === 0}
//                   sizes="100vw"
//                   className="object-cover"
//                 />
//                 <div className="absolute inset-0 bg-gradient-to-r from-[#faf8f3] via-[#faf8f3]/95 to-transparent dark:from-[#111a16] dark:via-[#111a16]/95 md:via-[#faf8f3]/90 md:dark:via-[#111a16]/90" />
//                 <div className="relative z-10 max-w-[560px]">
//                   <SlideCopy slide={slide} headingLevel={index === 0 ? "h1" : "h2"} />
//                 </div>
//               </div>
//             </CarouselItem>
//           ))}
//         </CarouselContent>

//         <div className="flex h-11 items-center justify-between border-t border-[#d9d8d1] bg-[#f7f5f0] px-5">
//           <div className="flex items-center gap-1.5" aria-label="Choose slide">
//             {slides.map((slide, index) => (
//               <button
//                 key={slide.title}
//                 type="button"
//                 aria-label={`Go to slide ${index + 1}: ${slide.title}`}
//                 aria-current={activeSlide === index ? "true" : undefined}
//                 onClick={() => api?.scrollTo(index)}
//                 className={`h-1.5 rounded-full transition-all ${
//                   activeSlide === index
//                     ? "w-5 bg-[#064b3c]"
//                     : "w-1.5 bg-[#c4cdc7] hover:bg-[#879c92]"
//                 }`}
//               />
//             ))}
//           </div>
//           <div className="flex items-center gap-1.5">
//             <button
//               type="button"
//               aria-label="Previous slide"
//               onClick={() => api?.scrollPrev()}
//               className="flex size-[22px] items-center justify-center rounded-md border border-[#d6d8d2] bg-white text-[#24332d] transition-colors hover:bg-[#eeece6]"
//             >
//               <ChevronLeft className="size-3.5" />
//             </button>
//             <button
//               type="button"
//               aria-label="Next slide"
//               onClick={() => api?.scrollNext()}
//               className="flex size-[22px] items-center justify-center rounded-md border border-[#d6d8d2] bg-white text-[#24332d] transition-colors hover:bg-[#eeece6]"
//             >
//               <ChevronRight className="size-3.5" />
//             </button>
//           </div>
//         </div>
//       </Carousel>
//     </section>
//   );
// }

// function SlideCopy({
//   slide,
//   headingLevel,
// }: {
//   slide: (typeof slides)[number];
//   headingLevel: "h1" | "h2";
// }) {
//   const Heading = headingLevel;

//   return (
//     <>
//       <span className="mb-4 w-fit rounded-full bg-[#ffe0d6] px-2.5 py-1 text-[9px] font-medium text-[#5b2b1f]">
//         {slide.badge}
//       </span>
//       <Heading className="max-w-[510px] text-[28px] leading-[1.13] font-bold tracking-[-0.045em] text-[#101917] sm:text-[32px] md:text-[40px]">
//         {slide.title}
//       </Heading>
//       <p className="mt-3 max-w-[440px] text-[12px] leading-[1.55] text-[#59615d] sm:text-sm">
//         {slide.description}
//       </p>
//       <div className="mt-4 flex flex-wrap items-center gap-2">
//         <Link
//           href="/books"
//           className="inline-flex h-8 items-center gap-2 rounded-md bg-[#064b3c] px-3.5 text-[10px] font-semibold text-white transition-colors hover:bg-[#043b30]"
//         >
//           Browse Books
//           <ArrowRight className="size-3" />
//         </Link>
//         {"secondaryAction" in slide && (
//           <Link
//             href={slide.secondaryAction.href}
//             onClick={() => {
//               if (slide.secondaryAction.href === "/add-book") {
//                 requestAddBookFormReset();
//               }
//             }}
//             className="inline-flex h-8 items-center rounded-md border border-[#d5d9d4] bg-white px-3.5 text-[10px] font-medium text-[#29302d] transition-colors hover:bg-[#f6f7f4]"
//           >
//             {slide.secondaryAction.label}
//           </Link>
//         )}
//       </div>
//     </>
//   );
// }
