import React, { ReactNode } from "react";

interface Props {
  children: ReactNode;
  className?: string;
  jCenter?: boolean;
  aCenter?: boolean;
  column?: boolean;
  removeDefaultPadding?: boolean;
  isPageSize?: boolean;
  ChildrenWrapperClassName?: string;
}

const MaxWidthWrapper = ({
  children,
  className = "",
  jCenter = true,
  aCenter = true,
  column = false,
  removeDefaultPadding = false,
  isPageSize = false,
  ChildrenWrapperClassName = "",
}: Props) => {
  return (
    <div
      className={`flex ${!removeDefaultPadding && "p-5"} w-full ${className} ${
        jCenter && "justify-center"
      } ${aCenter && "items-center"} ${column && "flex-col"} ${
        isPageSize && "min-h-svh"
      }`}
    >
      <div
        className={`${ChildrenWrapperClassName} flex justify-center w-full max-w-[700px]`}
      >
        {children}
      </div>
    </div>
  );
};

export default MaxWidthWrapper;
