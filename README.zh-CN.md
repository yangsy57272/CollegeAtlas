# CollegeAtlas

免费的中英双语大学申请规划系统。

[下载 CollegeAtlas](https://github.com/yangsy57272/CollegeAtlas/releases/latest) · [English](README.md) · [安装和升级说明](docs/COLLEGEATLAS_DESKTOP.md) · [反馈问题](https://github.com/yangsy57272/CollegeAtlas/issues)

- **专业探索**：整理个人档案、课程、兴趣、活动和荣誉。
- **院校研究**：检索六个申请体系的学校和专业，查看有来源的数据和分组依据。
- **申请规划**：管理选校清单、申请轮次、截止日期、材料、推荐信、预算及时间投入。
- **行动中心**：根据实际申请要求和可用时间，确定下一步工作。
- **文书进度**：保留原有与学校关联的文书草稿、版本和可选反馈。

应用支持 macOS、Windows 和 Linux，数据保存在本机。AI 为可选功能。升级原综合申请系统时可继续使用原账户和数据目录，详见[升级说明](docs/COLLEGEATLAS_DESKTOP.md)。

独立文书写作与公开练习系统请访问 [TrueDraft](https://github.com/yangsy57272/TrueDraft)。两个项目分别拥有自己的代码库与发布页面。

## 开发

使用 Node.js 22、npm 与 SQLite。按照 `.env.example` 配置本地环境，运行数据库迁移和种子数据脚本后启动应用。完整开发命令见 [English README](README.md)。本项目采用 MIT 开源许可。
