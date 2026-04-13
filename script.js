// 简单的个人测试逻辑

// 定义测试题目数组，每个题目有文本和选项数组
const questions = [
  {
    text: "周末你更喜欢做什么？",
    options: ["读书", "看电影", "户外运动", "宅在家"],
  },
  {
    text: "你认为自己更偏向：",
    options: ["外向", "内向", "都不是"],
  },
  {
    text: "你更喜欢哪种工作方式？",
    options: ["团队合作", "独立完成", "二者结合"],
  },
  {
    text: "遇到困难时你的态度是？",
    options: ["积极面对", "拖延一下", "寻求帮助", "随缘"],
  },
  {
    text: "你通常如何做决定？",
    options: ["理性分析", "凭直觉", "看心情"],
  },
];

// 定义随机结果列表
const results = [
  {
    title: "积极进取型",
    description: "你充满动力，喜欢不断挑战自我，追求卓越。",
  },
  {
    title: "稳重务实型",
    description: "你注重现实，善于权衡利弊，做出稳妥的选择。",
  },
  {
    title: "随性自由型",
    description: "你享受自由，不愿被规则束缚，喜欢随心而行。",
  },
  {
    title: "温和内省型",
    description: "你内心细腻，善于反思，注重自我成长和精神世界。",
  },
];

// 页面元素引用
const introSection = document.getElementById("intro-section");
const quizSection = document.getElementById("quiz-section");
const resultSection = document.getElementById("result-section");
const startButton = document.getElementById("start-button");
const restartButton = document.getElementById("restart-button");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const resultText = document.getElementById("result-text");

let currentQuestionIndex = 0;

// 初始化总题数显示
totalQuestionsSpan.textContent = questions.length;

// 开始测试按钮事件
startButton.addEventListener("click", () => {
  introSection.classList.add("hidden");
  quizSection.classList.remove("hidden");
  currentQuestionIndex = 0;
  showQuestion();
});

// 重新测试按钮事件
restartButton.addEventListener("click", () => {
  resultSection.classList.add("hidden");
  introSection.classList.remove("hidden");
  resultText.textContent = "";
});

// 显示当前题目
function showQuestion() {
  const question = questions[currentQuestionIndex];
  questionText.textContent = question.text;
  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  // 清空选项
  optionsContainer.innerHTML = "";
  // 创建选项按钮
  question.options.forEach((option) => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.addEventListener("click", handleOptionClick);
    optionsContainer.appendChild(btn);
  });
}

// 处理选项点击
function handleOptionClick() {
  // 简易流程：不计分，直接进入下一题或显示结果
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showRandomResult();
  }
}

// 显示随机结果
function showRandomResult() {
  quizSection.classList.add("hidden");
  resultSection.classList.remove("hidden");
  // 随机选择一个结果
  const randomIndex = Math.floor(Math.random() * results.length);
  const result = results[randomIndex];
  resultText.innerHTML = `<strong>${result.title}</strong><br>${result.description}`;
}