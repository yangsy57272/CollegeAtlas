# CollegeAtlas — 免费大学申请规划与选校系统

**开源、中英双语的大学申请管理工具，帮助学生完成专业探索、全球选校、申请追踪、预算与每日规划。**

[产品网站](https://yangsy57272.github.io/CollegeAtlas/overview.zh-CN.html) · [**下载 CollegeAtlas**](https://github.com/yangsy57272/CollegeAtlas/releases/latest) · [**免费互动演示**](https://yangsy57272.github.io/CollegeAtlas/demo.html) · [English](README.md) · [安装与升级](docs/COLLEGEATLAS_DESKTOP.md)

CollegeAtlas 将美国、英国、香港、加拿大、澳大利亚与新加坡的院校研究、申请轮次、材料清单、推荐信、截止日期及时间安排集中在一个免费的桌面系统中。应用支持中英文，个人资料保存在本机。

[![CollegeAtlas 中文申请行动中心，查看截止日期、工作量与今日任务](public/showcase/discovery/action-centre.zh-CN.jpg)](https://yangsy57272.github.io/CollegeAtlas/overview.zh-CN.html)

*实际产品界面，个人档案、申请日期及预算均为虚构演示。请在正式申请系统核实实际要求。*

## 看看如何使用

[![CollegeAtlas 从申请总览、院校研究到截止日期、日历及预算的动态展示](public/showcase/discovery/workflow-tour.gif)](https://yangsy57272.github.io/CollegeAtlas/demo.html)

| 院校搜索与筛选 | 专业匹配与录取条件 |
| --- | --- |
| [![CollegeAtlas 中文大学搜索](public/showcase/discovery/college-search.zh-CN.jpg)](public/showcase/discovery/college-search.zh-CN.jpg) | [![CollegeAtlas 专业与学校匹配英文界面](public/showcase/discovery/college-fit.jpg)](public/showcase/discovery/college-fit.jpg) |
| 申请截止日期追踪 | 预算与财务规划 |
| [![申请截止日期英文界面](public/showcase/discovery/deadlines.jpg)](public/showcase/discovery/deadlines.jpg) | [![申请预算英文界面](public/showcase/discovery/budget.jpg)](public/showcase/discovery/budget.jpg) |
| 个人日程表 | 七步申请总览 |
| [![个人申请计划与日历英文界面](public/showcase/discovery/calendar.jpg)](public/showcase/discovery/calendar.jpg) | [![CollegeAtlas 申请总览英文界面](public/showcase/discovery/journey.jpg)](public/showcase/discovery/journey.jpg) |

## 核心功能

- **个人档案与专业探索**：管理课程、考试、活动、荣誉、兴趣和计划探索的专业。
- **全球大学检索**：查询超过 1,500 所美国院校及五个其他申请体系的学校与专业目录。
- **院校研究及选校**：查看来源链接、Common Data Set (CDS)、College Scorecard、专业关联及录取条件，了解 Reach / Target / Safety 的分组依据。
- **申请追踪**：记录 Common App、UCAS 和其他申请方式的轮次、截止日期、申请状态及材料清单。
- **推荐信管理**：记录推荐人、请求进度、已发送资料及跟进。
- **预算与费用规划**：记录申请费、已知成本、家庭预算及奖助学金资料。
- **行动中心与日历**：按实际要求和可用时间生成每日计划，跟踪任务、下载清单并导出个人日历。
- **文书进度**：保留与学校关联的文书草稿、版本及可选反馈。

专业的主文书、supplemental essays 与示例练习请访问独立的 [TrueDraft](https://github.com/yangsy57272/TrueDraft)。两个项目分别发布。

## 下载与安装

CollegeAtlas 支持 macOS、Windows 和 Linux。macOS 用户打开 DMG 安装映像后，将应用拖入 Applications（应用程序）即可完成安装。桌面版自带运行环境和院校目录，日常规划无需连接 AI 服务。

![CollegeAtlas macOS 拖拽式安装界面](public/showcase/macos-installer.jpg)

| 系统 | 下载 |
| --- | --- |
| Windows x64 | [安装程序](https://github.com/yangsy57272/CollegeAtlas/releases/latest/download/CollegeAtlas-Windows-x64.exe) |
| macOS Apple Silicon（M 系列） | [安装包](https://github.com/yangsy57272/CollegeAtlas/releases/latest/download/CollegeAtlas-macOS-arm64.dmg) |
| macOS Intel | [安装包](https://github.com/yangsy57272/CollegeAtlas/releases/latest/download/CollegeAtlas-macOS-x64.dmg) |
| Linux x64 | [压缩包](https://github.com/yangsy57272/CollegeAtlas/releases/latest/download/CollegeAtlas-Linux-x64.tar.gz) |
| Linux ARM64 | [压缩包](https://github.com/yangsy57272/CollegeAtlas/releases/latest/download/CollegeAtlas-Linux-arm64.tar.gz) |

[校验安装文件（SHA256）](https://github.com/yangsy57272/CollegeAtlas/releases/latest/download/SHA256SUMS.txt) · [版本更新说明](https://github.com/yangsy57272/CollegeAtlas/releases/latest)

升级原综合申请系统时可继续使用原账户和数据目录，详见[安装与升级说明](docs/COLLEGEATLAS_DESKTOP.md)。AI 为可选服务，如启用外部服务，服务商会收到主动提交分析的内容。

## 开源与反馈

使用 Node.js 22、npm 和 SQLite，完整开发与验证命令见 [English README](README.md)。本项目采用 [MIT 开源许可](LICENSE)，欢迎通过 [GitHub Issues](https://github.com/yangsy57272/CollegeAtlas/issues) 提交使用反馈、院校资料纠错及功能建议。
