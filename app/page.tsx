import Banner from "@/components/banner";
import HowBorrowingWorks from "@/components/how-borrowing-works";
import NewArrivals from "@/components/new-arrivals";
import TopCategories from "@/components/top-categories";

export default function Home() {
  return (
    <>
      <Banner />
      <NewArrivals />
      <HowBorrowingWorks />
      <TopCategories />
    </>
  );
}
