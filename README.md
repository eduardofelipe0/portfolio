# Eduardo Felipe | Portfólio

Portfólio profissional de uma página, com foco em desenvolvimento back-end e experiência Full-Stack. Construído em React, JavaScript, Vite e CSS puro, com componentes reutilizáveis, navegação responsiva e conteúdo separado em arquivos de dados.

## Executar localmente

Pré-requisito: Node.js 22 ou superior (ou uma versão compatível com o Vite instalado), npm e acesso ao registro npm para instalar dependências.

Extraia o ZIP e abra a pasta `portfolio` no VS Code. No terminal, execute:

```powershell
npm install
npm run dev
```

Abra o endereço indicado no terminal (geralmente `http://localhost:5173`).

**Se você já criou um projeto Vite:** faça backup dele. Você pode usar este projeto independente em outra pasta, ou substituir apenas `src/`, `public/` e `index.html` do projeto original pelo conteúdo deste pacote, preservando seu `package.json`, seu `package-lock.json` e suas configurações do Vite/ESLint. Nesse segundo caso, rode `npm run dev` na pasta original. Não é necessário instalar Lucide: os ícones deste projeto são SVG locais.

## Personalização antes de publicar

1. O e-mail, GitHub e LinkedIn já estão configurados em `src/data/profile.js`. Revise os dados públicos antes de publicar.
2. O currículo de uma página já está em `public/curriculo.pdf`, em uma cópia sem o telefone pessoal. Você pode substituí-lo por uma versão atualizada. Não publique informações que deseja manter privadas.
3. Opcional: coloque sua foto em `public/foto.jpg` e defina `photo: 'foto.jpg'`. Sem foto, a seção inicial exibe um painel de código ilustrativo.
4. Em `src/data/projects.js`, confirme descrições, tecnologias e adicione URLs reais nos campos `repository` e `demo`. Um projeto pode ter apenas um link ou nenhum. Os cartões usam ilustrações de interface, não capturas de tela dos sistemas reais. Verifique se é permitido publicar informações de projetos profissionais.
5. As experiências, empresas e períodos foram preenchidos a partir dos currículos. Revise `src/data/experience.js` e `src/data/education.js` (formação e cursos). Datas e instituições emissoras dos cursos não foram informadas, por isso não foram inventadas. A duração de 10 meses do estágio de TI segue o currículo do LinkedIn.
6. Ajuste os conhecimentos em `src/data/skills.js` e os textos de apresentação em `src/sections/Hero/Hero.jsx` e `src/sections/About/About.jsx`. React foi identificado como aprendizado, não experiência profissional.
7. Edite a descrição e o título do navegador em `index.html`, se necessário.

## Arquitetura

```text
portfolio/
├── public/               # favicon e futuros arquivos públicos
├── src/
│   ├── assets/images/    # espaço para imagens importadas
│   ├── components/       # Header, Footer, Icon, ProjectCard, SectionTitle
│   ├── data/             # perfil, projetos, tecnologias, experiências
│   ├── sections/         # Hero, About, Skills, Experience, Projects, Education, Contact
│   ├── App.jsx           # composição da página
│   ├── App.css           # estrutura da aplicação
│   ├── index.css         # variáveis CSS e estilos globais
│   └── main.jsx          # inicialização do React
├── index.html
├── eslint.config.js
├── vite.config.js
└── package.json
```

## Como o código funciona

- `main.jsx` cria a raiz React e renderiza `App`.
- `App.jsx` reúne as seções na ordem em que aparecem na página.
- Componentes são funções que retornam JSX. `ProjectCard` recebe `project` como prop; `SectionTitle` recebe título, número e descrição. Isso permite reutilizar a estrutura sem copiar o código.
- `map()` converte os arrays de dados em componentes e listas. A prop `key` identifica os elementos de cada lista.
- Renderização condicional (`&&` e ternário) exibe links somente quando há valores configurados.
- O menu móvel e os detalhes dos projetos usam `details` e `summary`, elementos HTML nativos. Eventos React fecham o menu quando o usuário escolhe uma seção ou pressiona Escape. Não há necessidade de estado React para essas interações simples.
- `publicFile()` combina o caminho público com `import.meta.env.BASE_URL`, permitindo disponibilizar a aplicação em uma subpasta de hospedagem estática.
- CSS Grid, Flexbox e media queries adaptam a interface para telas menores. As cores e tipografia estão centralizadas em `src/index.css`.

## Verificação e versão de produção

```powershell
npm run lint
npm run build
npm run preview
```

O build gera `dist/`, que não deve ser versionado. `preview` serve o build localmente. Confira a navegação, links, download do currículo e responsividade antes da publicação.

**Estado da entrega:** o código JSX foi verificado com um transpiler local e a interface foi inspecionada em uma prévia de navegador com runtime React disponível offline. A versão inicial passou no ESLint e build no computador do autor. Nesta atualização, valide novamente localmente com os comandos acima; o registro npm não estava acessível no ambiente de criação. O `package-lock.json` será criado pelo npm na primeira instalação; inclua-o no Git depois de validar. A fonte pode variar quando o Google Fonts não estiver acessível (há fontes alternativas no CSS).

## Publicação

Após preencher os dados pessoais e validar os comandos, crie um repositório vazio no GitHub. Na pasta do projeto:

```powershell
git init
git add .
git commit -m "feat: cria portfólio profissional em React"
git branch -M main
git remote add origin URL_DO_SEU_REPOSITORIO
git push -u origin main
```

Se já houver um repositório Git, não repita `git init` nem `git remote add` sem verificar a configuração atual.

Na Vercel, importe o repositório, selecione Vite (se necessário), use `npm run build` e diretório de saída `dist`. A publicação também pode ser feita em um serviço estático como GitHub Pages, publicando a pasta `dist` com um fluxo de deploy. O `base: './'` do Vite permite os recursos relativos para este site de página única.

Nenhum backend ou banco de dados é necessário. Os links de contato são links diretos; não há formulário de envio nem serviço de e-mail configurado.

## Atualização da seção de projetos

A seção de projetos agora utiliza capturas reais das aplicações `analise-velocidade` e `controle-portaria`.
Os cards exibem uma imagem de capa e um botão **Ver telas**, que abre uma galeria com miniaturas e descrição das funcionalidades mostradas em cada tela.
