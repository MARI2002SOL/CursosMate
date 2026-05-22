export interface Course {
  id: string;
  title: string;
  description: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  students: number;
  rating: number;
  image: string;
  topics: string[];
  price: number;
}

export interface Exercise {
  id: string;
  title: string;
  course: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  question: string;
  options?: string[];
  explanation: string;
  formula?: string;
}

export interface UserProgress {
  coursesCompleted: number;
  exercisesSolved: number;
  streak: number;
  achievements: string[];
  totalLearningHours: number;
}

export const courses: Course[] = [
  {
    id: '1',
    title: 'Límites y Continuidad',
    description: 'Domina los conceptos fundamentales del cálculo. Aprende a trabajar con límites, comprende la continuidad y explora el comportamiento de funciones.',
    level: 'Beginner',
    duration: '4 semanas',
    students: 2450,
    rating: 4.8,
    image: '/courses/limits.png',
    topics: ['Límites', 'Continuidad', 'Definición Épsilon-Delta'],
    price: 49.99,
  },
  {
    id: '2',
    title: 'Domina las Derivadas',
    description: 'Comprende las derivadas y sus aplicaciones. Aprende reglas de diferenciación, optimización y aplicaciones en el mundo real.',
    level: 'Intermediate',
    duration: '6 semanas',
    students: 1890,
    rating: 4.9,
    image: '/courses/derivatives.png',
    topics: ['Regla de la Potencia', 'Regla del Producto', 'Regla de la Cadena', 'Optimización'],
    price: 69.99,
  },
  {
    id: '3',
    title: 'Integración y Aplicaciones',
    description: 'Domina técnicas de integración y descubre sus poderosas aplicaciones en física, ingeniería y economía.',
    level: 'Intermediate',
    duration: '6 semanas',
    students: 1650,
    rating: 4.7,
    image: '/courses/integration.png',
    topics: ['Integrales Indefinidas', 'Integrales Definidas', 'Integración por Partes', 'Aplicaciones'],
    price: 69.99,
  },
  {
    id: '4',
    title: 'Cálculo Multivariable',
    description: 'Extiende tu conocimiento de cálculo a múltiples dimensiones. Aprende derivadas parciales, integrales múltiples y cálculo vectorial.',
    level: 'Advanced',
    duration: '8 semanas',
    students: 890,
    rating: 4.6,
    image: '/courses/multivariable.png',
    topics: ['Derivadas Parciales', 'Integrales Múltiples', 'Campos Vectoriales', 'Divergencia y Rotacional'],
    price: 99.99,
  },
  {
    id: '5',
    title: 'Ecuaciones Diferenciales',
    description: 'Aprende a resolver ecuaciones diferenciales y aplícalas a problemas reales en física, biología e ingeniería.',
    level: 'Advanced',
    duration: '7 semanas',
    students: 650,
    rating: 4.8,
    image: '/courses/diffeq.png',
    topics: ['EDO de Primer Orden', 'EDO de Segundo Orden', 'Sistemas de Ecuaciones', 'Aplicaciones'],
    price: 79.99,
  },
  {
    id: '6',
    title: 'Series y Sucesiones',
    description: 'Domina series infinitas y sucesiones. Aprende pruebas de convergencia, series de potencias y expansiones de Taylor.',
    level: 'Advanced',
    duration: '5 semanas',
    students: 720,
    rating: 4.7,
    image: '/courses/series.png',
    topics: ['Sucesiones', 'Series', 'Pruebas de Convergencia', 'Series de Potencias'],
    price: 59.99,
  },
];

export const exercises: Exercise[] = [
  {
    id: 'ex1',
    title: 'Problema Básico de Límites',
    course: 'Límites y Continuidad',
    difficulty: 'Easy',
    question: 'Encuentra el límite: lim(x→2) (x² + 3x - 1)',
    options: ['7', '9', '11', '13'],
    explanation: 'Sustituye x = 2 directamente: 2² + 3(2) - 1 = 4 + 6 - 1 = 9',
    formula: '\\lim_{x \\to 2} (x^2 + 3x - 1) = 2^2 + 3(2) - 1 = 9',
  },
  {
    id: 'ex2',
    title: 'Aplicación de la Regla de la Potencia',
    course: 'Domina las Derivadas',
    difficulty: 'Easy',
    question: 'Encuentra la derivada: f(x) = x⁴ + 2x² - 5',
    explanation: 'Usando la regla de la potencia: f\'(x) = 4x³ + 4x',
    formula: "f'(x) = 4x^3 + 4x",
  },
  {
    id: 'ex3',
    title: 'Desafío de la Regla de la Cadena',
    course: 'Domina las Derivadas',
    difficulty: 'Medium',
    question: 'Encuentra la derivada: g(x) = sin(x²)',
    explanation: 'Usando la regla de la cadena: g\'(x) = cos(x²) · 2x = 2x cos(x²)',
    formula: "g'(x) = 2x\\cos(x^2)",
  },
  {
    id: 'ex4',
    title: 'Integral Definida',
    course: 'Integración y Aplicaciones',
    difficulty: 'Medium',
    question: 'Evalúa: ∫₀² (2x + 1)dx',
    explanation: 'Primero encuentra la antiderivada: x² + x. Luego evalúa de 0 a 2: (4 + 2) - 0 = 6',
    formula: '\\int_0^2 (2x + 1)dx = [x^2 + x]_0^2 = 6',
  },
  {
    id: 'ex5',
    title: 'Derivadas Parciales',
    course: 'Cálculo Multivariable',
    difficulty: 'Hard',
    question: 'Encuentra ∂f/∂x donde f(x,y) = x²y + xy²',
    explanation: 'Trata y como constante: ∂f/∂x = 2xy + y²',
    formula: '\\frac{\\partial f}{\\partial x} = 2xy + y^2',
  },
];

export const topics = [
  {
    name: 'Límites',
    description: 'Fundación del cálculo',
    icon: '📊',
    formula: '\\lim_{x \\to a} f(x)',
  },
  {
    name: 'Derivadas',
    description: 'Tasa de cambio',
    icon: '📈',
    formula: "f'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}",
  },
  {
    name: 'Integrales',
    description: 'Acumulación',
    icon: '📉',
    formula: '\\int f(x)dx = F(x) + C',
  },
  {
    name: 'Series',
    description: 'Sumas infinitas',
    icon: '∑',
    formula: '\\sum_{n=1}^{\\infty} a_n',
  },
];

export const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Estudiante de Ingeniería',
    content: 'CalcMaster finalmente hizo que el cálculo "hiciera clic" para mí. Los ejercicios interactivos y las explicaciones claras cambian el juego.',
    rating: 5,
  },
  {
    name: 'James Rodriguez',
    role: 'Licenciado en Física',
    content: '¡La función de tutor de IA es increíble! Puedo hacer preguntas en cualquier momento y obtener comentarios instantáneos. ¡Lo recomiendo ampliamente!',
    rating: 5,
  },
  {
    name: 'Emily Watson',
    role: 'Estudiante de Matemáticas',
    content: 'La mejor inversión para mis estudios. El seguimiento del panel de control me ayuda a mantenerme motivada con mis objetivos de aprendizaje.',
    rating: 4.8,
  },
];

export const pricingPlans = [
  {
    name: 'Iniciador',
    price: 29.99,
    period: '/mes',
    description: 'Perfecto para explorar',
    features: [
      'Acceso a 2 cursos',
      '50 ejercicios por mes',
      'Seguimiento básico de progreso',
      'Foro comunitario',
    ],
    popular: false,
  },
  {
    name: 'Profesional',
    price: 79.99,
    period: '/mes',
    description: 'El más popular',
    features: [
      'Acceso a todos los cursos',
      'Ejercicios ilimitados',
      'Análitica avanzada',
      'Tutor de IA (limitado)',
      'Certificado de finalización',
      'Soporte prioritario',
    ],
    popular: true,
  },
  {
    name: 'Premium',
    price: 149.99,
    period: '/mes',
    description: 'Para estudiantes serios',
    features: [
      'Todo en Profesional',
      'Sesiones de tutor de IA ilimitadas',
      'Tutoría 1-a-1 (2x/mes)',
      'Ruta de aprendizaje personalizada',
      'Acceso anticipado a nuevos cursos',
      'Soporte prioritario 24/7',
    ],
    popular: false,
  },
];

export const userProgress: UserProgress = {
  coursesCompleted: 3,
  exercisesSolved: 156,
  streak: 14,
  achievements: ['First Steps', 'Week Warrior', 'Century Club', 'Consistency King'],
  totalLearningHours: 42,
};
