import { MDXRemote } from "next-mdx-remote/rsc";
import MaxWidthWrapper from "./MaxWidthWrapper";

const MDXPage = ({ pageMDXText }: { pageMDXText: string }) => {
  return (
    <MaxWidthWrapper isPageSize column ChildrenWrapperClassName="prose">
      <div>{pageMDXText && <MDXRemote source={pageMDXText} />}</div>
    </MaxWidthWrapper>
  );
};

export default MDXPage;
