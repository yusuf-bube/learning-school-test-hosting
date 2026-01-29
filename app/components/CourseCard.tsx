import Link from "next/link";
import React from "react";

const CourseCard = ({ title, path }: { title: string; path: string }) => {
  return (
    <Link href={path} className="hover:bg-muted p-5 flex flex-col">
      <p className="text-foreground text-sm md:text-base font-semibold">
        {title}
      </p>
      <p className="text-left text-sm leading-relaxed wrap-break-word">
        Learn {title} <em></em> from zero to hero fully guided on this platform.
      </p>
    </Link>
  );
};

export default CourseCard;
