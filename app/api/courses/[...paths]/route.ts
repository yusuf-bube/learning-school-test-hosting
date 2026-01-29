import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import processMarkdown from "@/services/processMarkdown";
import path from "path";

export const GET = async (
  request: NextRequest,
  { params }: { params: Promise<{ paths: string[] }> }
) => {
  const paths = (await params).paths;

  const fileName = paths.at(-1);
  const folder = paths.slice(0, -1);

  // Build MDX path
  const mdxPath = path.join(
    process.cwd(),
    "content/courses",
    ...folder,
    "mdx-files",
    `${fileName}.mdx`
  );

  // Build sidebar path
  const sidebarPath = path.join(
    process.cwd(),
    "content/courses",
    ...folder,
    "sidebar-items.json"
  );

  try {
    // Load MDX
    const rawMDXText = await fs.readFile(mdxPath, "utf8");
    const processedMDXText = await processMarkdown(rawMDXText);

    // Load Sidebar
    const sideBarRawText = await fs.readFile(sidebarPath, "utf8");
    const sidebarItems = JSON.parse(sideBarRawText);

    const response = NextResponse.json({
      pageMDXText: processedMDXText,
      sidebarItems,
    });
    response.headers.set("Access-Control-Allow-Origin", "*");
    response.headers.set("Access-Control-Allow-Methods", "GET, OPTIONS");
    response.headers.set("Access-Control-Allow-Headers", "Content-Type");

    return response;
  } catch (error) {
    console.error("Error loading content:", error);
    return NextResponse.json(
      { error: "Content not found" },
      { status: 404 }
    );
  }
};
