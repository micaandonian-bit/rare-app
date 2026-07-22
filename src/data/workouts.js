export const BASE_WORKOUTS = [
  {
    id: 'w1',
    cat: 'Tren superior',
    name: 'Empuje de pecho',
    dur: 50,
    tags: ['Pecho', 'Tríceps', 'Hombros'],
    groups: [
      {
        t: 'Entrada en calor',
        items: [
          ['Jumping jacks', '15 × 3'],
          ['Trote en el lugar', '1min × 3'],
          ['Movilidad articular', '10 × 2'],
          ['Saltos de cuerda', '30 × 3'],
          ['Plancha lateral', '30s × 3'],
        ],
      },
      {
        t: 'Estructura',
        items: [
          ['Press banca', '12 × 4'],
          ['Press inclinado', '10 × 4'],
          ['Aperturas', '15 × 3'],
          ['Fondos', '12 × 3'],
        ],
      },
    ],
  },
  {
    id: 'w2',
    cat: 'Tren superior',
    name: 'Espalda y bíceps',
    dur: 40,
    tags: ['Dorsales', 'Bíceps', 'Trapecios'],
    groups: [
      {
        t: 'Entrada en calor',
        items: [
          ['Band pull-apart', '15 × 3'],
          ['Movilidad de hombro', '10 × 2'],
          ['Remo liviano', '15 × 2'],
        ],
      },
      {
        t: 'Estructura',
        items: [
          ['Dominadas', '8 × 4'],
          ['Remo con barra', '10 × 4'],
          ['Curl de bíceps', '12 × 3'],
          ['Face pull', '15 × 3'],
        ],
      },
    ],
  },
  {
    id: 'w3',
    cat: 'Crossfit',
    name: 'CrossFit WOD',
    dur: 60,
    tags: ['Crossfit', 'Potencia'],
    groups: [
      {
        t: 'Entrada en calor',
        items: [
          ['Jumping jacks', '15 × 3'],
          ['Trote en el lugar', '1min × 3'],
          ['Movilidad articular', '10 × 2'],
          ['Saltos de cuerda', '30 × 3'],
        ],
      },
      {
        t: 'Estructura',
        items: [
          ['Barbell row', '12 × 4'],
          ['Press militar', '10 × 4'],
          ['Remo con mancuerna', '12 × 3'],
          ['Elevaciones laterales', '15 × 3'],
        ],
      },
      {
        t: 'CrossFit WOD',
        items: [
          ['Power Clean', '5 × 3'],
          ['Front Squat', '5 × 5'],
          ['Box Jumps', '4 × 10'],
          ['Pull-ups', '4 × 8'],
          ['Burpees', '3 × 15'],
        ],
      },
    ],
  },
  {
    id: 'w4',
    cat: 'Piernas',
    name: 'Sentadilla y fuerza',
    dur: 55,
    tags: ['Cuádriceps', 'Glúteos'],
    groups: [
      {
        t: 'Entrada en calor',
        items: [
          ['Bici estática', '5 min'],
          ['Sentadilla sin peso', '15 × 3'],
          ['Zancadas', '10 × 2'],
        ],
      },
      {
        t: 'Estructura',
        items: [
          ['Sentadilla', '8 × 5'],
          ['Prensa', '12 × 4'],
          ['Extensión de cuádriceps', '15 × 3'],
          ['Elevación de gemelos', '20 × 3'],
        ],
      },
    ],
  },
  {
    id: 'w5',
    cat: 'Piernas',
    name: 'Piernas volumen',
    dur: 50,
    tags: ['Cuádriceps', 'Isquios'],
    groups: [
      {
        t: 'Entrada en calor',
        items: [
          ['Elíptico', '5 min'],
          ['Movilidad de cadera', '10 × 2'],
        ],
      },
      {
        t: 'Estructura',
        items: [
          ['Sentadilla frontal', '10 × 4'],
          ['Peso muerto rumano', '10 × 4'],
          ['Zancada búlgara', '12 × 3'],
          ['Curl femoral', '15 × 3'],
        ],
      },
    ],
  },
  {
    id: 'w6',
    cat: 'Glúteos',
    name: 'Glúteos e isquios',
    dur: 45,
    tags: ['Glúteos', 'Isquios'],
    groups: [
      {
        t: 'Entrada en calor',
        items: [
          ['Puente de glúteo', '15 × 3'],
          ['Movilidad de cadera', '10 × 2'],
        ],
      },
      {
        t: 'Estructura',
        items: [
          ['Hip thrust', '12 × 4'],
          ['Peso muerto rumano', '10 × 4'],
          ['Patada de glúteo', '15 × 3'],
          ['Abducción', '20 × 3'],
        ],
      },
    ],
  },
  {
    id: 'w7',
    cat: 'Espalda',
    name: 'Espalda completa',
    dur: 50,
    tags: ['Dorsales', 'Trapecios'],
    groups: [
      {
        t: 'Entrada en calor',
        items: [
          ['Band pull-apart', '15 × 3'],
          ['Gato-camello', '10 × 2'],
        ],
      },
      {
        t: 'Estructura',
        items: [
          ['Peso muerto', '6 × 4'],
          ['Jalón al pecho', '12 × 4'],
          ['Remo en punta', '10 × 3'],
          ['Encogimientos', '15 × 3'],
        ],
      },
    ],
  },
  {
    id: 'w8',
    cat: 'Tren superior',
    name: 'Hombros y core',
    dur: 45,
    tags: ['Hombros', 'Core'],
    groups: [
      {
        t: 'Entrada en calor',
        items: [
          ['Círculos de brazos', '20 × 2'],
          ['Band pull-apart', '15 × 3'],
          ['Plancha', '30s × 3'],
        ],
      },
      {
        t: 'Estructura',
        items: [
          ['Press militar', '10 × 4'],
          ['Elevaciones laterales', '15 × 4'],
          ['Pájaros', '15 × 3'],
          ['Rueda abdominal', '10 × 3'],
        ],
      },
    ],
  },
  {
    id: 'w9',
    cat: 'Glúteos',
    name: 'Glúteos en banda',
    dur: 40,
    tags: ['Glúteos', 'Abductores'],
    groups: [
      {
        t: 'Entrada en calor',
        items: [
          ['Caminata lateral con banda', '15 × 3'],
          ['Puente de glúteo', '15 × 3'],
        ],
      },
      {
        t: 'Estructura',
        items: [
          ['Hip thrust con banda', '15 × 4'],
          ['Patada de glúteo', '15 × 3'],
          ['Abducción sentada', '20 × 3'],
          ['Sentadilla sumo', '15 × 3'],
        ],
      },
    ],
  },
  {
    id: 'w10',
    cat: 'Espalda',
    name: 'Dominadas y remo',
    dur: 45,
    tags: ['Dorsales', 'Bíceps'],
    groups: [
      {
        t: 'Entrada en calor',
        items: [
          ['Colgarse de la barra', '20s × 3'],
          ['Band pull-apart', '15 × 3'],
        ],
      },
      {
        t: 'Estructura',
        items: [
          ['Dominadas', '6 × 5'],
          ['Remo con barra', '10 × 4'],
          ['Remo en polea', '12 × 3'],
          ['Curl martillo', '12 × 3'],
        ],
      },
    ],
  },
  {
    id: 'w11',
    cat: 'Crossfit',
    name: 'AMRAP 20',
    dur: 35,
    tags: ['Crossfit', 'Resistencia'],
    groups: [
      {
        t: 'Entrada en calor',
        items: [
          ['Movilidad general', '5 min'],
          ['Saltos de cuerda', '50 × 3'],
        ],
      },
      {
        t: 'AMRAP 20 min',
        items: [
          ['Wall balls', '15'],
          ['Kettlebell swings', '12'],
          ['Box jumps', '10'],
          ['Burpees', '8'],
        ],
      },
    ],
  },
];
