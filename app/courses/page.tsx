'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { CourseCard } from '@/components/course-card';
import { courses } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';

export default function CoursesPage() {
  const [selectedLevel, setSelectedLevel] = useState<'All' | 'Beginner' | 'Intermediate' | 'Advanced'>('All');

  const filteredCourses = selectedLevel === 'All'
    ? courses
    : courses.filter((c) => c.level === selectedLevel);

  const levels: Array<'All' | 'Beginner' | 'Intermediate' | 'Advanced'> = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Page header */}
      <section className="pt-32 pb-12 px-4 bg-gradient-to-b from-primary/5 via-transparent to-transparent">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Explora Nuestros Cursos
            </h1>
            <p className="text-foreground/60 max-w-2xl mx-auto text-lg">
              Desde límites hasta ecuaciones diferenciales, domina cada aspecto del cálculo con nuestro plan de estudios integral.
            </p>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-wrap gap-2 justify-center"
          >
            {levels.map((level) => (
              <Button
                key={level}
                onClick={() => setSelectedLevel(level)}
                className={`${
                  selectedLevel === level
                    ? 'bg-primary text-foreground'
                    : 'bg-card border border-border text-foreground/70 hover:border-primary'
                }`}
              >
                {level}
              </Button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Courses grid */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course, index) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <CourseCard course={course} />
              </motion.div>
            ))}
          </div>

          {/* Empty state */}
          {filteredCourses.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-foreground/60">No courses found for this level.</p>
            </motion.div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
