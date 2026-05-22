'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { exercises } from '@/lib/mock-data';
import { MathFormula } from '@/components/math-formula';
import { ChevronRight } from 'lucide-react';

export default function ExercisesPage() {
  const [selectedExercise, setSelectedExercise] = useState<typeof exercises[0] | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const difficultyColors = {
    Easy: 'bg-green-500/20 text-green-500',
    Medium: 'bg-yellow-500/20 text-yellow-500',
    Hard: 'bg-red-500/20 text-red-500',
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Page header */}
      <section className="pt-32 pb-12 px-4 bg-gradient-to-b from-primary/5 via-transparent to-transparent">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Ejercicios de Práctica
            </h1>
            <p className="text-foreground/60 max-w-2xl mx-auto text-lg">
              Resuelve problemas desafiantes para dominar tus habilidades de cálculo. Obtén comentarios instantáneos y soluciones detalladas.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          {!selectedExercise ? (
            /* Exercises list */
            <div className="space-y-4">
              {exercises.map((exercise, index) => (
                <motion.div
                  key={exercise.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card
                    className="p-6 bg-card border-border hover:border-primary/50 transition-colors cursor-pointer"
                    onClick={() => {
                      setSelectedExercise(exercise);
                      setSelectedAnswer(null);
                      setSubmitted(false);
                    }}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-semibold text-foreground text-lg">{exercise.title}</h3>
                          <Badge className={difficultyColors[exercise.difficulty]}>
                            {exercise.difficulty}
                          </Badge>
                        </div>
                        <p className="text-foreground/60 mb-3">{exercise.question}</p>
                        <p className="text-sm text-foreground/50">{exercise.course}</p>
                      </div>
                      <ChevronRight className="w-6 h-6 text-foreground/40" />
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          ) : (
            /* Exercise detail */
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              key={selectedExercise.id}
            >
              <Button
                variant="outline"
                className="mb-6 border-border"
                onClick={() => {
                  setSelectedExercise(null);
                  setSubmitted(false);
                }}
              >
                ←                     Volver a Ejercicios
              </Button>

              <Card className="p-8 bg-card border-border">
                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-3">
                    <h2 className="text-2xl font-bold text-foreground">{selectedExercise.title}</h2>
                    <Badge className={difficultyColors[selectedExercise.difficulty]}>
                      {selectedExercise.difficulty}
                    </Badge>
                  </div>
                  <p className="text-foreground/60">{selectedExercise.course}</p>
                </div>

                <div className="bg-background p-6 rounded-lg border border-border mb-8">
                  <p className="text-foreground mb-4 leading-relaxed">
                    {selectedExercise.question}
                  </p>
                  {selectedExercise.formula && (
                    <MathFormula expression={selectedExercise.formula} display />
                  )}
                </div>

                {/* Answer options */}
                {selectedExercise.options && (
                  <div className="space-y-3 mb-8">
                    {selectedExercise.options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => setSelectedAnswer(option)}
                        className={`w-full p-4 rounded-lg border transition-colors text-left font-medium ${
                          selectedAnswer === option
                            ? 'bg-primary/20 border-primary text-foreground'
                            : 'bg-background border-border hover:border-primary/50 text-foreground'
                        } ${submitted ? 'opacity-60 cursor-not-allowed' : ''}`}
                        disabled={submitted}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}

                {/* Submit button */}
                {!submitted && (
                  <Button
                    className="w-full bg-primary hover:bg-primary/90 h-12 text-base mb-8"
                    onClick={handleSubmit}
                    disabled={!selectedAnswer}
                  >
                    Enviar Respuesta
                  </Button>
                )}

                {/* Explanation */}
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                  >
                    <div className="bg-accent/20 border border-accent p-6 rounded-lg">
                      <p className="font-semibold text-accent mb-2">Explicación</p>
                      <p className="text-foreground/80 leading-relaxed">
                        {selectedExercise.explanation}
                      </p>
                    </div>

                    {selectedExercise.formula && (
                      <div className="bg-primary/20 border border-primary p-6 rounded-lg">
                        <p className="font-semibold text-primary mb-3">Solution Formula</p>
                        <MathFormula
                          expression={selectedExercise.formula}
                          display
                        />
                      </div>
                    )}

                    <Button
                      className="w-full bg-primary hover:bg-primary/90 h-12 text-base"
                      onClick={() => {
                        setSelectedExercise(null);
                        setSubmitted(false);
                      }}
                    >
                      Try Another Exercise
                    </Button>
                  </motion.div>
                )}
              </Card>
            </motion.div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
