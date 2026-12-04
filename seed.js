// Dados iniciais: usados uma única vez pelo botão "Carregar dados iniciais" (aba Usuários).
export const SEED = {
 "demandas": [
  {
   "id": "d01",
   "data": {
    "ordem": 1,
    "area": "DW",
    "nome": "GLPI",
    "desc": "Existe um DW com os chamados do GLPI da empresa.",
    "importante": "Validar os dados de acordo com o GLPI: pegar exemplos reais e verificar se os valores estão condizentes com a realidade.",
    "respExterno": "Dayana Batista (Projetos)"
   }
  },
  {
   "id": "d02",
   "data": {
    "ordem": 2,
    "area": "DW",
    "nome": "Fluxo Clientes (Virtual Gate)",
    "desc": "Solicitação de criação de um DW de Fluxo, que pode entrar no DW Vendas.",
    "importante": "Validar os dados de acordo com o Virtual Gate e, antes de substituir, criar um backup do painel que for usar a nova fonte.",
    "respExterno": "Dayana Batista (Projetos)"
   }
  },
  {
   "id": "d03",
   "data": {
    "ordem": 3,
    "area": "DW",
    "nome": "Vendas",
    "desc": "Monitorar e atualizar as bases de venda nos painéis existentes.",
    "importante": "Sempre validar os dados com a fonte oficial e sempre criar um backup do painel que for utilizar a nova base.",
    "respExterno": "Gabriel (Desenvolvimento)"
   }
  },
  {
   "id": "d04",
   "data": {
    "ordem": 4,
    "area": "Capacidade",
    "nome": "BHS",
    "desc": "Configuração e início do uso da capacidade paga.",
    "importante": "Antes de conectar, garantir que não seremos cobrados acima do valor da capacidade reservada. Se possível, configurar um bloqueio que trave o valor de forma fixa.",
    "respExterno": "Hudson (Infraestrutura)"
   }
  },
  {
   "id": "d05",
   "data": {
    "ordem": 5,
    "area": "Plataforma",
    "nome": "Power Tunning",
    "desc": "Ajuste das configurações e gestão de acessos.",
    "importante": "Ter uma rotina de remoção de demitidos e de usuários que não utilizam a plataforma: quem permanece 24 horas na plataforma é cobrado no mês.",
    "respExterno": "Não se aplica"
   }
  },
  {
   "id": "d06",
   "data": {
    "ordem": 6,
    "area": "GLPI",
    "nome": "BI",
    "desc": "Gestão de chamados e melhoria no fluxo.",
    "importante": "Todos os dias pela manhã, avaliar os chamados sem atribuição e priorizar o atendimento de acordo com a urgência da demanda.",
    "respExterno": "Não se aplica"
   }
  },
  {
   "id": "d07",
   "data": {
    "ordem": 7,
    "area": "Assistência",
    "nome": "Produtos",
    "desc": "Construção do painel de BI com indicadores de Assistência de Produtos.",
    "importante": "Solicitar a validação da área. A regra de negócio deve envolver as áreas de Produtos, Indicadores e BI.",
    "respExterno": "Ana Carolina (Inovação)"
   }
  },
  {
   "id": "d08",
   "data": {
    "ordem": 8,
    "area": "Gestão Franqueado",
    "nome": "Risco",
    "desc": "Construção do painel de BI com indicadores de risco de inadimplência do franqueado.",
    "importante": "Antes da formalização da entrega, a área deve ter validado as últimas alterações realizadas.",
    "respExterno": "José Renato (Gestão Franqueado)"
   }
  },
  {
   "id": "d09",
   "data": {
    "ordem": 9,
    "area": "Markup",
    "nome": "Local",
    "desc": "Tela de Markup por local do fornecedor (Nacional x Importado).",
    "importante": "Os dados estão sendo extraídos de forma manual; o próximo passo será automatizá-los.",
    "respExterno": "Não se aplica"
   }
  },
  {
   "id": "d10",
   "data": {
    "ordem": 10,
    "area": "Markup",
    "nome": "SSM",
    "desc": "Tela de Markup de lojas comparadas.",
    "importante": "Os dados desta página consideram apenas lojas comparadas em relação ao mesmo período do ano anterior.",
    "respExterno": "Não se aplica"
   }
  },
  {
   "id": "d11",
   "data": {
    "ordem": 11,
    "area": "Markup",
    "nome": "E-Commerce",
    "desc": "Construção do painel de BI com o Markup do E-Commerce.",
    "importante": "Os dados estão sendo extraídos de forma manual pelo E-Commerce; o próximo passo será automatizá-los.",
    "respExterno": "Yuji Ohasi (E-Commerce)"
   }
  }
 ],
 "pendencias": [
  {
   "id": "d01-p01",
   "data": {
    "demanda": "d01",
    "ordem": 1,
    "texto": "Criação da tabela de Entidades com a relação de códigos e descrição",
    "equipe": "TI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d01-p02",
   "data": {
    "demanda": "d01",
    "ordem": 2,
    "texto": "Trazer coluna com Tempo Líquido de Solução",
    "equipe": "TI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d01-p03",
   "data": {
    "demanda": "d01",
    "ordem": 3,
    "texto": "Trazer coluna com Dias Líquidos de Solução",
    "equipe": "TI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d01-p04",
   "data": {
    "demanda": "d01",
    "ordem": 4,
    "texto": "Subir a base de Entidade (Código | Descrição)",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d01-p05",
   "data": {
    "demanda": "d01",
    "ordem": 5,
    "texto": "Criar visualização geral dos dados do GLPI",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d01-p06",
   "data": {
    "demanda": "d01",
    "ordem": 6,
    "texto": "Criar visualizações de desdobramento dos chamados",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d02-p01",
   "data": {
    "demanda": "d02",
    "ordem": 1,
    "texto": "Análise da documentação fornecida pela Virtual Gate",
    "equipe": "TI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d02-p02",
   "data": {
    "demanda": "d02",
    "ordem": 2,
    "texto": "Integração e importação dos dados para o DW",
    "equipe": "TI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d02-p03",
   "data": {
    "demanda": "d02",
    "ordem": 3,
    "texto": "Criação da rotina de atualização (sugestão D-1)",
    "equipe": "TI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d02-p04",
   "data": {
    "demanda": "d02",
    "ordem": 4,
    "texto": "Disponibilização dos dados para consumo",
    "equipe": "TI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d02-p05",
   "data": {
    "demanda": "d02",
    "ordem": 5,
    "texto": "Validação dos dados DW x Virtual Gate",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d02-p06",
   "data": {
    "demanda": "d02",
    "ordem": 6,
    "texto": "Substituição da fonte nos painéis que contêm Fluxo",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d02-p07",
   "data": {
    "demanda": "d02",
    "ordem": 7,
    "texto": "Comunicação da mudança para o Comercial",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d03-p01",
   "data": {
    "demanda": "d03",
    "ordem": 1,
    "texto": "Validar a consulta do PMR de acordo com a consulta atual",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d03-p02",
   "data": {
    "demanda": "d03",
    "ordem": 2,
    "texto": "Inserir a consulta de PMR no Dashboard Comercial",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d03-p03",
   "data": {
    "demanda": "d03",
    "ordem": 3,
    "texto": "Mudar as consultas de venda do painel de SSS",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d03-p04",
   "data": {
    "demanda": "d03",
    "ordem": 4,
    "texto": "Mudar a consulta de vendas do painel AGM",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d03-p05",
   "data": {
    "demanda": "d03",
    "ordem": 5,
    "texto": "Mudar a consulta de vendas do painel Maturidade Loja",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d04-p01",
   "data": {
    "demanda": "d04",
    "ordem": 1,
    "texto": "Configuração do ambiente para a utilização",
    "equipe": "Infra",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d04-p02",
   "data": {
    "demanda": "d04",
    "ordem": 2,
    "texto": "Conectar na capacidade paga",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d04-p03",
   "data": {
    "demanda": "d04",
    "ordem": 3,
    "texto": "Monitorar a utilização da capacidade e sua bilhetagem",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d05-p01",
   "data": {
    "demanda": "d05",
    "ordem": 1,
    "texto": "Dividir grupos de acordo com o departamento",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d05-p02",
   "data": {
    "demanda": "d05",
    "ordem": 2,
    "texto": "Permissão por aplicativo ou por relatório",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d05-p03",
   "data": {
    "demanda": "d05",
    "ordem": 3,
    "texto": "Fluxo de aprovação de usuário (gestor libera)",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d05-p04",
   "data": {
    "demanda": "d05",
    "ordem": 4,
    "texto": "Rotina de validação de remoção de usuários",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d06-p01",
   "data": {
    "demanda": "d06",
    "ordem": 1,
    "texto": "Proposta de SLA por categoria",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d06-p02",
   "data": {
    "demanda": "d06",
    "ordem": 2,
    "texto": "Monitorar chamados abertos, atribuir e atender",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d07-p01",
   "data": {
    "demanda": "d07",
    "ordem": 1,
    "texto": "Ajustar a query de Assistências para trazer só o último status",
    "equipe": "Inovação",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d07-p02",
   "data": {
    "demanda": "d07",
    "ordem": 2,
    "texto": "Liberação do acesso para o time de BI",
    "equipe": "Inovação",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d07-p03",
   "data": {
    "demanda": "d07",
    "ordem": 3,
    "texto": "Conectar a consulta no BI e validar os dados",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d07-p04",
   "data": {
    "demanda": "d07",
    "ordem": 4,
    "texto": "Definição da regra de negócio",
    "equipe": "Gestão",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d07-p05",
   "data": {
    "demanda": "d07",
    "ordem": 5,
    "texto": "Modelagem e construção do visual",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d07-p06",
   "data": {
    "demanda": "d07",
    "ordem": 6,
    "texto": "Apresentação e validação final do painel",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d07-p07",
   "data": {
    "demanda": "d07",
    "ordem": 7,
    "texto": "Documentação e formalização da entrega",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d08-p01",
   "data": {
    "demanda": "d08",
    "ordem": 1,
    "texto": "Subir base de Vendas e criar regra de Loja Inativa",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d08-p02",
   "data": {
    "demanda": "d08",
    "ordem": 2,
    "texto": "Criar média de atrasos acumulada",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d08-p03",
   "data": {
    "demanda": "d08",
    "ordem": 3,
    "texto": "Apresentação e validação final com a área",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d08-p04",
   "data": {
    "demanda": "d08",
    "ordem": 4,
    "texto": "Documentação do painel",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d08-p05",
   "data": {
    "demanda": "d08",
    "ordem": 5,
    "texto": "Formalização da entrega",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d09-p01",
   "data": {
    "demanda": "d09",
    "ordem": 1,
    "texto": "Apresentação para a área de Produtos",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d09-p02",
   "data": {
    "demanda": "d09",
    "ordem": 2,
    "texto": "Formalização da entrega",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d10-p01",
   "data": {
    "demanda": "d10",
    "ordem": 1,
    "texto": "Apresentação para a área de Produtos",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d10-p02",
   "data": {
    "demanda": "d10",
    "ordem": 2,
    "texto": "Formalização da entrega",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d11-p01",
   "data": {
    "demanda": "d11",
    "ordem": 1,
    "texto": "Documentação do projeto",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  },
  {
   "id": "d11-p02",
   "data": {
    "demanda": "d11",
    "ordem": 2,
    "texto": "Formalização da entrega",
    "equipe": "BI",
    "responsavel": "",
    "status": "Não iniciado",
    "orientacao": "",
    "atualizadoEm": 0,
    "atualizadoPor": ""
   }
  }
 ],
 "usuarios": [
  {
   "id": "u-darliton",
   "data": {
    "nome": "Darliton",
    "emails": [
     "darlitontrust@gmail.com",
     "darlitonsilva@constance.com.br"
    ],
    "perfil": "Administrador"
   }
  },
  {
   "id": "u-andreza",
   "data": {
    "nome": "Andreza",
    "emails": [
     "andrezagoncalves@constance.com.br"
    ],
    "perfil": "Colaborador"
   }
  },
  {
   "id": "u-thiago",
   "data": {
    "nome": "Thiago",
    "emails": [
     "thiagomuniz@constance.com.br"
    ],
    "perfil": "Colaborador"
   }
  }
 ]
};
