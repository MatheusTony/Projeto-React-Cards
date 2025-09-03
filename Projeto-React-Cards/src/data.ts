export interface CardData {
  id: number;
  nome: string;
  idade: string;
  cidade: string;
  github: string;
  imagemUrl: string;
}

export const alunos: CardData[] = [
  {
    id: 1,
    nome: "Matheus José Ferreira Viana",
    idade: "20",
    cidade: "Palmas-TO",
    github: "https://github.com/MatheusTony",
    imagemUrl:"/src/assets/minhafoto.jpg",
  },
  {
    id: 2,
    nome: "Gabriel Lopes Nascimento",
    idade: "20",
    cidade: "Palmas-TO",
    github: "https://github.com/GabrielLopes930",
    imagemUrl:"/src/assets/imagemGabriel.jpg",
  },
  {
    id: 3,
    nome: "Magno Vinicius Coelho Lima",
    idade: "20",
    cidade: "Palmas-TO",
    github: "https://github.com/conde1212rwer",
    imagemUrl:"/src/assets/imagemMagno.jpg",

  }
];