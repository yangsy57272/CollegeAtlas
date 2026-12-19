# CollegeAtlas

**A free, bilingual application planner for students.**

[Download CollegeAtlas](https://github.com/yangsy57272/CollegeAtlas/releases/latest) · [中文说明](README.zh-CN.md) · [Installation and upgrade](docs/COLLEGEATLAS_DESKTOP.md) · [Report an issue](https://github.com/yangsy57272/CollegeAtlas/issues)

CollegeAtlas helps you research schools, explore academic interests, track application rounds and deadlines, estimate costs and work through an organized application plan. Your data stays on your device. It has English and Simplified Chinese interfaces, and optional AI assistance through a service you configure.

## What you can do

- Build a student profile, explore majors, and organize activities and honors in application-portal formats.
- Search college and programme directories across the US, UK, Hong Kong, Canada, Australia and Singapore.
- Review source-linked admissions information, Common Data Sets, university options and evidence behind recommendation categories.
- Track application rounds, deadlines, tasks, recommenders, fees and time commitments.
- Use the application action centre to prioritize work by available time and the requirements you have confirmed.
- Keep existing linked essay drafts, versions and optional feedback as part of an application plan.

For a focused writing studio and public writing exercises, see the independent [TrueDraft project](https://github.com/yangsy57272/TrueDraft).

## Install

Download the latest release for your computer from the [CollegeAtlas releases page](https://github.com/yangsy57272/CollegeAtlas/releases/latest).

| Platform | File |
| --- | --- |
| Windows x64 | `CollegeAtlas-Windows-x64.exe` |
| macOS, Apple Silicon | `CollegeAtlas-macOS-arm64.zip` |
| macOS, Intel | `CollegeAtlas-macOS-x64.zip` |
| Linux x64 | `CollegeAtlas-Linux-x64.tar.gz` |
| Linux ARM64 | `CollegeAtlas-Linux-arm64.tar.gz` |

The desktop installer includes its runtime and school catalog. For an upgrade from the earlier comprehensive TrueDraft application, keep the existing planning profile and consult the [upgrade guide](docs/COLLEGEATLAS_DESKTOP.md).

## Develop locally

Node 22 and npm are required. Install dependencies, configure the environment using `.env.example`, migrate and seed the SQLite database, and start the app.

```sh
npm ci
npm run db:migrate
npm run db:seed
npm run scorecard:import
npm run cds:import
npm run supplements:import
npm run dev
```

Use `npm test`, `npm run typecheck`, `npm run lint`, and `npm run quality:check` for verification. `npm run desktop:build` creates the CollegeAtlas installer or archive for your platform. The repository is MIT licensed.

CollegeAtlas grew from the comprehensive application planner originally developed in TrueDraft. The new repository contains a source snapshot of that verified project, with its own releases and branding. Student records, personal references, and credentials stay in their local profiles.
