import matter from "gray-matter";

const processMarkdown = async (pageContent: string) => {
  const { data, content } = matter(pageContent);
  return `# ${data.title}\n\n${content}`;
};

export default processMarkdown;
