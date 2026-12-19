export type ItemSlot = 'pescoco' | 'cabeca' | 'rosto' | 'patas' | 'costas' | 'corpo' | 'mao';

export interface SceneItem {
  id: string;
  slot: ItemSlot;
  nomeFalado: string;
}

export interface SceneData {
  id: number;
  nome: string;
  fundo: string;
  chao: string;
  objetos: string[];
  somAmbiente: string;
  item: SceneItem;
  itemAlternativo?: SceneItem;
  corDominante: string;
  corTexto: string;
  particulaTema:
    | 'poeira'
    | 'petalas'
    | 'areia'
    | 'neve'
    | 'palha'
    | 'folhas'
    | 'bolhas'
    | 'estrelas'
    | 'confete'
    | 'faiscas'
    | 'gotas'
    | 'outono'
    | 'dourado'
    | 'bandeirinhas'
    | 'brilho'
    | 'ovinhos'
    | 'giz'
    | 'baloes'
    | 'deserto'
    | 'zzz';
}

export interface CatProfile {
  id: 'pipoca' | 'fumaca' | 'caramelo';
  name: string;
  desc: string;
  x: number;
  base: string;
  alt: string;
  cream?: string;
  earIn: string;
  tilt: number;
  defaultScarf: number;
  pitch: number;
}

export const SCARF_PALETTE: { name: string; color: string }[] = [
  { name: 'Vermelho', color: '#c0273a' },
  { name: 'Mostarda', color: '#e2a323' },
  { name: 'Sálvia', color: '#8aa66a' },
  { name: 'Azul', color: '#3f78b5' },
  { name: 'Rosa', color: '#e58aa8' },
];

export const CATS: CatProfile[] = [
  {
    id: 'pipoca',
    name: 'Pipoca',
    desc: 'malhada',
    x: 410,
    base: '#f2e5cc',
    alt: '#7b4b2f',
    earIn: '#f0a7b5',
    tilt: 5,
    defaultScarf: 0,
    pitch: 520,
  },
  {
    id: 'fumaca',
    name: 'Fumaça',
    desc: 'cinza',
    x: 640,
    base: '#4d5260',
    alt: '#3d414d',
    earIn: '#ee98ad',
    tilt: -5,
    defaultScarf: 1,
    pitch: 330,
  },
  {
    id: 'caramelo',
    name: 'Caramelo',
    desc: 'laranja',
    x: 870,
    base: '#e48d3c',
    alt: '#c8701f',
    cream: '#f7ecd6',
    earIn: '#f4a9b6',
    tilt: -4,
    defaultScarf: 2,
    pitch: 440,
  },
];

export const SLOT_LABELS: Record<ItemSlot, string> = {
  pescoco: 'Pescoço',
  cabeca: 'Cabeça',
  rosto: 'Rosto',
  patas: 'Patas',
  costas: 'Costas',
  corpo: 'Corpo',
  mao: 'Mão',
};

export const SCENES: SceneData[] = [
  {
    id: 1,
    nome: 'Sala de casa',
    fundo: 'parede, janela, prateleira',
    chao: 'tapete listrado',
    objetos: ['vaso', 'planta', 'manta'],
    somAmbiente: 'relógio tic-tac suave',
    item: { id: 'cachecol', slot: 'pescoco', nomeFalado: 'cachecol' },
    corDominante: '#dde6e8',
    corTexto: '#1f2a2e',
    particulaTema: 'poeira',
  },
  {
    id: 2,
    nome: 'Jardim de flores',
    fundo: 'céu, cerca, arbustos',
    chao: 'grama com florzinhas',
    objetos: ['borboletas', 'regador', 'casinha de passarinho'],
    somAmbiente: 'passarinhos (chirps senoidais)',
    item: { id: 'coroa-flores', slot: 'cabeca', nomeFalado: 'coroa de flores' },
    corDominante: '#cfe9f7',
    corTexto: '#1e3528',
    particulaTema: 'petalas',
  },
  {
    id: 3,
    nome: 'Praia',
    fundo: 'céu, mar, barco longe',
    chao: 'areia com conchas',
    objetos: ['guarda-sol', 'balde', 'caranguejo'],
    somAmbiente: 'ondas (ruído filtrado lento)',
    item: { id: 'oculos-sol', slot: 'rosto', nomeFalado: 'óculos de sol' },
    corDominante: '#9bd8ec',
    corTexto: '#1c333d',
    particulaTema: 'areia',
  },
  {
    id: 4,
    nome: 'Neve',
    fundo: 'montanhas, pinheiros',
    chao: 'neve fofa',
    objetos: ['boneco de neve', 'trenó'],
    somAmbiente: 'vento suave, sininho',
    item: { id: 'gorro-pompom', slot: 'cabeca', nomeFalado: 'gorro com pompom' },
    itemAlternativo: { id: 'luvas', slot: 'patas', nomeFalado: 'luvas' },
    corDominante: '#d7e7f5',
    corTexto: '#1c2b3a',
    particulaTema: 'neve',
  },
  {
    id: 5,
    nome: 'Fazenda',
    fundo: 'celeiro, cerca, moinho',
    chao: 'terra/palha',
    objetos: ['galinha', 'feno', 'balde de leite'],
    somAmbiente: 'galinha cocoricó procedural, sininho de vaca',
    item: { id: 'chapeu-palha', slot: 'cabeca', nomeFalado: 'chapéu de palha' },
    corDominante: '#f2e0bd',
    corTexto: '#3a2a16',
    particulaTema: 'palha',
  },
  {
    id: 6,
    nome: 'Floresta',
    fundo: 'árvores altas, raios de luz',
    chao: 'folhas caídas',
    objetos: ['cogumelos', 'tronco', 'vaga-lumes'],
    somAmbiente: 'grilos, coruja longe',
    item: { id: 'mochilinha', slot: 'costas', nomeFalado: 'mochilinha' },
    corDominante: '#355c47',
    corTexto: '#edf5ee',
    particulaTema: 'folhas',
  },
  {
    id: 7,
    nome: 'Fundo do mar',
    fundo: 'água azul, bolhas',
    chao: 'areia do fundo, corais',
    objetos: ['peixinhos', 'baú', 'estrela-do-mar'],
    somAmbiente: 'bolhas (sine subindo), água abafada',
    item: { id: 'mascara-mergulho', slot: 'rosto', nomeFalado: 'máscara de mergulho' },
    corDominante: '#1f6f91',
    corTexto: '#eaf8fc',
    particulaTema: 'bolhas',
  },
  {
    id: 8,
    nome: 'Espaço',
    fundo: 'estrelas, planeta, lua',
    chao: 'superfície da lua',
    objetos: ['foguete', 'satélite', 'bandeira'],
    somAmbiente: 'blips eletrônicos suaves',
    item: { id: 'capacete-astronauta', slot: 'cabeca', nomeFalado: 'capacete de astronauta' },
    corDominante: '#1d2240',
    corTexto: '#eef0ff',
    particulaTema: 'estrelas',
  },
  {
    id: 9,
    nome: 'Circo',
    fundo: 'cortina, arquibancada',
    chao: 'picadeiro de serragem',
    objetos: ['argolas', 'bola grande', 'monociclo'],
    somAmbiente: 'caixa de música circense',
    item: { id: 'nariz-palhaco', slot: 'rosto', nomeFalado: 'nariz de palhaço' },
    itemAlternativo: { id: 'gravata-borboleta', slot: 'pescoco', nomeFalado: 'gravata borboleta' },
    corDominante: '#9c2c38',
    corTexto: '#fff5e6',
    particulaTema: 'confete',
  },
  {
    id: 10,
    nome: 'Cozinha',
    fundo: 'armários, janela',
    chao: 'piso quadriculado',
    objetos: ['panela', 'tigela de leite', 'relógio'],
    somAmbiente: 'panela borbulhando, timer',
    item: { id: 'avental', slot: 'corpo', nomeFalado: 'avental' },
    corDominante: '#f4e7cf',
    corTexto: '#2f2920',
    particulaTema: 'faiscas',
  },
  {
    id: 11,
    nome: 'Chuva na rua',
    fundo: 'nuvens, prédios baixos',
    chao: 'calçada com poças',
    objetos: ['poste', 'caixa de correio'],
    somAmbiente: 'chuva (ruído), trovão longe e fofo',
    item: { id: 'guarda-chuva', slot: 'mao', nomeFalado: 'guarda-chuva' },
    itemAlternativo: { id: 'capinha', slot: 'corpo', nomeFalado: 'capinha' },
    corDominante: '#788d9c',
    corTexto: '#f2f7fa',
    particulaTema: 'gotas',
  },
  {
    id: 12,
    nome: 'Outono no parque',
    fundo: 'árvores laranja',
    chao: 'folhas secas',
    objetos: ['banco', 'bicicleta encostada'],
    somAmbiente: 'folhas farfalhando',
    item: { id: 'lenco-xadrez', slot: 'pescoco', nomeFalado: 'lenço xadrez' },
    corDominante: '#e3b07d',
    corTexto: '#362112',
    particulaTema: 'outono',
  },
  {
    id: 13,
    nome: 'Castelo',
    fundo: 'torres, bandeiras',
    chao: 'pedra do pátio',
    objetos: ['escudo', 'tocha', 'dragãozinho dormindo'],
    somAmbiente: 'trombeta curta e fofa',
    item: { id: 'coroa-real', slot: 'cabeca', nomeFalado: 'coroa' },
    itemAlternativo: { id: 'capa', slot: 'costas', nomeFalado: 'capa' },
    corDominante: '#897a99',
    corTexto: '#f6f2fa',
    particulaTema: 'dourado',
  },
  {
    id: 14,
    nome: 'Festa junina',
    fundo: 'bandeirinhas, fogueira',
    chao: 'terra batida',
    objetos: ['barraca', 'balão de papel'],
    somAmbiente: 'sanfona procedural simples',
    item: { id: 'chapeu-junino', slot: 'cabeca', nomeFalado: 'chapéu de palha junino' },
    corDominante: '#2e3a59',
    corTexto: '#fff5dd',
    particulaTema: 'bandeirinhas',
  },
  {
    id: 15,
    nome: 'Natal',
    fundo: 'pinheiro decorado, janela com neve',
    chao: 'tapete vermelho',
    objetos: ['presentes', 'meias na lareira'],
    somAmbiente: 'sininhos, caixa de música',
    item: { id: 'gorro-noel', slot: 'cabeca', nomeFalado: 'gorro de Papai Noel' },
    corDominante: '#2d5342',
    corTexto: '#fdf3e7',
    particulaTema: 'brilho',
  },
  {
    id: 16,
    nome: 'Páscoa',
    fundo: 'jardim, cerca branca',
    chao: 'grama',
    objetos: ['ovinhos coloridos', 'cesta'],
    somAmbiente: 'passarinhos',
    item: { id: 'orelhas-coelho', slot: 'cabeca', nomeFalado: 'orelhas de coelho' },
    corDominante: '#dbeee2',
    corTexto: '#233b2e',
    particulaTema: 'ovinhos',
  },
  {
    id: 17,
    nome: 'Escola',
    fundo: 'lousa, mapa, estante',
    chao: 'piso de madeira',
    objetos: ['mochilas', 'globo', 'maçã na mesa'],
    somAmbiente: 'sino da escola',
    item: { id: 'mochilinha-escolar', slot: 'costas', nomeFalado: 'mochilinha escolar' },
    corDominante: '#e9dfc7',
    corTexto: '#2c2b26',
    particulaTema: 'giz',
  },
  {
    id: 18,
    nome: 'Parque de diversões',
    fundo: 'roda-gigante, barraquinhas',
    chao: 'calçada colorida',
    objetos: ['balões', 'pipoca'],
    somAmbiente: 'musiquinha de carrossel',
    item: { id: 'balao-mao', slot: 'mao', nomeFalado: 'balão' },
    corDominante: '#f7d9e3',
    corTexto: '#3a2230',
    particulaTema: 'baloes',
  },
  {
    id: 19,
    nome: 'Deserto',
    fundo: 'dunas, sol grande',
    chao: 'areia',
    objetos: ['cacto', 'oásis pequeno'],
    somAmbiente: 'vento, chocalho suave',
    item: { id: 'lenco-cabeca', slot: 'cabeca', nomeFalado: 'lenço na cabeça' },
    corDominante: '#f2cb8d',
    corTexto: '#3d2810',
    particulaTema: 'deserto',
  },
  {
    id: 20,
    nome: 'Volta pra casa',
    fundo: 'sala do início, luz de fim de tarde',
    chao: 'tapete',
    objetos: ['almofadas', 'tigelas de leite'],
    somAmbiente: 'relógio, ronrono',
    item: { id: 'pijama', slot: 'corpo', nomeFalado: 'pijama' },
    corDominante: '#d7a98a',
    corTexto: '#2c1d16',
    particulaTema: 'zzz',
  },
];

export function getActiveItem(scene: SceneData, useAlt: Record<number, boolean>): SceneItem {
  if (scene.itemAlternativo && useAlt[scene.id]) {
    return scene.itemAlternativo;
  }
  return scene.item;
}
