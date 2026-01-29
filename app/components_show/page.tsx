import React from "react";
import MaxWidthWrapper from "../components/MaxWidthWrapper";
import MDXPage from "../components/MDXPage";
import { PageContentType } from "@/app/entities/PageContentType";
import ApiClient from "@/services/api-client";
import Link from "next/link";

const components = async () => {
  const path = "api/courses/html/introduction_to_html/introduction";
  const response: PageContentType = await new ApiClient<PageContentType>(
    path
  ).get();

  return (
    <MaxWidthWrapper column>
      <Link href={"/"} className="mb-10 underline">
        Home
      </Link>

      <h1>Header 1</h1>
      <h2>Header 2</h2>
      <h3>Header 3</h3>
      <h4>Header 4</h4>

      <hr className="w-xl m-5" />

      <p>Components</p>
      <h1 className="h1">Header 1</h1>
      <h2 className="h2">Header 2</h2>
      <h3 className="h3">Header 3</h3>
      <h4 className="h4">Header 4</h4>

      <hr className="w-xl m-5" />

      <MDXPage pageMDXText={response.pageMDXText} />
    </MaxWidthWrapper>
  );
};

export default components;
