// ==================== DADOS DO QUIZ ====================
const QUESTIONS = [
  { icon: "🥛", text: "Você costuma observar a origem dos alimentos que consome?", context: "Produção local vs importados", options: ["Sempre valorizo produtos regionais", "Às vezes observo", "Raramente", "Nunca"], scores: [0, 1, 2, 3] },
  { icon: "🍽️", text: "O que acontece com a comida que sobra na sua casa?", context: "Desperdício alimentar", options: ["Aproveitamos tudo", "Sobra pouco", "Sobra bastante", "Jogamos fora sem pensar"], scores: [0, 1, 2, 3] },
  { icon: "🧺", text: "Sua família planeja as compras de alimentos?", context: "Consumo consciente", options: ["Sempre com lista", "Às vezes", "Compramos por impulso", "Sem planejamento"], scores: [0, 1, 2, 3] },
  { icon: "🥬", text: "Você valoriza feiras do produtor local?", context: "Agricultura familiar", options: ["Sim, sempre", "Às vezes", "Quase nunca", "Nunca"], scores: [0, 1, 2, 3] },
  { icon: "🍓", text: "Você rejeita alimentos com aparência imperfeita?", context: "Padrões estéticos", options: ["Aceito normalmente", "Às vezes", "Prefiro os bonitos", "Rejeito os feios"], scores: [0, 1, 2, 3] },
  { icon: "📅", text: "Você consome alimentos da época?", context: "Sazonalidade", options: ["Sempre", "Geralmente", "Às vezes", "Não sei o que é"], scores: [0, 1, 2, 3] },
  { icon: "🛒", text: "Consome muitos ultraprocessados?", context: "Industrialização", options: ["Raramente", "Às vezes", "Frequentemente", "Sempre"], scores: [0, 1, 2, 3] },
  { icon: "📦", text: "Repara na quantidade de embalagens?", context: "Resíduos", options: ["Sempre evito excesso", "Às vezes", "Pouco", "Não reparo"], scores: [0, 1, 2, 3] },
  { icon: "💧", text: "Economiza água nas atividades diárias?", context: "Recurso hídrico", options: ["Sempre", "Geralmente", "Às vezes", "Não economizo"], scores: [0, 1, 2, 3] },
  { icon: "🌱", text: "O que faz com resíduos orgânicos?", context: "Compostagem", options: ["Compostagem", "Separo mas não composto", "Vai ao lixo comum", "Não penso nisso"], scores: [0, 1, 2, 3] },
  { icon: "♻️", text: "Separa recicláveis?", context: "Reciclagem", options: ["Sempre separo", "Às vezes", "Raramente", "Nunca"], scores: [0, 1, 2, 3] },
  { icon: "🚗", text: "Organiza as compras para evitar viagens desnecessárias?", context: "Transporte", options: ["Sempre organizo", "Geralmente", "Às vezes", "Não organizo"], scores: [0, 1, 2, 3] }
];

// ==================== ESTADO GLOBAL ====================
let AppState = {
  currentScreen: 'hero-section',
  quizAnswers: new Array(QUESTIONS.length).fill(null),
  currentQuestion: 0,
  quizFinished: false,
  lastResult: null,
  simulator: {
    agua: 60,
    solo: 60,
    producao: 65,
    lucro: 55,
    biodiversidade: 60
  }
};

// ==================== DECISÕES DO SIMULADOR ====================
const SIM_DECISIONS = [
  { name: "💧 Irrigação eficiente", effect: { agua: 18, solo: 3, producao: 12, lucro: -6, biodiversidade: 2 }, msg: "💧 Investimento em irrigação eficiente economizou água e aumentou a produção!" },
  { name: "🌳 Preservar mata ciliar", effect: { agua: 12, solo: 10, producao: 2, lucro: -2, biodiversidade: 18 }, msg: "🌳 A mata ciliar protegeu nascentes e trouxe mais vida para a propriedade!" },
  { name: "🧪 Agrotóxico intensivo", effect: { agua: -8, solo: -15, producao: 15, lucro: 12, biodiversidade: -18 }, msg: "⚠️ Alerta! O lucro subiu, mas o solo e a biodiversidade foram prejudicados." },
  { name: "🥕 Venda direta na feira", effect: { agua: 2, solo: 2, producao: 5, lucro: 14, biodiversidade: 2 }, msg: "🥕 Vender direto ao consumidor aumentou o lucro e reduziu perdas!" },
  { name: "🌱 Compostagem orgânica", effect: { agua: 2, solo: 18, producao: 8, lucro: 5, biodiversidade: 10 }, msg: "🌱 A compostagem melhorou o solo e reduziu resíduos!" }
];

// ==================== UTILITÁRIOS ====================
function showToast(message, duration = 3000) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('screen-active');
  });
  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add('screen-active');
    AppState.currentScreen = screenId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function updateProgressRing(percent) {
  const ring = document.getElementById('progress-ring');
  if (ring) {
    const circumference = 163.36;
    const offset = circumference - (percent / 100) * circumference;
    ring.style.strokeDashoffset = offset;
  }
  const pctSpan = document.getElementById('progress-pct');
  if (pctSpan) pctSpan.textContent = `${percent}%`;
}

// ==================== FUNÇÕES DO QUIZ ====================
function startQuiz() {
  AppState.quizAnswers = new Array(QUESTIONS.length).fill(null);
  AppState.currentQuestion = 0;
  AppState.quizFinished = false;
  showScreen('quiz-section');
  renderCurrentQuestion();
}

function renderCurrentQuestion() {
  const q = QUESTIONS[AppState.currentQuestion];
  const currentNum = AppState.currentQuestion + 1;
  const percent = Math.round((currentNum / QUESTIONS.length) * 100);
  
  updateProgressRing(percent);
  
  document.getElementById('question-icon').textContent = q.icon;
  document.getElementById('question-text').textContent = q.text;
  document.getElementById('question-context').textContent = q.context;
  
  const container = document.getElementById('options-container');
  container.innerHTML = '';
  
  q.options.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    if (AppState.quizAnswers[AppState.currentQuestion] === idx) {
      btn.classList.add('option-selected');
    }
    btn.textContent = opt;
    btn.addEventListener('click', () => selectOption(idx));
    container.appendChild(btn);
  });
  
  const feedbackBox = document.getElementById('feedback-box');
  if (AppState.quizAnswers[AppState.currentQuestion] !== null) {
    const selectedScore = q.scores[AppState.quizAnswers[AppState.currentQuestion]];
    const feedbackMsg = getFeedbackMessage(selectedScore);
    feedbackBox.innerHTML = feedbackMsg;
    feedbackBox.classList.add('show');
  } else {
    feedbackBox.classList.remove('show');
  }
  
  const nextBtn = document.getElementById('next-btn');
  nextBtn.disabled = AppState.quizAnswers[AppState.currentQuestion] === null;
  nextBtn.textContent = AppState.currentQuestion === QUESTIONS.length - 1 ? '✨ Ver resultado' : '▶ Próximo';
  
  const backBtn = document.getElementById('back-question-btn');
  backBtn.disabled = AppState.currentQuestion === 0;
}

function getFeedbackMessage(score) {
  if (score === 0) return "🌿 Excelente! Essa atitude ajuda a reduzir a pressão sobre o agro!";
  if (score === 1) return "⚠️ Essa escolha tem impacto moderado. Dá para melhorar!";
  if (score === 2) return "🔴 Atenção: essa prática aumenta a pressão sobre os recursos naturais.";
  return "🚨 Cuidado! Esse hábito impacta negativamente o campo e o meio ambiente.";
}

function selectOption(optionIndex) {
  AppState.quizAnswers[AppState.currentQuestion] = optionIndex;
  renderCurrentQuestion();
}

function nextQuestion() {
  if (AppState.quizAnswers[AppState.currentQuestion] === null) {
    showToast("📌 Escolha uma resposta antes de continuar!", 2000);
    return;
  }
  
  if (AppState.currentQuestion < QUESTIONS.length - 1) {
    AppState.currentQuestion++;
    renderCurrentQuestion();
  } else {
    calculateAndShowResults();
  }
}

function previousQuestion() {
  if (AppState.currentQuestion > 0) {
    AppState.currentQuestion--;
    renderCurrentQuestion();
  }
}

function calculateAndShowResults() {
  let totalScore = 0;
  let maxScore = QUESTIONS.length * 3;
  
  for (let i = 0; i < QUESTIONS.length; i++) {
    const answer = AppState.quizAnswers[i];
    if (answer !== null) {
      totalScore += QUESTIONS[i].scores[answer];
    }
  }
  
  const pressurePercent = Math.round((totalScore / maxScore) * 100);
  
  let result = {
    pressure: pressurePercent,
    emoji: pressurePercent <= 33 ? "🌱✨" : pressurePercent <= 66 ? "🌾📘" : "🔥⚠️",
    title: pressurePercent <= 33 ? "Guardião do Agro" : pressurePercent <= 66 ? "Consciente em Evolução" : "Alerta no Campo",
    desc: pressurePercent <= 33 ? "Seus hábitos ajudam o solo, a água e os produtores. Continue assim e inspire outras pessoas!" : 
           pressurePercent <= 66 ? "Você já pensa no agro, mas ainda pode reduzir desperdícios e consumir melhor." : 
           "Seus hábitos pressionam o campo. Hora de agir: mude escolhas, reduza desperdício e valorize alimentos locais."
  };
  
  AppState.lastResult = result;
  
  document.getElementById('result-emoji').textContent = result.emoji;
  document.getElementById('result-title').textContent = result.title;
  document.getElementById('result-desc').textContent = result.desc;
  
  const fillBar = document.getElementById('pressure-fill');
  fillBar.style.width = '0%';
  setTimeout(() => { fillBar.style.width = `${result.pressure}%`; }, 100);
  
  document.getElementById('pressure-value').textContent = `${result.pressure}%`;
  
  const impactGrid = document.getElementById('impact-grid');
  impactGrid.innerHTML = `
    <div class="impact-card"><strong>🌾 Produção Local</strong><div class="impact-value">${result.pressure <= 33 ? 'Baixa' : result.pressure <= 66 ? 'Média' : 'Alta'}</div><span>Pressão sobre produtores</span></div>
    <div class="impact-card"><strong>💧 Água</strong><div class="impact-value">${result.pressure <= 33 ? 'Consciente' : result.pressure <= 66 ? 'Moderado' : 'Crítico'}</div><span>Uso do recurso hídrico</span></div>
    <div class="impact-card"><strong>🌱 Solo</strong><div class="impact-value">${result.pressure <= 33 ? 'Saudável' : result.pressure <= 66 ? 'Estressado' : 'Degradado'}</div><span>Fertilidade do solo</span></div>
    <div class="impact-card"><strong>♻️ Resíduos</strong><div class="impact-value">${result.pressure <= 33 ? 'Baixo' : result.pressure <= 66 ? 'Médio' : 'Alto'}</div><span>Geração de lixo</span></div>
    <div class="impact-card"><strong>🚛 Transporte</strong><div class="impact-value">${result.pressure <= 33 ? 'Eficiente' : result.pressure <= 66 ? 'Moderado' : 'Excessivo'}</div><span>Emissões e combustível</span></div>
    <div class="impact-card"><strong>🐝 Biodiversidade</strong><div class="impact-value">${result.pressure <= 33 ? 'Protegida' : result.pressure <= 66 ? 'Ameaçada' : 'Em risco'}</div><span>Vida no campo</span></div>
  `;
  
  showScreen('result-section');
}

// ==================== PLANO DE AÇÃO ====================
function showActionPlan() {
  if (!AppState.lastResult) {
    calculateAndShowResults();
  }
  
  const pressure = AppState.lastResult.pressure;
  let subtitle = "";
  let actions = [];
  
  if (pressure <= 33) {
    subtitle = "🌿 Você já é referência! Agora é hora de multiplicar conhecimento.";
    actions = [
      { title: "👥 Multiplicador Ambiental", desc: "Compartilhe seus hábitos com colegas e familiares." },
      { title: "🌱 Horta Comunitária", desc: "Inicie uma horta na escola usando compostagem." },
      { title: "📢 Palestra Consciente", desc: "Organize uma roda de conversa sobre consumo local." }
    ];
  } else if (pressure <= 66) {
    subtitle = "📈 Ótimo progresso! Foque em reduzir desperdícios e valorizar o produtor local.";
    actions = [
      { title: "🗑️ Desafio Desperdício Zero", desc: "Monitore e reduza sobras de comida por 1 semana." },
      { title: "🛍️ Sacolas Retornáveis", desc: "Crie uma campanha contra plástico no supermercado." },
      { title: "💧 Economia de Água", desc: "Reduza 2 minutos do banho por dia." }
    ];
  } else {
    subtitle = "🚨 Urgente! Pequenas mudanças diárias geram grande impacto.";
    actions = [
      { title: "📊 Mapear Desperdícios", desc: "Anote tudo que sua família joga fora por 7 dias." },
      { title: "🥕 Compre do Produtor", desc: "Troque uma compra por mês na feira local." },
      { title: "♻️ Reciclagem em Casa", desc: "Separe orgânicos e recicláveis corretamente." }
    ];
  }
  
  document.getElementById('action-subtitle').textContent = subtitle;
  
  const container = document.getElementById('action-cards');
  container.innerHTML = actions.map(a => `
    <div class="action-card">
      <strong>${a.title}</strong>
      <p>${a.desc}</p>
    </div>
  `).join('');
  
  showScreen('action-section');
}

// ==================== SIMULADOR ====================
function renderSimulator() {
  const indicators = ['agua', 'solo', 'producao', 'lucro', 'biodiversidade'];
  const labels = { agua: '💧 Água', solo: '🌱 Solo', producao: '🌾 Produção', lucro: '💰 Lucro', biodiversidade: '🐝 Biodiversidade' };
  
  const container = document.getElementById('indicators-list');
  container.innerHTML = indicators.map(key => `
    <div class="indicator-row">
      <span class="indicator-label">${labels[key]}</span>
      <div class="indicator-bar-bg">
        <div class="indicator-bar-fill" style="width: ${AppState.simulator[key]}%"></div>
      </div>
      <span class="indicator-value">${AppState.simulator[key]}%</span>
    </div>
  `).join('');
}

function applySimulatorDecision(decision) {
  Object.keys(decision.effect).forEach(key => {
    let newValue = AppState.simulator[key] + decision.effect[key];
    newValue = Math.min(100, Math.max(0, newValue));
    AppState.simulator[key] = newValue;
  });
  
  renderSimulator();
  const feedbackDiv = document.getElementById('sim-feedback');
  feedbackDiv.innerHTML = `🚜 <strong>${decision.name}</strong><br>${decision.msg}`;
  feedbackDiv.style.animation = 'none';
  setTimeout(() => feedbackDiv.style.animation = 'fadeIn 0.3s ease-out', 10);
}

function resetSimulator() {
  AppState.simulator = {
    agua: 60,
    solo: 60,
    producao: 65,
    lucro: 55,
    biodiversidade: 60
  };
  renderSimulator();
  document.getElementById('sim-feedback').innerHTML = '💡 Clique em uma decisão para simular o impacto no campo!';
  showToast('🔄 Simulador reiniciado!', 1500);
}

function loadSimulatorButtons() {
  const container = document.getElementById('decision-buttons');
  container.innerHTML = SIM_DECISIONS.map(dec => `
    <button class="decision-btn" data-decision="${dec.name}">${dec.name}</button>
  `).join('');
  
  document.querySelectorAll('[data-decision]').forEach(btn => {
    const decisionName = btn.getAttribute('data-decision');
    const decision = SIM_DECISIONS.find(d => d.name === decisionName);
    if (decision) {
      btn.addEventListener('click', () => applySimulatorDecision(decision));
    }
  });
}

// ==================== RESET COMPLETO ====================
function resetQuiz() {
  AppState.quizAnswers = new Array(QUESTIONS.length).fill(null);
  AppState.currentQuestion = 0;
  AppState.quizFinished = false;
  AppState.lastResult = null;
  showScreen('hero-section');
  showToast('🌱 Quiz reiniciado! Vamos começar de novo?', 2000);
}

// ==================== EVENTOS E INICIALIZAÇÃO ====================
function setupEventListeners() {
  // Navegação geral
  document.querySelectorAll('[data-nav]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const targetId = btn.getAttribute('data-nav');
      showScreen(targetId);
    });
  });
  
  // Iniciar quiz
  document.querySelectorAll('[data-start-quiz]').forEach(btn => {
    btn.addEventListener('click', startQuiz);
  });
  
  // Reset do quiz
  document.querySelectorAll('[data-reset-quiz]').forEach(btn => {
    btn.addEventListener('click', resetQuiz);
  });
  
  // Mostrar plano de ação
  document.querySelectorAll('[data-show-actions]').forEach(btn => {
    btn.addEventListener('click', showActionPlan);
  });
  
  // Botões do quiz
  const nextBtn = document.getElementById('next-btn');
  const backBtn = document.getElementById('back-question-btn');
  if (nextBtn) nextBtn.addEventListener('click', nextQuestion);
  if (backBtn) backBtn.addEventListener('click', previousQuestion);
  
  // Reset do simulador
  const resetSimBtn = document.getElementById('reset-simulator');
  if (resetSimBtn) resetSimBtn.addEventListener('click', resetSimulator);
}

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
  setupEventListeners();
  loadSimulatorButtons();
  renderSimulator();
  showScreen('hero-section');
  
  // Adicionar estilos dinâmicos para animação do feedback
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .sim-feedback {
      animation: fadeIn 0.3s ease-out;
    }
  `;
  document.head.appendChild(style);
});
