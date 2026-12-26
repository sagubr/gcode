export const projects = [
  {
    number: '01',
    name: 'Kolabora',
    category: 'Eventos em grupo',
    description:
      'Crie eventos, convide pessoas e mantenha tarefas, decisões, fotos e despesas do grupo organizadas em um só lugar.',
    state: 'Em evolução',
    tone: 'mint',
    mark: 'k',
    logo: '/kolabora/kolabora-logo.svg',
    href: 'https://app-kolabora.gcode.dev.br',
  },
  {
    number: '02',
    name: 'Próximo projeto',
    category: 'Uma ideia tomando forma',
    description:
      'Um novo produto está sendo construído. Em breve, mais detalhes sobre o problema que ele resolve.',
    state: 'Em construção',
    tone: 'peach',
    mark: '02',
    logo: undefined,
    href: undefined,
  },
  {
    number: '03',
    name: 'Mais por vir',
    category: 'Experimentos e produtos',
    description:
      'Este portfólio cresce junto com os projetos: novas ideias e ferramentas serão apresentadas aqui.',
    state: 'No horizonte',
    tone: 'sun',
    mark: '✳',
    logo: undefined,
    href: undefined,
  },
] as const

export type LandingProject = (typeof projects)[number]

export const principles = [
  {
    number: '01',
    title: 'Útil de verdade',
    description: 'Começo pelo problema e pelas pessoas que convivem com ele.',
    icon: 'layers',
  },
  {
    number: '02',
    title: 'Feito com cuidado',
    description: 'Clareza, consistência e bons fundamentos em cada detalhe.',
    icon: 'code',
  },
  {
    number: '03',
    title: 'Sempre evoluindo',
    description: 'Produtos melhores nascem de escuta, uso real e iteração.',
    icon: 'sparkles',
  },
] as const
