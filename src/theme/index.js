/* ==========================================================
   Acolhe — design system
   Única fonte de verdade das cores do aplicativo.
   Para mudar o tom de verde do app inteiro, edite aqui.
   ========================================================== */

export const cores = {
  /* Verdes da marca */
  verdeProfundo: '#1F3F32',
  verde: '#2B5443', // principal (cabeçalhos, botões, ícones ativos)
  verdeMedio: '#3E8465', // acentos, círculo da logo
  verdeClaro: '#A8D5BE', // textos secundários sobre fundo escuro
  verdeSuave: '#E3EEE6', // fundos de chips, ícones e seleção
  verdeBorda: '#CFE0D5',

  /* Complementares */
  creme: '#FBE3B8', // textos/ícones sobre verde escuro
  dourado: '#D4A56A', // anéis, destaques, títulos sobre verde
  pessego: '#EBCFB0', // cartão de resumo
  pessegoSuave: '#F7ECD9',

  /* Neutros */
  fundo: '#EFF0EE',
  superficie: '#FFFFFF',
  borda: '#DCE2DD',
  textoForte: '#1D3329',
  texto: '#3F5249',
  textoSuave: '#6B7D73',
  textoMudo: '#93A399',

  /* Estados */
  sucesso: '#3E8465',
  sucessoFundo: '#E3EEE6',
  alerta: '#9A6B2F',
  alertaFundo: '#F7ECD9',
  erro: '#B54A4A',
  erroFundo: '#FCE8E8',
  erroBorda: '#F0C4C4',

  branco: '#FFFFFF',
};

export const raios = { sm: 10, md: 16, lg: 22, xl: 30, pill: 999 };

export const sombra = {
  shadowColor: '#1F3F32',
  shadowOffset: { width: 0, height: 6 },
  shadowOpacity: 0.1,
  shadowRadius: 14,
  elevation: 4,
};

export default cores;
