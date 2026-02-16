export interface Meta {
  id?: number;
  descricao: string;
  valorAlvo: number;
  valorAtual: number;
  dataInicio: Date;
  dataFim: Date;
  progresso?: number;
}
