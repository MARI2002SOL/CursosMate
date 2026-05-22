'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { MathFormula } from '@/components/math-formula';

// Generate function data
const generateFunctionData = (func: string, start: number, end: number) => {
  const data = [];
  const step = (end - start) / 100;
  for (let x = start; x <= end; x += step) {
    let y;
    try {
      // Simple function evaluator
      if (func === 'x^2') y = x * x;
      else if (func === 'sin(x)') y = Math.sin(x);
      else if (func === 'cos(x)') y = Math.cos(x);
      else if (func === 'e^x') y = Math.exp(x);
      else if (func === 'ln(x)') y = x > 0 ? Math.log(x) : null;
      else if (func === 'x^3 - 2x') y = x * x * x - 2 * x;
      else y = 0;

      if (y !== null && !isNaN(y) && isFinite(y)) {
        data.push({ x: parseFloat(x.toFixed(2)), y: parseFloat(y.toFixed(2)) });
      }
    } catch (e) {
      // Skip on error
    }
  }
  return data;
};

export default function SimulatorPage() {
  const [selectedFunc, setSelectedFunc] = useState('x^2');
  const functions = [
    { key: 'x^2', label: 'Cuadrática', formula: 'f(x) = x^2', range: [-5, 5] },
    { key: 'sin(x)', label: 'Seno', formula: 'f(x) = \\sin(x)', range: [-Math.PI, Math.PI] },
    { key: 'cos(x)', label: 'Coseno', formula: 'f(x) = \\cos(x)', range: [-Math.PI, Math.PI] },
    { key: 'e^x', label: 'Exponencial', formula: 'f(x) = e^x', range: [-2, 2] },
    { key: 'x^3 - 2x', label: 'Cúbica', formula: 'f(x) = x^3 - 2x', range: [-3, 3] },
  ];

  const currentFunc = functions.find((f) => f.key === selectedFunc)!;
  const data = generateFunctionData(selectedFunc, currentFunc.range[0], currentFunc.range[1]);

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
              Simulador Matemático
            </h1>
            <p className="text-foreground/60 max-w-2xl mx-auto text-lg">
              Visualiza funciones matemáticas y explora su comportamiento de forma interactiva.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main content */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Sidebar - Function selector */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <Card className="p-6 bg-card border-border">
                <h3 className="text-lg font-bold text-foreground mb-4">Selecciona Función</h3>
                <div className="space-y-2">
                  {functions.map((func) => (
                    <button
                      key={func.key}
                      onClick={() => setSelectedFunc(func.key)}
                      className={`w-full text-left px-4 py-3 rounded-lg transition-colors ${
                        selectedFunc === func.key
                          ? 'bg-primary text-foreground'
                          : 'bg-background border border-border hover:border-primary text-foreground'
                      }`}
                    >
                      <p className="font-semibold">{func.label}</p>
                      <p className="text-xs opacity-70">{func.key}</p>
                    </button>
                  ))}
                </div>
              </Card>

              {/* Function info */}
              <Card className="p-6 bg-card border-border">
                <h4 className="font-semibold text-foreground mb-4">Detalles de la Función</h4>
                <div className="space-y-4 text-sm">
                  <div>
                    <p className="text-foreground/60 mb-2">Fórmula:</p>
                    <MathFormula expression={currentFunc.formula} />
                  </div>
                  <div>
                    <p className="text-foreground/60 mb-2">Rango:</p>
                    <p className="text-foreground">[{currentFunc.range[0].toFixed(1)}, {currentFunc.range[1].toFixed(1)}]</p>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Chart area */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-2"
            >
              <Card className="p-6 bg-card border-border h-full">
                <h3 className="text-lg font-bold text-foreground mb-6">{currentFunc.label} Graph</h3>
                <ResponsiveContainer width="100%" height={500}>
                  <LineChart
                    data={data}
                    margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                    <XAxis
                      dataKey="x"
                      stroke="var(--color-muted-foreground)"
                      type="number"
                    />
                    <YAxis stroke="var(--color-muted-foreground)" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'var(--color-card)',
                        border: '1px solid var(--color-border)',
                        borderRadius: '8px',
                      }}
                      formatter={(value: number) => value.toFixed(3)}
                    />
                    <ReferenceLine x={0} stroke="var(--color-border)" />
                    <ReferenceLine y={0} stroke="var(--color-border)" />
                    <Line
                      type="monotone"
                      dataKey="y"
                      stroke="var(--color-primary)"
                      strokeWidth={2}
                      dot={false}
                      isAnimationActive={true}
                      animationDuration={500}
                    />
                  </LineChart>
                </ResponsiveContainer>

                {/* Analysis */}
                <div className="mt-8 pt-6 border-t border-border">
                  <h4 className="font-semibold text-foreground mb-3">Análisis</h4>
                  <div className="grid sm:grid-cols-2 gap-4 text-sm">
                    <div className="bg-background p-3 rounded border border-border/50">
                      <p className="text-foreground/60 mb-1">Continuidad</p>
                      <p className="text-foreground font-medium">
                        {['sin(x)', 'cos(x)', 'x^2', 'e^x', 'x^3 - 2x'].includes(selectedFunc)
                          ? 'Continua'
                          : 'Discontinua'}
                      </p>
                    </div>
                    <div className="bg-background p-3 rounded border border-border/50">
                      <p className="text-foreground/60 mb-1">Diferenciabilidad</p>
                      <p className="text-foreground font-medium">Diferenciable</p>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Learning tips */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-8"
          >
            <Card className="p-6 bg-card border-border">
              <h3 className="text-lg font-bold text-foreground mb-4">💡 Consejos de Aprendizaje</h3>
              <ul className="space-y-2 text-foreground/70 text-sm">
                <li>• Usa esta herramienta para visualizar cómo se comportan las funciones en diferentes dominios</li>
                <li>• Observa la relación entre la fórmula y la forma de la gráfica</li>
                <li>• Intenta predecir cómo cambiará la gráfica antes de cambiar de función</li>
                <li>• Nota patrones como simetría, periodicidad y tasas de crecimiento</li>
              </ul>
            </Card>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
