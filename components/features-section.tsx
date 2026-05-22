'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { BookOpen, Brain, Zap, BarChart3, MessageSquare, Award } from 'lucide-react';

const features = [
  {
    icon: BookOpen,
    title: 'Cursos Interactivos',
    description: 'Aprende a través de lecciones en video atractivas, ejemplos interactivos y aplicaciones reales de conceptos de cálculo.',
  },
  {
    icon: Brain,
    title: 'Tutor de IA',
    description: 'Obtén ayuda instantánea de nuestro tutor impulsado por IA. Haz preguntas en cualquier momento y recibe explicaciones personalizadas.',
  },
  {
    icon: Zap,
    title: 'Resolutor de Problemas',
    description: 'Practica con cientos de ejercicios que van desde lo básico hasta lo avanzado. Obtén comentarios y soluciones instantáneas.',
  },
  {
    icon: BarChart3,
    title: 'Seguimiento del Progreso',
    description: 'Monitorea tu camino de aprendizaje con análitica detallada, tasas de finalización y distintivos de logro.',
  },
  {
    icon: MessageSquare,
    title: 'Soporte Comunitario',
    description: 'Conecta con otros estudiantes, haz preguntas y comparte conocimiento en nuestro dinámico foro comunitario.',
  },
  {
    icon: Award,
    title: 'Certificaciones',
    description: 'Gana certificados verificables al finalizar el curso para demostrar tu dominio del cálculo.',
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20 px-4 bg-card">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Todo lo que Necesitas para Dominar el Cálculo
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto text-lg">
            Herramientas y recursos integrales diseñados para ayudarte a tener éxito en tu camino de cálculo.
          </p>
        </motion.div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="p-6 bg-background border-border hover:border-primary/50 transition-colors h-full">
                  <div className="mb-4 p-3 bg-primary/20 w-fit rounded-lg">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-foreground/60 text-sm leading-relaxed">{feature.description}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
