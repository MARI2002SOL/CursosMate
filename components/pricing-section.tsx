'use client';

import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { pricingPlans } from '@/lib/mock-data';

export function PricingSection() {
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
            Precios Simples y Transparentes
          </h2>
          <p className="text-foreground/60 max-w-2xl mx-auto text-lg">
            Elige el plan adecuado para tu camino de aprendizaje. Todos los planes incluyen nuestras características principales.
          </p>
        </motion.div>

        {/* Pricing cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Popular badge */}
              {plan.popular && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-foreground text-sm font-semibold rounded-full"
                >
                  El Más Popular
                </motion.div>
              )}

              <Card
                className={`p-8 h-full flex flex-col transition-all ${
                  plan.popular
                    ? 'bg-primary/10 border-primary ring-2 ring-primary/50 scale-105'
                    : 'bg-background border-border hover:border-primary/50'
                }`}
              >
                {/* Plan name and description */}
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                  <p className="text-sm text-foreground/60">{plan.description}</p>
                </div>

                {/* Price */}
                <div className="mb-8">
                  <span className="text-4xl font-bold text-primary">${plan.price}</span>
                  <span className="text-foreground/60">{plan.period}</span>
                </div>

                {/* CTA Button */}
                <Button
                  className={`w-full mb-8 h-11 ${
                    plan.popular
                      ? 'bg-primary hover:bg-primary/90'
                      : 'bg-accent hover:bg-accent/90'
                  }`}
                >
                  Comenzar
                </Button>

                {/* Features */}
                <div className="space-y-3 flex-1">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-foreground/70">{feature}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Footer text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center text-foreground/60 mt-12"
        >
          Todos los planes incluyen una prueba gratuita de 14 días. No se requiere tarjeta de crédito.
        </motion.p>
      </div>
    </section>
  );
}
