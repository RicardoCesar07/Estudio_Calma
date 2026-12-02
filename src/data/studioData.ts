export type BillingCycle = 'mensal' | 'trimestral';
export type PageView = 'planos' | 'inicio';

export interface PlanItem {
  id: string;
  name: string;
  shortName: string;
  frequency: string;
  description: string;
  monthlyPrice: string;
  quarterlyPrice: string;
  features: string[];
  recommended?: boolean;
  badgeText?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface AdaptationStage {
  step: string;
  period: string;
  title: string;
  summary: string;
  focus: string;
}

export interface TrainerProfile {
  id: string;
  name: string;
  role: string;
  cref: string;
  specialty: string;
  bio: string;
  imageSrc: string;
  imageAlt: string;
}

export const STUDIO_IMAGES = {
  interior: '/src/assets/images/estudio_calma_interior_1796244874080.jpg',
  session: '/src/assets/images/estudio_calma_sessao_1796244874031.jpg',
};

export const PLANS: PlanItem[] = [
  {
    id: 'adaptacao',
    name: 'Plano Adaptação',
    shortName: 'Adaptação',
    frequency: '2x por semana',
    description: 'Para quem está começando do zero e quer criar o hábito sem pressa.',
    monthlyPrice: 'R$ 340',
    quarterlyPrice: 'R$ 289',
    features: [
      '8 sessões guiadas de 50 min por mês',
      'Conversa inicial e mapeamento de conforto',
      'Atendimento em dupla ou trio silencioso',
    ],
  },
  {
    id: 'constancia',
    name: 'Plano Constância',
    shortName: 'Constância',
    frequency: '3x por semana',
    description: 'Equilíbrio ideal para ganhar força, postura e confiança nos primeiros 90 dias.',
    monthlyPrice: 'R$ 520',
    quarterlyPrice: 'R$ 442',
    recommended: true,
    badgeText: 'Mais escolhido',
    features: [
      '12 sessões guiadas de 50 min por mês',
      'Treinador fixo acompanhando sua evolução',
      'Reavaliação mensal de bem-estar e mobilidade',
      'Remarcação flexível pelo WhatsApp',
    ],
  },
  {
    id: 'individual',
    name: 'Plano Individual 1-a-1',
    shortName: 'Individual',
    frequency: 'Até 4x por semana',
    description: 'Sala reservada exclusivamente para você e seu treinador em cada sessão.',
    monthlyPrice: 'R$ 740',
    quarterlyPrice: 'R$ 629',
    features: [
      'Atenção 100% exclusiva em sala privativa',
      'Plano adaptado para reabilitação ou ansiedade',
      'Prioridade total de horários na agenda',
    ],
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'condicionamento',
    question: 'Preciso já ter condicionamento físico para começar?',
    answer:
      'De jeito nenhum. Mais de 70% dos nossos alunos chegaram sem nunca ter treinado antes. Começamos com movimentos simples e cargas confortáveis para o seu corpo se adaptar sem sustos.',
  },
  {
    id: 'lotacao',
    question: 'O estúdio fica cheio nos horários de pico?',
    answer:
      'Não. Trabalhamos exclusivamente com horário agendado e limitamos o espaço a no máximo 3 alunos simultâneos. Você nunca espera por aparelho nem treina em sala lotada.',
  },
  {
    id: 'pausa-mudanca',
    question: 'Posso pausar ou mudar de plano depois?',
    answer:
      'Sim. Você pode migrar entre os planos Adaptação, Constância e Individual a qualquer mês, ou pausar por até 30 dias em caso de viagem ou imprevistos.',
  },
];

export const ADAPTATION_STAGES: AdaptationStage[] = [
  {
    step: '01.',
    period: 'Dias 1 a 7',
    title: 'Conversa inicial e mapeamento de conforto',
    summary:
      'Sem testes exaustivos ou medições invasivas. Entendemos sua rotina, histórico de dores e horários possíveis antes do primeiro movimento.',
    focus: 'Respiração, amplitude articular e familiarização com o espaço.',
  },
  {
    step: '02.',
    period: 'Dias 8 a 18',
    title: 'Construção gradual de base e postura',
    summary:
      'Sessões de 50 minutos em ritmo pausado, com instruções individuais e foco em estabilidade, equilíbrio e controle sem sobrecarga.',
    focus: 'Cargas leves, técnica segura e zero dor tardia limitante.',
  },
  {
    step: '03.',
    period: 'Dias 19 a 30',
    title: 'Consolidação do hábito e autonomia',
    summary:
      'Revisamos sua percepção de energia, sono e conforto no dia a dia para ajustar o plano seguinte conforme o seu corpo responde.',
    focus: 'Reavaliação acolhedora e progressão respeitosa.',
  },
];

export const TRAINERS: TrainerProfile[] = [
  {
    id: 'camila',
    name: 'Camila Andrade',
    role: 'Coordenadora e Especialista em Iniciantes',
    cref: 'CREF 094812-G/SP',
    specialty: 'Mobilidade, retorno ao movimento e alívio de tensões',
    bio: 'Há 9 anos acompanha pessoas que nunca se sentiram bem-vindas em academias tradicionais, transformando a relação com o exercício em algo previsível e gentil.',
    imageSrc: '/src/assets/images/treinadora_camila_1796244874757.jpg',
    imageAlt: 'Retrato da treinadora Camila Andrade no Estúdio Calma em luz natural',
  },
  {
    id: 'lucas',
    name: 'Lucas Ferreira',
    role: 'Treinador de Força Funcional e Postura',
    cref: 'CREF 118403-G/SP',
    specialty: 'Reabilitação articular, postura no trabalho e ansiedade',
    bio: 'Focado em treinos silenciosos e tecnicamente cuidadosos, ajuda quem trabalha longas horas sentado a recuperar força, fôlego e disposição sem pressa.',
    imageSrc: '/src/assets/images/treinador_lucas_1796244875203.jpg',
    imageAlt: 'Retrato do treinador Lucas Ferreira no Estúdio Calma',
  },
];

export const STUDIO_COMMITMENTS = [
  {
    value: 'Máx. 3 alunos',
    label: 'Por horário reservado',
  },
  {
    value: '50 min',
    label: 'Sessões guiadas sem pressa',
  },
  {
    value: 'R$ 0',
    label: 'Taxa de matrícula ou fidelidade',
  },
  {
    value: 'Manaíra',
    label: 'Av. Edson Ramalho, 412 · João Pessoa, PB',
  },
];
