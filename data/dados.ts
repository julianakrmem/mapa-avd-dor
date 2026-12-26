/**
 * Mapa AVD & Dor — base de dados
 * Arquivo único com todo o conteúdo da ferramenta. Para incluir atividades,
 * demandas ou dicas, edite apenas este arquivo.
 */

export type PilarSugestao = "energia" | "adaptacao";
export type PilarId = PilarSugestao | "atencao";
export type Dicas = Partial<Record<PilarSugestao, string[]>>;

export interface Demanda {
  id: string;
  rotulo: string;
  dicas: Dicas;
}

export interface Atividade {
  id: string;
  nome: string;
  categoria: string;
  /** ids de `demandas` que já vêm marcados */
  demandas: string[];
  dicas: Dicas;
}

export interface Referencia {
  /** o que esta fonte sustenta, em linguagem simples */
  sustenta: string;
  citacao: string;
  url: string;
}

export interface Dados {
  versao: string;
  pilares: Record<PilarId, { titulo: string; descricao: string }>;
  demandas: Demanda[];
  atividades: Atividade[];
  atencaoClinica: { geral: string[]; sinaisDeAlerta: string[]; aviso: string };
  referencias: Referencia[];
  limiteEvidencia: string;
}

export const DADOS: Dados = {
  versao: "0.2.0",

  pilares: {
    energia: {
      titulo: "Conservação de energia",
      descricao: "Fracionar, pausar antes do pico da dor e priorizar o essencial."
    },
    adaptacao: {
      titulo: "Adaptação da tarefa e do ambiente",
      descricao: "Mudar a forma de fazer, a postura, os objetos e o espaço."
    },
    atencao: {
      titulo: "Atenção clínica",
      descricao: "Quando vale conversar com a equipe de saúde."
    }
  },

  demandas: [
    {
      id: "em_pe_prolongado",
      rotulo: "Ficar muito tempo em pé",
      dicas: {
        energia: [
          "Divida a tarefa em blocos curtos e alterne com momentos sentado(a).",
          "Faça a pausa antes de a dor aumentar, não só quando ela já estiver forte."
        ],
        adaptacao: [
          "Use um banco ou cadeira alta para fazer parte da tarefa sentado(a).",
          "Apoie um dos pés num degrau baixo e vá alternando o pé."
        ]
      }
    },
    {
      id: "sentado_prolongado",
      rotulo: "Ficar muito tempo sentado(a)",
      dicas: {
        energia: [
          "Programe um lembrete para levantar e se movimentar a cada 30–50 minutos."
        ],
        adaptacao: [
          "Ajuste a cadeira para os pés apoiados no chão e os joelhos na altura do quadril.",
          "Use apoio para a lombar (almofada ou toalha enrolada)."
        ]
      }
    },
    {
      id: "movimentos_repetitivos",
      rotulo: "Movimentos repetitivos",
      dicas: {
        energia: [
          "Intercale a tarefa repetitiva com outra que use movimentos diferentes.",
          "Faça micropausas para soltar mãos, punhos e ombros."
        ],
        adaptacao: [
          "Prefira utensílios com cabo mais grosso ou emborrachado.",
          "Use ferramentas elétricas ou automáticas quando possível (processador, abridor)."
        ]
      }
    },
    {
      id: "carregar_peso",
      rotulo: "Carregar peso",
      dicas: {
        energia: [
          "Divida a carga em várias viagens mais leves.",
          "Deixe tarefas pesadas para o horário do dia em que você tem mais disposição."
        ],
        adaptacao: [
          "Use carrinho, mochila nas duas alças ou sacolas divididas entre as duas mãos.",
          "Leve a carga próxima ao corpo e dobre os joelhos para pegar do chão."
        ]
      }
    },
    {
      id: "fadiga_rapida",
      rotulo: "Cansaço / fadiga rápida",
      dicas: {
        energia: [
          "Liste as tarefas do dia e marque só as essenciais; o resto pode esperar ou ser dividido.",
          "Distribua as tarefas mais pesadas ao longo da semana, não todas no mesmo dia.",
          "Mantenha um ritmo constante (pacing) em vez de fazer tudo num dia bom e travar no seguinte."
        ],
        adaptacao: [
          "Peça ou divida ajuda com alguém da casa nas partes mais cansativas."
        ]
      }
    },
    {
      id: "abaixar_agachar",
      rotulo: "Dor ao abaixar / agachar",
      dicas: {
        energia: [
          "Agrupe tudo o que precisa ser feito embaixo num único momento."
        ],
        adaptacao: [
          "Reorganize os objetos de uso frequente entre a altura da cintura e dos ombros.",
          "Use pegador de objetos, pá de cabo longo ou um banquinho baixo."
        ]
      }
    },
    {
      id: "bracos_elevados",
      rotulo: "Braços acima da cabeça",
      dicas: {
        energia: [
          "Faça pausas curtas baixando os braços e relaxando os ombros."
        ],
        adaptacao: [
          "Traga os objetos das prateleiras altas para uma altura mais baixa.",
          "Use escadinha estável para ficar mais perto do que precisa alcançar."
        ]
      }
    },
    {
      id: "forca_preensao",
      rotulo: "Força nas mãos (segurar, torcer, abrir)",
      dicas: {
        energia: [
          "Alterne as mãos e evite manter a pegada apertada por muito tempo."
        ],
        adaptacao: [
          "Use abridores de pote, tapetes antiderrapantes e engrossadores de cabo.",
          "Prefira torneiras e maçanetas de alavanca quando possível."
        ]
      }
    },
    {
      id: "medo_piorar",
      rotulo: "Medo de piorar a dor",
      dicas: {
        energia: [
          "Comece pela versão mais leve da tarefa e aumente aos poucos, em vez de esperar a dor sumir para voltar a fazer.",
          "Anote o que você conseguiu fazer hoje: ver o progresso ajuda mais do que medir só a dor."
        ],
        adaptacao: [
          "Tenha um plano para os dias de crise, com a versão mínima da tarefa já pensada.",
          "Se o medo está travando atividades importantes, converse com a equipe de saúde: isso faz parte do tratamento da dor."
        ]
      }
    },
    {
      id: "dormi_mal",
      rotulo: "Dormi mal / acordei cansado(a)",
      dicas: {
        energia: [
          "Nos dias de sono ruim, reduza a lista ao essencial e adie o que pode esperar.",
          "Um cochilo curto no começo da tarde ajuda mais do que dormir até tarde de manhã."
        ],
        adaptacao: [
          "Mantenha horário parecido para deitar e levantar, inclusive no fim de semana.",
          "Deixe o quarto escuro e fresco, e evite tela na cama."
        ]
      }
    },
    {
      id: "sem_ajuda",
      rotulo: "Estou sem ajuda em casa",
      dicas: {
        energia: [
          "Escolha uma tarefa por dia para fazer bem feita e aceite o resto mais ou menos.",
          "Guarde energia para o que só você pode fazer; o resto pode ser simplificado."
        ],
        adaptacao: [
          "Deixe os objetos de uso frequente sempre no mesmo lugar, ao alcance da mão.",
          "Serviços de entrega, marmita congelada e ajuda pontual de vizinho ou família também são adaptação."
        ]
      }
    },
    {
      id: "vergonha_ajuda",
      rotulo: "Vergonha de pedir ajuda",
      dicas: {
        energia: [
          "Peça ajuda na parte mais pesada e fique com a parte que você consegue fazer: dividir não é desistir.",
          "Combine antes quem faz o quê, para não precisar pedir na hora da dor."
        ],
        adaptacao: [
          "Um bilhete na geladeira com as tarefas da semana deixa o pedido impessoal e mais fácil.",
          "Leve este plano para a consulta: ele mostra para a equipe, sem você precisar explicar tudo."
        ]
      }
    }
  ],

  atividades: [
    {
      id: "banho",
      nome: "Tomar banho",
      categoria: "Autocuidado",
      demandas: ["em_pe_prolongado", "abaixar_agachar", "bracos_elevados"],
      dicas: {
        energia: ["Deixe tudo separado antes de entrar no banho para evitar idas e vindas."],
        adaptacao: [
          "Use cadeira ou banco de banho para se lavar sentado(a).",
          "Esponja de cabo longo ajuda a alcançar pés e costas sem se curvar.",
          "Tapete antiderrapante e barra de apoio aumentam a segurança."
        ]
      }
    },
    {
      id: "vestir",
      nome: "Vestir-se",
      categoria: "Autocuidado",
      demandas: ["abaixar_agachar", "bracos_elevados"],
      dicas: {
        energia: ["Separe a roupa na noite anterior."],
        adaptacao: [
          "Vista-se sentado(a), começando pelo lado mais dolorido.",
          "Calçadeira de cabo longo e calçados sem cadarço facilitam.",
          "Prefira roupas mais largas e com fechos simples."
        ]
      }
    },
    {
      id: "cozinhar",
      nome: "Cozinhar",
      categoria: "Tarefas domésticas",
      demandas: ["em_pe_prolongado", "movimentos_repetitivos", "forca_preensao"],
      dicas: {
        energia: [
          "Pique os ingredientes sentado(a) à mesa.",
          "Cozinhe em maior quantidade e congele porções para os dias difíceis."
        ],
        adaptacao: [
          "Use panelas mais leves e deslize-as no fogão em vez de levantar.",
          "Deixe os utensílios mais usados ao alcance, na bancada."
        ]
      }
    },
    {
      id: "limpar_casa",
      nome: "Limpar a casa",
      categoria: "Tarefas domésticas",
      demandas: ["abaixar_agachar", "movimentos_repetitivos", "fadiga_rapida"],
      dicas: {
        energia: [
          "Limpe um cômodo por dia em vez da casa toda de uma vez.",
          "Alterne tarefas leves (tirar pó) com pesadas (passar pano)."
        ],
        adaptacao: [
          "Use rodo, mop e pá de cabo longo para não se curvar.",
          "Leve um balde com rodinhas ou um carrinho com os produtos."
        ]
      }
    },
    {
      id: "computador",
      nome: "Estudar / trabalhar no computador",
      categoria: "Trabalho e estudo",
      demandas: ["sentado_prolongado", "movimentos_repetitivos"],
      dicas: {
        energia: ["Use blocos de foco com pausa ativa (por exemplo, 45 min de foco e 5 min de movimento)."],
        adaptacao: [
          "Topo da tela na altura dos olhos; notebook sobre suporte com teclado externo.",
          "Antebraços apoiados e punhos retos ao digitar."
        ]
      }
    },
    {
      id: "compras",
      nome: "Carregar compras",
      categoria: "Vida na comunidade",
      demandas: ["carregar_peso", "em_pe_prolongado", "fadiga_rapida"],
      dicas: {
        energia: [
          "Faça compras menores e mais frequentes, ou use entrega em casa.",
          "Vá em horários mais vazios para ficar menos tempo em pé na fila."
        ],
        adaptacao: [
          "Use carrinho de feira ou carrinho do mercado até o carro.",
          "Guarde primeiro os itens gelados e deixe o resto para depois de uma pausa."
        ]
      }
    },
    {
      id: "roupa",
      nome: "Lavar e estender roupa",
      categoria: "Tarefas domésticas",
      demandas: ["bracos_elevados", "abaixar_agachar", "carregar_peso"],
      dicas: {
        energia: ["Divida em etapas: lavar, estender e recolher em momentos diferentes."],
        adaptacao: [
          "Varal de chão ou de altura regulável evita braços muito elevados.",
          "Apoie o cesto numa cadeira para não pegar a roupa do chão."
        ]
      }
    },
    {
      id: "cuidar_crianca",
      nome: "Cuidar de criança / pegar no colo",
      categoria: "Cuidado com outras pessoas",
      demandas: ["carregar_peso", "abaixar_agachar", "fadiga_rapida"],
      dicas: {
        energia: ["Sente-se para dar colo, alimentar ou brincar sempre que possível."],
        adaptacao: [
          "Use trocador na altura da cintura.",
          "Carregador ergonômico distribui melhor o peso do que segurar só nos braços."
        ]
      }
    },
    {
      id: "dirigir",
      nome: "Dirigir",
      categoria: "Vida na comunidade",
      demandas: ["sentado_prolongado", "medo_piorar"],
      dicas: {
        energia: [
          "Em viagens longas, pare a cada hora para sair do carro e se movimentar um pouco.",
          "Evite dirigir nos horários de pico, quando o tempo sentado aumenta."
        ],
        adaptacao: [
          "Ajuste o banco para alcançar os pedais sem esticar demais as pernas e apoiar bem as costas.",
          "Uma almofada lombar ajuda em trajetos longos.",
          "Se a dor ou o remédio deixam você sonolento(a) ou com reflexo lento, não dirija e converse com a equipe de saúde."
        ]
      }
    },
    {
      id: "dormir",
      nome: "Dormir e descansar",
      categoria: "Autocuidado",
      demandas: ["dormi_mal", "fadiga_rapida"],
      dicas: {
        energia: [
          "Mantenha horário parecido para deitar e levantar, inclusive no fim de semana.",
          "Evite cafeína no fim da tarde e refeições pesadas perto da hora de dormir."
        ],
        adaptacao: [
          "Travesseiro entre os joelhos, deitado(a) de lado, costuma aliviar quadril e lombar.",
          "Colchão muito mole ou muito duro pode piorar a dor: teste antes de trocar.",
          "Levante-se apoiando as mãos e sentando na beira da cama antes de ficar em pé."
        ]
      }
    },
    {
      id: "transporte",
      nome: "Usar transporte público",
      categoria: "Vida na comunidade",
      demandas: ["em_pe_prolongado", "carregar_peso", "medo_piorar"],
      dicas: {
        energia: [
          "Prefira horários fora do pico, quando dá para sentar.",
          "Planeje o trajeto com menos baldeações, mesmo que demore um pouco mais."
        ],
        adaptacao: [
          "Use mochila nas duas alças em vez de sacola numa mão só.",
          "Sente-se perto da porta para não precisar atravessar o veículo em movimento.",
          "Peça o assento preferencial se você tem direito: ele existe para isso."
        ]
      }
    },
    {
      id: "higiene_oral",
      nome: "Escovar os dentes e cuidar do cabelo",
      categoria: "Autocuidado",
      demandas: ["em_pe_prolongado", "bracos_elevados", "forca_preensao"],
      dicas: {
        energia: [
          "Faça sentado(a) num banquinho em frente à pia, sem pressa."
        ],
        adaptacao: [
          "Escova elétrica exige menos força e menos movimento repetitivo.",
          "Apoie o cotovelo na pia ou na bancada para pentear o cabelo sem cansar o ombro.",
          "Engrossador de cabo ajuda a segurar escova, pente e barbeador."
        ]
      }
    },
    {
      id: "celular",
      nome: "Usar o celular",
      categoria: "Trabalho e estudo",
      demandas: ["movimentos_repetitivos", "sentado_prolongado"],
      dicas: {
        energia: [
          "Faça pausas curtas para soltar as mãos e olhar para longe.",
          "Use mensagem de voz quando digitar estiver pesando."
        ],
        adaptacao: [
          "Apoie o celular numa mesa ou suporte em vez de segurar com o pescoço curvado.",
          "Aumente o tamanho da fonte e use o comando de voz do aparelho."
        ]
      }
    },
    {
      id: "escada",
      nome: "Subir e descer escada",
      categoria: "Vida na comunidade",
      demandas: ["carregar_peso", "medo_piorar", "fadiga_rapida"],
      dicas: {
        energia: [
          "Suba um degrau por vez e descanse no patamar, sem pressa.",
          "Junte tudo o que precisa levar para subir uma vez só, com carga leve."
        ],
        adaptacao: [
          "Use o corrimão e deixe uma mão livre para ele.",
          "Sapato fechado e antiderrapante dá mais segurança do que chinelo.",
          "Se a escada virou um problema diário, converse com a equipe de saúde sobre adaptações em casa."
        ]
      }
    },
    {
      id: "animal",
      nome: "Cuidar de animal de estimação",
      categoria: "Cuidado com outras pessoas",
      demandas: ["abaixar_agachar", "carregar_peso", "fadiga_rapida"],
      dicas: {
        energia: [
          "Passeios curtos e mais frequentes cansam menos do que um passeio longo.",
          "Divida os cuidados da semana com alguém da casa quando possível."
        ],
        adaptacao: [
          "Comedouro elevado evita abaixar até o chão várias vezes ao dia.",
          "Coleira peitoral distribui melhor a força do que a de pescoço.",
          "Use pá de cabo longo para limpar o quintal ou a caixa de areia."
        ]
      }
    }
  ],

  atencaoClinica: {
    geral: [
      "Se a dor está impedindo você de fazer atividades importantes do dia a dia, converse com a equipe de saúde.",
      "Leve este plano para a consulta: ele ajuda a mostrar quais tarefas estão mais difíceis.",
      "Um(a) terapeuta ocupacional ou fisioterapeuta pode avaliar e indicar adaptações sob medida."
    ],
    sinaisDeAlerta: [
      "Rigidez que dura muito tempo ao acordar ou não melhora com o movimento.",
      "Dor que piora progressivamente ao longo das semanas.",
      "Dor que acorda você à noite e não alivia com repouso.",
      "Formigamento, dormência ou perda de força que estão aumentando.",
      "Dor acompanhada de febre, inchaço/vermelhidão na articulação ou perda de peso sem explicação."
    ],
    aviso: "Ferramenta educativa. Não substitui avaliação, diagnóstico ou tratamento por profissional de saúde."
  },

  referencias: [
    {
      sustenta:
        "A dor não é só do corpo: ela é uma experiência sensorial e emocional, influenciada por fatores biológicos, psicológicos e sociais. É por isso que este mapa pergunta também pelo medo, pelo sono e pela ajuda em casa, e não só pelo esforço físico.",
      citacao:
        "Raja SN, Carr DB, Cohen M, et al. The revised International Association for the Study of Pain definition of pain: concepts, challenges, and compromises. Pain. 2020;161(9):1976-1982.",
      url: "https://doi.org/10.1097/j.pain.0000000000001939"
    },
    {
      sustenta:
        "A contribuição própria da Terapia Ocupacional na dor crônica é olhar para a ocupação: o que a pessoa precisa e quer fazer no dia a dia. As estratégias mais usadas são o ritmo da atividade, a adaptação da tarefa, a ergonomia e a conservação de energia, que são os pilares deste mapa.",
      citacao:
        "Lagueux É, Dépelteau A, Masse J. Occupational therapy's unique contribution to chronic pain management: a scoping review. Pain Res Manag. 2018;2018:5378451.",
      url: "https://doi.org/10.1155/2018/5378451"
    },
    {
      sustenta:
        "Fracionar a tarefa e pausar antes do pico da dor, o chamado pacing, ajuda a reduzir a interferência do cansaço, a rigidez e a oscilação entre fazer demais num dia bom e travar no seguinte. A mesma revisão mostra o limite: o pacing não reduz a intensidade da dor.",
      citacao:
        "Guy L, McKinstry C, Bruce C. Effectiveness of pacing as a learned strategy for people with chronic pain: a systematic review. Am J Occup Ther. 2019;73(3):7303205060.",
      url: "https://doi.org/10.5014/ajot.2019.028555"
    },
    {
      sustenta:
        "Evitar a atividade por medo da dor está associado a mais dor e mais incapacidade. Por isso as sugestões daqui são para adaptar e voltar aos poucos, e não para parar de fazer.",
      citacao:
        "Andrews NE, Strong J, Meredith PJ. Activity pacing, avoidance, endurance, and associations with patient functioning in chronic pain: a systematic review and meta-analysis. Arch Phys Med Rehabil. 2012;93(11):2109-2121.",
      url: "https://doi.org/10.1016/j.apmr.2012.05.029"
    },
    {
      sustenta:
        "No SUS, o cuidado da dor crônica combina medicamento, quando indicado, com medidas não medicamentosas, como atividade física e abordagens psicológicas. Este mapa cobre só a parte não medicamentosa, a da vida diária.",
      citacao:
        "Brasil. Ministério da Saúde. Portaria Conjunta SAES/SAPS/SECTICS nº 1, de 22 de agosto de 2024: aprova o Protocolo Clínico e Diretrizes Terapêuticas da Dor Crônica.",
      url: "https://www.gov.br/conitec/pt-br/midias/relatorios/2024/protocolo-clinico-e-diretrizes-terapeuticas-da-dor-cronica/@@display-file/file"
    },
    {
      sustenta:
        "A organização das atividades em autocuidado, tarefas domésticas, trabalho, lazer e vida na comunidade segue o domínio de ocupações da Terapia Ocupacional.",
      citacao:
        "American Occupational Therapy Association. Occupational Therapy Practice Framework: Domain and Process. 4th ed. Am J Occup Ther. 2020;74(Suppl 2):7412410010.",
      url: "https://doi.org/10.5014/ajot.2020.74S2001"
    }
  ],

  limiteEvidencia:
    "A evidência sobre estratégias de ritmo e adaptação na dor crônica ainda é limitada e de qualidade variada. Este mapa organiza o que a literatura e a prática da Terapia Ocupacional recomendam para a vida diária; ele não promete reduzir a dor e não substitui a avaliação de um profissional, que conhece o seu caso."

};
