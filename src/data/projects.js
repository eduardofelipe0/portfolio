import velocidadeDashboard from '../assets/images/projects/analise-velocidade/dashboard.webp';
import velocidadeImportacao from '../assets/images/projects/analise-velocidade/importacao.webp';
import velocidadeEpisodios from '../assets/images/projects/analise-velocidade/episodios.webp';
import velocidadeInvalidas from '../assets/images/projects/analise-velocidade/linhas-invalidas.webp';

import portariaLogin from '../assets/images/projects/controle-portaria/login.webp';
import portariaVisaoGeral from '../assets/images/projects/controle-portaria/visao-geral.webp';
import portariaVeiculos from '../assets/images/projects/controle-portaria/veiculos.webp';
import portariaNovaEntrada from '../assets/images/projects/controle-portaria/nova-entrada.webp';

// Adicione URLs reais nos campos repository e demo. Não publique dados internos.
export const projects = [
  {
    id: 'velocidade',
    number: '01',
    title: 'Sistema de Análise de Velocidade',
    category: 'API REST · Full-stack',
    icon: 'activity',
    theme: 'blue',
    description:
      'Sistema que analisa leituras de velocidade de veículos e transforma arquivos CSV em indicadores, episódios de excesso e ranking por pontuação.',
    features: [
      'Upload e validação de arquivos CSV com tratamento de linhas inválidas.',
      'Agrupamento de episódios por placa, gravidade e intervalo entre leituras.',
      'Ranking de veículos por pontuação, velocidade máxima e número de episódios.',
      'API REST com Spring Boot, interface Angular e testes automatizados.',
    ],
    stack: ['Java', 'Spring Boot', 'Angular', 'JUnit'],
    repository: 'https://github.com/eduardofelipe0/analise-velocidade',
    demo: '',
    coverImage: velocidadeDashboard,
    screenshots: [
      {
        src: velocidadeImportacao,
        alt: 'Tela inicial de importação do Sistema de Análise de Velocidade.',
        label: 'Importação do CSV',
        description:
          'Tela de envio do arquivo CSV para iniciar o processamento das leituras.',
      },
      {
        src: velocidadeDashboard,
        alt: 'Painel com resumo e ranking do Sistema de Análise de Velocidade.',
        label: 'Resumo e ranking',
        description:
          'Visão geral da análise com totais de leituras, episódios identificados e ranking dos veículos.',
      },
      {
        src: velocidadeEpisodios,
        alt: 'Tabela de episódios identificados no Sistema de Análise de Velocidade.',
        label: 'Episódios identificados',
        description:
          'Tabela com os episódios de excesso, duração, velocidade máxima, gravidade e pontuação.',
      },
      {
        src: velocidadeInvalidas,
        alt: 'Tabela de linhas inválidas no Sistema de Análise de Velocidade.',
        label: 'Linhas inválidas',
        description:
          'Registros ignorados durante o processamento, com o motivo de cada inconsistência.',
      },
    ],
  },
  {
    id: 'portaria',
    number: '02',
    title: 'Sistema de Controle de Portaria',
    category: 'Aplicação web · Segurança',
    icon: 'shield',
    theme: 'teal',
    description:
      'Aplicação web para gerenciamento de entradas, objetos e usuários, com autenticação, controle de acesso e acompanhamento operacional.',
    features: [
      'Autenticação e autorização por perfil de acesso.',
      'Cadastro, validação e persistência de veículos, objetos e usuários.',
      'Painel de acompanhamento com indicadores e acessos rápidos.',
      'Configuração de credenciais fora do código e testes de serviços.',
    ],
    stack: ['Java', 'Spring Boot', 'Thymeleaf', 'MySQL', 'Spring Security', 'Bootstrap'],
    repository: 'https://github.com/eduardofelipe0/controle-portaria',
    demo: '',
    coverImage: portariaVisaoGeral,
    screenshots: [
      {
        src: portariaLogin,
        alt: 'Tela de login do Sistema de Controle de Portaria.',
        label: 'Tela de login',
        description:
          'Página de autenticação do sistema com acesso protegido por usuário e senha.',
      },
      {
        src: portariaVisaoGeral,
        alt: 'Painel principal do Sistema de Controle de Portaria.',
        label: 'Visão geral',
        description:
          'Dashboard principal com indicadores, atalhos e visão resumida da operação da portaria.',
      },
      {
        src: portariaVeiculos,
        alt: 'Tela de listagem de veículos do Sistema de Controle de Portaria.',
        label: 'Controle de veículos',
        description:
          'Listagem de registros de entrada e saída de veículos com filtros, status e ações.',
      },
      {
        src: portariaNovaEntrada,
        alt: 'Tela de cadastro de nova entrada do Sistema de Controle de Portaria.',
        label: 'Registro de entrada',
        description:
          'Formulário para cadastrar a movimentação de veículos com validações e campos obrigatórios.',
      },
    ],
  },
  {
    id: 'dsgov',
    number: '03',
    title: 'django-dsgov',
    category: 'Open source · Biblioteca',
    icon: 'package',
    theme: 'purple',
    description:
      'Contribuição como coautor de uma biblioteca Python para integração do Design System GOV.BR com projetos Django.',
    features: [
      'Integração do Design System GOV.BR ao ecossistema Django.',
      'Reutilização de componentes e recursos de interface.',
      'Colaboração em um projeto open source distribuído como pacote Python.',
    ],
    stack: ['Python', 'Django', 'HTML', 'Open Source', 'PyPI'],
    repository: '',
    demo: 'https://pypi.org/project/django-dsgov/',
    demoLabel: 'Ver no PyPI',
  },
];
