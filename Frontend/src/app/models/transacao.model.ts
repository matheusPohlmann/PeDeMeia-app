export interface Transacao {
  id?: number;
  descricao: string;
  valor: number;
  data: Date;
  categoria?: CategoriaTransacao | null;
  categoriaPersonalizadaId?: number | null;
}

export enum CategoriaTransacao {
  // Receitas
  Salario = 0,
  FreelanceTrabalhoExtra = 1,
  Investimentos = 2,
  OutrasReceitas = 3,
  ResgateDinheiroGuardado = 4,
  
  // Gastos Fixos
  Moradia = 5,
  ContasConsumo = 6,
  Educacao = 7,
  Saude = 8,
  
  // Transporte
  Combustivel = 9,
  TransportePublico = 10,
  AplicativosViagem = 11,
  ManutencaoVeicular = 12,
  
  // Alimentação
  Supermercado = 13,
  RestaurantesDelivery = 14,
  
  // Estilo de Vida
  Assinaturas = 15,
  CuidadosPessoais = 16,
  HobbiesEntretenimento = 17,
  Compras = 18,
  
  // Imprevistos
  SaudeOcasional = 19,
  PresentesDoacoes = 20,
  TarifasBancarias = 21,
  
  // Futuro
  ReservaEmergencia = 22,
  InvestimentosFuturo = 23,
  Previdencia = 24,
  DinheiroGuardado = 25
}

export const CategoriasLabels: { [key in CategoriaTransacao]: { label: string; icon: string; tipo: 'receita' | 'despesa' | 'guardado' } } = {
  // Receitas
  [CategoriaTransacao.Salario]: { label: 'Salário', icon: '💰', tipo: 'receita' },
  [CategoriaTransacao.FreelanceTrabalhoExtra]: { label: 'Freelance/Trabalho Extra', icon: '💼', tipo: 'receita' },
  [CategoriaTransacao.Investimentos]: { label: 'Investimentos', icon: '📈', tipo: 'receita' },
  [CategoriaTransacao.OutrasReceitas]: { label: 'Outras Receitas', icon: '💵', tipo: 'receita' },
  [CategoriaTransacao.ResgateDinheiroGuardado]: { label: 'Resgate de Dinheiro Guardado', icon: '🏦', tipo: 'receita' },
  
  // Gastos Fixos
  [CategoriaTransacao.Moradia]: { label: 'Moradia (Aluguel/Prestação)', icon: '🏠', tipo: 'despesa' },
  [CategoriaTransacao.ContasConsumo]: { label: 'Contas (Luz/Água/Gás/Internet)', icon: '📱', tipo: 'despesa' },
  [CategoriaTransacao.Educacao]: { label: 'Educação', icon: '📚', tipo: 'despesa' },
  [CategoriaTransacao.Saude]: { label: 'Saúde (Plano/Medicamentos)', icon: '🏥', tipo: 'despesa' },
  
  // Transporte
  [CategoriaTransacao.Combustivel]: { label: 'Combustível/Estacionamento', icon: '⛽', tipo: 'despesa' },
  [CategoriaTransacao.TransportePublico]: { label: 'Transporte Público', icon: '🚇', tipo: 'despesa' },
  [CategoriaTransacao.AplicativosViagem]: { label: 'Uber/99/Cabify', icon: '🚗', tipo: 'despesa' },
  [CategoriaTransacao.ManutencaoVeicular]: { label: 'Manutenção Veicular (IPVA/Seguro)', icon: '🔧', tipo: 'despesa' },
  
  // Alimentação
  [CategoriaTransacao.Supermercado]: { label: 'Supermercado/Feira', icon: '🛒', tipo: 'despesa' },
  [CategoriaTransacao.RestaurantesDelivery]: { label: 'Restaurantes/Delivery', icon: '🍔', tipo: 'despesa' },
  
  // Estilo de Vida
  [CategoriaTransacao.Assinaturas]: { label: 'Assinaturas (Netflix/Spotify/Academia)', icon: '📺', tipo: 'despesa' },
  [CategoriaTransacao.CuidadosPessoais]: { label: 'Cuidados Pessoais', icon: '💇', tipo: 'despesa' },
  [CategoriaTransacao.HobbiesEntretenimento]: { label: 'Hobbies/Entretenimento', icon: '🎨', tipo: 'despesa' },
  [CategoriaTransacao.Compras]: { label: 'Compras (Roupas/Eletrônicos)', icon: '🛍️', tipo: 'despesa' },
  
  // Imprevistos
  [CategoriaTransacao.SaudeOcasional]: { label: 'Saúde Ocasional (Emergências)', icon: '⚕️', tipo: 'despesa' },
  [CategoriaTransacao.PresentesDoacoes]: { label: 'Presentes/Doações', icon: '🎁', tipo: 'despesa' },
  [CategoriaTransacao.TarifasBancarias]: { label: 'Tarifas Bancárias/Juros', icon: '🏦', tipo: 'despesa' },
  
  // Futuro
  [CategoriaTransacao.ReservaEmergencia]: { label: 'Reserva de Emergência', icon: '🛡️', tipo: 'despesa' },
  [CategoriaTransacao.InvestimentosFuturo]: { label: 'Investimentos Futuro', icon: '💎', tipo: 'despesa' },
  [CategoriaTransacao.Previdencia]: { label: 'Aposentadoria/Previdência', icon: '🏖️', tipo: 'despesa' },
  [CategoriaTransacao.DinheiroGuardado]: { label: 'Dinheiro Guardado', icon: '💰', tipo: 'guardado' }
};

