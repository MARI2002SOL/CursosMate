'use client';

import { motion } from 'framer-motion';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { userProgress, courses } from '@/lib/mock-data';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Flame, BookOpen, Target, Trophy } from 'lucide-react';

// Sample data for charts
const learningData = [
  { week: 'Semana 1', hours: 5 },
  { week: 'Semana 2', hours: 8 },
  { week: 'Semana 3', hours: 6 },
  { week: 'Semana 4', hours: 12 },
  { week: 'Semana 5', hours: 10 },
  { week: 'Semana 6', hours: 14 },
  { week: 'Semana 7', hours: 13 },
];

const exerciseData = [
  { difficulty: 'Fácil', completed: 45 },
  { difficulty: 'Medio', completed: 32 },
  { difficulty: 'Difícil', completed: 12 },
];

export default function DashboardPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Page header */}
      <section className="pt-24 pb-8 px-4 border-b border-border">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl font-bold text-foreground mb-2">
              ¡Bienvenido de vuelta, Estudiante!
            </h1>
            <p className="text-foreground/60">
              Sigue tu progreso y celebra tus logros
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-8 px-4">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Stats cards */}
          <div className="grid md:grid-cols-4 gap-4">
            {[
              { icon: BookOpen, label: 'Cursos Completados', value: userProgress.coursesCompleted, color: 'text-primary' },
              { icon: Target, label: 'Ejercicios Resueltos', value: userProgress.exercisesSolved, color: 'text-accent' },
              { icon: Flame, label: 'Racha de Días', value: userProgress.streak, color: 'text-orange-500' },
              { icon: Trophy, label: 'Horas Totales', value: userProgress.totalLearningHours, color: 'text-yellow-500' },
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-6 bg-card border-border">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-foreground/60 text-sm mb-2">{stat.label}</p>
                        <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                      </div>
                      <Icon className={`w-8 h-8 ${stat.color}`} />
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>

          {/* Charts section */}
          <div className="grid lg:grid-cols-2 gap-8">
            {/* Learning hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="p-6 bg-card border-border">
                <h2 className="text-lg font-bold text-foreground mb-6">Horas de Aprendizaje Esta Semana</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={learningData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis dataKey="week" stroke="var(--color-muted-foreground)" />
                    <YAxis stroke="var(--color-muted-foreground)" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'var(--color-card)',
                        border: '1px solid var(--color-border)',
                        borderRadius: '8px',
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="hours"
                      stroke="var(--color-primary)"
                      strokeWidth={2}
                      dot={{ fill: 'var(--color-primary)', r: 4 }}
                      activeDot={{ r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Card>
            </motion.div>

            {/* Exercise difficulty */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card className="p-6 bg-card border-border">
                <h2 className="text-lg font-bold text-foreground mb-6">Ejercicios por Dificultad</h2>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={exerciseData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis dataKey="difficulty" stroke="var(--color-muted-foreground)" />
                    <YAxis stroke="var(--color-muted-foreground)" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'var(--color-card)',
                        border: '1px solid var(--color-border)',
                        borderRadius: '8px',
                      }}
                    />
                    <Bar dataKey="completed" fill="var(--color-accent)" radius={8} />
                  </BarChart>
                </ResponsiveContainer>
              </Card>
            </motion.div>
          </div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card className="p-6 bg-card border-border">
              <h2 className="text-lg font-bold text-foreground mb-6">Tus Logros</h2>
              <div className="grid md:grid-cols-4 gap-4">
                {userProgress.achievements.map((achievement, index) => (
                  <div key={index} className="text-center p-4 bg-background rounded-lg border border-border/50">
                    <div className="text-4xl mb-2">🏆</div>
                    <p className="text-sm font-semibold text-foreground">{achievement}</p>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Continue learning */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <Card className="p-6 bg-card border-border">
              <h2 className="text-lg font-bold text-foreground mb-6">Continuar Aprendiendo</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {courses.slice(0, 2).map((course) => (
                  <div key={course.id} className="p-4 bg-background rounded-lg border border-border hover:border-primary/50 transition-colors cursor-pointer">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-semibold text-foreground">{course.title}</h3>
                      <Badge className="bg-primary/20 text-primary text-xs">{course.level}</Badge>
                    </div>
                    <div className="w-full bg-border rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: '60%' }} />
                    </div>
                    <p className="text-xs text-foreground/60 mt-2">60% complete</p>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
