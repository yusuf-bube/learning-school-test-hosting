import Link from "next/link";
import MaxWidthWrapper from "./components/MaxWidthWrapper";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex justify-center items-center">
      <MaxWidthWrapper
        isPageSize
        column
        ChildrenWrapperClassName="flex flex-col justify-center"
      >
        <div>Main Page</div>
        <Button variant="link" asChild className="mt-5">
          <Link href="/learn">Learn</Link>
        </Button>
      </MaxWidthWrapper>
    </main>
  );
}
