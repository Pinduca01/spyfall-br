export interface Location {
  id: string
  name: string
  roles: string[]
}

export interface LocationPack {
  id: number
  slug: string
  name: string
  locations: Location[]
}

/** Pacote padrão com tempero brasileiro (~30 locais, 5–7 papéis cada). */
export const PACK_BRASIL: LocationPack = {
  id: 0,
  slug: 'brasil',
  name: 'Brasil',
  locations: [
    {
      id: 'padaria',
      name: 'Padaria',
      roles: ['Padeiro', 'Caixa', 'Cliente', 'Entregador', 'Açougueiro', 'Confeiteiro'],
    },
    {
      id: 'churrascaria',
      name: 'Churrascaria',
      roles: ['Churrasqueiro', 'Garçom', 'Cliente', 'Caixa', 'Sommelier', 'Gerente', 'Passador'],
    },
    {
      id: 'praia',
      name: 'Praia',
      roles: ['Banhista', 'Salva-vidas', 'Vendedor ambulante', 'Surfista', 'Fotógrafo', 'Barraqueiro'],
    },
    {
      id: 'estadio',
      name: 'Estádio de futebol',
      roles: ['Jogador', 'Árbitro', 'Torcedor', 'Técnico', 'Vendedor de cerveja', 'Comentarista', 'Segurança'],
    },
    {
      id: 'igreja',
      name: 'Igreja',
      roles: ['Padre', 'Corista', 'Fiel', 'Organista', 'Zelador', 'Noivo'],
    },
    {
      id: 'hospital',
      name: 'Hospital',
      roles: ['Médico', 'Enfermeiro', 'Paciente', 'Cirurgião', 'Recepcionista', 'Paramédico', 'Visitante'],
    },
    {
      id: 'delegacia',
      name: 'Delegacia',
      roles: ['Delegado', 'Escrivão', 'Preso', 'Advogado', 'Investigador', 'Testemunha'],
    },
    {
      id: 'escola',
      name: 'Escola',
      roles: ['Professor', 'Aluno', 'Diretor', 'Merendeira', 'Porteiro', 'Inspetor', 'Faxineiro'],
    },
    {
      id: 'aviao',
      name: 'Avião',
      roles: ['Piloto', 'Comissário', 'Passageiro', 'Copiloto', 'Mecânico', 'Agente de bordo'],
    },
    {
      id: 'navio',
      name: 'Navio',
      roles: ['Capitão', 'Marinheiro', 'Passageiro', 'Cozinheiro', 'Timoneiro', 'Engenheiro naval'],
    },
    {
      id: 'banco',
      name: 'Banco',
      roles: ['Caixa', 'Cliente', 'Gerente', 'Segurança', 'Assaltante', 'Auditor'],
    },
    {
      id: 'shopping',
      name: 'Shopping',
      roles: ['Vendedor', 'Cliente', 'Segurança', 'Gerente de loja', 'Promotor', 'Faxineiro', 'Fotógrafo'],
    },
    {
      id: 'supermercado',
      name: 'Supermercado',
      roles: ['Caixa', 'Cliente', 'Repositor', 'Açougueiro', 'Gerente', 'Empacotador'],
    },
    {
      id: 'academia',
      name: 'Academia',
      roles: ['Personal', 'Aluno', 'Recepcionista', 'Instrutor de yoga', 'Nutricionista', 'Faxineiro'],
    },
    {
      id: 'circo',
      name: 'Circo',
      roles: ['Palhaço', 'Malabarista', 'Domador', 'Plateia', 'Mágico', 'Funâmbulo', 'Bilheteiro'],
    },
    {
      id: 'espaco',
      name: 'Estação espacial',
      roles: ['Comandante', 'Engenheiro', 'Cientista', 'Médico', 'Turista espacial', 'Piloto'],
    },
    {
      id: 'militar',
      name: 'Base militar',
      roles: ['General', 'Soldado', 'Médico militar', 'Cozinheiro', 'Piloto', 'Espião inimigo', 'Engenheiro'],
    },
    {
      id: 'cinema',
      name: 'Cinema',
      roles: ['Bilheteiro', 'Projectionista', 'Espectador', 'Pipoca', 'Gerente', 'Ator convidado'],
    },
    {
      id: 'hotel',
      name: 'Hotel',
      roles: ['Recepcionista', 'Hóspede', 'Camareira', 'Gerente', 'Porteiro', 'Chef', 'Segurança'],
    },
    {
      id: 'festajunina',
      name: 'Festa junina',
      roles: ['Festeiro', 'Dançarino de quadrilha', 'Barraca de doces', 'Padre', 'Noiva caipira', 'Tocador de sanfona'],
    },
    {
      id: 'carnaval',
      name: 'Carnaval',
      roles: ['Passista', 'Mestre-sala', 'Porta-bandeira', 'Folião', 'DJ', 'Segurança', 'Repórter'],
    },
    {
      id: 'boteco',
      name: 'Boteco',
      roles: ['Garçom', 'Cliente', 'Dono', 'Cozinheiro', 'Músico', 'Torcedor'],
    },
    {
      id: 'prisao',
      name: 'Prisão',
      roles: ['Preso', 'Carcereiro', 'Advogado', 'Visitante', 'Diretor', 'Cozinheiro'],
    },
    {
      id: 'universidade',
      name: 'Universidade',
      roles: ['Professor', 'Aluno', 'Bibliotecário', 'Reitor', 'Pesquisador', 'Faxineiro', 'Calouro'],
    },
    {
      id: 'cassino',
      name: 'Cassino',
      roles: ['Croupier', 'Jogador', 'Segurança', 'Gerente', 'Cantor', 'Bartender'],
    },
    {
      id: 'trem',
      name: 'Trem',
      roles: ['Maquinista', 'Passageiro', 'Cobrador', 'Fiscal', 'Vendedor', 'Guarda'],
    },
    {
      id: 'teatro',
      name: 'Teatro',
      roles: ['Ator', 'Diretor', 'Plateia', 'Camareira', 'Iluminador', 'Bilheteiro', 'Figurante'],
    },
    {
      id: 'restaurante',
      name: 'Restaurante',
      roles: ['Chef', 'Garçom', 'Cliente', 'Sommelier', 'Maître', 'Lavador de pratos'],
    },
    {
      id: 'spa',
      name: 'SPA',
      roles: ['Massagista', 'Cliente', 'Recepcionista', 'Esteticista', 'Gerente', 'Instrutor de meditação'],
    },
    {
      id: 'fazenda',
      name: 'Fazenda',
      roles: ['Fazendeiro', 'Peão', 'Veterinário', 'Turista', 'Caseiro', 'Tratorista', 'Cozinheira'],
    },
    {
      id: 'metro',
      name: 'Metrô',
      roles: ['Maquinista', 'Passageiro', 'Segurança', 'Músico de rua', 'Fiscal', 'Limpeza'],
    },
    {
      id: 'parque',
      name: 'Parque de diversões',
      roles: ['Operador de brinquedo', 'Visitante', 'Vendedor de algodão', 'Mascote', 'Segurança', 'Fotógrafo'],
    },
  ],
}

export const PACKS: LocationPack[] = [PACK_BRASIL]

export function getPack(packId: number): LocationPack {
  return PACKS.find((p) => p.id === packId) ?? PACK_BRASIL
}
