'use client';

import { motion } from 'framer-motion';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { courses } from '@/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, Users, Clock, CheckCircle2 } from 'lucide-react';
import { MathFormula } from '@/components/math-formula';

interface CourseDetailPageProps {
  params: Promise<{ id: string }>;
}

const curriculum = [
  {
    title: 'Módulo 1: Fundamentos',
    lessons: ['Introducción', 'Conceptos Fundamentales', 'Problemas de Práctica'],
  },
  {
    title: 'Módulo 2: Temas Avanzados',
    lessons: ['Análisis Profundo', 'Aplicaciones del Mundo Real', 'Proyecto Mini'],
  },
  {
    title: 'Módulo 3: Dominio',
    lessons: ['Integración', 'Proyecto Final', 'Examen de Certificación'],
  },
];

export default async function CourseDetailPage({ params }: CourseDetailPageProps) {
  const { id } = await params;
  const course = courses.find((c) => c.id === id);

  if (!course) {
    return (
      <main className="min-h-screen bg-background text-foreground">
        <Navbar />
        <div className="pt-32 pb-12 px-4 flex items-center justify-center">
          <p className="text-foreground/60">Curso no encontrado</p>
        </div>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero section */}
      <section className="pt-32 pb-12 px-4 bg-gradient-to-b from-primary/10 to-transparent">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row gap-12 items-start"
          >
            {/* Left content */}
            <div className="flex-1">
              <Badge className="bg-primary/20 text-primary mb-4">{course.level}</Badge>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                {course.title}
              </h1>
              <p className="text-foreground/70 text-lg leading-relaxed mb-6">
                {course.description}
              </p>

              {/* Stats */}
              <div className="flex flex-wrap gap-6 mb-8">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="text-foreground">{course.rating} calificación</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="w-5 h-5 text-primary" />
                  <span className="text-foreground">{course.students} estudiantes</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-accent" />
                  <span className="text-foreground">{course.duration}</span>
                </div>
              </div>

              <Button className="bg-primary hover:bg-primary/90 h-12 px-8 text-base">
                Inscribirse Ahora - ${course.price}
              </Button>
            </div>

            {/* Right - Placeholder image */}
            <div className="flex-1">
              <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center">
                <div className="text-6xl opacity-50">📐</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Topics section */}
      <section className="py-12 px-4 bg-card">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground mb-8">Qué Aprenderás</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {course.topics.map((topic, index) => (
              <motion.div
                key={topic}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 p-4 bg-background rounded-lg border border-border"
              >
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-foreground">{topic}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum section */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground mb-8">Plan de Estudios del Curso</h2>
          <div className="space-y-4">
            {curriculum.map((module, index) => (
              <motion.div
                key={module.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 bg-card border-border hover:border-primary/50 transition-colors">
                  <h3 className="text-lg font-semibold text-foreground mb-4">{module.title}</h3>
                  <ul className="space-y-2">
                    {module.lessons.map((lesson) => (
                      <li key={lesson} className="flex items-center gap-2 text-foreground/70">
                        <div className="w-2 h-2 bg-primary rounded-full" />
                        {lesson}
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample content */}
      <section className="py-12 px-4 bg-card">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl font-bold text-foreground mb-8">Lección de Ejemplo</h2>
          <Card className="p-8 bg-background border-border">
            <h3 className="text-xl font-bold text-foreground mb-4">Introducción a los Límites</h3>
            <p className="text-foreground/70 mb-6 leading-relaxed">
              El concepto de límite es fundamental para el cálculo. Describe el comportamiento de una función cuando la entrada se aproxima a algún valor.
            </p>
            <div className="bg-card p-6 rounded-lg my-6 border border-border">
              <p className="text-foreground/60 mb-4 text-sm">Definición:</p>
              <MathFormula
                expression="\\lim_{x \\to a} f(x) = L"
                display
              />
              <p className="text-foreground/60 text-sm mt-4">
                Esto se lee como: &quot;el límite de f(x) cuando x se aproxima a a es igual a L&quot;
              </p>
            </div>
            <p className="text-foreground/70 leading-relaxed">
              Decimos que una función f(x) tiene un límite L cuando x se aproxima a a si, conforme x se acerca arbitrariamente a a (pero sin ser igual a a), f(x) se acerca arbitrariamente a L.
            </p>
          </Card>
        </div>
      </section>

      <Footer />
    </main>
  );
}
