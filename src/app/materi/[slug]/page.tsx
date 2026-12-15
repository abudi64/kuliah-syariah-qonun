import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { COURSES, getCourseBySlug } from '@/data/courses';
import { MindMapViewer } from '@/components/MindMapViewer';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return COURSES.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) return { title: 'Materi Tidak Ditemukan' };
  return {
    title: `${course.arTitle} — ${course.idTitle}`,
    description: course.descriptionId,
  };
}

export default async function CoursePage({ params }: PageProps) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) notFound();

  return <MindMapViewer course={course} />;
}
