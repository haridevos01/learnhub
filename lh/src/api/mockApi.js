import { courses } from "../data/mockData";

function delay(ms) {
  return new Promise((res) => setTimeout(res, ms));
}

export const api = {
  fetchCourses: async () => {
    await delay(300);
    return courses.map(c => ({ id: c.id, title: c.title, thumbnail: c.thumbnail, lessonsCount: c.lessons.length, category: c.category }));
  },

  fetchCourseById: async (id) => {
    await delay(250);
    const found = courses.find(c => c.id === id);
    if (!found) throw new Error("Course not found");
    return found;
  },

  fetchLesson: async (courseId, lessonId) => {
    await delay(200);
    const course = courses.find(c => c.id === courseId);
    if (!course) throw new Error("Course not found");
    const lesson = course.lessons.find(l => l.id === lessonId);
    if (!lesson) throw new Error("Lesson not found");
    return { ...lesson, courseTitle: course.title };
  },

  fetchQuiz: async (courseId) => {
    await delay(220);
    const course = courses.find(c => c.id === courseId);
    return course?.quiz ?? { questions: [] };
  }
};