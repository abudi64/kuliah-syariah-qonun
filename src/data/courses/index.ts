import { CourseData } from '@/types/course';
import { hukumDagangSaudi } from './hukum-dagang-saudi';
import { nidhamSiyasiDusturiSaudi } from './nidham-siyasi-dusturi-saudi';

export const COURSES: CourseData[] = [
  hukumDagangSaudi,
  nidhamSiyasiDusturiSaudi,
];

export function getCourseBySlug(slug: string): CourseData | undefined {
  return COURSES.find((course) => course.slug === slug);
}

export function getAvailableSemesters(): number[] {
  return Array.from(new Set(COURSES.map((c) => c.semester))).sort((a, b) => a - b);
}

export function getMasteryStorageKey(slug: string): string {
  return `kuliah_mastery_${slug}_v1`;
}
