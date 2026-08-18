export type Polo = "aparecida" | "guaratingueta" | "cachoeira";

export type Romaria = {
  id: string;
  nome: string;
  origem: string;
  periodo: string;
  noites: number;
  polo: Polo;
  chegada: string;
  observacao: string;
};

export type Pousada = {
  id: string;
  nome: string;
  tipo: string;
  cidade: string;
  quartos: number;
  diaria: number;
  maiorGrupo: number;
  respondeEm: string;
  distancia: Record<Polo, number>;
  livres: Record<string, number>;
  selo: string;
};

export type Artigo = {
  id: string;
  titulo: string;
  linha: string;
  romaria: string;
  leitura: string;
};

export const POLOS: Record<Polo, { nome: string; cidade: string; sobre: string }> = {
  aparecida: {
    nome: "Santuário Nacional",
    cidade: "Aparecida",
    sobre: "O destino da maior parte das caravanas que sobem o Vale.",
  },
  guaratingueta: {
    nome: "Casa de Frei Galvão",
    cidade: "Guaratinguetá",
    sobre: "Quinze minutos de Aparecida e quase sempre fora do roteiro de um dia.",
  },
  cachoeira: {
    nome: "Canção Nova",
    cidade: "Cachoeira Paulista",
    sobre: "Acampamentos e encontros que enchem a cidade em fins de semana próprios.",
  },
};

export const ROMARIAS: Romaria[] = [
  {
    id: "r1",
    nome: "Romaria da Diocese de Campinas",
    origem: "Campinas e região",
    periodo: "11 a 13 de setembro",
    noites: 2,
    polo: "aparecida",
    chegada: "38 ônibus previstos, chegada na sexta à noite",
    observacao: "Grupo grande, entra e sai junto, precisa de casa que aceite bloco inteiro.",
  },
  {
    id: "r2",
    nome: "Última etapa do Caminho da Fé",
    origem: "Peregrinos a pé, etapa final",
    periodo: "17 a 20 de setembro",
    noites: 3,
    polo: "aparecida",
    chegada: "Chegam em duplas e trios, a pé, ao longo do dia",
    observacao: "Reservam a sequência de noites com semanas de antecedência.",
  },
  {
    id: "r3",
    nome: "Encontro na Canção Nova",
    origem: "Comunidades de todo o estado",
    periodo: "2 a 4 de outubro",
    noites: 2,
    polo: "cachoeira",
    chegada: "Vans e carros próprios, chegada ao longo da sexta",
    observacao: "Enche Cachoeira Paulista e transborda para Lorena e Canas.",
  },
  {
    id: "r4",
    nome: "Festa da Padroeira",
    origem: "Brasil inteiro",
    periodo: "10 a 12 de outubro",
    noites: 2,
    polo: "aparecida",
    chegada: "O fim de semana mais cheio do ano na região",
    observacao: "Quem não reservou em agosto dorme longe ou não dorme.",
  },
  {
    id: "r5",
    nome: "Romaria de Frei Galvão",
    origem: "Paróquias do Vale e do litoral norte",
    periodo: "23 a 25 de outubro",
    noites: 2,
    polo: "guaratingueta",
    chegada: "Caravanas menores, muita gente de ida e volta no mesmo dia",
    observacao: "A romaria com mais espaço para virar duas noites em vez de uma.",
  },
  {
    id: "r6",
    nome: "Romaria dos Motoristas",
    origem: "Sindicatos e associações de estrada",
    periodo: "6 a 8 de novembro",
    noites: 1,
    polo: "aparecida",
    chegada: "Chegada de madrugada, saída no fim da tarde de domingo",
    observacao: "Uma noite só, mas concentrada num raio curto do santuário.",
  },
];

export const POUSADAS: Pousada[] = [
  {
    id: "p1",
    nome: "Recanto das Palmeiras",
    tipo: "Pousada",
    cidade: "Aparecida",
    quartos: 24,
    diaria: 210,
    maiorGrupo: 48,
    respondeEm: "responde em até 2h",
    distancia: { aparecida: 0.8, guaratingueta: 13, cachoeira: 42 },
    livres: { r1: 9, r2: 14, r3: 22, r4: 2, r5: 18, r6: 11 },
    selo: "Aceita caravana inteira",
  },
  {
    id: "p2",
    nome: "Hospedaria Monte Carmelo",
    tipo: "Casa de retiro",
    cidade: "Aparecida",
    quartos: 40,
    diaria: 165,
    maiorGrupo: 80,
    respondeEm: "responde no mesmo dia",
    distancia: { aparecida: 1.6, guaratingueta: 14, cachoeira: 44 },
    livres: { r1: 26, r2: 30, r3: 38, r4: 6, r5: 33, r6: 21 },
    selo: "Refeição para grupo",
  },
  {
    id: "p3",
    nome: "Casa do Peregrino Boa Vista",
    tipo: "Albergue",
    cidade: "Roseira",
    quartos: 16,
    diaria: 95,
    maiorGrupo: 12,
    respondeEm: "responde em até 4h",
    distancia: { aparecida: 9.4, guaratingueta: 21, cachoeira: 51 },
    livres: { r1: 12, r2: 3, r3: 15, r4: 4, r5: 14, r6: 9 },
    selo: "Etapa do Caminho da Fé",
  },
  {
    id: "p4",
    nome: "Pousada Serra do Quebra-Cangalha",
    tipo: "Pousada",
    cidade: "Cachoeira Paulista",
    quartos: 18,
    diaria: 240,
    maiorGrupo: 20,
    respondeEm: "responde em até 2h",
    distancia: { aparecida: 41, guaratingueta: 30, cachoeira: 2.1 },
    livres: { r1: 17, r2: 18, r3: 1, r4: 12, r5: 16, r6: 15 },
    selo: "Café até as 10h",
  },
  {
    id: "p5",
    nome: "Hotel Vale Aberto",
    tipo: "Hotel",
    cidade: "Guaratinguetá",
    quartos: 52,
    diaria: 275,
    maiorGrupo: 60,
    respondeEm: "responde na hora",
    distancia: { aparecida: 12, guaratingueta: 1.2, cachoeira: 33 },
    livres: { r1: 31, r2: 36, r3: 44, r4: 8, r5: 5, r6: 28 },
    selo: "Estacionamento de ônibus",
  },
  {
    id: "p6",
    nome: "Casa Santa Clara",
    tipo: "Pousada",
    cidade: "Guaratinguetá",
    quartos: 12,
    diaria: 190,
    maiorGrupo: 14,
    respondeEm: "responde em até 6h",
    distancia: { aparecida: 13, guaratingueta: 0.9, cachoeira: 34 },
    livres: { r1: 8, r2: 9, r3: 11, r4: 3, r5: 2, r6: 7 },
    selo: "Quarto para família",
  },
  {
    id: "p7",
    nome: "Pousada Porto do Vale",
    tipo: "Pousada",
    cidade: "Potim",
    quartos: 20,
    diaria: 150,
    maiorGrupo: 24,
    respondeEm: "responde em até 4h",
    distancia: { aparecida: 6.2, guaratingueta: 8.5, cachoeira: 47 },
    livres: { r1: 15, r2: 16, r3: 19, r4: 5, r5: 12, r6: 13 },
    selo: "Traslado até o santuário",
  },
  {
    id: "p8",
    nome: "Hospedaria do Cruzeiro",
    tipo: "Hospedaria",
    cidade: "Lorena",
    quartos: 28,
    diaria: 175,
    maiorGrupo: 36,
    respondeEm: "responde no mesmo dia",
    distancia: { aparecida: 26, guaratingueta: 15, cachoeira: 17 },
    livres: { r1: 22, r2: 24, r3: 6, r4: 14, r5: 20, r6: 25 },
    selo: "Meio caminho entre os três polos",
  },
  {
    id: "p9",
    nome: "Chácara Nossa Senhora do Rosário",
    tipo: "Casa de retiro",
    cidade: "Canas",
    quartos: 34,
    diaria: 130,
    maiorGrupo: 70,
    respondeEm: "responde em até 12h",
    distancia: { aparecida: 31, guaratingueta: 19, cachoeira: 11 },
    livres: { r1: 29, r2: 31, r3: 4, r4: 19, r5: 27, r6: 30 },
    selo: "Aceita caravana inteira",
  },
  {
    id: "p10",
    nome: "Pousada Alto da Basílica",
    tipo: "Pousada",
    cidade: "Aparecida",
    quartos: 14,
    diaria: 320,
    maiorGrupo: 16,
    respondeEm: "responde na hora",
    distancia: { aparecida: 0.4, guaratingueta: 14, cachoeira: 43 },
    livres: { r1: 4, r2: 7, r3: 12, r4: 0, r5: 10, r6: 3 },
    selo: "A pé até a portaria",
  },
];

export const ARTIGOS: Artigo[] = [
  {
    id: "a1",
    titulo: "O que muda na cidade no fim de semana da Padroeira",
    linha: "Horários das missas, ruas fechadas e onde ainda sobra cama a dez minutos do santuário.",
    romaria: "r4",
    leitura: "4 min de leitura",
  },
  {
    id: "a2",
    titulo: "Últimos três dias do Caminho da Fé, etapa por etapa",
    linha: "Onde cada peregrino costuma parar para dormir e o que abre cedo o suficiente para o café.",
    romaria: "r2",
    leitura: "7 min de leitura",
  },
  {
    id: "a3",
    titulo: "Frei Galvão em Guaratinguetá, e por que quase ninguém dorme lá",
    linha: "A romaria cabe num dia, e é justamente por isso que a segunda noite é fácil de vender.",
    romaria: "r5",
    leitura: "5 min de leitura",
  },
];
