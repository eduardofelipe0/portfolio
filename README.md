# Portfólio Profissional — Eduardo Felipe da Silva

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

Portfólio profissional desenvolvido com React, JavaScript e Vite para apresentar minha trajetória como desenvolvedor de software, minhas competências técnicas, experiências profissionais e projetos.

Sou bacharel em Ciência da Computação pela Universidade Federal Rural de Pernambuco (UFRPE), com dois anos de experiência em desenvolvimento Full-Stack, atuando na construção e manutenção de aplicações web. Tenho foco em desenvolvimento Back-End com Python, Django, Java e Spring Boot, além de experiência com tecnologias Front-End e bancos de dados relacionais.

## Portfólio online

**[Acessar portfólio — eduardo-felipe.vercel.app](https://eduardo-felipe.vercel.app)**

## Tecnologias utilizadas

| Tecnologia | Aplicação no projeto |
| --- | --- |
| React | Construção da interface e componentização |
| JavaScript | Gerenciamento de estado, eventos e renderização dinâmica |
| Vite | Ambiente de desenvolvimento e build de produção |
| HTML5 e JSX | Estrutura semântica da interface |
| CSS3 | Estilização, responsividade, Flexbox, Grid e transições |
| SVG e WebP | Ícones e imagens das aplicações apresentadas |
| ESLint | Análise estática e padronização do código |
| Git e GitHub | Controle de versão e gerenciamento do código-fonte |
| Vercel | Hospedagem em produção e deploy automatizado |

## Funcionalidades

- Apresentação profissional com resumo da trajetória e competências técnicas.
- Seção de experiências profissionais, formação acadêmica e certificações.
- Projetos em destaque com descrição, funcionalidades, tecnologias e links para os repositórios.
- Galerias interativas com capturas reais das aplicações, miniaturas e legendas descritivas.
- Download do currículo em PDF e acesso aos canais de contato profissionais.
- Layout responsivo, menu adaptado para dispositivos móveis e navegação entre seções.
- Recursos de acessibilidade, incluindo navegação por teclado, textos alternativos e foco visível.

## Projetos em destaque

| Projeto | Descrição | Tecnologias |
| --- | --- | --- |
| [Sistema de Análise de Velocidade](https://github.com/eduardofelipe0/analise-velocidade) | Processamento de arquivos CSV, identificação de episódios de excesso de velocidade e ranking de veículos por pontuação. | Java, Spring Boot, Angular, JUnit |
| [Sistema de Controle de Portaria](https://github.com/eduardofelipe0/controle-portaria) | Gerenciamento de entradas, objetos e usuários, com autenticação e controle de acesso por perfil. | Java, Spring Boot, Spring Security, Thymeleaf, MySQL, Bootstrap |
| [django-dsgov](https://pypi.org/project/django-dsgov/) | Biblioteca open source para integração do Design System GOV.BR a aplicações Django, desenvolvida em coautoria. | Python, Django, HTML |

## Arquitetura do projeto

A aplicação é estruturada em componentes reutilizáveis e seções independentes, com os dados profissionais separados da camada de apresentação. Essa organização facilita a manutenção, a atualização do conteúdo e a evolução da interface.

```text
portfolio/
├── public/                # Currículo em PDF e favicon
├── src/
│   ├── assets/images/     # Capturas de tela dos projetos
│   ├── components/        # Componentes reutilizáveis da interface
│   ├── data/              # Perfil, tecnologias, experiências e projetos
│   ├── sections/          # Seções do portfólio
│   ├── App.jsx            # Composição da aplicação
│   ├── App.css            # Estilos da estrutura principal
│   ├── index.css          # Estilos globais e variáveis CSS
│   └── main.jsx           # Ponto de entrada da aplicação
├── index.html
├── eslint.config.js
├── vite.config.js
├── package.json
├── package-lock.json
└── README.md
```

O projeto funciona como uma aplicação de página única (SPA), com navegação por âncoras. Não depende de um servidor Back-End ou banco de dados para sua execução.

## Execução local

### Pré-requisitos

- Git
- Node.js (versão LTS compatível com o Vite 6, como Node.js 22)
- npm

Clone o repositório e instale as dependências:

```bash
git clone https://github.com/eduardofelipe0/portfolio.git
cd portfolio
npm install
```

Inicie o ambiente de desenvolvimento:

```bash
npm run dev
```

Acesse o endereço informado no terminal, normalmente `http://localhost:5173`.

## Qualidade de código e build

| Comando | Descrição |
| --- | --- |
| `npm run lint` | Verifica o código JavaScript e JSX com ESLint. |
| `npm run build` | Gera a versão otimizada para produção na pasta `dist/`. |
| `npm run preview` | Permite visualizar localmente o build de produção. |

## Deploy

A aplicação está hospedada na [Vercel](https://vercel.com/), com integração ao GitHub e deploy automatizado a partir das alterações enviadas à branch principal (`main`).

O processo de publicação inclui a instalação das dependências, a execução do comando `npm run build` e a disponibilização dos arquivos estáticos gerados na pasta `dist/`, com acesso via HTTPS.

## Contato

**Eduardo Felipe da Silva**  
Desenvolvedor Back-End | Experiência Full-Stack

- [Portfólio](https://eduardo-felipe.vercel.app)
- [LinkedIn](https://www.linkedin.com/in/eduardo-fsilva/)
- [GitHub](https://github.com/eduardofelipe0)
- [E-mail](mailto:du.felipesilva@gmail.com)
- [Currículo profissional (PDF)](public/curriculo.pdf)
