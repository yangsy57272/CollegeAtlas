import { readFileSync } from "node:fs";

const version = JSON.parse(readFileSync(new URL("../../package.json", import.meta.url), "utf8")).version;
const site = "https://yangsy57272.github.io/CollegeAtlas/";
const repo = "https://github.com/yangsy57272/CollegeAtlas";
const release = `${repo}/releases/latest`;

const writingStudio = "https://yangsy57272.github.io/TrueDraft/";

const translations = {
  en: {
    title: "CollegeAtlas — Free college application planner and admissions tracker",
    description: "Free open-source college application planner. Search universities, explore majors, manage admissions deadlines, budgets and tasks in English or Chinese.",
    skip: "Skip to content",
    language: "简体中文",
    release: `Desktop v${version}`,
    headline: "Your applications, <em>day by day.</em>",
    intro: "Research universities, explore majors, build your college shortlist and turn application deadlines into a realistic daily plan. Free and open-source for macOS, Windows and Linux.",
    download: "Download for desktop",
    platforms: "macOS, Windows, and Linux · AI feedback is optional",
    walkthroughAlt: "CollegeAtlas application action centre showing three schools, deadline tracking, workload and three timed tasks for a fictional student.",
    fullSize: "View the application action centre screenshot",
    walkthroughNote: "Actual CollegeAtlas interface with a fictional planning profile, dates and budget.",
    workflow: "Explore schools, deadlines and daily tasks",
    features: [
      ["Build your college list", "Explore schools and programs across six application systems. See the evidence behind suggested Reach, Target, and Safety groupings, then choose your own labels."],
      ["Decide what to work on today", "Track deadlines, application costs, and essay requirements. Missing application dates appear up front, and the action centre suggests up to three ready tasks that fit the time you’ve set aside."],
      ["Budget and track applications", "Track application rounds, fees, financial planning, recommenders and calendar sessions. Save a local checklist and export your schedule."],
    ],
    exampleStatus: "Companion writing studio",
    exampleTitle: "Writing your personal statement or supplements?",
    exampleIntro: "TrueDraft is a separate free bilingual writing studio for college essays, model essays and guided practice.",
    exampleFeedback: "Use CollegeAtlas to organize college applications and TrueDraft for dedicated writing and revision.",
    exampleLink: "Explore TrueDraft",
    localTitle: "Your application data stays on your device",
    localText: "The desktop app stores your profile, shortlist, budget and planning data locally. AI assistance is optional; an enabled external provider receives the material you submit for analysis.",
    guide: "Installation and backup guide",
    notes: "Release notes",
    source: "Source on GitHub",
  },
  "zh-CN": {
    title: "CollegeAtlas — 免费大学申请规划、选校与截止日期管理",
    description: "免费开源中英双语大学申请规划系统。查询全球大学、探索专业、管理选校清单、申请截止日期、预算、推荐信与每日任务。",
    skip: "跳转到主要内容",
    language: "English",
    release: `桌面版 v${version}`,
    headline: "大学申请，<em>每天一步。</em>",
    intro: "查询大学、探索专业、建立选校清单，将申请截止日期转化为可执行的每日计划。免费开源，支持 macOS、Windows 和 Linux。",
    download: "下载桌面版",
    platforms: "支持 macOS、Windows 和 Linux · 可选用 AI 反馈",
    walkthroughAlt: "CollegeAtlas 申请行动中心，显示虚构学生的三所学校、截止日期、工作量及三项限时任务。",
    fullSize: "放大查看申请行动中心",
    walkthroughNote: "CollegeAtlas 实际界面截图，申请档案、日期及预算均为虚构演示。 ",
    workflow: "从选校、截止日期到每日任务",
    features: [
      ["建立选校名单", "查询六个申请体系的院校和专业，查看冲刺、匹配和保底分组的依据，并为自己的名单调整分组。"],
      ["安排今天的任务", "记录截止日期、申请费用和文书要求。行动中心会优先提示缺失的申请截止日期，并根据预留时间推荐最多三项可立即开始的任务。"],
      ["预算与申请追踪", "管理申请轮次、费用、财务规划及推荐信，下载清单并导出个人日历。"],
    ],
    exampleStatus: "独立文书工具",
    exampleTitle: "正在准备主文书或补充文书？",
    exampleIntro: "TrueDraft 是独立的免费双语文书工作台，提供示例文书与针对性写作练习。",
    exampleFeedback: "使用 CollegeAtlas 管理整个申请过程，通过 TrueDraft 完成专门的文书写作与修改。",
    exampleLink: "访问 TrueDraft",
    localTitle: "申请资料保存在你的设备上",
    localText: "桌面版将个人档案、选校清单、预算及规划资料保存在本机。AI 为可选功能；启用外部服务后，服务商会收到你主动提交分析的内容。",
    guide: "安装与备份指南",
    notes: "版本更新说明",
    source: "GitHub 源代码",
  },
};

/** Walkthrough images: a three-screen hero and the full seven-step board, per language. */
export const walkthroughFile = (kind, language) => `walkthrough-${kind}${language === "en" ? "" : `.${language}`}.jpg`;

export const overviewPages = [
  { language: "en", filename: "index.html" },
  { language: "zh-CN", filename: "overview.zh-CN.html" },
];

export function renderOverview(language) {
  const copy = translations[language];
  const alternate = overviewPages.find((page) => page.language !== language);
  const page = overviewPages.find((page) => page.language === language);
  const canonical = language === "en" ? site : site + page.filename;
  const chinese = language === "zh-CN";
  const heroFile = `discovery/action-centre${chinese ? ".zh-CN" : ""}.jpg`;
  const cards = chinese ? [
    ["discovery/journey.jpg", "申请旅程与下一步", "双栏进度概览和下一步任务。截图为英文界面。"],
    ["discovery/college-search.zh-CN.jpg", "大学检索与筛选", "按申请体系及学校信息缩小范围，核对来源。"],
    ["discovery/college-fit.jpg", "专业与院校匹配", "探索专业关联与录取条件。截图为英文界面。"],
    ["discovery/deadlines.jpg", "截止日期追踪", "保存日期、轮次和进度。截图为英文界面。"],
    ["discovery/budget.jpg", "申请预算", "记录费用与财务规划。截图为英文界面。"],
    ["discovery/calendar.jpg", "个人日程表", "依据任务和可用时间生成计划。截图为英文界面。"],
  ] : [
    ["discovery/journey.jpg", "Application journey and next step", "See your progress and next action together in the compact overview."],
    ["discovery/college-search.jpg", "College search and filters", "Narrow the directory by the application system and university data."],
    ["discovery/college-fit.jpg", "Majors and college matching", "Explore subject relevance and admissions evidence."],
    ["discovery/deadlines.jpg", "Application deadline tracker", "Record deadlines, rounds, and progress."],
    ["discovery/budget.jpg", "Application budget", "Track known costs and family planning assumptions."],
    ["discovery/calendar.jpg", "Personal daily plan and calendar", "Allocate work sessions around deadlines and available time."],
  ];
  const structured = JSON.stringify({ "@context": "https://schema.org", "@type": "SoftwareApplication", name: "CollegeAtlas", description: copy.description, url: canonical, applicationCategory: "EducationalApplication", softwareVersion: version, operatingSystem: "Windows, macOS, Linux", isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }, downloadUrl: release, inLanguage: language, image: site + heroFile, license: repo + "/blob/main/LICENSE" });

  return `<!doctype html>
<html lang="${language}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${copy.description}">
  <meta name="theme-color" content="#f3f6f9">
  <meta name="referrer" content="no-referrer">
  <meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; base-uri 'none'; form-action 'none'">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${copy.title}">
  <meta property="og:description" content="${copy.description}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:locale" content="${chinese ? "zh_CN" : "en_US"}">
  <meta property="og:locale:alternate" content="${chinese ? "en_US" : "zh_CN"}">
  <meta property="og:image" content="${site}social-preview.png">
  <meta property="og:image:width" content="1280">
  <meta property="og:image:height" content="640">
  <meta property="og:image:alt" content="CollegeAtlas · college research and application planner">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${copy.title}">
  <meta name="twitter:description" content="${copy.description}">
  <meta name="twitter:image" content="${site}social-preview.png">
  <script type="application/ld+json">${structured}</script>
  <title>${copy.title}</title>
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" hreflang="en" href="${site}">
  <link rel="alternate" hreflang="zh-CN" href="${site}overview.zh-CN.html">
  <link rel="alternate" hreflang="x-default" href="${site}">
  <link rel="icon" href="./icon.png" type="image/png">
  <link rel="stylesheet" href="./overview.css">
  <script defer src="./planner.js"></script>
  <script defer src="./viewer.js"></script>
</head>
<body>
  <a class="skip" href="#main">${copy.skip}</a>
  <header class="shell header">
    <a class="brand" href="./${page.filename === "index.html" ? "" : page.filename}"><img src="./icon.png" width="32" height="32" alt="">CollegeAtlas</a>
    <nav class="header-links" aria-label="${chinese ? "网站导航" : "Site navigation"}"><a href="#download">${chinese ? "下载" : "Download"}</a><a href="#screens">${chinese ? "界面" : "Screenshots"}</a><a href="./${alternate.filename === "index.html" ? "" : alternate.filename}" lang="${alternate.language}" hreflang="${alternate.language}">${copy.language}</a></nav>
  </header>
  <main id="main" tabindex="-1">
    <section class="shell hero" aria-labelledby="title">
      <div>
      <a class="eyebrow" href="${release}">${copy.release}</a>
      <h1 id="title">${copy.headline}</h1>
      <p class="intro">${copy.intro}</p>
      <div class="actions">
        <a class="button primary" href="#download">${language==="en"?"Download CollegeAtlas":"下载 CollegeAtlas"}</a>
        <a class="button" href="./demo.html">${language==="en"?"Try the interactive demo":"在线互动演示"}</a>
      </div>
      <p class="platforms">${copy.platforms}</p>
      </div>
      <section class="planner" aria-labelledby="plan-title">
        <small>${chinese ? "互动示例" : "Interactive example"}</small>
        <h2 id="plan-title">${chinese ? "今天的申请计划" : "Today’s study plan"}</h2>
        <label for="minutes">${chinese ? "可用时间" : "Time available"} <output for="minutes"></output></label>
        <input type="range" id="minutes" min="15" max="120" step="5" value="60">
        <div class="timeline" aria-hidden="true"></div>
        <ul>${(chinese ? ["核对申请截止日期","比较两所学校","起草补充文书","更新申请预算"] : ["Check application deadlines","Compare two colleges","Draft a supplemental essay","Update the application budget"]).map((task,i) => `<li><label><input type="checkbox" data-cost="${[15,20,25,30][i]}"> ${task}</label><span>${[15,20,25,30][i]} ${chinese ? "分钟" : "min"}</span></li>`).join("")}</ul>
        <p role="status"></p>
        <button type="button">${chinese ? "重置计划" : "Reset plan"} ↺</button>
      </section>
    </section>
    <section class="shell gallery" aria-labelledby="screens">
      <h2 id="screens">${chinese ? "实际产品界面" : "See CollegeAtlas in action"}</h2>
      <a class="walkthrough" href="./${heroFile}">
        <img src="./${heroFile}" width="1440" height="1000" alt="${copy.walkthroughAlt}">
        <span>${copy.fullSize}</span>
      </a>
      <p class="walkthrough-note">${copy.walkthroughNote}</p>
      <div class="gallery-grid">
        ${cards.map(([file, title, detail]) => `<figure><a href="./${file}"><img src="./${file}" width="1440" height="1000" loading="lazy" alt="${title}"></a><figcaption><h3>${title}</h3><p>${detail}</p></figcaption></figure>`).join("\n")}
      </div>

    </section>
    <section class="shell workflow" aria-labelledby="workflow">
      <h2 id="workflow">${copy.workflow}</h2>
      <div class="features">
        ${copy.features.map(([title, description]) => `<article>
          <h3>${title}</h3>
          <p>${description}</p>
        </article>`).join("\n        ")}
      </div>
    </section>
    <section id="download" class="shell installer" aria-labelledby="download-title">
      <div>
        <h2 id="download-title">${chinese ? "安装 CollegeAtlas" : "Install CollegeAtlas"}</h2>
        <p>${chinese ? "打开 macOS 安装映像，将 CollegeAtlas 拖入应用程序。请选择适合电脑的安装包。" : "Open the macOS disk image and drag CollegeAtlas into Applications. Choose the package that matches your computer."}</p>
        <div class="download-links">
          <a class="button primary" href="${release}/download/CollegeAtlas-macOS-arm64.dmg">${chinese ? "Mac · Apple 芯片" : "Mac · Apple Silicon"}</a>
          <a class="button" href="${release}/download/CollegeAtlas-macOS-x64.dmg">${chinese ? "Mac · Intel 芯片" : "Mac · Intel"}</a>
          <a class="button" href="${release}/download/CollegeAtlas-Windows-x64.exe">Windows x64</a>
          <a class="button" href="${release}/download/CollegeAtlas-Linux-x64.tar.gz">Linux x64</a>
          <a class="button" href="${release}/download/CollegeAtlas-Linux-arm64.tar.gz">Linux ARM64</a>
        </div>
        <p class="download-details"><a href="${release}">${chinese ? "全部下载与更新说明" : "All downloads and release notes"}</a> · <a href="${release}/download/SHA256SUMS.txt">${chinese ? "校验文件" : "SHA256 checksums"}</a></p>
      </div>
      <img src="./macos-installer.jpg" width="1600" height="1000" loading="lazy" alt="${chinese ? "CollegeAtlas 实际 macOS 安装窗口" : "Actual CollegeAtlas macOS installer window"}">
    </section>

    <section class="shell example" aria-labelledby="example">
      <div>
        <p class="eyebrow">${copy.exampleStatus}</p>
        <h2 id="example">${copy.exampleTitle}</h2>
      </div>
      <div>
        <p>${copy.exampleIntro}</p>
        <p>${copy.exampleFeedback}</p>
        <a href="${writingStudio}">${copy.exampleLink}</a>
      </div>
    </section>
    <section class="shell local" aria-labelledby="local">
      <h2 id="local">${copy.localTitle}</h2>
      <p>${copy.localText}</p>
    </section>
  </main>
  <footer class="shell footer">
    <a href="${repo}/blob/main/docs/COLLEGEATLAS_DESKTOP.md">${copy.guide}</a>
    <a href="${release}">${copy.notes}</a>
    <a href="${repo}">${copy.source}</a>
  </footer>
</body>
</html>
`;
}
