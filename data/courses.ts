import { Course } from '../types';
import { typescriptCourses } from './courses/typescript';
import { pythonCourses } from './courses/python';
import { javaCourses } from './courses/java';
import { cppCourses } from './courses/cpp';

// Aggregate all courses into a single export to maintain compatibility with App.tsx
export const COURSES: Course[] = [
    ...typescriptCourses,
    ...pythonCourses,
    ...javaCourses,
    ...cppCourses
];