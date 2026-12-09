// Informações públicas do perfil. Campos vazios não geram links.
export const profile = {
  name: 'Eduardo Felipe da Silva',
  displayName: 'Eduardo Felipe',
  role: 'Desenvolvedor Back-End',
  specialization: 'Experiência Full-Stack',
  location: 'Cabo de Santo Agostinho, PE · Brasil',
  email: 'du.felipesilva@gmail.com',
  github: 'https://github.com/eduardofelipe0',
  linkedin: 'https://www.linkedin.com/in/eduardo-fsilva/',
  resume: 'curriculo.pdf',
  photo: '', // Opcional: arquivo em public/
};

export const navigation = [
  { id: 'inicio', label: 'Início' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'tecnologias', label: 'Tecnologias' },
  { id: 'experiencia', label: 'Experiência' },
  { id: 'projetos', label: 'Projetos' },
  { id: 'formacao', label: 'Formação' },
];

export function publicFile(path) {
  return `${import.meta.env.BASE_URL}${path}`;
}
