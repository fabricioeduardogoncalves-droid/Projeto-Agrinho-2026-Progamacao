const screens = [
  'hero-section',
  'intro-section',
  'quiz-section',
  'result-section',
  'action-section',
  'simulator-section'
];

const impactKeys = ['defensivo', 'fertilizante', 'agua', 'residuo', 'transporte'];

const questions = [
  {
    icon: '🥛',
    text: 'Quando você consome leite, queijo, frutas, verduras ou outros alimentos, costuma observar de onde eles vêm?',
    context: 'A origem do alimento mostra a distância percorrida, a valorização do produtor e a ligação entre campo e cidade.',
    info: 'Quando a cidade valoriza produtos locais e regionais, ajuda o produtor próximo, reduz transporte e fortalece a economia da comunidade.',
    weights: { defensivo: 2, fertilizante: 2, agua: 1, residuo: 1, transporte: 3 },
    options: [
      { label: 'Sim, procuro saber a origem e valorizo produtos regionais.', score: 0 },
      { label: 'Às vezes observo, principalmente em feira ou mercado.', score: 1 },
      { label: 'Quase nunca observo, compro pelo costume.', score: 2 },
      { label: 'Nunca vejo a origem, só compro o que estiver mais fácil.', score: 3 }
    ]
  },
  {
    icon: '🍽️',
    text: 'Na sua casa ou na escola, o que acontece com a comida que sobra?',
    context: 'Desperdiçar comida também desperdiça água, solo, energia, transporte, adubação, manejo e trabalho humano.',
    info: 'Quando jogamos comida fora, o campo precisa produzir mais para compensar perdas. O agro responde à demanda da cidade, inclusive à demanda causada pelo desperdício.',
    weights: { defensivo: 4, fertilizante: 5, agua: 4, residuo: 3, transporte: 2 },
    options: [
      { label: 'Planejamos bem e aproveitamos sobras sempre que possível.', score: 0 },
      { label: 'Jogamos pouca coisa fora, mas ainda dá para melhorar.', score: 1 },
      { label: 'Sobra comida várias vezes na semana.', score: 2 },
      { label: 'Não pensamos nisso; se sobrou, vai para o lixo.', score: 3 }
    ]
  },
  {
    icon: '🧺',
    text: 'Sua família costuma planejar as compras de alimentos antes de ir ao mercado?',
    context: 'Comprar sem planejamento aumenta a chance de alimento vencer, estragar ou ser esquecido na geladeira.',
    info: 'Planejar compras reduz desperdício e diminui a pressão para produzir além do necessário. Geladeira lotada e sem plano vira cemitério de alface, amore.',
    weights: { defensivo: 3, fertilizante: 4, agua: 3, residuo: 3, transporte: 1 },
    options: [
      { label: 'Sim, compramos com lista e pensamos no que será usado.', score: 0 },
      { label: 'Às vezes fazemos lista, mas nem sempre seguimos.', score: 1 },
      { label: 'Compramos bastante por impulso.', score: 2 },
      { label: 'Não planejamos nada; compramos e depois vemos o que acontece.', score: 3 }
    ]
  },
  {
    icon: '🥬',
    text: 'Você valoriza feira do produtor, agricultura familiar ou compra direta de quem produz?',
    context: 'A feira aproxima campo e cidade, reduz etapas e ajuda o dinheiro a circular na comunidade.',
    info: 'Comprar direto ou de produtores locais pode reduzir perdas, transporte e fortalecer a renda rural.',
    weights: { defensivo: 2, fertilizante: 2, agua: 1, residuo: 2, transporte: 4 },
    options: [
      { label: 'Sim, valorizamos bastante esse tipo de compra.', score: 0 },
      { label: 'Compramos às vezes.', score: 1 },
      { label: 'Quase nunca, por falta de hábito.', score: 2 },
      { label: 'Nunca penso nessa possibilidade.', score: 3 }
    ]
  },
  {
    icon: '🍓',
    text: 'Você costuma escolher frutas e verduras apenas pela aparência perfeita?',
    context: 'Muitos alimentos bons são rejeitados por terem formato, tamanho ou aparência fora do “padrão bonito”.',
    info: 'A exigência por alimento visualmente perfeito pode aumentar perdas no campo, no transporte e no mercado. Nem toda cenoura precisa parecer modelo de propaganda.',
    weights: { defensivo: 4, fertilizante: 3, agua: 3, residuo: 4, transporte: 1 },
    options: [
      { label: 'Aceito alimentos com aparência diferente, desde que estejam bons.', score: 0 },
      { label: 'Às vezes compro, mas ainda prefiro os mais bonitos.', score: 1 },
      { label: 'Quase sempre escolho só os perfeitos.', score: 2 },
      { label: 'Se estiver torto, manchado ou pequeno, eu rejeito.', score: 3 }
    ]
  },
  {
    icon: '📅',
    text: 'Você percebe se está consumindo alimentos da época?',
    context: 'Alimentos da época geralmente se adaptam melhor ao período de produção e podem exigir menos esforço para chegar ao consumidor.',
    info: 'Consumir alimentos da estação ajuda a respeitar ciclos naturais, reduzir perdas e valorizar a produção regional.',
    weights: { defensivo: 3, fertilizante: 3, agua: 3, residuo: 1, transporte: 2 },
    options: [
      { label: 'Sim, procuro consumir alimentos da época.', score: 0 },
      { label: 'Às vezes percebo, principalmente pelo preço.', score: 1 },
      { label: 'Quase nunca penso nisso.', score: 2 },
      { label: 'Não tenho ideia do que é alimento da época.', score: 3 }
    ]
  },
  {
    icon: '🛒',
    text: 'Na sua rotina, alimentos ultraprocessados e muito embalados aparecem com que frequência?',
    context: 'Produtos muito industrializados costumam envolver mais etapas, embalagem, energia, transporte e descarte.',
    info: 'Quanto mais industrializado e embalado, maior pode ser a cadeia até chegar ao prato. O alimento vem com pacote, propaganda e uma fila de impactos escondidos.',
    weights: { defensivo: 2, fertilizante: 2, agua: 2, residuo: 5, transporte: 3 },
    options: [
      { label: 'Pouco; preferimos alimentos frescos e preparo caseiro.', score: 0 },
      { label: 'Misturamos os dois, mas tentamos reduzir embalagens.', score: 1 },
      { label: 'Consumimos bastante produto pronto ou embalado.', score: 2 },
      { label: 'A rotina é quase toda baseada em industrializados.', score: 3 }
    ]
  },
  {
    icon: '📦',
    text: 'Ao comprar alimentos, você repara na quantidade de embalagem?',
    context: 'Cada embalagem descartada também faz parte da pegada do consumo.',
    info: 'Reduzir embalagens diminui resíduos urbanos e mostra que o consumidor também participa da responsabilidade ambiental.',
    weights: { defensivo: 1, fertilizante: 1, agua: 1, residuo: 5, transporte: 2 },
    options: [
      { label: 'Sim, prefiro menos embalagem ou embalagens recicláveis.', score: 0 },
      { label: 'Às vezes reparo, mas nem sempre consigo escolher.', score: 1 },
      { label: 'Quase nunca observo isso.', score: 2 },
      { label: 'Não reparo; embalagem para mim tanto faz.', score: 3 }
    ]
  },
  {
    icon: '🐄',
    text: 'Quando consome leite e derivados, você pensa no processo até chegar à caixinha, ao queijo ou ao iogurte?',
    context: 'Produzir leite envolve animal, alimentação, água, ordenha, higiene, energia, transporte, indústria e trabalho diário.',
    info: 'O leite não nasce na caixinha. Existe uma cadeia produtiva inteira, com pessoas trabalhando todos os dias, inclusive quando está frio, calor ou feriado.',
    weights: { defensivo: 2, fertilizante: 3, agua: 4, residuo: 2, transporte: 2 },
    options: [
      { label: 'Sim, sei que existe muito trabalho e tento evitar desperdício.', score: 0 },
      { label: 'Tenho alguma noção, mas não penso sempre.', score: 1 },
      { label: 'Penso pouco no processo de produção.', score: 2 },
      { label: 'Nunca pensei nisso; para mim só aparece no mercado.', score: 3 }
    ]
  },
  {
    icon: '🥩',
    text: 'Sobre o consumo de carnes, leite e derivados, sua família costuma evitar desperdício?',
    context: 'Alimentos de origem animal exigem uma cadeia produtiva complexa: alimentação dos animais, água, manejo, energia e transporte.',
    info: 'Não é sobre culpar o consumidor. É sobre entender que desperdiçar alimento de origem animal também desperdiça muitos recursos usados antes dele chegar ao prato.',
    weights: { defensivo: 3, fertilizante: 4, agua: 5, residuo: 3, transporte: 2 },
    options: [
      { label: 'Sim, compramos o necessário e aproveitamos bem.', score: 0 },
      { label: 'Às vezes sobra, mas tentamos reaproveitar.', score: 1 },
      { label: 'Sobra com frequência.', score: 2 },
      { label: 'Não pensamos nisso; se sobrou, jogamos fora.', score: 3 }
    ]
  },
  {
    icon: '💧',
    text: 'Você economiza água no banho, na torneira e na limpeza?',
    context: 'A água usada na cidade também é essencial no campo para plantas, animais, agroindústrias e famílias rurais.',
    info: 'Economizar água cria consciência sobre um recurso que conecta casa, escola, produção rural e meio ambiente.',
    weights: { defensivo: 1, fertilizante: 1, agua: 5, residuo: 1, transporte: 0 },
    options: [
      { label: 'Sim, tenho hábitos de economia de água.', score: 0 },
      { label: 'Tento economizar, mas esqueço às vezes.', score: 1 },
      { label: 'Uso sem prestar muita atenção.', score: 2 },
      { label: 'Banho longo é meu momento spa. A conta que lute.', score: 3 }
    ]
  },
  {
    icon: '🌱',
    text: 'O que acontece com cascas, restos de frutas, folhas e outros resíduos orgânicos?',
    context: 'O resíduo orgânico pode virar lixo no aterro ou adubo por meio da compostagem.',
    info: 'A compostagem devolve nutrientes ao solo e reduz a quantidade de lixo. É o resto virando recurso, sem precisar de milagre.',
    weights: { defensivo: 2, fertilizante: 4, agua: 1, residuo: 5, transporte: 1 },
    options: [
      { label: 'Separamos para compostagem, horta ou reaproveitamento.', score: 0 },
      { label: 'Conheço a ideia, mas praticamos pouco.', score: 1 },
      { label: 'Vai quase tudo para o lixo comum.', score: 2 },
      { label: 'Nunca pensei nisso.', score: 3 }
    ]
  },
  {
    icon: '♻️',
    text: 'Embalagens de alimentos são separadas para reciclagem na sua casa ou escola?',
    context: 'O lixo urbano também tem relação com o agro, porque muitos alimentos chegam até nós acompanhados de embalagens.',
    info: 'Separar resíduos diminui impactos e mostra que a responsabilidade não termina quando o produto sai da prateleira.',
    weights: { defensivo: 1, fertilizante: 1, agua: 1, residuo: 5, transporte: 1 },
    options: [
      { label: 'Sim, recicláveis limpos são separados.', score: 0 },
      { label: 'Separamos quando lembramos ou quando há coleta disponível.', score: 1 },
      { label: 'Raramente separamos.', score: 2 },
      { label: 'Nunca separamos; vai tudo junto.', score: 3 }
    ]
  },
  {
    icon: '🚗',
    text: 'Sua família costuma fazer várias idas pequenas ao mercado ou organiza melhor as compras?',
    context: 'O transporte também entra na conta do consumo, seja no trajeto do alimento ou no deslocamento do consumidor.',
    info: 'Organizar compras reduz deslocamentos, tempo, combustível e emissão. Até o carro agradece, se pudesse falava.',
    weights: { defensivo: 1, fertilizante: 1, agua: 1, residuo: 1, transporte: 5 },
    options: [
      { label: 'Organizamos as compras e evitamos viagens desnecessárias.', score: 0 },
      { label: 'Às vezes organizamos, às vezes não.', score: 1 },
      { label: 'Fazemos várias idas pequenas por falta de planejamento.', score: 2 },
      { label: 'Vamos muitas vezes sem necessidade.', score: 3 }
    ]
  },
  {
    icon: '🧠',
    text: 'Você entende que suas escolhas de consumo criam demanda para o agro produzir mais?',
    context: 'O agro responde ao que a sociedade consome, desperdiça, exige e compra.',
    info: 'Quando a cidade exige muito, desperdiça muito ou compra sem consciência, a pressão chega ao campo em forma de maior demanda por produção.',
    weights: { defensivo: 4, fertilizante: 4, agua: 3, residuo: 3, transporte: 2 },
    options: [
      { label: 'Sim, entendo essa relação entre consumo urbano e produção rural.', score: 0 },
      { label: 'Entendo um pouco, mas nunca tinha pensado profundamente.', score: 1 },
      { label: 'Tenho dificuldade de enxergar essa ligação.', score: 2 },
      { label: 'Não vejo relação entre meus hábitos e o agro.', score: 3 }
    ]
  },
  {
    icon: '🐝',
    text: 'Você reconhece a importância das abelhas e outros polinizadores para a produção de alimentos?',
    context: 'Polinizadores ajudam muitas plantas a formar frutos e sementes, conectando biodiversidade e alimentação.',
    info: 'Proteger flores, matas, nascentes e evitar contaminações também ajuda a proteger parte da produção de alimentos.',
    weights: { defensivo: 3, fertilizante: 1, agua: 1, residuo: 1, transporte: 0 },
    options: [
      { label: 'Sim, reconheço e apoio jardins, flores e áreas preservadas.', score: 0 },
      { label: 'Sei que são importantes, mas faço pouca coisa.', score: 1 },
      { label: 'Já ouvi falar, mas não entendo bem.', score: 2 },
      { label: 'Acho que abelha só lembra mel e susto.', score: 3 }
    ]
  },
  {
    icon: '📱',
    text: 'Você acredita que tecnologia pode ajudar o produtor a usar melhor água, solo e insumos?',
    context: 'Sensores, aplicativos, drones, irrigação eficiente e dados ajudam decisões mais precisas no campo.',
    info: 'Tecnologia no campo pode reduzir desperdícios, melhorar manejo e produzir com mais equilíbrio. É o agro com cérebro digital.',
    weights: { defensivo: 3, fertilizante: 3, agua: 3, residuo: 1, transporte: 1 },
    options: [
      { label: 'Sim, tecnologia pode melhorar produção e sustentabilidade.', score: 0 },
      { label: 'Sim, mas acho que ainda falta acesso para muitos produtores.', score: 1 },
      { label: 'Tenho dúvida sobre como isso funciona.', score: 2 },
      { label: 'Não vejo utilidade de tecnologia no campo.', score: 3 }
    ]
  },
  {
    icon: '🏫',
    text: 'Sua turma poderia desenvolver uma ação real para reduzir desperdício e aproximar campo e cidade?',
    context: 'Projetos escolares ficam mais fortes quando viram ação prática na comunidade.',
    info: 'A turma pode criar campanha contra desperdício, feira do produtor na escola, horta, compostagem ou mapa da origem dos alimentos.',
    weights: { defensivo: 2, fertilizante: 2, agua: 2, residuo: 3, transporte: 1 },
    options: [
      { label: 'Sim, temos ideias e vontade de fazer.', score: 0 },
      { label: 'Talvez, com orientação da escola.', score: 1 },
      { label: 'Acho difícil, mas possível.', score: 2 },
      { label: 'Não acredito que a turma participaria.', score: 3 }
    ]
  }
];

let currentQuestion = 0;
let answers = [];
let selectedScore = null;
let latestResult = null;

const simulatorInitialState = {
  agua: 60,
  solo: 60,
  producao: 60,
  lucro: 60,
  biodiversidade: 60
};

let simulatorState = { ...simulatorInitialState };

const decisions = [
  {
    title: '💧 Instalar irrigação eficiente',
    effect: { agua: 15, solo: 5, producao: 10, lucro: -5, biodiversidade: 4 },
    feedback: 'Boa! O investimento pesa no bolso no começo, mas melhora o uso da água e aumenta a segurança da produção.'
  },
  {
    title: '🌳 Preservar mata ciliar e nascente',
    effect: { agua: 12, solo: 12, producao: 4, lucro: 0, biodiversidade: 16 },
    feedback: 'Excelente! A área preservada protege água, solo e biodiversidade. A natureza trabalha junto, sem pedir holerite.'
  },
  {
    title: '🧪 Usar insumos sem orientação técnica',
    effect: { agua: -10, solo: -14, producao: 5, lucro: 6, biodiversidade: -15 },
    feedback: 'Alerta! Pode parecer vantagem rápida, mas o uso sem orientação prejudica solo, água e biodiversidade.'
  },
  {
    title: '🥕 Vender na feira e reduzir perdas',
    effect: { agua: 4, solo: 4, producao: 8, lucro: 12, biodiversidade: 5 },
    feedback: 'Ótima escolha! A venda direta reduz desperdício, aproxima consumidor e produtor e fortalece a economia local.'
  },
  {
    title: '🔥 Queimar resíduos no terreno',
    effect: { agua: -6, solo: -12, producao: -4, lucro: 2, biodiversidade: -12 },
    feedback: 'Eita, decisão perigosa! Queimar resíduos prejudica o ambiente e transforma solução em dor de cabeça.'
  },
  {
    title: '🌱 Fazer compostagem dos resíduos orgânicos',
    effect: { agua: 3, solo: 16, producao: 8, lucro: 6, biodiversidade: 8 },
    feedback: 'Mandou bem! A compostagem devolve nutrientes ao solo e reduz lixo orgânico. É o resto virando recurso.'
  }
];

function showScreen(screenId) {
  screens.forEach((id) => {
    const section = document.getElementById(id);

    if (section) {
      section.classList.toggle('screen-active', id === screenId);
    }
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function startQuiz() {
  currentQuestion = 0;
  answers = [];
  selectedScore = null;
  latestResult = null;

  showScreen('quiz-section');
  showQuestion();
}

function showQuestion() {
  const previousAnswer = answers[currentQuestion];
  selectedScore = previousAnswer ?? null;

  const question = questions[currentQuestion];
  const currentNumber = currentQuestion + 1;
  const pct = Math.round((currentNumber / questions.length) * 100);

  document.getElementById('progress-label').textContent = `Pergunta ${currentNumber} de ${questions.length}`;
  document.getElementById('progress-pct').textContent = `${pct}%`;
  document.getElementById('progress-fill').style.width = `${pct}%`;

  document.getElementById('question-icon').textContent = question.icon;
  document.getElementById('question-text').textContent = question.text;
  document.getElementById('question-context').textContent = question.context;

  const feedbackBox = document.getElementById('feedback-box');
  feedbackBox.textContent = '';
  feedbackBox.classList.remove('show');

  const optionsContainer = document.getElementById('options-container');
  optionsContainer.innerHTML = '';

  question.options.forEach((option) => {
    const button = document.createElement('button');

    button.type = 'button';
    button.className = 'option-btn';
    button.textContent = option.label;

    if (selectedScore === option.score) {
      button.classList.add('option-selected');
      feedbackBox.innerHTML = `<strong>Você sabia?</strong> ${question.info}`;
      feedbackBox.classList.add('show');
    }

    button.addEventListener('click', () => {
      selectOption(option.score, button, question.info);
    });

    optionsContainer.appendChild(button);
  });

  const nextButton = document.getElementById('next-btn');
  nextButton.disabled = selectedScore === null;
  nextButton.textContent = currentQuestion === questions.length - 1 ? 'Ver resultado' : 'Próximo';

  document.getElementById('back-question-btn').disabled = currentQuestion === 0;
}

function selectOption(score, clickedButton, info) {
  selectedScore = score;

  document.querySelectorAll('.option-btn').forEach((button) => {
    button.classList.remove('option-selected');
  });

  clickedButton.classList.add('option-selected');

  const feedbackBox = document.getElementById('feedback-box');
  feedbackBox.innerHTML = `<strong>Você sabia?</strong> ${info}`;
  feedbackBox.classList.add('show');

  document.getElementById('next-btn').disabled = false;
}

function nextQuestion() {
  if (selectedScore === null) {
    alert('Escolha uma alternativa antes de continuar. O botão não adivinha pensamento, amore. 😅');
    return;
  }

  answers[currentQuestion] = selectedScore;

  if (currentQuestion < questions.length - 1) {
    currentQuestion += 1;
    showQuestion();
  } else {
    showResult();
  }
}

function previousQuestion() {
  if (currentQuestion === 0) {
    return;
  }

  currentQuestion -= 1;
  showQuestion();
}

function calculateImpactIndexes() {
  const totals = {};
  const maxTotals = {};

  impactKeys.forEach((key) => {
    totals[key] = 0;
    maxTotals[key] = 0;
  });

  questions.forEach((question, index) => {
    const answerScore = answers[index] ?? 0;

    impactKeys.forEach((key) => {
      const weight = question.weights[key] || 0;

      totals[key] += answerScore * weight;
      maxTotals[key] += 3 * weight;
    });
  });

  const indexes = {};

  impactKeys.forEach((key) => {
    indexes[key] = maxTotals[key] === 0
      ? 0
      : Math.round((totals[key] / maxTotals[key]) * 100);
  });

  indexes.pressaoAgro = Math.round(
    (
      indexes.defensivo +
      indexes.fertilizante +
      indexes.agua +
      indexes.residuo +
      indexes.transporte
    ) / 5
  );

  return indexes;
}

function classifyIndex(value) {
  if (value <= 33) {
    return 'baixa';
  }

  if (value <= 66) {
    return 'moderada';
  }

  return 'alta';
}

function getImpactMessage(indexes) {
  const pressure = classifyIndex(indexes.pressaoAgro);

  if (pressure === 'baixa') {
    return 'Seus hábitos indicam menor pressão indireta sobre a produção rural. Você tende a desperdiçar menos, observar melhor a origem dos alimentos e consumir com mais consciência.';
  }

  if (pressure === 'moderada') {
    return 'Seus hábitos mostram uma pressão intermediária sobre o agro. Você já tem boas atitudes, mas ainda há desperdícios e escolhas que aumentam a demanda por produção, transporte e insumos.';
  }

  return 'Seus hábitos indicam alta pressão indireta sobre o agro. Isso não significa culpa individual, mas mostra que consumo sem planejamento, desperdício e descarte inadequado aumentam a demanda que chega ao campo.';
}

function showResult() {
  const totalScore = answers.reduce((sum, value) => sum + value, 0);
  const maxScore = questions.length * 3;
  const pct = Math.round((totalScore / maxScore) * 100);
  const indexes = calculateImpactIndexes();

  let result;

  if (pct <= 33) {
    result = {
      emoji: '🌱',
      title: 'Perfil Guardião do Agro',
      className: 'result-good',
      desc: 'Suas escolhas mostram cuidado com desperdício, origem dos alimentos, água, solo e valorização do produtor. Não ganhou capa de super-herói, mas já pode usar uma sacola retornável como uniforme.',
      actions: [
        ['Liderança sustentável', 'Ajude a turma a criar uma campanha de desperdício zero na merenda ou em casa.'],
        ['Feira do produtor', 'Monte com os colegas um mapa de alimentos produzidos na região e divulgue na escola.'],
        ['Compostagem', 'Proponha uma composteira simples para resíduos orgânicos, começando por cascas de frutas.'],
        ['Comunicação', 'Crie cartazes ou posts mostrando como consumo consciente fortalece campo e cidade.']
      ]
    };
  } else if (pct <= 66) {
    result = {
      emoji: '🚜',
      title: 'Perfil em Transição',
      className: 'result-medium',
      desc: 'Você já entende parte do problema, mas ainda tem hábitos que pressionam o campo e o ambiente. É aquele famoso “sei o que fazer, só falta fazer”. Acontece nas melhores famílias e nas piores mochilas.',
      actions: [
        ['Uma troca por semana', 'Escolha pelo menos um alimento local ou de feira durante a semana.'],
        ['Desperdício monitorado', 'Anote por sete dias o que sobra de comida e pense em formas de reduzir.'],
        ['Água com consciência', 'Diminua alguns minutos do banho e evite torneira aberta sem necessidade.'],
        ['Reciclagem organizada', 'Separe embalagens limpas e incentive a sala a fazer o mesmo.']
      ]
    };
  } else {
    result = {
      emoji: '🔥',
      title: 'Perfil Alerta no Celeiro',
      className: 'result-high',
      desc: 'Seu resultado mostra alta pressão sobre recursos naturais e sobre a cadeia de produção. Calma, não precisa sair correndo para morar no mato: precisa começar com escolhas simples e reais.',
      actions: [
        ['Começo imediato', 'Escolha uma mudança para esta semana: menos desperdício, menos embalagem ou mais produto local.'],
        ['Lixo sem bagunça', 'Separe recicláveis e orgânicos. Tudo junto só funciona em festa junina, e olhe lá.'],
        ['Compra consciente', 'Antes de comprar, espere 24 horas e pergunte: eu preciso mesmo disso?'],
        ['Projeto com a turma', 'Participe de uma ação coletiva para transformar hábito em aprendizagem prática.']
      ]
    };
  }

  latestResult = {
    ...result,
    pct,
    totalScore,
    maxScore,
    indexes
  };

  document.getElementById('result-emoji').textContent = result.emoji;
  document.getElementById('result-title').textContent = result.title;
  document.getElementById('result-desc').textContent = result.desc;
  document.getElementById('result-score-text').textContent =
    `Pontuação: ${totalScore}/${maxScore} • Índice geral de pressão sobre o agro: ${indexes.pressaoAgro}/100`;

  const resultBar = document.getElementById('result-bar');
  resultBar.className = `result-bar ${result.className}`;
  resultBar.style.width = '0%';

  window.setTimeout(() => {
    resultBar.style.width = `${indexes.pressaoAgro}%`;
  }, 80);

  const equivalenceContainer = document.getElementById('equivalence-container');
  equivalenceContainer.innerHTML = '';

  const impactCards = [
    [
      '🛡️ Defensivo agrícola indireto',
      `${indexes.defensivo}/100`,
      `Demanda ${classifyIndex(indexes.defensivo)}. Este índice pedagógico representa o quanto seus hábitos podem aumentar indiretamente a necessidade de produção e manejo agrícola.`
    ],
    [
      '🌾 Fertilizante indireto',
      `${indexes.fertilizante}/100`,
      `Demanda ${classifyIndex(indexes.fertilizante)}. Desperdício e consumo sem planejamento fazem o campo produzir mais do que seria necessário.`
    ],
    [
      '💧 Água na cadeia de produção',
      `${indexes.agua}/100`,
      `Pressão ${classifyIndex(indexes.agua)}. Cada alimento desperdiçado também carrega água usada no cultivo, nos animais, na limpeza e no processamento.`
    ],
    [
      '♻️ Resíduos e embalagens',
      `${indexes.residuo}/100`,
      `Pressão ${classifyIndex(indexes.residuo)}. Embalagens, restos de comida e descarte incorreto mostram que a responsabilidade continua depois da compra.`
    ],
    [
      '🚚 Transporte e distância',
      `${indexes.transporte}/100`,
      `Pressão ${classifyIndex(indexes.transporte)}. Quanto mais longe e mais fragmentada a compra, maior tende a ser o impacto do deslocamento.`
    ],
    [
      '🚜 Demanda total sobre o agro',
      `${indexes.pressaoAgro}/100`,
      getImpactMessage(indexes)
    ]
  ];

  impactCards.forEach(([title, value, text]) => {
    const card = document.createElement('article');

    card.className = 'info-card';
    card.innerHTML = `
      <strong>${title}</strong>
      <p class="impact-number">${value}</p>
      <p>${text}</p>
    `;

    equivalenceContainer.appendChild(card);
  });

  const note = document.createElement('article');
  note.className = 'info-card note-card';
  note.innerHTML = `
    <strong>📌 Observação importante</strong>
    <p>
      Os números acima são uma simulação educativa, não uma medição real em litros ou quilos.
      O objetivo é mostrar que hábitos da cidade criam demanda para o campo. O agro não produz
      no vazio: ele responde ao consumo, ao desperdício e às escolhas da sociedade.
    </p>
  `;

  equivalenceContainer.appendChild(note);

  showScreen('result-section');
}

function showActions() {
  if (!latestResult) {
    return;
  }

  document.getElementById('action-subtitle').textContent =
    `Para o ${latestResult.title}, o foco é transformar o resultado em atitude real. Seu índice geral de pressão sobre o agro foi ${latestResult.indexes.pressaoAgro}/100. Projeto bonito sem ação vira só enfeite digital, né?`;

  const actionCards = document.getElementById('action-cards');
  actionCards.innerHTML = '';

  latestResult.actions.forEach(([title, text]) => {
    const card = document.createElement('article');

    card.className = 'action-card';
    card.innerHTML = `<strong>${title}</strong><p>${text}</p>`;

    actionCards.appendChild(card);
  });

  showScreen('action-section');
}

function resetQuiz() {
  currentQuestion = 0;
  answers = [];
  selectedScore = null;
  latestResult = null;

  showScreen('hero-section');
}

function clampIndicator(value) {
  return Math.max(0, Math.min(100, value));
}

function renderSimulator() {
  const list = document.getElementById('indicator-list');
  list.innerHTML = '';

  const labels = {
    agua: 'Água',
    solo: 'Solo',
    producao: 'Produção',
    lucro: 'Lucro',
    biodiversidade: 'Biodiv.'
  };

  Object.entries(simulatorState).forEach(([key, value]) => {
    const row = document.createElement('div');

    row.className = 'indicator-row';
    row.innerHTML = `
      <span>${labels[key]}</span>
      <div class="indicator-bar">
        <div class="indicator-fill" style="width: ${value}%"></div>
      </div>
      <span class="indicator-value">${value}</span>
    `;

    list.appendChild(row);
  });
}

function applyDecision(decision) {
  Object.entries(decision.effect).forEach(([key, value]) => {
    simulatorState[key] = clampIndicator(simulatorState[key] + value);
  });

  document.getElementById('sim-feedback').textContent = decision.feedback;
  renderSimulator();
}

function loadDecisionButtons() {
  const container = document.getElementById('decision-buttons');

  if (!container) {
    return;
  }

  container.innerHTML = '';

  decisions.forEach((decision) => {
    const button = document.createElement('button');

    button.type = 'button';
    button.className = 'decision-btn';
    button.textContent = decision.title;

    button.addEventListener('click', () => {
      applyDecision(decision);
    });

    container.appendChild(button);
  });
}

function resetSimulator() {
  simulatorState = { ...simulatorInitialState };

  document.getElementById('sim-feedback').textContent = 'Clique em uma decisão para ver o impacto.';
  renderSimulator();
}

function setupEvents() {
  document.querySelectorAll('[data-go]').forEach((button) => {
    button.addEventListener('click', () => {
      showScreen(button.dataset.go);
    });
  });

  document.querySelectorAll('[data-start-quiz]').forEach((button) => {
    button.addEventListener('click', startQuiz);
  });

  document.querySelectorAll('[data-reset]').forEach((button) => {
    button.addEventListener('click', resetQuiz);
  });

  document.querySelectorAll('[data-show-actions]').forEach((button) => {
    button.addEventListener('click', showActions);
  });

  const nextBtn = document.getElementById('next-btn');
  const backBtn = document.getElementById('back-question-btn');
  const resetSimBtn = document.getElementById('reset-sim-btn');

  if (nextBtn) {
    nextBtn.addEventListener('click', nextQuestion);
  }

  if (backBtn) {
    backBtn.addEventListener('click', previousQuestion);
  }

  if (resetSimBtn) {
    resetSimBtn.addEventListener('click', resetSimulator);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  setupEvents();
  loadDecisionButtons();
  renderSimulator();
});