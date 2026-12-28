export interface Resource {
  title: string;
  url: string;
  description?: string;
  badge?: string;
}

export interface SubSection {
  heading: string;
  resources: Resource[];
}

export interface Section {
  id: string;
  title: string;
  resources?: Resource[];
  subsections?: SubSection[];
}

export const sections: Section[] = [
  {
    id: "key-concepts",
    title: "AI/ML 核心概念",
    resources: [
      { title: "监督学习", url: "https://medium.com/@kodeinkgp/supervised-learning-a-comprehensive-guide-7032b34d5097", description: "全面介绍监督学习算法、适用场景及典型应用。" },
      { title: "无监督学习", url: "https://cloud.google.com/discover/what-is-unsupervised-learning", description: "Google Cloud 对无监督学习方法及其应用场景的介绍。" },
      { title: "强化学习", url: "https://spinningup.openai.com/en/latest/user/introduction.html", description: "OpenAI Spinning Up 提供的强化学习核心概念入门指南。" },
      { title: "深度学习", url: "https://www.datacamp.com/tutorial/tutorial-deep-learning-tutorial", description: "DataCamp 深度学习基础教程，介绍核心概念与基本方法。" },
      { title: "神经网络系列（3Blue1Brown）", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi", description: "通过动画建立直觉：从神经网络、梯度下降和反向传播，逐步延伸到大语言模型、Transformer、注意力机制及模型知识存储。", badge: "NEW" },
      { title: "自然语言处理（NLP）", url: "https://medium.com/@ageitgey/natural-language-processing-is-fun-9a0bff37854e", description: "面向初学者的自然语言处理入门介绍。" },
      { title: "计算机视觉", url: "https://www.geeksforgeeks.org/computer-vision/", description: "GeeksforGeeks 对计算机视觉基础知识的概述。" },
      { title: "生成对抗网络（GAN）", url: "https://aws.amazon.com/what-is/gan/", description: "AWS 对生成对抗网络（GAN）工作原理的讲解。" },
      { title: "降维", url: "https://scikit-learn.org/stable/modules/decomposition.html", description: "Scikit-learn 降维指南，介绍主成分分析（PCA）等常用方法。" },
      { title: "聚类算法", url: "https://scikit-learn.org/stable/modules/clustering.html", description: "Scikit-learn 官方聚类算法文档，介绍常见聚类方法及其用法。" },
      { title: "贝叶斯推断", url: "https://www.statlect.com/fundamentals-of-statistics/Bayesian-inference", description: "StatLect 关于贝叶斯推断基本原理的课程讲义。" },
      { title: "时间序列分析", url: "https://otexts.com/fpp3/", description: "免费在线教材，系统介绍预测方法与时间序列分析。" },
      { title: "自监督学习", url: "https://lilianweng.github.io/posts/2021-05-31-self-supervised-learning/", description: "Lilian Weng 关于自监督学习方法的深入介绍。" },
    ],
    subsections: [
      {
        heading: "交互式可视化",
        resources: [
          { title: "机器学习可视化讲解（MLU-Explain）", url: "https://mlu-explain.github.io", description: "通过交互式图示解释机器学习中的核心概念。" },
          { title: "卷积神经网络可视化讲解（CNN Explainer）", url: "https://poloclub.github.io/cnn-explainer/", description: "可在浏览器中交互操作的卷积神经网络（CNN）可视化讲解工具。" },
          { title: "Transformer 可视化讲解（Transformer Explainer）", url: "https://poloclub.github.io/transformer-explainer/", description: "交互式展示 Transformer 架构及其内部计算过程。" },
        ],
      },
    ],
  },
  {
    id: "building-blocks",
    title: "AI/ML 基础模块",
    resources: [
      { title: "机器学习数学基础（加州大学伯克利分校）", url: "https://gwthomas.github.io/docs/math4ml.pdf", description: "加州大学伯克利分校课程讲义，覆盖机器学习所需的数学基础。" },
      { title: "机器学习线性代数（MIT OpenCourseWare）", url: "https://ocw.mit.edu/courses/mathematics/18-06-linear-algebra-spring-2010/", description: "MIT 完整线性代数课程，可免费、自主安排进度学习。" },
      { title: "概率论与统计学（斯坦福大学）", url: "https://www.youtube.com/watch?v=2MuDZIAzBMY&list=PLoROMvodv4rOpr_A7B9SriE_iZmkanvUg", description: "斯坦福大学概率论与统计学课程系列。" },
      { title: "优化所需微积分（可汗学院）", url: "https://www.khanacademy.org/math/multivariable-calculus", description: "可汗学院多元微积分课程，为理解优化算法提供数学基础。" },
      { title: "机器学习 Python 入门（Coursera）", url: "https://www.coursera.org/learn/ai-python-for-beginners", description: "Coursera 人工智能 Python 入门课程，讲解 AI 开发所需的 Python 基础。" },
      { title: "优化方法", url: "https://www.geeksforgeeks.org/optimization-algorithms-in-machine-learning/", description: "机器学习常用优化算法概览，介绍模型训练中的参数优化方法。" },
      { title: "数据预处理与特征工程", url: "https://www.geeksforgeeks.org/what-is-feature-engineering/", description: "特征工程与数据预处理指南，介绍特征构造、转换和清洗方法。" },
      { title: "模型评估与评价指标", url: "https://scikit-learn.org/stable/modules/model_evaluation.html", description: "Scikit-learn 官方模型评估文档，介绍常用评价指标及其适用场景。" },
      { title: "正则化方法", url: "https://www.geeksforgeeks.org/regularization-in-machine-learning/", description: "正则化方法概览，介绍如何通过约束模型复杂度缓解过拟合。" },
      { title: "损失函数", url: "https://www.datacamp.com/tutorial/loss-function-in-machine-learning", description: "DataCamp 机器学习损失函数教程，介绍常见损失函数及其用途。" },
      { title: "激活函数", url: "https://ml-cheatsheet.readthedocs.io/en/latest/activation_functions.html", description: "神经网络常用激活函数速查表，汇总函数形式与主要特点。" },
      { title: "超参数调优", url: "https://www.geeksforgeeks.org/hyperparameter-tuning/", description: "超参数调优指南，介绍常见搜索策略与实践方法。" },
    ],
  },
  {
    id: "roadmap",
    title: "AI/ML 学习路线",
    subsections: [
      {
        heading: "1. Learn Python and Core Libraries",
        resources: [
          { title: "Python 入门（哈佛 CS50）", url: "https://cs50.harvard.edu/python/2022/", description: "哈佛 CS50 Python 入门课程，学习 Python 编程基础。" },
          { title: "Python 人工智能进阶（哈佛 CS50 AI）", url: "https://www.edx.org/learn/artificial-intelligence/harvard-university-cs50-s-introduction-to-artificial-intelligence-with-python", description: "哈佛 CS50 人工智能与 Python 课程，结合编程学习 AI 基础方法。" },
          { title: "NumPy 快速入门", url: "https://numpy.org/devdocs/user/quickstart.html", description: "NumPy 官方快速入门，学习数组创建、索引与基本运算。" },
          { title: "Pandas 教程", url: "https://www.w3schools.com/python/pandas/default.asp", description: "通过示例学习 Pandas 数据处理库的基本用法。" },
          { title: "Pandas 官方入门教程", url: "https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html", description: "Pandas 官方教程：读写表格数据、数据筛选、绘图、统计汇总、重塑与合并、时间序列和文本数据。", badge: "NEW" },
          { title: "Matplotlib 官方教程", url: "https://matplotlib.org/stable/tutorials/index.html", description: "Matplotlib 官方教程，学习 Python 数据可视化。" },
          { title: "Scikit-learn 入门教程", url: "https://scikit-learn.org/1.4/tutorial/index.html", description: "Scikit-learn 官方入门教程，学习机器学习建模的基本流程。" },
        ],
      },
      {
        heading: "2. Build a Strong Math Foundation",
        resources: [
          { title: "线性代数（MIT）", url: "https://ocw.mit.edu/courses/mathematics/18-06-linear-algebra-spring-2010/", description: "MIT 线性代数课程，系统学习向量、矩阵、线性变换与特征值等内容。" },
          { title: "概率论与统计学（斯坦福大学）", url: "https://web.stanford.edu/class/stats116/syllabus.html", description: "斯坦福大学概率论与统计学课程大纲及学习内容。" },
          { title: "多元微积分（可汗学院）", url: "https://www.khanacademy.org/math/multivariable-calculus", description: "可汗学院多元微积分课程。" },
        ],
      },
      {
        heading: "3. Learn ML Fundamentals",
        resources: [
          { title: "Google 机器学习速成课程", url: "https://developers.google.com/machine-learning/crash-course", description: "Google 免费机器学习速成课程，覆盖核心概念与实践练习。" },
          { title: "吴恩达机器学习课程", url: "https://www.coursera.org/learn/machine-learning", description: "吴恩达机器学习基础课程，系统讲解经典机器学习方法。" },
          { title: "百页机器学习", url: "http://ema.cri-info.cm/wp-content/uploads/2019/07/2019BurkovTheHundred-pageMachineLearning.pdf", description: "以精炼篇幅梳理机器学习核心知识的入门书籍。" },
        ],
      },
      {
        heading: "4. Build Practical Experience",
        resources: [
          { title: "面向程序员的实战深度学习（fast.ai）", url: "https://course.fast.ai/", description: "面向程序员的实战深度学习课程，强调动手训练与应用。" },
          { title: "结构化机器学习项目（Coursera）", url: "https://www.coursera.org/learn/machine-learning-projects", description: "吴恩达关于如何组织和推进机器学习项目的课程。" },
          { title: "从零构建 GPT（Karpathy）", url: "https://www.youtube.com/watch?v=kCc8FmEb1nY", description: "Andrej Karpathy 演示如何从零开始实现一个 GPT 模型。" },
          { title: "AI 工程师作品集项目（GitHub）", url: "https://github.com/landedjobs/ai-engineer-portfolio-projects", description: "收录 86 个 AI 工程项目创意，并提供分步实践指南，涵盖 RAG、智能体、MCP、模型评测与微调。" },
        ],
      },
      {
        heading: "5. Specialize",
        resources: [
          { title: "自然语言处理课程（Hugging Face）", url: "https://huggingface.co/learn/nlp-course/chapter1/1", description: "Hugging Face 免费自然语言处理课程，重点介绍 Transformer 及其应用。" },
          { title: "深度强化学习课程（Hugging Face）", url: "https://huggingface.co/learn/deep-rl-course/unit0/introduction", description: "Hugging Face 免费深度强化学习课程。" },
          { title: "计算机视觉（Kaggle）", url: "https://www.kaggle.com/learn/computer-vision", description: "Kaggle 提供的计算机视觉实战迷你课程。" },
          { title: "深度学习课程（斯坦福 CS231n）", url: "https://www.youtube.com/watch?v=vT1JzLTH4G4&list=PLSVEhWrZWDHQTBmWZufjxpw3s8sveJtnJ", description: "斯坦福 CS231n 课程，重点讲解用于视觉识别的卷积神经网络。" },
          { title: "计算机视觉、大语言模型与视觉语言模型课程（PixelBank）", url: "https://pixelbank.dev", description: "PixelBank 的课程合集，涵盖计算机视觉（CV）、大语言模型（LLM）和视觉语言模型（VLM）。" },
        ],
      },
      {
        heading: "6. Learn MLOps",
        resources: [
          { title: "MLOps 入门", url: "https://ml-ops.org/", description: "MLOps 原则、流程与工程实践入门。" },
          { title: "机器学习软件工程的三个层级", url: "https://ml-ops.org/content/three-levels-of-ml-software", description: "介绍机器学习软件工程成熟度的三个层级。" },
          { title: "全栈深度学习", url: "https://fullstackdeeplearning.com/course/2022/", description: "学习如何构建、部署和维护生产级机器学习系统。" },
        ],
      },
      {
        heading: "7. Read Research Papers",
        resources: [
          { title: "ArXiv", url: "https://arxiv.org/", description: "人工智能与机器学习等领域研究论文预印本发布平台。" },
        ],
      },
    ],
  },
  {
    id: "genai-general",
    title: "生成式 AI：通识",
    subsections: [
      {
        heading: "推荐讲座",
        resources: [
          { title: "Andrej Karpathy：我如何使用大语言模型", url: "https://www.youtube.com/watch?v=EWvNQjAaOHw", description: "Andrej Karpathy 分享个人大语言模型工作流，介绍其日常使用方式与实践经验。" },
          { title: "Andrej Karpathy：大语言模型入门（约 1 小时）", url: "https://www.youtube.com/watch?v=zjkBMFhNj_g", description: "Andrej Karpathy 用约一小时介绍大语言模型的基本原理、训练过程与应用。" },
          { title: "Andrej Karpathy：深入理解 ChatGPT 等大语言模型（约 3.5 小时）", url: "https://www.youtube.com/watch?v=7xTGNNLPyMI", description: "面向大众的深度讲解，覆盖大语言模型的完整训练流程、模型行为特征，以及如何在实践中更有效地使用 LLM；这是其《大语言模型入门》演讲的后续内容。", badge: "NEW" },
        ],
      },
      {
        heading: "可视化讲解",
        resources: [
          { title: "大语言模型简明解释（3Blue1Brown）", url: "https://www.youtube.com/watch?v=LPZh9BOjkQs", description: "一段约 8 分钟的动画入门视频，讲解大语言模型与聊天机器人的工作方式，涵盖下一个词预测、预训练和 Transformer，属于神经网络系列的一部分。", badge: "NEW" },
          { title: "图解 Transformer（Jay Alammar）", url: "http://jalammar.github.io/illustrated-transformer/", description: "Transformer 架构的经典可视化讲解，帮助读者直观理解其组成与工作原理。" },
          { title: "大语言模型三维可视化（Brendan Bycroft）", url: "http://bbycroft.net/llm", description: "通过三维可视化逐步展示 Transformer 的执行过程。" },
        ],
      },
      {
        heading: "学习路线",
        resources: [
          { title: "入门：生成式 AI 简介", url: "https://www.cloudskillsboost.google/paths/118", description: "Google Cloud Skills Boost 提供的生成式 AI 基础学习路线。", badge: "Beginner" },
          { title: "进阶：Google Cloud 的 Gemini", url: "https://www.cloudskillsboost.google/paths/236", description: "介绍如何在 Google Cloud 环境中使用 Gemini 的学习路线。", badge: "Intermediate" },
          { title: "高级：面向开发者的生成式 AI", url: "https://www.cloudskillsboost.google/paths/183", description: "Google Cloud 面向进阶学习者的生成式 AI 应用构建路线。", badge: "Advanced" },
        ],
      },
      {
        heading: "Coursera 课程",
        resources: [
          { title: "高管与商业领袖的生成式 AI 入门", url: "https://www.coursera.org/learn/genai-for-executives-and-business-leaders-an-introduction", description: "Coursera 面向企业管理者与商业领袖的生成式 AI 概念入门课程。" },
          { title: "高管与商业领袖的生成式 AI 整合战略", url: "https://www.coursera.org/learn/genai-for-execs-and-business-leaders-integration-strategy", description: "Coursera 课程，介绍如何将生成式 AI 融入企业战略与业务流程。" },
          { title: "面向产品研发团队的生成式 AI", url: "https://www.coursera.org/learn/genai-for-product-rd-teams", description: "Coursera 课程，介绍如何在产品研发（R&D）中应用生成式 AI。" },
          { title: "面向产品经理的生成式 AI", url: "https://www.coursera.org/learn/genai-for-product-managers", description: "Coursera 面向产品经理的生成式 AI 应用课程。" },
        ],
      },
    ],
  },
  {
    id: "genai-advanced",
    title: "生成式 AI：进阶",
    subsections: [
      {
        heading: "Gemini",
        resources: [
          { title: "Gemini 多模态大模型提示词实践（DeepLearning.AI）", url: "https://www.deeplearning.ai/short-courses/large-multimodal-model-prompting-with-gemini/", description: "DeepLearning.AI 短课程，讲解如何通过提示词使用 Gemini 的多模态能力。" },
          { title: "面向应用开发者的 Gemini（Coursera）", url: "https://www.coursera.org/learn/gemini-for-application-developers", description: "Coursera 课程，介绍如何使用 Gemini 构建应用程序。" },
          { title: "Gemini CLI：使用开源智能体编程与创作", url: "https://www.deeplearning.ai/short-courses/gemini-cli-code-and-create-with-an-open-source-agent/", description: "DeepLearning.AI 课程，介绍如何使用开源智能体工具 Gemini CLI 进行编程与创作。" },
        ],
      },
      {
        heading: "Google ADK",
        resources: [
          { title: "使用 Google ADK 构建实时语音智能体（DeepLearning.AI）", url: "https://learn.deeplearning.ai/courses/building-live-voice-agents-with-googles-adk/information", description: "DeepLearning.AI 课程，介绍如何使用 Google 智能体开发套件（ADK）构建实时语音智能体。" },
          { title: "理解 Google Cloud 智能体（Coursera）", url: "https://www.coursera.org/learn/understand-google-cloud-agents", description: "Coursera 课程，讲解 Google Cloud 智能体的核心构建模块。" },
        ],
      },
      {
        heading: "Model Context Protocol (MCP)",
        resources: [
          { title: "模型上下文协议（MCP）入门（Coursera / Scrimba）", url: "https://www.coursera.org/learn/intro-to-model-context-protocol-mcp", description: "Coursera 上由 Scrimba 提供的模型上下文协议（MCP）入门课程。", badge: "NEW" },
        ],
      },
    ],
  },
  {
    id: "prompt-engineering",
    title: "提示词工程",
    resources: [
      { title: "提示词工程指南", url: "https://www.promptingguide.ai/", description: "系统整理提示词工程技术与常见实践方法的指南。" },
      { title: "提示词工程（OpenAI API）", url: "https://platform.openai.com/docs/guides/prompt-engineering", description: "OpenAI 官方 API 提示词工程技术指南。" },
      { title: "提示词工程（OpenAI 开发者文档）", url: "https://developers.openai.com/api/docs/guides/prompt-engineering", description: "OpenAI 开发者文档中的提示词设计与优化建议。" },
      { title: "ChatGPT 提示词最佳实践（OpenAI 帮助中心）", url: "https://help.openai.com/en/articles/10032626-prompt-engineering-best-practices-for-chatgpt", description: "ChatGPT 提示词实践入门：明确具体地提出要求、提供背景、迭代修改并控制回答风格。", badge: "NEW" },
      { title: "提示词工程概览（Anthropic）", url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview", description: "Anthropic 官方 Claude 提示词工程指南。" },
      { title: "Claude Code 提示词库", url: "https://code.claude.com/docs/en/prompt-library", description: "按任务和角色分类的 Claude Code 提示词示例，可参考或复制使用。" },
      { title: "面向开发者的 ChatGPT 提示词工程（DeepLearning.AI）", url: "https://www.deeplearning.ai/short-courses/chatgpt-prompt-engineering-for-developers/", description: "面向开发者的 ChatGPT 提示词工程短课程。" },
      { title: "Google 提示词基础课程", url: "https://grow.google/prompting-essentials/", description: "Google 提供的提示词基础免费课程。" },
      { title: "Gemini 提示词编写技巧（Google Workspace）", url: "https://support.google.com/a/users/answer/14200040?hl=en", description: "Google Workspace 中 Gemini 提示词编写指南，介绍自然语言表达、背景信息、关键词与复杂任务拆分。", badge: "NEW" },
      { title: "Google 文档、表格、幻灯片、视频和表单中的 Gemini 提示词", url: "https://support.google.com/docs/answer/15013615?hl=en", description: "Google Workspace 应用提示词指南，介绍角色、任务、背景和输出格式四个组成部分，并提供示例。", badge: "NEW" },
      { title: "提示词报告：提示技术的系统性综述", url: "https://arxiv.org/abs/2406.06608", description: "系统综述 58 种大语言模型提示技术，并建立统一分类体系与术语。" },
      { title: "Anthropic 提示词工程交互式教程", url: "https://github.com/anthropics/prompt-eng-interactive-tutorial", description: "基于 Jupyter Notebook 的动手教程，练习 Claude 提示词工程技术。" },
      { title: "OpenAI Tokenizer（分词工具）", url: "https://platform.openai.com/tokenizer", description: "交互式工具，用于查看文本如何切分为 Token，并统计 OpenAI 模型的 Token 数量。" },
    ],
  },
  {
    id: "rag",
    title: "检索增强生成（RAG）",
    resources: [
      { title: "构建与评估高级 RAG 应用（DeepLearning.AI）", url: "https://www.deeplearning.ai/short-courses/building-evaluating-advanced-rag/", description: "学习构建并评估进阶检索增强生成（RAG）应用。" },
      { title: "面向 RAG 的知识图谱（DeepLearning.AI）", url: "https://www.deeplearning.ai/short-courses/knowledge-graphs-rag/", description: "学习如何将知识图谱引入 RAG 系统，以组织实体关系并增强检索。" },
      { title: "使用 LlamaIndex 构建智能体式 RAG（DeepLearning.AI）", url: "https://www.deeplearning.ai/short-courses/building-agentic-rag-with-llamaindex/", description: "学习使用 LlamaIndex 构建能够规划和调用工具的 Agentic RAG 系统。" },
      { title: "RAG-Anything：多模态 RAG 框架（HKUDS）", url: "https://github.com/HKUDS/RAG-Anything", description: "面向多模态文档的 RAG 开源框架，支持联合处理文本、图像、表格和公式。", badge: "NEW" },
    ],
  },
  {
    id: "fine-tuning",
    title: "模型微调",
    resources: [
      { title: "大语言模型微调（DeepLearning.AI）", url: "https://www.deeplearning.ai/short-courses/finetuning-large-language-models/", description: "介绍大语言模型微调的基本流程、数据准备与训练实践。" },
      { title: "大语言模型高级微调（Coursera / IBM）", url: "https://www.coursera.org/learn/generative-ai-advanced-fine-tuning-for-llms", description: "IBM 关于大语言模型进阶微调方法的课程。" },
      { title: "大语言模型微调与强化学习：后训练入门（DeepLearning.AI）", url: "https://www.deeplearning.ai/courses/fine-tuning-and-reinforcement-learning-for-llms-intro-to-post-training/", description: "介绍大语言模型后训练中的微调与强化学习方法。" },
    ],
  },
  {
    id: "frameworks",
    title: "开发框架",
    subsections: [
      {
        heading: "LangChain",
        resources: [
          { title: "GitHub – langchain-ai/langchain", url: "https://github.com/langchain-ai/langchain", description: "用于构建大语言模型驱动应用程序的开发框架。" },
          { title: "LangChain 官方文档", url: "https://python.langchain.com/docs/get_started/introduction", description: "LangChain 官方文档，学习构建基于大语言模型的应用。" },
          { title: "LangChain for LLM Application Development – DeepLearning.AI", url: "https://www.deeplearning.ai/short-courses/langchain-for-llm-application-development/", description: "DeepLearning.AI 短课程，介绍如何使用 LangChain 构建大语言模型应用。" },
          { title: "LangChain: Chat with Your Data – DeepLearning.AI", url: "https://www.deeplearning.ai/short-courses/langchain-chat-with-your-data/", description: "DeepLearning.AI 短课程，介绍如何使用 LangChain 构建检索增强生成（RAG）聊天机器人。" },
          { title: "Functions, Tools and Agents with LangChain – DeepLearning.AI", url: "https://www.deeplearning.ai/short-courses/functions-tools-agents-langchain/", description: "DeepLearning.AI 短课程，介绍如何使用 LangChain 构建 AI 智能体。" },
        ],
      },
      {
        heading: "LangGraph",
        resources: [
          { title: "GitHub – langchain-ai/langgraph", url: "https://github.com/langchain-ai/langgraph", description: "用于构建有状态、多角色大语言模型智能体工作流的开发库。" },
          { title: "LangGraph Tutorials", url: "https://langchain-ai.github.io/langgraph/tutorials/introduction/", description: "LangGraph 官方教程，学习有状态、多步骤智能体工作流。" },
          { title: "AI Agents in LangGraph – DeepLearning.AI", url: "https://www.deeplearning.ai/short-courses/ai-agents-in-langgraph/", description: "DeepLearning.AI 短课程，介绍如何使用 LangGraph 构建 AI 智能体。" },
        ],
      },
      {
        heading: "CrewAI",
        resources: [
          { title: "GitHub – crewAIInc/crewAI", url: "https://github.com/crewAIInc/crewAI", description: "用于编排多个具备不同角色的自主 AI 智能体的框架。" },
          { title: "CrewAI Official Site", url: "https://www.crewai.com/", description: "CrewAI 官方网站，了解多智能体协作框架及其功能。" },
          { title: "Multi AI Agent Systems with crewAI – DeepLearning.AI", url: "https://www.deeplearning.ai/short-courses/multi-ai-agent-systems-with-crewai/", description: "DeepLearning.AI 短课程，介绍如何使用 crewAI 构建多智能体系统。" },
          { title: "Practical Multi AI Agents and Advanced Use Cases with crewAI", url: "https://www.deeplearning.ai/short-courses/practical-multi-ai-agents-and-advanced-use-cases-with-crewai/", description: "DeepLearning.AI 进阶课程，介绍 crewAI 多智能体系统的高级应用场景。" },
        ],
      },
      {
        heading: "Google Agent Development Kit (ADK)",
        resources: [
          { title: "Google ADK Documentation", url: "https://google.github.io/adk-docs/", description: "Google Agent Development Kit（ADK）官方文档。" },
          { title: "GitHub – google/adk-python", url: "https://github.com/google/adk-python", description: "Google 智能体开发套件（ADK）的 Python 软件开发工具包。" },
        ],
      },
      {
        heading: "Agno (formerly Phidata)",
        resources: [
          { title: "Agno Documentation – Agents", url: "https://docs.agno.com/introduction/agents", description: "Agno 智能体框架文档，介绍 Agent 的构建与编排。" },
          { title: "GitHub – agno-agi/agno", url: "https://github.com/agno-agi/agno", description: "用于构建多智能体系统的轻量级框架。" },
        ],
      },
      {
        heading: "VoltAgent",
        resources: [
          { title: "GitHub – VoltAgent/voltagent", url: "https://github.com/voltagent/voltagent", description: "需要 Node.js 和模型 API 密钥；用于可观测性的 VoltOps Console 是独立的云端或自托管服务。这是一个采用 MIT 许可证的 TypeScript 框架，可用于构建具备记忆、工具调用、MCP、RAG、安全护栏、工作流及监督者协调多智能体团队能力的 AI 智能体。", badge: "NEW" },
        ],
      },
    ],
  },
  {
    id: "agentic-ai",
    title: "智能体 AI",
    resources: [
      { title: "Agent QA – Self-Improving QA Agent", url: "https://github.com/vostride/agent-qa", description: "使用自然语言执行 Web 与移动端测试，具备持久化记忆，并能适应界面变化。", badge: "NEW" },
      { title: "Zero – Open-Source Coding Agent", url: "https://github.com/gitlawb/zero", description: "一款由你掌控的编程智能体：使用你选择的模型、运行在你的设备上，并遵循你的规则。", badge: "NEW" },
      { title: "Agent Skills – Open Standard for Extending AI Agent Capabilities", url: "https://agentskills.io/home", description: "用于构建可复用技能的开放标准，可扩展 Claude、GitHub Copilot、OpenAI Codex 等 30 多个平台上的 AI 智能体能力。", badge: "NEW" },
      { title: "ECC：Claude Code 等智能体的运行框架", url: "https://github.com/affaan-m/ECC", description: "需要 Node.js 18 及以上版本。这是一款采用 MIT 许可证的 Claude Code 插件，原生支持 Codex，并适配 Cursor、OpenCode、Gemini 等工具。包含 72 个智能体、328 项技能、钩子、记忆和规则，可帮助智能体规划、测试、审查自身工作并从历史会话中学习；另提供 AgentShield 安全扫描。私有仓库可选用付费 Pro 应用。", badge: "NEW" },
      { title: "Switch：在 Slack、Teams 和 Discord 中协作的 AI 队友", url: "https://github.com/sandbox-quantum/switch", description: "源码可见，采用 Apache 2.0 加 Commons Clause 许可（禁止转售），需要自备模型 API 密钥。这是 SandboxAQ 推出的自托管应用，可将 Claude Code、Codex、Cursor、Gemini 或自建智能体接入 Slack、Teams、Discord、Telegram 和 Mattermost，与团队协同工作；支持角色管理、访问控制，以及 GitHub、Jira、Notion 和 Google Workspace 连接器。另有可选的托管版 Switch Cloud（免费测试版）。", badge: "NEW" },
      { title: "Caveman – Token-Saving Output Compression Skill", url: "https://github.com/juliusbrussee/caveman", description: "一种智能体技能，通过简洁的片段式表达压缩约 65% 的 AI 输出，同时保留推理内容；支持 Claude Code、Codex、Gemini、Cursor 等 30 多种智能体。", badge: "NEW" },
      { title: "Ponytail – Minimal-Code Agent Skill", url: "https://github.com/DietrichGebert/ponytail", description: "一种贯彻“懒惰的资深开发者”理念的智能体技能：编写新代码前先检查 YAGNI 原则、现有代码库、标准库、平台能力和已有依赖，减少不必要的代码（约减少 54%）；支持 16 种以上智能体。", badge: "NEW" },
      { title: "Omnigraph：面向智能体的湖仓图数据库", url: "https://github.com/ModernRelay/omnigraph", description: "为智能体集群提供运行状态管理与协调能力，支持多模态检索、类似 Git 的分支管理，以及基于对象存储的原生部署。", badge: "NEW" },
      { title: "Claude SEO：AI 驱动的 SEO 审查技能", url: "https://github.com/AgriciDaniel/claude-seo", description: "开源 MIT 许可的 Claude Code 技能，包含 26 项子技能和 19 个子智能体，覆盖技术 SEO、E-E-A-T、结构化数据、GEO/AEO、智能体适配（llms.txt、WebMCP）、反向链接和本地 SEO；另有 9 个可选扩展，用于获取实时 SEO 数据。", badge: "NEW" },
      { title: "ffmpeg-skill：面向编程智能体的本地视频编辑工具", url: "https://github.com/kajisho5/ffmpeg-skill", description: "采用 MIT 许可证的技能与 MCP 服务端，提供 42 项本地 FFmpeg 工具，涵盖剪辑、字幕、画面重构、响度调整和平台格式导出。Claude Code、Cursor 和 Codex 可借此编辑视频并检查输出结果，无需云服务或 API 密钥。", badge: "NEW" },
      { title: "Claude FFmpeg 技能：音视频处理配方", url: "https://github.com/ychoi-kr/claude-ffmpeg-skill", description: "采用 MIT 许可证的 Claude 技能，提供现成的 FFmpeg 配方，可用于格式转换、GIF 制作、字幕处理、视频压缩、缩略图生成，以及 YouTube、Instagram 和 TikTok 的预设输出。", badge: "NEW" },
      { title: "bckgrnd-msc-mcp：背景音乐 MCP 服务端", url: "https://github.com/chrislanejones/bckgrnd-msc-mcp", description: "需要 Node.js 22 及以上版本和 FFmpeg。采用 MIT 许可证的 MCP 服务端与智能体技能，可为旁白添加背景音乐：通过编译为 WebAssembly 的 Rust 引擎在本机合成 20 首免版税曲目之一；混音前可并排试听最多三首曲目的片段；根据测得的响度自动设置音量，并在旁白说话时降低背景音乐，最终导出 MP3、WAV 或音画同步的 MP4。", badge: "NEW" },
      { title: "ghost-editor：Claude Code 的 AI 视频编辑技能", url: "https://github.com/kurbaitaev/ghost-editor", description: "采用 MIT 许可证的 Claude Code 和 Codex 技能，可将未经剪辑的口播素材制作成短视频，提供 19 种风格；自动挑选最佳片段、添加字幕、B-roll 画面与音效，并检查成片效果。视频在 Mac 本地渲染。", badge: "NEW" },
      { title: "Claude Shorts：长视频转短视频剪辑技能", url: "https://github.com/AgriciDaniel/claude-shorts", description: "采用 MIT 许可证的 Claude Code 技能，使用 faster-whisper 转写长视频，由 Claude 为候选片段评分，并将剪辑点对齐到句子边界和静音区间；随后使用带动画效果的 Remotion 字幕，生成适用于 YouTube Shorts、TikTok 和 Reels 的竖屏短视频。", badge: "NEW" },
      { title: "HyperFrames：HeyGen 开源 AI 视频编辑框架", url: "https://github.com/heygen-com/hyperframes", description: "采用 Apache 2.0 许可证的框架，可将 HTML、CSS 和 JavaScript 稳定渲染为 MP4 视频；提供适用于 Claude Code、Codex 和 Cursor 的技能，以及免费的 Studio 应用，可通过提示词创建、编辑或重制视频。", badge: "NEW" },
      { title: "OpenMotion：智能体驱动的动态图形工作室", url: "https://github.com/nexu-io/openmotion", description: "Running it locally needs Node 26, Chrome and FFmpeg, plus your own agent and any media API keys; the default agent setup uses the hosted OpenDesign Cloud and needs an account. Apache-2.0 studio, built on HyperFrames, in which Claude Code, Codex and other agents rebuild a reference video as editable HTML scenes with your branding and export MP4, with 300+ Motion.md guides", badge: "NEW" },
      { title: "Cinematic Skill：面向编程智能体的代码纪录片制作技能", url: "https://github.com/Moh4696/cinematic-skill", description: "需要 Python 和 FFmpeg。采用 MIT 许可证的智能体技能，支持 Claude Code、Codex、Cursor、Gemini CLI 和 OpenCode，可根据提示词制作完全通过代码绘制的纪录片或科普视频。它会研究主题并撰写脚本、生成旁白、从 Wikimedia Commons 获取获得许可的公有领域照片，并根据讲述内容为印章、地图和计数器添加动画，同时配上音效与字幕。", badge: "NEW" },
      { title: "Cinetic：面向编程智能体的动态设计技能", url: "https://github.com/Leonxlnx/cinetic", description: "本地渲染工具需要 Python 3.10 及以上版本和 FFmpeg。这是一款采用 MIT 许可证的动态设计技能，也提供 Codex 和 Claude Code 插件，可指导编程智能体制作产品发布片、功能演示和讲解视频：编写脚本、制作图形动画、配合音乐剪辑并检查导出结果，最终交付视频和可编辑源文件。", badge: "NEW" },
      { title: "anidoodle：代码绘制艺术与动画技能", url: "https://github.com/alexgreensh/anidoodle", description: "需要 Node.js 20 及以上版本；制作动态内容还需要 FFmpeg。这是一款采用 Apache 2.0 许可证的技能，支持 Claude Code、Codex、Grok Build 等智能体，可完全通过代码创作 32 种风格的插画、绘画过程延时视频、科普视频、产品发布片和交互式网页艺术，并可添加原创配乐与音效，确保每次渲染结果一致。", badge: "NEW" },
      { title: "brag：面向编程智能体的产品发布视频技能", url: "https://github.com/latent-spaces/brag", description: "需要 Node.js 22 及以上版本和 FFmpeg；完整工作流还会用到 HyperFrames。这是一款采用 MIT 许可证的智能体技能，支持 Claude Code、Codex 等工具，可将已完成的项目制作成带音乐、动态效果和社交分享文案的短版发布视频，也可选择添加旁白。letsbrag.app 的托管版本为付费服务。", badge: "NEW" },
      { title: "huashu-art-motion：艺术风格动画技能", url: "https://github.com/alchaincyf/huashu-art-motion", description: "需要 uv、FFmpeg 和 Playwright Chromium；技能本身主要使用中文编写，但 README 为英文。采用 MIT 许可证的智能体技能（部分内置素材另有单独许可），可让编程智能体以 36 种艺术风格为绘画制作动画，并通过代码生成 9 种动画风格的讲解短片，同时支持合成音乐和自动化质量检查。", badge: "NEW" },
      { title: "Lemo-Opuscar：面向编程智能体的 99 种代码电影风格", url: "https://github.com/lemomo-ai/lemo-opuscar", description: "需要 Node.js 20 及以上版本、FFmpeg 7 及以上版本，以及 Python 3.11 及以上版本或 uv；制作一部影片通常需要约 30–60 分钟，并消耗较多 Token。这是一套 Claude Code 技能与工具箱，提供 99 种电影风格，每种均附有示例影片。选择风格并提供故事后，智能体会编写代码完成画面绘制、配乐、旁白和视频渲染。代码采用 MIT 许可证，文档采用 CC BY-NC 4.0 许可，用户制作的影片归用户所有。", badge: "NEW" },
      { title: "Instagram 智能体技能：Claude 的 Reels 脚本与账号运营技能", url: "https://github.com/Jakeschincariol/instagram-agent-skill", description: "免费且采用 MIT 许可证，无需 API 密钥；辅助工具需要 Python 3，拍摄和发布由用户自行完成。包含 13 项 Claude 技能，可撰写 Reels 开场钩子与脚本、检查字幕文案、研究所在领域的热门内容、规划每周发布安排并复盘历史帖子，还提供用于润色草稿的自然化工具。", badge: "NEW" },
      { title: "Postiz Agent：面向编程智能体的社交媒体排期技能", url: "https://github.com/gitroomhq/postiz-agent", description: "需要 Postiz 账号（托管方案为付费服务，起价每月 29 美元），或自行免费部署 Postiz 服务端。这是一款采用 AGPL-3.0 许可证的命令行工具与智能体技能，支持 Claude Code、Codex、Cursor 等工具上传媒体、定时发布内容到 Instagram、TikTok、YouTube、X、LinkedIn 等平台，并读取帖子分析数据。", badge: "NEW" },
      { title: "Herk Edit Kit：Claude Code 与 Codex 视频剪辑技能包", url: "https://github.com/nateherkai/herk-edit-kit", description: "需要 Node.js 22 及以上版本、FFmpeg 和 Chrome；内置转写工具需要 ElevenLabs 密钥，也可自行配置 Whisper 作为替代方案。这是 Nate Herk 基于 HyperFrames 构建、采用 MIT 许可证的工具包，包含 15 项技能，可剪除素材中的静音和错误片段、规划叙事结构，并为 Reels、Shorts 和长视频添加字幕与动态图形。", badge: "NEW" },
      { title: "Browser Use：开源 AI 浏览器智能体", url: "https://github.com/browser-use/browser-use", description: "需要 Python 3.11 及以上版本和模型 API；默认使用付费的 Browser Use Cloud，也可以配合自己的模型使用本地浏览器。这是一套采用 MIT 许可证的开发库、命令行工具和 MCP 服务端，智能体可通过基于 Chrome DevTools Protocol 编写 Python 代码，在真实浏览器中完成任务。", badge: "NEW" },
      { title: "Motion Skills：AI 编程智能体动态图形技能合集", url: "https://github.com/iart-ai/motion-skills", description: "由 iart.ai 发布、采用 MIT 许可证的技能合集，包含 56 项技能，分为 19 个可安装套件，可教会 Claude Code、Codex、Cursor 等智能体制作动态字体、数据可视化动画、讲解视频、短视频、WebGL 和 Manim 动画，并通过渲染与检查循环验证输出结果。", badge: "NEW" },
      { title: "Explainer Video：面向编程智能体的代码渲染式科普视频", url: "https://github.com/doorlessai/explainer-video", description: "需要 Node.js、FFmpeg 和无头 Chromium，无需付费图像或视频 API。这是一款采用 MIT 许可证的技能，支持 Claude Code、Codex、Cursor 和 Antigravity，内含 132 个 Three.js 与 Canvas 模板，其中 100 多个参考了热门科普频道的风格，可将提示词转化为带旁白、字幕和音效的 1080p MP4 视频。", badge: "NEW" },
      { title: "Claude Code 的 Three.js 技能", url: "https://github.com/CloudAI-X/threejs-skills", description: "采用 MIT 许可证的 13 项技能合集，为 Claude Code 提供最新的 three.js r186 知识，涵盖场景、材质、着色器、WebGPU/TSL、React Three Fiber、glTF 工作流和性能优化，并附有常见错误清单，指出模型仍可能使用的过时 API。", badge: "NEW" },
      { title: "img2threejs：面向编程智能体的图像转 3D 技能", url: "https://github.com/img2threejs/img2threejs", description: "默认的纹理模式需要付费 Tripo 账号和 Blender；也可主动选择免费的纯代码模式。这是一款采用 Apache 2.0 许可证的技能，支持 Claude Code 等智能体，可将参考图片中的物体重建为 3D 模型：生成经过参考图核对的带纹理 GLB 模型，或通过代码创建可用于动画的程序化 Three.js 模型。", badge: "NEW" },
      { title: "papercraft：立体弹出纸艺风格智能体技能", url: "https://github.com/xikhar/papercraft", description: "采用 MIT 许可证的智能体技能，支持 Claude Code、Codex、Cursor 等工具，可制作手工立体弹出纸艺风格的游戏、Three.js 场景、网页、动画和 MP4 视频，并提供可复用的纸张、铰链、灯光和镜头代码，以及用于测量和评估效果的迭代流程。", badge: "NEW" },
      { title: "Apple Design Skill：面向编程智能体的 HIG 设计审查工具", url: "https://github.com/dickwu/apple-design-skill", description: "采用 MIT 许可证的智能体技能，依据苹果 123 页的人机界面指南（HIG）审查并改进移动端和桌面端 UI，并将规范应用于 Flutter、React Native、Tauri、Electron、SwiftUI、UIKit 和 AppKit；支持 Claude Code、Cursor 和 Codex。", badge: "NEW" },
      { title: "unslop-anything：修复 AI 生成感界面的智能体技能", url: "https://github.com/erkamyaman/unslop-anything", description: "采用 MIT 许可证的智能体技能，支持 Claude Code、Codex、Cursor、OpenCode、Gemini CLI 和 Copilot，可通过 37 条检测规则和 24 分制评分，识别并修复移动应用、Web 应用及网站中具有明显 AI 生成感的 UI/UX 问题。其设计依据包括对 500 万条应用商店评论的研究，并提供 Material 3、iOS 原生、单色和编辑排版等风格。", badge: "NEW" },
      { title: "Diagram Design：面向编程智能体的编辑式图表设计技能", url: "https://github.com/cathrynlavery/diagram-design", description: "采用 MIT 许可证的智能体技能，可将自然语言需求转化为精美图表，并输出独立的 HTML 与 SVG 文件。支持 54 种图表类型，包括架构图、时序图和象限图；能够匹配网站配色与字体，导入 draw.io、Mermaid、Excalidraw 和 PlantUML 文件，并导出 PNG 与 SVG；兼容 Claude Code、Codex、Cursor 和 GitHub Copilot。", badge: "NEW" },
      { title: "Anatomy：等距视角机械插画技能", url: "https://github.com/wheresryan22/anatomy", description: "需要 Node.js 20.10 及以上版本和 Chrome，以运行自动检查。这是一款采用 MIT 许可证的智能体技能，支持 Claude Code、Codex、OpenCode 和 Antigravity。它通过设计一台模拟技术原理的机器来解释抽象概念，再将其绘制为细节丰富、可交互的 SVG 等距视图，并使用 WebGL 着色器表现火焰、水和光线；另提供测试版 3D 模式，可输出 HTML、SVG 或 React。", badge: "NEW" },
      { title: "Taste Skill：AI 网站设计技能", url: "https://github.com/leonxlnx/taste-skill", description: "需要 Node.js 22 及以上版本，以及 Chrome、Edge 或 Chromium。这是一款采用 MIT 许可证的智能体技能，支持 Claude Code、Codex 和 Cursor，可依据严格的设计系统构建企业网站，而非生成千篇一律的 AI 落地页：根据企业特点选择配色和字体，每屏安排一个内容区块，使用真实且注明来源的照片与产品界面，并在交付前通过浏览器检查器验证设计规范。", badge: "NEW" },
      { title: "MotionSites 电影感网页构建器：Claude 网站技能", url: "https://github.com/Motionsites-AI/claude-skill", description: "技能本身免费，MotionSites Unlimited 素材库为付费服务；电影级视觉效果需要图像、视频工具或自备视频素材。该套件包含三项技能和 31 组设计提示词，适用于滚动驱动型网站、商店与场馆展示网站以及落地页。技能代码采用 MIT 许可证，Web Builder 示例提示词和媒体素材版权归 MotionSites 所有。", badge: "NEW" },
      { title: "Hallmark：Together AI 的反 AI 模板化设计技能", url: "https://github.com/Nutlope/hallmark", description: "需要 Node.js 18 及以上版本；浏览器检查还需要 Chrome 和 puppeteer-core。这是一款采用 MIT 许可证的设计技能，支持 Claude Code、Codex、Cursor 和 OpenCode，可从 50 种主题或自定义方向出发构建网页，并检查对比度、手机布局错乱、虚构信息和常见 AI 设计问题；也可用于审查或重新设计现有页面。", badge: "NEW" },
      { title: "UI UX Pro Max：面向编程智能体的设计智能技能", url: "https://github.com/nextlevelbuilder/ui-ux-pro-max-skill", description: "需要 Python 3。提供免费的 MIT 版本，另有独立的高级付费版本。这是一款支持 Claude Code、Codex、Cursor 等工具的智能体技能，可检索本地目录中的 UI 风格、配色方案、字体组合和 UX 指南，覆盖 22 种技术栈，为 Web 与移动端界面设计提供参考。", badge: "NEW" },
      { title: "Awesome DESIGN.md：面向编程智能体的设计系统文件", url: "https://github.com/VoltAgent/awesome-design-md", description: "免费 MIT 许可文件，getdesign.md 另提供独立的付费 Pro 服务。VoltAgent 收集了 134 份 DESIGN.md 文件，以 Markdown 分析知名网站的配色、字体、组件和布局。将文件复制到项目中后，编程智能体即可据此构建风格一致的 UI。请注意，这些是非官方分析，并非相关品牌发布或认可的设计规范。", badge: "NEW" },
      { title: "Jane Street 智能体技能：苏格拉底式导师", url: "https://github.com/janestreet/agent_skills", description: "这些采用 MIT 许可证的智能体技能从 Jane Street 内部仓库导出。首个技能 socratic-tutor 可将编程智能体或普通聊天机器人转变为严格的学科导师，提供水平诊断、0–5 级能力地图、一次一题的互动提问、间隔复习和最终测评。", badge: "NEW" },
      { title: "Agent2Agent（A2A）协议入门（Google Cloud）", url: "https://www.youtube.com/watch?v=Fbr_Solax1w", description: "Google Cloud 视频，介绍用于实现智能体互操作的 Agent2Agent（A2A）协议。" },
      { title: "AI 智能体系列视频（FuturMinds）", url: "https://www.youtube.com/playlist?list=PL51gEhIbWzJESLuGJUGkG2VZzrPO0H0Rc", description: "YouTube 播放列表，涵盖 AI 智能体核心概念与实践教程。" },
      { title: "AI 智能体入门课程（Microsoft）", url: "https://github.com/microsoft/ai-agents-for-beginners", description: "微软提供的免费课程，采用 MIT 许可证，共 18 课；每课包含文字、代码和短视频。内容涵盖智能体设计模式（工具使用、规划、多智能体和元认知）、智能体式 RAG、MCP 与 A2A、上下文工程、记忆、计算机使用、安全和生产环境部署。", badge: "NEW" },
      { title: "AI 智能体课程（Hugging Face）", url: "https://huggingface.co/learn/agents-course/en/unit0/introduction", description: "需要具备 Python 基础并注册免费的 Hugging Face 账号。这是一门免费的智能体课程，介绍智能体基础，以及如何使用 smolagents、LlamaIndex 和 LangGraph 构建智能体；包含应用练习、结课挑战，以及函数调用微调、智能体可观测性和宝可梦对战智能体等拓展单元，还可选修并获得免费证书。", badge: "NEW" },
      { title: "构建高效 AI 智能体（Anthropic）", url: "https://www.anthropic.com/research/building-effective-agents", description: "Anthropic 提供的智能体设计实践指南，涵盖从简单、可组合的工作流模式到完全自主的智能体，并讨论何时值得引入更复杂的架构。", badge: "NEW" },
      { title: "AI 智能体评测（DeepLearning.AI）", url: "https://www.deeplearning.ai/short-courses/evaluating-ai-agents/", description: "DeepLearning.AI 短课程，介绍如何评估 AI 智能体的性能与任务完成质量。" },
      { title: "作为操作系统的大语言模型：智能体记忆（DeepLearning.AI）", url: "https://www.deeplearning.ai/short-courses/llms-as-operating-systems-agent-memory/", description: "DeepLearning.AI 短课程，介绍智能体记忆架构及其设计方法。" },
      { title: "AI Agents in LangGraph – DeepLearning.AI", url: "https://www.deeplearning.ai/short-courses/ai-agents-in-langgraph/", description: "DeepLearning.AI 短课程，介绍如何使用 LangGraph 构建 AI 智能体。" },
      { title: "使用 AutoGen 实现智能体设计模式（DeepLearning.AI）", url: "https://www.deeplearning.ai/short-courses/ai-agentic-design-patterns-with-autogen/", description: "DeepLearning.AI 短课程，介绍如何使用 AutoGen 实现智能体设计模式。" },
      { title: "Multi AI Agent Systems with crewAI – DeepLearning.AI", url: "https://www.deeplearning.ai/short-courses/multi-ai-agent-systems-with-crewai/", description: "DeepLearning.AI 短课程，介绍如何使用 crewAI 构建多智能体系统。" },
      { title: "使用 LlamaIndex 构建智能体式 RAG（DeepLearning.AI）", url: "https://www.deeplearning.ai/short-courses/building-agentic-rag-with-llamaindex/", description: "DeepLearning.AI 短课程，介绍如何使用 LlamaIndex 构建智能体式 RAG 流水线。" },
      { title: "事件驱动的智能体文档工作流（DeepLearning.AI）", url: "https://www.deeplearning.ai/short-courses/event-driven-agentic-document-workflows/", description: "DeepLearning.AI 短课程，介绍事件驱动的智能体文档处理工作流。" },
      { title: "YYLO：开源编程智能体编排工具", url: "https://github.com/yylo-dev/yylo", description: "面向编程智能体的命令行编排工具，支持可重复执行的工作流、带变更凭据的代码仓库修改，以及类型明确的任务、验证和合并边界。" },
      { title: "Orbi：面向 GitHub Issues 的开源编程智能体", url: "https://github.com/orbi-build/orbi", description: "可自行托管、采用 AGPL-3.0 许可证的智能体，可在隔离的工作树中处理带标签的 GitHub Issue、运行测试、创建 Pull Request，并在另一轮 AI 审查后执行合并。" },
      { title: "deed.page：面向 AI 编程智能体的网页托管服务", url: "https://deed.page", description: "允许智能体通过一次 HTTP PUT 请求或远程 MCP 服务端，将生成的 HTML 发布为公开 HTTPS 链接；之后可使用所有者令牌更新或删除页面。这是一款采用 MIT 许可证的智能体技能，支持 Claude Code、Codex、Cursor 等工具。" },
      { title: "Oh My Android：带 MCP 服务端的 Android 模拟器控制面板", url: "https://github.com/ateymoori/oh-my-android", description: "免费的 macOS 应用，内置包含 18 项工具的 MCP 服务端，可让 Claude Code、Codex 和 Cursor 查看并操控 Android 模拟器。" },
      { title: "agy-fast：Google Antigravity 的 MCP 加速插件", url: "https://github.com/INK-Q/agy-fast", description: "采用 MIT 许可证、无需额外依赖的本地 MCP 插件，适用于 Google Antigravity 的命令行、桌面端和 IDE。它可将搜索、符号大纲、多文件编辑以及构建与测试检查合并为单次调用，使智能体交互轮次减少约三分之一，并将 Token 配额和上传流量降低 31%–40%；也可作为独立 MCP 服务端运行。", badge: "NEW" },
    ],
  },
  {
    id: "automation",
    title: "n8n 工作流自动化",
    resources: [
      { title: "构建你的第一个工作流（n8n 文档）", url: "https://docs.n8n.io/build-your-first-workflow", description: "官方分步教程，指导创建第一个 n8n 工作流并理解其核心概念。", badge: "NEW" },
      { title: "理解 n8n 的数据结构（n8n 文档）", url: "https://docs.n8n.io/build/work-with-data/understand-n8ns-data-structure", description: "介绍 n8n 如何以数据项数组的形式在节点之间传递数据，以及数据如何在工作流中流动。", badge: "NEW" },
      { title: "表达式与数据节点的区别（n8n 文档）", url: "https://docs.n8n.io/build/work-with-data/expressions-versus-data-nodes", description: "介绍何时应使用表达式、Code 节点、AI Transform 节点或专用数据节点来转换数据。", badge: "NEW" },
      { title: "HTTP Request 节点（n8n 文档）", url: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest", description: "参考文档，介绍如何在工作流中调用任意 REST API，包括没有内置 n8n 节点的服务。", badge: "NEW" },
      { title: "优雅地处理错误（n8n 文档）", url: "https://docs.n8n.io/build/flow-logic/handle-errors-gracefully", description: "介绍如何设置错误处理工作流、查看其接收的数据，并使用 Stop and Error 节点主动制造失败以测试处理逻辑。", badge: "NEW" },
      { title: "节流与速率限制：退避策略（n8n 博客）", url: "https://blog.n8n.io/throttling-vs-rate-limiting/", description: "介绍如何使用 Retry-After、指数退避和随机抖动处理 API 限流，并提供适用于 n8n 工作流的重试模式；也可用于应对大语言模型 API 的 429 错误。", badge: "NEW" },
      { title: "保障工作流稳定的 API 版本管理策略（n8n 博客）", url: "https://blog.n8n.io/api-versioning-strategies/", description: "比较基于 URI、请求头和日期的 API 版本管理方式，并介绍如何应对服务提供商弃用旧版本，避免集成流程中断。", badge: "NEW" },
      { title: "AI Agent 节点（n8n 文档）", url: "https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent", description: "n8n 工作流中 AI 智能体节点的参考文档：连接聊天模型和工具子节点（包括 MCP 服务端）后，基于 LangChain 的智能体会自主决定调用哪些工具；文档还提供模板和常见问题说明。", badge: "NEW" },
      { title: "工具调用中的人工介入机制（n8n 文档）", url: "https://docs.n8n.io/build/integrate-ai/ai-examples/human-in-the-loop-for-tools", description: "介绍如何在 AI 智能体执行特定工具前要求人工批准，例如发送邮件或修改记录。", badge: "NEW" },
      { title: "如何排查 AI 智能体故障（n8n 博客）", url: "https://blog.n8n.io/how-to-debug-failures-or-missteps-in-ai-agent-behavior/", description: "提供排查智能体静默失败或产生幻觉的三层方法：首先为执行记录添加标签并筛选，其次追踪从输入到输出的决策链，最后调整大语言模型参数或比较不同模型；同时介绍何时应从故障排查转向系统评测。", badge: "NEW" },
      { title: "为什么要测试 AI 工作流：评测（n8n 文档）", url: "https://docs.n8n.io/build/integrate-ai/test-and-improve-ai-workflows/understand-why-to-test", description: "解释为什么大语言模型工作流需要评测，并比较部署前使用少量人工挑选案例进行快速检查，与部署后基于指标开展评估、使用生产数据集进行回归测试的区别。", badge: "NEW" },
      { title: "自托管 AI 入门工具包（n8n 文档）", url: "https://docs.n8n.io/deploy/host-n8n/deploy-with-the-ai-starter-kit", description: "n8n 精选的自托管工具包，整合 n8n 与本地 AI 组件，帮助用户快速构建私有化 AI 工作流。", badge: "NEW" },
    ],
  },
  {
    id: "mlops",
    title: "MLOps 与 GenAIOps",
    resources: [
      { title: "生成式 AI 的 MLOps（Google Cloud Skills Boost）", url: "https://www.cloudskillsboost.google/course_templates/927", description: "Google Cloud Skills Boost 课程，介绍生成式 AI 场景下的 MLOps。" },
      { title: "GenAIOps：生成式 AI 的运营与落地（YouTube）", url: "https://www.youtube.com/watch?v=UfUoG_Ijgq4", description: "视频概览，介绍如何将生成式 AI 系统投入实际运行与持续运营。" },
      { title: "MLOps.org", url: "https://ml-ops.org/", description: "MLOps 社区资源中心，汇集最佳实践与工程经验。" },
      { title: "全栈深度学习", url: "https://fullstackdeeplearning.com/course/2022/", description: "介绍如何构建并部署生产级机器学习系统的课程。" },
      { title: "AI 工程师的系统与网络基础（PixelBank）", url: "https://pixelbank.dev/systems", description: "PixelBank 课程，介绍 AI 工程师需要掌握的计算机系统与网络基础。" },
    ],
  },
  {
    id: "security",
    title: "AI 安全",
    resources: [
      { title: "大语言模型应用十大安全风险（OWASP）", url: "https://owasp.org/www-project-top-10-for-large-language-model-applications/", description: "OWASP 大语言模型应用十大安全风险清单。" },
      { title: "Google 安全 AI 框架（SAIF）", url: "https://safety.google/cybersecurity-advancements/saif/", description: "Google 提出的安全 AI 框架，帮助组织识别和管理 AI 系统风险。" },
      { title: "安全运营中的智能体式 AI 时代（Google Cloud）", url: "https://cloud.google.com/blog/products/identity-security/the-dawn-of-agentic-ai-in-security-operations-at-rsac-2025", description: "Google Cloud 博客文章，探讨智能体式 AI 在安全运营中的作用。" },
      { title: "Orca AI 安全事件档案库", url: "https://github.com/Continuum-AI-Corp/Orca-AI-Incident-Archive", description: "开放数据库，收录自 2025 年 1 月以来真实发生的 AI 智能体安全事件。每条记录均链接至一手来源，并区分已确认造成损害的事件与研究演示案例。" },
      { title: "watermarks-remover：AI 来源标记移除工具", url: "https://github.com/guillaumemeyer/watermarks-remover", description: "需要 Python 3.10 及以上版本。这是一款采用 MIT 许可证的智能体技能与本地服务，可检测并移除用户自有文本和文件中的 AI 来源标记，例如不可见 Unicode 字符、C2PA 信息和 EXIF 元数据。它展示了此类标记可能存在的脆弱性，但移除标记可能违反服务提供商条款或 AI 内容披露规定。", badge: "NEW" },
    ],
  },
  {
    id: "google-cloud",
    title: "Google Cloud AI 与机器学习",
    subsections: [
      {
        heading: "Learning Paths on Cloud Skills Boost",
        resources: [
          { title: "Gemini for Google Cloud", url: "https://www.cloudskillsboost.google/paths/236", description: "介绍如何在 Google Cloud 环境中使用 Gemini 的学习路线。" },
          { title: "入门：生成式 AI 简介", url: "https://www.cloudskillsboost.google/paths/118", description: "Google Cloud Skills Boost 提供的生成式 AI 基础学习路线。", badge: "Beginner" },
          { title: "Intermediate: Generative AI Labs with Gemini", url: "https://www.cloudskillsboost.google/paths/1872", description: "Hands-on labs for generative AI with Gemini", badge: "Intermediate" },
          { title: "Deploy and Manage Generative AI Models", url: "https://www.cloudskillsboost.google/paths/887", description: "Learning path on deploying and managing generative AI models on Google Cloud" },
          { title: "Machine Learning Engineer Learning Path", url: "https://www.cloudskillsboost.google/paths/17", description: "Google Cloud's learning path for machine learning engineers" },
          { title: "Build and Modernize Applications With Generative AI", url: "https://www.cloudskillsboost.google/paths/878", description: "Learning path on modernizing applications with generative AI" },
          { title: "Integrate Generative AI Into Your Data Workflow", url: "https://www.cloudskillsboost.google/paths/882", description: "Learning path on integrating generative AI into data workflows" },
          { title: "Generate Smarter Generative AI Outputs", url: "https://www.cloudskillsboost.google/paths/880", description: "Learning path on improving generative AI output quality" },
        ],
      },
    ],
  },
  {
    id: "cost-optimization",
    title: "AI 成本优化",
    resources: [
      { title: "Three Proven Strategies for Optimizing AI Costs – Google Cloud", url: "https://cloud.google.com/transform/three-proven-strategies-for-optimizing-ai-costs", description: "Google Cloud blog on strategies to reduce AI costs" },
      { title: "Reduce Cost and Improve Your AI Workloads – Google Cloud", url: "https://cloud.google.com/blog/products/ai-machine-learning/reduce-cost-and-improve-your-ai-workloads", description: "Google Cloud blog on optimizing AI workload cost and performance" },
      { title: "Vertex AI Pricing", url: "https://cloud.google.com/vertex-ai/pricing", description: "Google Cloud Vertex AI 官方定价说明。" },
      { title: "Free LLM API Hub", url: "https://freellmapihub.com/", description: "Dated, sourced directory of free-tier and trial-credit LLM APIs for prototyping at zero cost" },
    ],
  },
  {
    id: "adopting-genai",
    title: "组织中的生成式 AI 应用",
    resources: [
      { title: "Generative AI for Executives and Business Leaders Specialization – Coursera (IBM)", url: "https://www.coursera.org/specializations/generative-ai-for-executives-and-business-leaders", description: "Coursera specialization on generative AI strategy for executives" },
      { title: "GenAI for Execs & Business Leaders: Integration Strategy – Coursera", url: "https://www.coursera.org/learn/generative-ai-for-executives-and-business-leaders-integration-strategy", description: "Coursera 课程，介绍如何将生成式 AI 融入企业战略与业务流程。" },
      { title: "GenAI for Everyone – Coursera (DeepLearning.AI)", url: "https://www.coursera.org/learn/genai-for-everyone", description: "DeepLearning.AI's beginner-friendly course on generative AI for everyone" },
      { title: "AI Fluency: Framework and Foundations – Claude Academy", url: "https://academy.claude.com/courses/ai-fluency-framework-foundations", description: "Anthropic's 14-lesson course on working with AI effectively, efficiently, ethically and safely using the 4D framework (Delegation, Description, Discernment and Diligence); tool-agnostic, with a quiz", badge: "NEW" },
      { title: "Client Data in ChatGPT, Claude or Copilot: 10 Checks – Agents Finance", url: "https://agentsfinance.io/entries/guide-chatgpt-claude-copilot-confidential-client-data-checklist/", description: "Ten-point checklist for accountants and finance teams before putting client or company data into ChatGPT, Claude, Gemini or Microsoft 365 Copilot: which plan you are on, the setting that stops model training, temporary chats, what to strip from a file and what to log", badge: "NEW" },
    ],
  },
  {
    id: "ai-productivity",
    title: "AI 效率工具",
    resources: [
      { title: "Maximize Productivity with AI Tools – Coursera (Google)", url: "https://www.coursera.org/learn/google-maximize-productivity-with-ai-tools", description: "Google's Coursera course on using AI tools to boost productivity" },
      { title: "Google AI Professional Certificate – Coursera", url: "https://www.coursera.org/professional-certificates/google-ai", description: "Google's professional certificate covering practical AI skills" },
      { title: "Microsoft 365 Copilot for Productivity – Coursera (Microsoft)", url: "https://www.coursera.org/professional-certificates/microsoft-365-copilot-for-productivity", description: "Microsoft's Coursera course on using Copilot in Microsoft 365" },
      { title: "Claude 101 – Claude Academy", url: "https://academy.claude.com/courses/claude-101", description: "Anthropic's 13-lesson course on using Claude for everyday work: first conversations, effective prompting, projects, artifacts, skills and connected tools, with a quiz and completion badge", badge: "NEW" },
      { title: "Using Claude Opus 5.5 for Knowledge Work – Anthropic", url: "https://claude.com/resources/articles/using-claude-opus-5-5-as-your-daily-driver-for-knowledge-work", description: "Anthropic's guide to choosing a Claude model for everyday knowledge work and briefing it well: say what done looks like up front, start at medium effort, drop 'think hard' lines, and name styles to avoid", badge: "NEW" },
      { title: "ChatGPT Capabilities Overview – OpenAI Help Center", url: "https://help.openai.com/en/articles/9260256-chatgpt-capabilities-overview", description: "OpenAI's overview of what ChatGPT can do: web search, deep research, image and file input, data analysis, voice mode, memory, projects, scheduled tasks and custom GPTs, noting which depend on your plan", badge: "NEW" },
      { title: "Data Analysis with ChatGPT – OpenAI Help Center", url: "https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt", description: "OpenAI's guide to analyzing uploaded spreadsheets and files in ChatGPT: preparing data, building tables and interactive charts, reviewing the Python code behind results, plus file limits and sandbox constraints", badge: "NEW" },
      { title: "Turn a Forecast Spreadsheet into a Planning Tool – ChatGPT Work (YouTube)", url: "https://www.youtube.com/watch?v=TryfaGZwvIE", description: "2-minute OpenAI demo of turning a forecast spreadsheet into an interactive scenario-planning dashboard with ChatGPT Work, without writing code", badge: "NEW" },
      { title: "What You Need to Sign In to Gemini Apps – Google", url: "https://support.google.com/gemini/answer/13278668?hl=en", description: "Which features work without signing in, the personal, work and school accounts that can use Gemini Apps, and age and availability requirements", badge: "NEW" },
      { title: "Add Sources to Gemini Notebook – Google", url: "https://support.google.com/gemininotebook/answer/16215270?hl=en", description: "Which documents, slides, sheets, audio, images, ebooks and notes you can add as notebook sources, and their size limits", badge: "NEW" },
      { title: "Use Chat in Gemini Notebook – Google", url: "https://support.google.com/gemininotebook/answer/16179559?hl=en", description: "Ask questions about your own sources and get answers with clickable citations that jump to the quoted passage, and choose which sources each answer uses", badge: "NEW" },
      { title: "SIFT: The Four Moves – Mike Caulfield", url: "https://hapgood.us/2019/06/19/sift-the-four-moves/", description: "Simple method for checking information online: Stop, Investigate the source, Find better coverage, Trace claims to their origin; useful for verifying AI-generated answers", badge: "NEW" },
      { title: "OpenWhispr – Open-Source Voice Dictation App", url: "https://github.com/OpenWhispr/openwhispr", description: "MIT desktop app for macOS, Windows and Linux that types what you say into any app with a hotkey, using local Whisper or NVIDIA Parakeet models that keep audio on your device, or cloud models with your own keys; also transcribes meetings with speaker labels, keeps searchable notes and includes a voice AI assistant", badge: "NEW" },
      { title: "AppFlowy – Open-Source AI Workspace and Notion Alternative", url: "https://appflowy.com/", description: "Open-source (AGPL-3.0) workspace for docs, wikis, databases and kanban boards, with built-in AI to ask questions of team wikis and summarize pages; desktop and mobile apps, and you can self-host it to keep control of your data", badge: "NEW" },
      { title: "Juice-1 – AI Design Model by MagicPath", url: "https://tryjuice.ai/", description: "Paid (prepaid credits) LLM trained to reason like a designer: describe a page and it returns finished HTML with its own generated images; use it in the browser, through an API, or from agents like Claude Code, Codex and Cursor over MCP", badge: "NEW" },
      { title: "Plainsay – Native macOS On-Device Dictation App", url: "https://plainsay.app/", description: "MIT-licensed native macOS (Swift/AppKit + SwiftUI) menu bar dictation app for Apple silicon (~12 MB, signed & notarized, Homebrew cask) running WhisperKit and NVIDIA Parakeet TDT v3 locally with no account required, plus optional BYOK or Cloud polishing", badge: "NEW" },
    ],
  },
  {
    id: "quantum",
    title: "量子计算与后量子密码学",
    resources: [
      { title: "Introduction to Post-Quantum Cryptography – edX (UMBC)", url: "https://www.edx.org/learn/computer-science/university-system-of-maryland-introduction-to-post-quantum-cryptography", description: "University of Maryland's edX course on post-quantum cryptography" },
      { title: "Practical Introduction to Quantum-Safe Cryptography – IBM Quantum", url: "https://learning.quantum.ibm.com/course/practical-introduction-to-quantum-safe-cryptography/quantum-safe-cryptography", description: "IBM Quantum's course on quantum-safe cryptography" },
    ],
  },
  {
    id: "ai-sdlc",
    title: "AI 增强的软件开发生命周期",
    resources: [
      { title: "Generative AI for Software Development Specialization – DeepLearning.AI", url: "https://www.deeplearning.ai/courses/generative-ai-for-software-development/", description: "DeepLearning.AI specialization on using generative AI in software development" },
      { title: "AI-Powered Software Development – Coursera", url: "https://www.coursera.org/specializations/ai-powered-software-development-certification", description: "Coursera specialization on AI-powered software development practices" },
      { title: "GitHub Copilot Fundamentals – Microsoft Learn", url: "https://learn.microsoft.com/en-us/training/paths/copilot/", description: "Microsoft Learn path covering GitHub Copilot fundamentals" },
      { title: "Learn 99% of Claude Code in One Video – Tech With Tim", url: "https://www.youtube.com/watch?v=3TwbE7gv6qo", description: "48-minute walkthrough of setting up and using Claude Code well: models and effort, permission and plan modes, CLAUDE.md, memory, settings, skills, subagents, MCP, hooks, plugins, context management, parallel sessions and code review", badge: "NEW" },
      { title: "Best Practices for Claude Code – Claude Code Docs", url: "https://code.claude.com/docs/en/best-practices", description: "Official guide to steering Claude Code: telling it what it can't see, giving it checks to run, enforcing must-follow rules, steering sessions and letting it run unattended", badge: "NEW" },
      { title: "nanolize – Lean-Code Skills and Repo Rewriter by NVIDIA", url: "https://github.com/NVlabs/nanolize", description: "Needs a coding agent; the rewriter also needs Python 3.11+, Git and, on Linux, bubblewrap. Apache-2.0 project from NVlabs with skills that keep agent-written code and code-rendered video lean, and a tool that rewrites an existing repository into a smaller one while checking the behaviors you select, leaving your checkout and branch untouched", badge: "NEW" },
    ],
  },
  {
    id: "web-dev",
    title: "Web 开发基础",
    resources: [
      { title: "Your First Website – MDN Web Docs", url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website", description: "MDN's beginner module: gather assets, write the HTML, CSS and JavaScript for a simple page, then publish it online", badge: "NEW" },
      { title: "Foundations – The Odin Project", url: "https://www.theodinproject.com/paths/foundations/courses/foundations", description: "Free, community-run foundations course for aspiring web developers, learning together through hands-on projects", badge: "NEW" },
      { title: "Web Development for Beginners – Microsoft", url: "https://github.com/microsoft/Web-Dev-For-Beginners", description: "Free MIT 12-week, 24-lesson course from Microsoft teaching JavaScript, HTML and CSS through projects like a typing game, browser extension, space game and banking app", badge: "NEW" },
    ],
  },
  {
    id: "innovations",
    title: "大语言模型前沿进展",
    resources: [
      { title: "Google DeepMind Blog", url: "https://deepmind.google/discover/blog/", description: "Latest research and announcements from Google DeepMind" },
    ],
  },
  {
    id: "release-notes",
    title: "产品更新日志",
    resources: [
      { title: "ChatGPT Release Notes – OpenAI", url: "https://help.openai.com/en/articles/6825453-chatgpt-release-notes", description: "Official log of new ChatGPT features and changes", badge: "NEW" },
      { title: "Claude Release Notes – Anthropic", url: "https://support.claude.com/en/articles/12138966-release-notes", description: "Official log of new features and changes across the Claude apps", badge: "NEW" },
      { title: "Gemini Apps Release Notes – Google", url: "https://gemini.google/release-notes/", description: "Official log of updates to the Gemini apps, including new capabilities and wider access", badge: "NEW" },
      { title: "n8n Changelog – n8n Docs", url: "https://docs.n8n.io/changelog", description: "Curated summary of the most important new n8n features as they roll out", badge: "NEW" },
    ],
  },
  {
    id: "courses",
    title: "系统课程",
    resources: [
      { title: "Machine Learning by Andrew Ng (Coursera)", url: "https://www.coursera.org/learn/machine-learning", description: "Andrew Ng's foundational machine learning course on Coursera" },
      { title: "AI For Everyone by Andrew Ng (Coursera)", url: "https://www.coursera.org/learn/ai-for-everyone", description: "Andrew Ng's non-technical introduction to AI for business" },
      { title: "Deep Learning Specialization (Coursera)", url: "https://www.coursera.org/specializations/deep-learning", description: "Andrew Ng's five-course specialization on deep learning" },
      { title: "Machine Learning with Python (edX – IBM)", url: "https://www.edx.org/course/machine-learning-with-python-a-practical-introduct", description: "IBM's edX course on practical machine learning with Python" },
      { title: "Reinforcement Learning Specialization (Coursera)", url: "https://www.coursera.org/specializations/reinforcement-learning", description: "University of Alberta's Coursera specialization on reinforcement learning" },
      { title: "CS231n: CNNs for Visual Recognition (Stanford)", url: "https://www.youtube.com/watch?v=vT1JzLTH4G4&list=PLSVEhWrZWDHQTBmWZufjxpw3s8sveJtnJ", description: "Stanford's CS231n course on CNNs for visual recognition" },
      { title: "RL Course by David Silver", url: "https://www.youtube.com/watch?v=2pWv7GOvuf0&list=PLqYmG7hTraZDM-OYHWgPebj2MfCFzFObQ", description: "David Silver's classic reinforcement learning lecture series" },
      { title: "NLP with Deep Learning – Stanford CS224n", url: "https://www.youtube.com/watch?v=rmVRLeJRkl4&list=PLoROMvodv4rMFqRtEuo6SGjY4XbRIVRd4", description: "Stanford's CS224n course on deep learning for NLP" },
      { title: "面向程序员的实战深度学习（fast.ai）", url: "https://course.fast.ai/", description: "fast.ai's hands-on deep learning course for coders" },
      { title: "CV, LLM, VLM Courses – PixelBank", url: "https://pixelbank.dev", description: "PixelBank 的课程合集，涵盖计算机视觉（CV）、大语言模型（LLM）和视觉语言模型（VLM）。" },
      { title: "Generative AI for Beginners – Microsoft", url: "https://github.com/microsoft/generative-ai-for-beginners", description: "Free MIT course from Microsoft with 21 lessons on building generative AI apps: prompting, chat and search apps, function calling, RAG and vector databases, AI agents, fine-tuning and security", badge: "NEW" },
      { title: "Data Science for Beginners – Microsoft", url: "https://github.com/microsoft/Data-Science-For-Beginners", description: "Free MIT 10-week, 20-lesson course from Microsoft covering data ethics, statistics, relational and NoSQL data, Python, data preparation, visualization and the data science lifecycle", badge: "NEW" },
    ],
  },
  {
    id: "certifications",
    title: "专业认证",
    resources: [
      { title: "AWS Certified Machine Learning Engineer – Associate", url: "https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/", description: "AWS certification validating machine learning engineering skills" },
      { title: "AWS Certified AI Practitioner – Skill Builder", url: "https://skillbuilder.aws/", description: "AWS certification covering foundational AI and ML knowledge" },
      { title: "Microsoft Certified: Azure AI Engineer Associate", url: "https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-engineer/", description: "Microsoft certification for building AI solutions on Azure" },
      { title: "Stanford AI and Machine Learning Certificate", url: "https://online.stanford.edu/programs/artificial-intelligence-professional-program", description: "Stanford's professional certificate program in AI and machine learning" },
    ],
  },
  {
    id: "books",
    title: "推荐书籍",
    resources: [
      { title: "Hands-On Large Language Models – Jay Alammar & Maarten Grootendorst", url: "https://www.amazon.com/Hands-Large-Language-Models-Understanding/dp/1098150961", description: "GitHub notebooks available" },
      { title: "Hands-On Machine Learning with Scikit-Learn, Keras, and TensorFlow", url: "https://www.oreilly.com/library/view/hands-on-machine-learning/9781492032632/", description: "Practical guide to ML and deep learning with popular Python libraries" },
      { title: "AI Engineering: Building Applications with Foundational Models", url: "https://www.oreilly.com/library/view/ai-engineering/9781098166298/", description: "O'Reilly book on building applications with foundation models" },
      { title: "Introduction to Machine Learning Interviews – Chip Huyen", url: "https://huyenchip.com/ml-interviews-book/", description: "Chip Huyen's free book preparing candidates for ML interviews" },
      { title: "Designing Data-Intensive Applications", url: "https://www.oreilly.com/library/view/designing-data-intensive-applications/9781491903063/", description: "Classic book on building reliable, scalable data systems" },
      { title: "Designing Machine Learning Systems", url: "https://www.oreilly.com/library/view/designing-machine-learning/9781098107956/", description: "Chip Huyen's book on building production-ready ML systems" },
      { title: "Deep Learning (Goodfellow, Bengio, Courville)", url: "https://www.deeplearningbook.org/", description: "The definitive textbook on deep learning theory and practice" },
      { title: "Patterns, Predictions, and Actions – Hardt & Recht", url: "https://mlstory.org/pdf/patterns.pdf", description: "Free textbook covering supervised learning, deep learning, causal inference, and RL" },
    ],
  },
  {
    id: "papers",
    title: "必读研究论文",
    resources: [
      { title: "Attention Is All You Need (Google)", url: "https://arxiv.org/pdf/1706.03762", description: "The paper that introduced the Transformer architecture" },
      { title: "Language Models are Few-Shot Learners – GPT-3 (OpenAI)", url: "https://arxiv.org/abs/2005.14165", description: "Introduces GPT-3, a 175B parameter model demonstrating strong few-shot learning across NLP tasks" },
      { title: "Chain-of-Thought Prompting Elicits Reasoning in Large Language Models (Google)", url: "https://arxiv.org/abs/2201.11903", description: "Introduces chain-of-thought prompting, showing intermediate reasoning steps significantly improve LLM performance on complex tasks" },
      { title: "DeepSeek R1: Incentivizing Reasoning Capability in LLMs", url: "https://arxiv.org/pdf/2501.12948", description: "Paper detailing DeepSeek's reasoning-focused R1 model trained with reinforcement learning" },
      { title: "Monolith: Real Time Recommendation System (TikTok/ByteDance)", url: "https://arxiv.org/pdf/2209.07663", description: "TikTok/ByteDance's paper on their real-time recommendation system" },
      { title: "BERT: Pre-training of Deep Bidirectional Transformers", url: "https://arxiv.org/pdf/1810.04805", description: "Paper introducing BERT, a bidirectional transformer for language understanding" },
      { title: "Understanding Deep Learning Requires Rethinking Generalization", url: "https://arxiv.org/pdf/1611.03530", description: "Paper challenging traditional views of generalization in deep learning" },
      { title: "Playing Atari with Deep Reinforcement Learning", url: "https://arxiv.org/pdf/1312.5602", description: "DeepMind's paper introducing deep Q-networks for Atari games" },
      { title: "Distilling the Knowledge in a Neural Network", url: "https://arxiv.org/pdf/1503.02531", description: "Hinton et al.'s paper introducing knowledge distillation" },
      { title: "OpenAI Key Papers in Deep RL", url: "https://spinningup.openai.com/en/latest/spinningup/keypapers.html", description: "OpenAI's curated reading list of foundational deep RL papers" },
      { title: "Awesome AI Papers", url: "https://awesome.papernotes.org/en/", description: "Bilingual (EN/ZH) deep-reading notes for 131 landmark AI papers (1958–2026), covering historical context, method breakdowns, failed baselines, idea lineage, and modern perspectives", badge: "NEW" },
    ],
    subsections: [
      {
        heading: "Research Discovery Tools",
        resources: [
          { title: "Ai2 Asta", url: "https://asta.allen.ai", description: "Agentic research assistant by Allen Institute for AI; discovers and synthesizes literature across 200M+ papers" },
        ],
      },
    ],
  },
  {
    id: "tools-frameworks",
    title: "工具与框架",
    resources: [
      { title: "PyTorch", url: "https://www.youtube.com/watch?v=V_xro1bcAuA", description: "Video introduction to the PyTorch deep learning framework" },
      { title: "TensorFlow", url: "https://www.youtube.com/watch?v=tPYj3fFJGjk", description: "Video introduction to the TensorFlow deep learning framework" },
      { title: "TensorFlow Playground", url: "https://playground.tensorflow.org", description: "Browser-based neural network experimentation tool" },
      { title: "Scikit-Learn", url: "https://scikit-learn.org/stable/getting_started.html", description: "Official getting-started guide for the scikit-learn library" },
      { title: "XGBoost", url: "https://xgboost.readthedocs.io/en/latest/", description: "Official documentation for the XGBoost gradient boosting library" },
      { title: "Keras", url: "https://keras.io/getting_started/", description: "Official getting-started guide for the Keras deep learning API" },
      { title: "Whisper – OpenAI", url: "https://github.com/openai/whisper", description: "OpenAI's open-source automatic speech recognition model" },
      { title: "yt-dlp – Audio/Video Downloader", url: "https://github.com/yt-dlp/yt-dlp", description: "Feature-rich command-line downloader for YouTube and 1,000+ sites; commonly used to fetch audio for Whisper transcription or to build speech/video datasets", badge: "NEW" },
      { title: "Caramel-2 – Local Text-to-Speech Model", url: "https://github.com/naklecha/caramel-2", description: "Needs a Mac with Apple Silicon (MLX), ffmpeg and about 4 GB of disk. Apache-2.0 1.1B-parameter text-to-speech model that runs offline, with a female and a male English voice, six tones, pause tags, natural hesitations and laughs, streaming from Python with first sound in about 0.2 s, and a local web page to try it" },
      { title: "VoiceStudio – Local Voice Cloning and Dubbing App", url: "https://voicestudio.sh/", description: "Default voice model is non-commercial (CC-BY-NC); needs about 8 GB of RAM, and a GPU is optional but faster. Free AGPL-3.0 app for Windows, macOS and Linux, formerly OmniVoice Studio, that clones and designs voices, dubs video, transcribes, dictates and narrates audiobooks on your own machine with no account, with an OpenAI-compatible local API and MCP server; the paid Pro build is closed-source", badge: "NEW" },
      { title: "LosslessCut – Lossless Video and Audio Trimming App", url: "https://github.com/mifi/lossless-cut", description: "Free from GitHub; the Mac App Store and Microsoft Store versions cost a little. GPL-2.0 desktop app for Windows, macOS and Linux that cuts, merges and remuxes video and audio with FFmpeg without re-encoding, and detects silence and scene changes; not an AI tool itself, but handy for preparing clips before transcription or AI editing", badge: "NEW" },
      { title: "Manim – 3Blue1Brown's Math Animation Engine", url: "https://github.com/3b1b/manim", description: "Needs Python 3.10+, FFmpeg and OpenGL; LaTeX is optional. MIT Python engine that Grant Sanderson created to animate 3Blue1Brown's explanatory math videos, installed as manimgl; the separate community-maintained Manim Community edition is described as friendlier to start with", badge: "NEW" },
      { title: "Can I Run AI?", url: "https://www.canirun.ai/", description: "Check if your hardware can run AI models locally" },
      { title: "Ollama Quickstart", url: "https://docs.ollama.com/quickstart", description: "Official guide to running open models locally or in Ollama Cloud on macOS, Windows and Linux, connecting them to Claude Code, Codex and OpenCode with ollama launch, and calling the API from your own apps", badge: "NEW" },
      { title: "Tool Calling – Ollama Docs", url: "https://docs.ollama.com/capabilities/tool-calling", description: "Official guide to function calling with Ollama models in Python, JavaScript and cURL: single and parallel tool calls, multi-turn agent loops, streaming with tools, and passing Python functions directly as tools", badge: "NEW" },
      { title: "Learn Local AI in 30 Minutes – Dave Ebbelaar (YouTube)", url: "https://www.youtube.com/watch?v=OSnAd5SuT_k", description: "30-minute follow-along on running LLMs locally with Ollama, how local models work, the Ollama API, and building a local chat app", badge: "NEW" },
      { title: "Local AI Chat App: Written Walkthrough – Datalumina", url: "https://learn.datalumina.com/docs/local-chat", description: "Written guide to the video: run models with Ollama, learn what makes them fast, then connect them to a desktop app with a ChatGPT-style chat and a coding agent", badge: "NEW" },
      { title: "local-chat – Dave Ebbelaar", url: "https://github.com/daveebbelaar/local-chat", description: "Code for the walkthrough: a local ChatGPT and Claude Code-style desktop app built with Tauri, Ollama and the Pi coding agent that runs fully on your computer", badge: "NEW" },
      { title: "ComfyUI – Node-Based Local AI Image and Video Engine", url: "https://github.com/Comfy-Org/ComfyUI", description: "Free to run on your own GPU, from as little as 4 GB of VRAM; paid cloud and closed-model nodes are optional. GPL-3.0 visual node editor and engine for Windows, macOS and Linux that runs open image, video, audio and 3D models such as Flux, Stable Diffusion, Wan and LTX-Video fully offline, with reusable workflows and a local API", badge: "NEW" },
      { title: "Atlara – Free Local AI App", url: "https://atlara.ai", description: "Signed-in Free and Pro accounts share the computer with other Atlara users' AI jobs while it is idle, on by default, earning credits; turn it off under AI Sharing > Rent idle time to the network. Closed-source, free desktop app for Windows and macOS that runs open models locally, even offline; local models need no account. Signing in also adds Claude, GPT, Gemini and larger open models through Atlara's OpenAI-compatible cloud API on prepaid credits", badge: "NEW" },
    ],
  },
  {
    id: "youtube",
    title: "YouTube 学习频道",
    resources: [
      { title: "Stanford Online", url: "https://www.youtube.com/watch?v=jGwO_UgTS7I&list=PLoROMvodv4rMiGQp3WXShtMGgzqpfVfbU", description: "Stanford's YouTube channel featuring AI and ML lecture series" },
      { title: "Andrej Karpathy", url: "https://www.youtube.com/watch?v=VMj-3S1tku0&list=PLAqhIrjkxbuWI23v9cThsA9GvCAUhRvKZ", description: "Andrej Karpathy's channel on deep learning and LLMs from scratch" },
      { title: "FreeCodeCamp", url: "https://www.youtube.com/watch?v=i_LwzRVP7bg", description: "FreeCodeCamp's channel with full-length coding and ML courses" },
      { title: "3Blue1Brown", url: "https://www.youtube.com/watch?v=aircAruvnKk&list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi", description: "Grant Sanderson's channel known for visual, intuitive math explanations" },
      { title: "Sentdex", url: "https://www.youtube.com/watch?v=OGxgnH8y2NM&list=PLQVvvaa0QuDfKTOs3Keq_kaG2P55YRn5v", description: "Channel with practical Python and machine learning tutorials" },
    ],
  },
  {
    id: "research-blogs",
    title: "研究博客",
    resources: [
      { title: "OpenAI Blog", url: "https://openai.com/news/", description: "OpenAI 官方博客，发布研究进展、产品更新与技术文章。" },
      { title: "Google DeepMind", url: "https://deepmind.google/discover/blog/", description: "Google DeepMind 官方研究与技术博客。" },
      { title: "Google Research", url: "https://research.google/blog/", description: "Google Research 官方研究成果与技术文章。" },
      { title: "Apple ML Research", url: "https://machinelearning.apple.com/", description: "Apple 机器学习研究团队的论文与研究成果。" },
      { title: "Amazon Science", url: "https://www.amazon.science/blog", description: "Amazon Science 发布的研究论文与技术进展。" },
      { title: "Microsoft AI", url: "https://www.microsoft.com/en-us/ai/blog/", description: "Microsoft AI 官方研究与产品技术动态。" },
      { title: "Meta AI Blog", url: "https://ai.meta.com/blog/", description: "Meta AI 官方研究与工程博客。" },
    ],
  },
  {
    id: "applied-blogs",
    title: "应用 AI/ML 技术博客",
    resources: [
      { title: "Everything You Need To Know About AI Agent Engineering, In Brief", url: "https://thedeveloperstory.com/2026/06/24/everything-you-need-to-know-about-ai-agent-engineering-in-brief/", description: "Explains how Context, Memory, and Harness Engineering differ for AI agents, through one simple analogy" },
      { title: "AWS Machine Learning Blog", url: "https://aws.amazon.com/blogs/machine-learning/", description: "AWS's blog on applied machine learning and ML services" },
      { title: "NVIDIA Deep Learning Blog", url: "https://blogs.nvidia.com/blog/category/deep-learning/", description: "NVIDIA's blog covering deep learning research and applications" },
      { title: "AirBnB Engineering – AI & ML", url: "https://medium.com/airbnb-engineering/ai/home", description: "Airbnb Engineering's posts on applied AI and ML" },
      { title: "Spotify Engineering", url: "https://engineering.atspotify.com/", description: "Spotify's engineering blog covering ML and platform work" },
      { title: "Uber Engineering – AI", url: "https://eng.uber.com/category/articles/ai/", description: "Uber Engineering's articles on applied AI" },
      { title: "Netflix Tech Blog", url: "https://netflixtechblog.com/", description: "Netflix's engineering blog covering ML and recommendation systems" },
      { title: "Google AI Blog", url: "https://blog.google/technology/ai/", description: "Google's blog on applied AI products and research" },
    ],
  },
  {
    id: "communities",
    title: "学习社区",
    resources: [
      { title: "r/LearnMachineLearning", url: "https://www.reddit.com/r/learnmachinelearning/", description: "Reddit 机器学习学习交流社区。" },
      { title: "Chip Huyen MLOps Discord", url: "https://discord.com/invite/dzh728c5t3", description: "Discord community focused on MLOps discussions" },
      { title: "Hugging Face Discord", url: "https://discord.com/invite/hugging-face-879548962464493619", description: "Hugging Face 官方 Discord 社区。" },
    ],
  },
  {
    id: "practice",
    title: "实践题目",
    subsections: [
      {
        heading: "简单",
        resources: [
          { title: "Matrix times Vector", url: "https://www.deep-ml.com/problems/1", description: "Deep-ML coding problem on matrix-vector multiplication", badge: "Easy" },
          { title: "Titanic: ML from Disaster – Kaggle", url: "https://www.kaggle.com/c/titanic", description: "Kaggle's classic beginner competition predicting Titanic survival", badge: "Easy" },
          { title: "Predicting House Prices – Kaggle", url: "https://www.kaggle.com/competitions/home-data-for-ml-course", description: "Kaggle competition on predicting house prices with regression", badge: "Easy" },
          { title: "Attention Sink – Idlemachines", url: "https://idlemachines.co.uk/questions/attention-sink", description: "Idlemachines NumPy problem adding a learnt attention sink to softmax attention", badge: "Easy" },
        ],
      },
      {
        heading: "中等",
        resources: [
          { title: "Single Neuron", url: "https://www.deep-ml.com/problems/24", description: "Deep-ML coding problem implementing a single neuron", badge: "Medium" },
          { title: "K-Means Clustering", url: "https://www.deep-ml.com/problems/17", description: "Deep-ML coding problem implementing K-Means clustering from scratch", badge: "Medium" },
          { title: "Predicting Loan Default Risk – Kaggle", url: "https://www.kaggle.com/c/home-credit-default-risk", description: "Kaggle competition on predicting loan default risk", badge: "Medium" },
          { title: "Sentiment Analysis on Movie Reviews – Kaggle", url: "https://www.kaggle.com/c/sentiment-analysis-on-movie-reviews", description: "Kaggle competition on classifying movie review sentiment", badge: "Medium" },
          { title: "Online Softmax – Idlemachines", url: "https://idlemachines.co.uk/questions/online-softmax", description: "Idlemachines NumPy problem implementing the streaming softmax behind FlashAttention", badge: "Medium" },
        ],
      },
      {
        heading: "困难",
        resources: [
          { title: "Decision Tree Learning", url: "https://www.deep-ml.com/problems/20", description: "Deep-ML coding problem implementing decision tree learning", badge: "Hard" },
          { title: "Implement a Simple RNN with Backpropagation", url: "https://www.deep-ml.com/problems/62", description: "Deep-ML coding problem implementing an RNN with backpropagation from scratch", badge: "Hard" },
          { title: "GANs for Image Synthesis – Kaggle", url: "https://www.kaggle.com/c/generative-dog-images", description: "Kaggle competition on generating images with GANs", badge: "Hard" },
          { title: "MLA Weight Absorption – Idlemachines", url: "https://idlemachines.co.uk/questions/mla-absorbed-inference", description: "Idlemachines NumPy problem folding DeepSeek MLA projections into the latent KV cache for inference", badge: "Hard" },
        ],
      },
    ],
  },
  {
    id: "interview",
    title: "面试准备",
    resources: [
      { title: "Introduction to Machine Learning Interviews – Chip Huyen", url: "https://huyenchip.com/ml-interviews-book/", description: "Chip Huyen's free book preparing candidates for ML interviews" },
      { title: "ML Interviews MVP – GitHub", url: "https://github.com/khangich/machine-learning-interview", description: "Curated GitHub repo of resources for ML interview preparation" },
      { title: "Designing Machine Learning Systems", url: "https://www.oreilly.com/library/view/designing-machine-learning/9781098107956/", description: "Chip Huyen's book on building production-ready ML systems" },
      { title: "ML System Design: 650 Case Studies – GitHub", url: "https://github.com/mallahyari/ml-practical-usecases", description: "Real-world ML use cases from 100+ companies including Netflix, Airbnb, and Uber" },
      { title: "AI Engineering from Scratch – GitHub", url: "https://github.com/rohitg00/ai-engineering-from-scratch", description: "GitHub repo teaching AI engineering concepts from first principles" },
      { title: "ML Coding Questions – PixelBank", url: "https://pixelbank.dev/collections", description: "PixelBank's collection of ML coding interview questions" },
      { title: "AI Engineer Interview – GitHub", url: "https://github.com/landedjobs/awesome-ai-engineer-interview", description: "AI engineer interview prep: rounds, questions, and company guides for OpenAI, Anthropic, DeepMind and more" },
      { title: "AI System Design Interview – GitHub", url: "https://github.com/landedjobs/ai-system-design-interview", description: "A framework, reference numbers, and 15 worked designs for the AI system design round" },
    ],
  },
];
