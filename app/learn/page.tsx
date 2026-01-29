import { promises as fs } from "fs";
import MaxWidthWrapper from "../components/MaxWidthWrapper";
import CourseCard from "../components/CourseCard";

interface CourseType {
  title: string;
  path: string;
}

const rawCourseListText = await fs.readFile(
  "./content/courses/course-list.json",
  "utf8"
);
const courseList: CourseType[] = JSON.parse(rawCourseListText);

const Blog = () => {
  return (
    <MaxWidthWrapper
      isPageSize
      column
      jCenter
      ChildrenWrapperClassName="flex-col"
    >
      <h1 className="mb-10 text-2xl font-semibold text-center">Courses</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 divide-x-1 divide-y-1 gap-0 divide-border w-full max-w-[90vw] border">
        {courseList.map((course: CourseType) => {
          return (
            <CourseCard
              key={course.path}
              title={course.title}
              path={course.path}
            />
          );
        })}
      </div>
      <h4 className="mt-10 text-sm text-center">
        More courses dropping soon...
      </h4>
    </MaxWidthWrapper>
  );
};

export default Blog;
