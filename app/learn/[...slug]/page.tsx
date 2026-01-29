import { PageContentType } from "@/app/entities/PageContentType";
import ApiClient from "@/services/api-client";
import PageContent from "@/app/components/PageContent";

const BlogPost = async ({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) => {
  const slug = (await params).slug;
  const path = "api/courses/" + slug.join("/");
  const response: PageContentType = await new ApiClient<PageContentType>(
    path
  ).get();

  return (
    <PageContent
      pageMDXText={response.pageMDXText}
      sidebarItems={response.sidebarItems}
    />
  );
};

export default BlogPost;
