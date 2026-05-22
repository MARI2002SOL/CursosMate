'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 pb-20 px-4 overflow-hidden">
      {/* Background gradient effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6"
          >
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full w-fit"
            >
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-semibold">Plataforma de Aprendizaje Impulsada por IA</span>
            </motion.div>

            {/* Main heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight"
            >
              Domina el Cálculo con{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Confianza
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-xl text-foreground/70 leading-relaxed"
            >
              Aprende cálculo a través de cursos interactivos, tutoría impulsada por IA y resolución de problemas en tiempo real. Únete a miles de estudiantes que logran sus objetivos matemáticos.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 pt-4"
            >
              <Link href="/courses">
                <Button className="bg-primary hover:bg-primary/90 h-12 px-8 text-base gap-2 w-full sm:w-auto">
                  Comenzar a Aprender
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Button
                variant="outline"
                className="h-12 px-8 text-base border-border hover:bg-accent/10 w-full sm:w-auto"
              >
                Ver Demo
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex gap-8 pt-8 border-t border-border"
            >
              <div>
                <p className="text-2xl font-bold text-primary">10K+</p>
                <p className="text-sm text-foreground/60">Estudiantes Activos</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-accent">95%</p>
                <p className="text-sm text-foreground/60">Tasa de Éxito</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-secondary">4.9★</p>
                <p className="text-sm text-foreground/60">Calificación Promedio</p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right side - Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative h-full min-h-400px hidden md:flex items-center justify-center"
          >
            {/* Animated gradient background */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-3xl"
            />

            {/* Grid pattern */}
            <div className="relative w-full h-full flex items-center justify-center">
              <svg
                className="w-full h-full max-w-md opacity-20"
                viewBox="0 0 400 400"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" style={{ stopColor: 'var(--color-primary)', stopOpacity: 1 }} />
                    <stop offset="100%" style={{ stopColor: 'var(--color-accent)', stopOpacity: 1 }} />
                  </linearGradient>
                </defs>
                {/* Simple math visualization */}
                <circle cx="200" cy="200" r="150" stroke="url(#grad1)" strokeWidth="2" opacity="0.5" />
                <circle cx="200" cy="200" r="100" stroke="url(#grad1)" strokeWidth="2" opacity="0.7" />
                <circle cx="200" cy="200" r="50" stroke="url(#grad1)" strokeWidth="2" opacity="0.9" fill="url(#grad1)" fillOpacity="0.1" />

                {/* Grid lines */}
                {[...Array(5)].map((_, i) => (
                  <g key={`grid-${i}`}>
                    <line x1={i * 100} y1="0" x2={i * 100} y2="400" stroke="url(#grad1)" opacity="0.2" strokeWidth="1" />
                    <line x1="0" y1={i * 100} x2="400" y2={i * 100} stroke="url(#grad1)" opacity="0.2" strokeWidth="1" />
                  </g>
                ))}
              </svg>

              {/* Animated floating elements */}
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute text-5xl"
              >
                ∑
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
