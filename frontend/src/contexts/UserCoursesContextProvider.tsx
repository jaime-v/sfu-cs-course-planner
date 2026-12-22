import {
  deleteUserCourse,
  getUserCourses,
  upsertUserCourse,
} from "#api/UserCoursesApi";
import type { Grade, Status, UserCourse } from "#types/UserCourses";
import { useEffect, useState, type ReactNode } from "react";
import { UserCoursesContext } from "./UserCoursesContext";
import type { Course } from "#types/Course";

export const UserCoursesContextProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [userCourses, setUserCourses] = useState<UserCourse[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const completedCredits = userCourses
    .filter((c) => c.status === "completed")
    .reduce((sum, c) => sum + c.course.credits, 0);

  const inProgressCredits = userCourses
    .filter((c) => c.status === "in_progress")
    .reduce((sum, c) => sum + c.course.credits, 0);

  const setCourseStatus = async (
    course: Course,
    status: Status,
    grade: Grade | null = null,
  ): Promise<void> => {
    const updated = await upsertUserCourse(course.id, { status, grade });
  };

  const removeCourse = async (courseId: number): Promise<void> => {
    await deleteUserCourse(courseId);
  };

  useEffect(() => {
    const fetchUserCourses = async () => {
      try {
        setIsLoading(true);
        setUserCourses(await getUserCourses());
      } catch (error) {
        setError("Error with fetching user courses.");
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchUserCourses();
  }, []);

  return (
    <UserCoursesContext.Provider
      value={{
        userCourses,
        isLoading,
        error,
        completedCredits,
        inProgressCredits,
        setCourseStatus,
        removeCourse,
      }}
    >
      {children}
    </UserCoursesContext.Provider>
  );
};
