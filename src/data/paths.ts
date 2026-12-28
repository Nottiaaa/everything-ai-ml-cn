import { sections, type Resource } from "@/data/resources";

// Guided learning paths built on top of the resource catalogue.
// Steps point at catalogue entries by URL, so titles and descriptions
// stay defined in one place (resources.ts). tests/paths.test.ts fails
// if a step's URL is missing from the catalogue.

export type PathLevel = "入门" | "进阶" | "高级";

export interface PathStep {
  url: string;
  /** What to pay attention to, or what to do, with this resource. */
  focus: string;
}

export interface LearningPath {
  id: string;
  title: string;
  /**
   * The path's route-line colour, used for its line, stops and markers.
   * Must stay at 3:1 or more against both themes' backgrounds
   * (tests/paths.test.ts checks this).
   */
  color: string;
  /** The question the path answers, in the learner's words. */
  question: string;
  summary: string;
  level: PathLevel;
  /** Rough total effort, [min, max] hours. */
  hours: [number, number];
  /** Ids of paths worth doing first. */
  prerequisites: string[];
  steps: PathStep[];
  project: {
    brief: string;
    checks: string[];
  };
  /** A prompt to paste into any AI assistant to get tutored through the path. */
  tutorPrompt: string;
}

export const paths: LearningPath[] = [
  {
    id: "how-llms-work",
    title: "理解大语言模型的工作原理",
    color: "#3b72e8",
    question: "聊天机器人回答我时，背后究竟发生了什么？",
    summary:
      "建立对大语言模型的整体认知：理解下一个词预测、训练、Transformer 和注意力机制，先不必深入数学细节。",
    level: "入门",
    hours: [3, 5],
    prerequisites: [],
    steps: [
      {
        url: "https://www.youtube.com/watch?v=LPZh9BOjkQs",
        focus:
          "先从整体概览开始。看完后，用两句话说明模型预测什么，以及它的知识来自哪里。",
      },
      {
        url: "https://www.youtube.com/watch?v=zjkBMFhNj_g",
        focus:
          "重点观看前半部分：理解预训练与微调的区别，以及为什么模型可能在出错时仍显得很自信。",
      },
      {
        url: "https://poloclub.github.io/transformer-explainer/",
        focus:
          "输入你自己的句子，观察下一个 Token 的概率如何变化，并尝试调整 temperature（温度）参数。",
      },
      {
        url: "http://jalammar.github.io/illustrated-transformer/",
        focus:
          "慢慢阅读自注意力部分。不必记住所有细节，重点理解注意力机制让一个词能够关注哪些其他词。",
      },
      {
        url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi",
        focus:
          "进阶选读：第 5–7 章介绍 Transformer、注意力机制以及事实如何存储。如果你还不熟悉神经网络，可以先回看第 1–4 章。",
      },
    ],
    project: {
      brief:
        "写一篇面向 AI 初学者朋友的一页说明，解释聊天机器人如何生成回答，以及它为什么有时会编造信息。",
      checks: [
        "说明中无需使用术语也能解释下一个 Token 预测。",
        "区分模型在训练中学到的内容与你在聊天中输入的内容。",
        "给出一个具体原因，解释模型为什么可能自信地说出错误信息。",
        "没有技术背景的读者也能独立读懂，不需要额外提问。",
      ],
    },
    tutorPrompt: "你是我的大语言模型原理导师。我是初学者。请一次讲解一个概念：Token、下一个 Token 预测、预训练、微调、注意力机制，以及模型为什么会产生幻觉。每讲完一个概念，先问我一个问题检查理解，再继续。如果我答错，请换一种方式解释。除非我主动要求，否则不要使用数学公式。",
  },
  {
    id: "prompting",
    title: "编写可靠有效的提示词",
    color: "#d9661a",
    question: "为什么有时 AI 回答很好，有时却毫无用处？",
    summary:
      "掌握稳定获得高质量回答的方法：清晰指令、背景信息、示例、结构化表达，以及像修改草稿一样反复迭代提示词。",
    level: "入门",
    hours: [3, 5],
    prerequisites: ["how-llms-work"],
    steps: [
      {
        url: "https://help.openai.com/en/articles/10032626-prompt-engineering-best-practices-for-chatgpt",
        focus: "先掌握基本原则：描述具体、提供背景、持续迭代。记录一下自己平时遗漏了哪些步骤。",
      },
      {
        url: "https://support.google.com/a/users/answer/14200040?hl=en",
        focus:
          "研究修改前后的示例，并用同样的方法重写你最近使用过的一条提示词。",
      },
      {
        url: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview",
        focus:
          "重点学习如何设定模型角色、提供示例，以及用清晰的小节组织较长的提示词。",
      },
      {
        url: "https://github.com/anthropics/prompt-eng-interactive-tutorial",
        focus:
          "至少动手完成前四章。练习能帮助你把提示技巧从“知道”真正变成“会用”。",
      },
      {
        url: "https://www.promptingguide.ai/",
        focus:
          "把它当作参考手册，而不是从头通读；需要时再查阅 Few-shot 和 Chain-of-Thought 提示方法。",
      },
    ],
    project: {
      brief:
        "选择一项每周都会做的任务（例如进度汇报、邮件回复或摘要）。为它编写可复用的提示词，用三个不同的真实输入进行测试，并简要记录修改内容及原因。",
      checks: [
        "提示词明确说明目标、受众和输出格式。",
        "It includes at least one example of a good output.",
        "至少使用三个不同输入进行测试，而不是只测试一次。",
        "修改记录至少包含两轮迭代，以及每轮修复的问题。",
      ],
    },
    tutorPrompt: "你是一名提示词写作教练。我会粘贴自己写的提示词。请指出其中的歧义、缺失的背景信息，以及应该要求什么输出格式。然后给出改进版本，并用一句话解释每项修改。最后提供两个能够暴露提示词缺陷的测试输入。",
  },
  {
    id: "everyday-ai",
    title: "使用 AI 助手处理日常工作",
    color: "#0d9488",
    question: "日常工作中，哪些 AI 功能真正值得使用？",
    summary:
      "不止于聊天：学习项目、文件上传、研究、记忆和连接工具，并建立判断框架，决定哪些工作交给 AI、哪些工作自己把关。",
    level: "入门",
    hours: [2, 4],
    prerequisites: [],
    steps: [
      {
        url: "https://academy.claude.com/courses/ai-fluency-framework-foundations",
        focus:
          "先学习 4D 框架。在判断 AI 输出是否可信时，Delegation（委派）和 Discernment（辨别）尤其常用。",
      },
      {
        url: "https://www.youtube.com/watch?v=EWvNQjAaOHw",
        focus:
          "观察 Karpathy 如何根据任务选择工具或模式，并记下两项你想借鉴的习惯。",
      },
      {
        url: "https://academy.claude.com/courses/claude-101",
        focus: "如果你此前只使用普通聊天，重点了解项目、文件产物和连接工具等功能。",
      },
      {
        url: "https://help.openai.com/en/articles/9260256-chatgpt-capabilities-overview",
        focus:
          "与 Claude 101 对照学习，列出两款助手共有的功能，以及各自独有的功能。",
      },
    ],
    project: {
      brief:
        "选择一项重复性工作（例如周报、会议纪要或决策研究），尝试使用 AI 助手重新完成。写一份简短的前后对比，记录节省的时间、质量变化，以及哪些内容仍需人工核查。",
      checks: [
        "You chose the task deliberately, using the Delegation questions.",
        "You used at least one feature beyond plain chat (a project, file upload, research mode or connector).",
        "You fact-checked the output and noted anything you corrected.",
        "Your note says honestly whether you'll keep doing it this way.",
      ],
    },
    tutorPrompt: "帮助我找出 AI 可以为日常工作节省时间的地方。每次问我一个问题，了解我的角色和典型工作周。然后按价值和风险排序，推荐三个可以交给 AI 助手的任务，并说明应使用哪些功能，以及哪些内容仍需我亲自核查。",
  },
  {
    id: "research",
    title: "使用 AI 开展研究并核查来源",
    color: "#ad7d00",
    question: "如何利用 AI 做研究，同时避免被错误信息误导？",
    summary:
      "使用 AI 搜索和深度研究模式快速收集信息，再通过简单的事实核查流程验证结果，确认可靠后再使用。",
    level: "入门",
    hours: [2, 4],
    prerequisites: ["everyday-ai"],
    steps: [
      {
        url: "https://hapgood.us/2019/06/19/sift-the-four-moves/",
        focus:
          "先掌握这四个步骤。在这条路线中，你会用它们核查各种 AI 回答，而不只是网页信息。",
      },
      {
        url: "https://help.openai.com/en/articles/9260256-chatgpt-capabilities-overview",
        focus:
          "阅读搜索和深度研究部分，记录两种模式分别适合什么场景，以及它们引用了哪些来源。",
      },
      {
        url: "https://support.google.com/gemininotebook/answer/16179559?hl=en",
        focus:
          "选读：如果你已经有相关文档，可以在 Notebook 中直接向文档提问，而不是搜索整个互联网。点击几处引用，核实原文是否真的支持回答中的说法。",
      },
      {
        url: "https://www.youtube.com/watch?v=EWvNQjAaOHw",
        focus:
          "观察 Karpathy 如何使用搜索与深度研究，以及他如何复核检索结果。",
      },
      {
        url: "https://academy.claude.com/courses/ai-fluency-framework-foundations",
        focus:
          "重新学习辨别能力：不仅判断 AI 的回答听起来是否合理，还要检查它的过程和行为。",
      },
      {
        url: "https://asta.allen.ai",
        focus:
          "如果你的问题属于学术研究，尝试使用基于科学论文的研究助手，并与通用聊天机器人进行比较。",
      },
    ],
    project: {
      brief:
        "选择一个你真正关心的问题（例如购买决策、健康说法或工作决策），使用 AI 助手开展研究，再写一份你愿意分享的一页简报。",
      checks: [
        "Every key claim links to a source you opened yourself.",
        "You traced at least one claim back to its original source, not a summary of it.",
        "You noted at least one thing the AI got wrong or overstated.",
        "简报明确区分证据充分的结论与仍不确定的内容。",
      ],
    },
    tutorPrompt: "指导我使用 AI 研究一个问题。先询问我的研究问题，再帮助我拆分子问题、提出搜索词。当我带回答案和来源时，请使用 SIFT 方法考查我：停止、调查来源、寻找更好的报道、追溯原始论据。指出我何时过快地相信某个来源。",
  },
  {
    id: "data-analysis",
    title: "使用 Python 和 AI 分析数据",
    color: "#2f9e44",
    question: "AI 分析电子表格时，给出的数字可信吗？",
    summary:
      "学习使用 Pandas 自主读取、清洗、汇总和可视化数据集，再把 AI 当作高效助手，并对其结果进行核验。",
    level: "入门",
    hours: [4, 6],
    prerequisites: ["prompting"],
    steps: [
      {
        url: "https://pandas.pydata.org/docs/getting_started/intro_tutorials/index.html",
        focus:
          "练习读取数据、筛选子集、计算描述性统计量和合并表格。请亲自输入代码，不要只阅读。",
      },
      {
        url: "https://numpy.org/devdocs/user/quickstart.html",
        focus: "快速了解数组和基本运算即可，这足以帮助你理解 Pandas 底层的工作方式。",
      },
      {
        url: "https://matplotlib.org/stable/tutorials/index.html",
        focus: "使用自己的数据绘制一张柱状图和一张折线图，并为坐标轴添加标签。",
      },
      {
        url: "https://help.openai.com/en/articles/8437071-data-analysis-with-chatgpt",
        focus:
          "重点检查 AI 生成的 Python 代码。这样才能验证 AI 的分析，而不是盲目相信结果。",
      },
    ],
    project: {
      brief:
        "找一个小型公开数据集（或导出自己的数据，例如预算表）。先用 Pandas 自己分析，再向 AI 助手提出相同问题，并比较两者结果。",
      checks: [
        "You documented how you handled missing values and duplicates.",
        "Your totals reconcile with the raw data.",
        "You read the AI's code and found at least one assumption it made.",
        "Where your answer and the AI's differ, you explain why.",
      ],
    },
    tutorPrompt: "你是我的数据分析导师。生成一个约 15 行、包含真实数据问题的小型 CSV：重复行、缺失值和一个不一致的类别名称。一次布置一个 Pandas 清洗和统计任务。检查我的代码和答案，在我尝试之前不要直接公布解法。",
  },
  {
    id: "n8n-automation",
    title: "使用 n8n 自动化工作流程",
    color: "#e5484d",
    question: "不写太多代码，能否自动化工作中的重复任务？",
    summary:
      "使用 n8n 构建工作流，在应用之间传递数据、调用 API，并处理运行错误；随后加入 AI 步骤，在执行关键操作前设置人工审核。",
    level: "入门",
    hours: [5, 8],
    prerequisites: [],
    steps: [
      {
        url: "https://docs.n8n.io/build-your-first-workflow",
        focus: "从头到尾搭建教程中的工作流。先运行一次，再修改一个节点并重新运行。",
      },
      {
        url: "https://docs.n8n.io/build/work-with-data/understand-n8ns-data-structure",
        focus:
          "理解 n8n 中的 Item（数据项）：许多令人困惑的行为都源于节点会针对每个数据项分别运行。检查每个节点的输入和输出。",
      },
      {
        url: "https://docs.n8n.io/build/work-with-data/expressions-versus-data-nodes",
        focus: "尝试分别使用表达式和数据节点完成同一项转换，并比较哪种方式更易于后续维护。",
      },
      {
        url: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httprequest",
        focus: "调用一个没有内置 n8n 节点的公共 API，学习如何连接几乎任何外部服务。",
      },
      {
        url: "https://docs.n8n.io/build/flow-logic/handle-errors-gracefully",
        focus: "设置一个出错时通知你的错误处理工作流，然后故意让某个节点失败，检查通知是否触发。",
      },
      {
        url: "https://blog.n8n.io/throttling-vs-rate-limiting/",
        focus: "为 HTTP Request 节点添加带退避策略的重试机制，避免临时限流导致整个工作流失败。",
      },
      {
        url: "https://blog.n8n.io/api-versioning-strategies/",
        focus: "检查工作流依赖的 API 版本，并确认服务提供方在哪里发布弃用通知。",
      },
      {
        url: "https://docs.n8n.io/build/integrate-ai/ai-examples/human-in-the-loop-for-tools",
        focus:
          "如果加入 AI 步骤，在它执行发送消息等不可撤销操作前，务必要求人工批准。",
      },
    ],
    project: {
      brief:
        "自动化一项真实的小任务，例如把新表单回复汇总到电子表格，并每天向自己发送摘要。连续运行几天，确认稳定后再算完成。",
      checks: [
        "It runs on a trigger or schedule, without you starting it.",
        "It calls at least one API or app and transforms the data in between.",
        "A failure notifies you instead of failing silently.",
        "Anything irreversible needs your approval first.",
        "It ran correctly on several days of real data.",
      ],
    },
    tutorPrompt: "帮助我设计第一个 n8n 自动化流程。每次问我一个问题，了解想自动化的重复任务和涉及的应用。然后用节点列表画出工作流，说明每个节点的作用、可能失败的位置，以及构建时应该检查哪些输出。",
  },
  {
    id: "local-models",
    title: "在自己的电脑上运行 AI 模型",
    color: "#a5704a",
    question: "不把数据发送到云端，也能使用 AI 吗？",
    summary:
      "评估硬件能够运行的模型规模，使用 Ollama 在本地运行开源模型，并通过代码调用模型及其工具调用能力。",
    level: "进阶",
    hours: [2, 4],
    prerequisites: ["how-llms-work"],
    steps: [
      {
        url: "https://www.canirun.ai/",
        focus: "下载大型模型前，先确认自己的电脑能够运行多大规模的模型。",
      },
      {
        url: "https://docs.ollama.com/quickstart",
        focus:
          "安装 Ollama，在终端运行一个小模型，然后通过本地 API 向它发送请求。",
      },
      {
        url: "https://docs.ollama.com/capabilities/tool-calling",
        focus:
          "先运行单工具示例，再运行多轮智能体循环。注意：模型只是提出工具调用请求，真正执行工具的是你的代码。",
      },
      {
        url: "https://github.com/openai/whisper",
        focus: "选读：尝试在本地转写一段短音频，了解非聊天类模型的工作方式。",
      },
    ],
    project: {
      brief:
        "构建一个小型本地脚本，使用本地模型回答有关个人文本笔记文件夹的问题，确保数据不会离开自己的电脑。",
      checks: [
        "It runs with your network disconnected.",
        "能够解释为什么根据自己的硬件选择了这一模型规模。",
        "It handles a question the notes can't answer without inventing one.",
        "You measured roughly how long a typical answer takes.",
      ],
    },
    tutorPrompt: "帮助我在本地运行 AI 模型。先询问我的操作系统、内存和 GPU，再推荐两个现实可运行的模型规模。指导我安装 Ollama、运行模型，并编写一个调用它的简短 Python 脚本。解释我贴出的错误信息。",
  },
  {
    id: "first-agent",
    title: "构建你的第一个 AI 智能体",
    color: "#6e56cf",
    question: "如何构建一个能完成真实任务、又不会失控的智能体？",
    summary:
      "理解智能体的基本组成（模型、工具和执行循环），动手构建一个智能体，再通过调试、评估、重试机制和基础安全措施提升可靠性。",
    level: "进阶",
    hours: [8, 12],
    prerequisites: ["prompting", "how-llms-work"],
    steps: [
      {
        url: "https://huggingface.co/learn/agents-course/en/unit0/introduction",
        focus:
          "完成第 1 单元，掌握思考、行动、观察循环，以及如何向模型描述工具。",
      },
      {
        url: "https://github.com/microsoft/ai-agents-for-beginners",
        focus:
          "阅读工具使用、规划和可信智能体相关课程，其余内容先浏览，需要时再回来深入学习。",
      },
      {
        url: "https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent",
        focus: "如果暂时不想写代码，可以在这里构建智能体：使用一个聊天模型和一两个工具。",
      },
      {
        url: "https://blog.n8n.io/how-to-debug-failures-or-missteps-in-ai-agent-behavior/",
        focus: "当智能体表现异常时，先按顺序检查这三个层级，再考虑更换模型。",
      },
      {
        url: "https://docs.n8n.io/build/integrate-ai/test-and-improve-ai-workflows/understand-why-to-test",
        focus: "现在为智能体编写五个测试输入，其中包括两个容易出问题的边界案例。",
      },
      {
        url: "https://blog.n8n.io/throttling-vs-rate-limiting/",
        focus: "添加带退避策略的重试机制，避免模型 API 返回 429 错误时导致任务中断。",
      },
      {
        url: "https://owasp.org/www-project-top-10-for-large-language-model-applications/",
        focus:
          "学习提示词注入和过度自主性风险，并思考：如果工具返回恶意文本，智能体可能会做出什么行为？",
      },
    ],
    project: {
      brief:
        "构建一个范围明确、最多使用三个工具的智能体（例如将收到的客服邮件分类并起草回复）。使用测试集评估它，并记录任务完成的准确情况。",
      checks: [
        "能够用两句话说明智能体的任务和权限边界。",
        "Every tool has a clear description and does one thing.",
        "You ran at least five test cases and recorded the results.",
        "A failed API call is retried instead of crashing the run.",
        "Risky actions, like sending email, need human approval.",
      ],
    },
    tutorPrompt: "你正在评审我设计的第一个 AI 智能体。每次问我一个问题，了解它的任务、工具，以及它可以自主执行的操作。然后指出最可能出现的三种失败或滥用方式，并为每种情况设计测试。如果范围对于第一个智能体来说过大，请明确提醒我。",
  },
  {
    id: "web-dev",
    title: "构建并发布你的第一个网站",
    color: "#0891b2",
    question: "如何把自己的网页发布到互联网上，并理解它的工作原理？",
    summary:
      "通过构建并发布真实网页，学习 HTML、CSS 和 JavaScript 基础，从而能够阅读和修复网页代码，包括 AI 生成的代码。",
    level: "入门",
    hours: [10, 20],
    prerequisites: [],
    steps: [
      {
        url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website",
        focus: "完成整个模块，并在最后发布自己的网页。最终目标是获得一个可以公开访问的链接。",
      },
      {
        url: "https://github.com/microsoft/Web-Dev-For-Beginners",
        focus:
          "先完成入门和 JavaScript 基础课程，再做一个项目，例如打字游戏。其余内容暂时跳过。",
      },
      {
        url: "https://www.theodinproject.com/paths/foundations/courses/foundations",
        focus:
          "当某个知识点掌握不牢时，再用它深入学习和练习。Foundations 内容较长，不必在这条路线中全部完成。",
      },
      {
        url: "https://code.claude.com/docs/en/best-practices",
        focus:
          "能够读懂自己的代码后，尝试让编程智能体添加一个功能。保留修改前，逐项审查所有变更。",
      },
    ],
    project: {
      brief:
        "构建并发布一个小型个人网站，例如单页作品集或兴趣介绍页面，并至少使用 JavaScript 实现一个交互功能。",
      checks: [
        "It's live at a public URL you can share.",
        "It works and stays readable on a phone.",
        "It has at least one interactive element you wrote or can fully explain.",
        "能够解释项目中每个文件的作用。",
      ],
    },
    tutorPrompt: "你是我的 Web 开发导师。我是正在制作第一个网站的初学者。请用小步骤讲解 HTML、CSS 和 JavaScript，每一步安排一个练习。我贴出代码后，请指出错误并解释原因，但让我自己修复。不要直接替我写完整网站。",
  },
  {
    id: "code-with-agents",
    title: "使用 AI 编程智能体开发",
    color: "#d6409f",
    question: "如何让编程智能体真正处理代码库中的工作？",
    summary:
      "学习配置和引导 AI 编程智能体：编写项目指令、使用计划模式、技能与 MCP，并审查智能体所做的代码修改。",
    level: "进阶",
    hours: [3, 5],
    prerequisites: ["prompting"],
    steps: [
      {
        url: "https://www.youtube.com/watch?v=3TwbE7gv6qo",
        focus:
          "在真实项目中跟着练习。先配置 CLAUDE.md，并在允许智能体修改代码前尝试计划模式。",
      },
      {
        url: "https://code.claude.com/docs/en/prompt-library",
        focus: "选择三个与你实际工作相关的提示词，并在自己的代码库中试用。",
      },
      {
        url: "https://agentskills.io/home",
        focus: "学习 Skills 如何封装指令和脚本，让智能体能够在不同项目中重复使用。",
      },
      {
        url: "https://github.com/CloudAI-X/threejs-skills",
        focus:
          "通过一个修正过时知识的 Skill 实例，阅读其中的 SKILL.md，了解技能文件的组织结构。",
      },
    ],
    project: {
      brief:
        "在一个你熟悉的项目中，让编程智能体完成一项真实且可审查的修改：修复 Bug、添加小功能或编写测试。只有在逐行阅读并理解所有改动后，才提交代码。",
      checks: [
        "The project has an instructions file (such as CLAUDE.md) describing how to build and test it.",
        "You reviewed a plan before the agent started editing.",
        "Tests or a manual check confirm the change works.",
        "不依赖智能体帮助，也能解释代码差异中的每一行修改。",
      ],
    },
    tutorPrompt: "指导我使用 AI 编程智能体。先询问我的项目和希望修改的内容，帮助我编写简短的项目指令文件，再起草带验收标准的任务提示词。当我分享智能体的计划或代码差异后，告诉我在接受修改前需要检查什么。",
  },
];

const catalogue = new Map<string, Resource>();
for (const s of sections) {
  for (const r of [...(s.resources ?? []), ...(s.subsections ?? []).flatMap((sub) => sub.resources)]) {
    if (!catalogue.has(r.url)) catalogue.set(r.url, r);
  }
}

/** Looks up a catalogue resource by URL. */
export function findResource(url: string): Resource | undefined {
  return catalogue.get(url);
}

export function getPath(id: string): LearningPath | undefined {
  return paths.find((p) => p.id === id);
}

export function formatHours([min, max]: [number, number]): string {
  return min === max ? `${min} h` : `${min}–${max} h`;
}
