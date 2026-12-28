# CollegeAtlas — Free College Application Planner

**An open-source college search, university admissions research, and application tracker for students planning applications across six admissions systems.**

[![Latest release](https://img.shields.io/github/v/release/yangsy57272/CollegeAtlas?label=download&color=17664f)](https://github.com/yangsy57272/CollegeAtlas/releases/latest)
[![CI](https://github.com/yangsy57272/CollegeAtlas/actions/workflows/ci.yml/badge.svg)](https://github.com/yangsy57272/CollegeAtlas/actions/workflows/ci.yml)
[![MIT License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

[**Product website**](https://yangsy57272.github.io/CollegeAtlas/) · [**Download CollegeAtlas**](https://github.com/yangsy57272/CollegeAtlas/releases/latest) · [**Try the interactive demo**](https://yangsy57272.github.io/CollegeAtlas/demo.html) · [中文说明](README.zh-CN.md) · [Installation & upgrade](docs/COLLEGEATLAS_DESKTOP.md)

CollegeAtlas brings college research, major exploration, a school shortlist, application deadlines, recommendation letters, application budgets and daily study plans into one free bilingual desktop app. It supports application planning for the United States, United Kingdom, Hong Kong, Canada, Australia and Singapore, and keeps your planning profile on your own device.

[![CollegeAtlas application action centre with deadline and workload cards](public/showcase/discovery/action-centre.jpg)](https://yangsy57272.github.io/CollegeAtlas/)

*Actual CollegeAtlas interface using a fictional student's profile, budget and planning dates. School requirements and official application dates should be checked for your route.*

## See the workflow

[![Animated tour of the CollegeAtlas journey, college search, school matching, application deadlines, personal calendar and budget](public/showcase/discovery/workflow-tour.gif)](https://yangsy57272.github.io/CollegeAtlas/demo.html)

The animated tour shows actual application screens. You can explore a fictional shortlist, a daily plan and an illustrative revision in the [browser demo](https://yangsy57272.github.io/CollegeAtlas/demo.html) without creating an account.

| College search & university research | Explore majors & admission groups |
| --- | --- |
| [![CollegeAtlas school search with admissions and tuition filters](public/showcase/discovery/college-search.jpg)](public/showcase/discovery/college-search.jpg) | [![CollegeAtlas subject matching with Reach, Target and Safety groups](public/showcase/discovery/college-fit.jpg)](public/showcase/discovery/college-fit.jpg) |
| Application deadline tracker | Application budget and workload |
| [![CollegeAtlas deadline tracker with school deadlines and progress](public/showcase/discovery/deadlines.jpg)](public/showcase/discovery/deadlines.jpg) | [![CollegeAtlas budget planning and admission assessment](public/showcase/discovery/budget.jpg)](public/showcase/discovery/budget.jpg) |
| Application journey overview | Personal application calendar |
| [![CollegeAtlas progress overview and next-step cards](public/showcase/discovery/journey.jpg)](public/showcase/discovery/journey.jpg) | [![CollegeAtlas application plan and work-session settings](public/showcase/discovery/calendar.jpg)](public/showcase/discovery/calendar.jpg) |

The [Simplified Chinese interface](public/showcase/discovery/action-centre.zh-CN.jpg) is also shown in the [Chinese README](README.zh-CN.md).

## What you can do

| Feature | Use it to |
| --- | --- |
| Student profile & major exploration | Organize your courses, interests, activities, honors and test results. Explore academic fields and record majors you want to investigate. |
| Global college search | Filter a directory with more than 1,500 U.S. institutions and additional university listings in five other application systems. |
| Admissions research | Review source-linked College Scorecard and Common Data Set (CDS) information, subject listings and qualification evidence. |
| Reach, Target and Safety | See how planning groups are formed, check what information is missing and set your own list categories. |
| College application tracker | Track Common App, UCAS and other application routes, rounds, portals, deadlines, materials and application status. |
| Recommendation letters | Record teachers, requests, shared materials and follow-up dates. |
| Budget and affordability planning | Record application fees, known costs, family contribution and financial aid information. |
| Daily plan & calendar | Allocate available time across requirements and writing tasks, review today's priorities, download a checklist and export an iCalendar file. |
| Local application workspace | Save linked essay drafts, versions and optional AI feedback alongside your school planning. |

Planning groups are informational and require current programme and applicant-specific evidence. CollegeAtlas is independently developed. The [TrueDraft writing studio](https://github.com/yangsy57272/TrueDraft) is available separately for personal statements, supplemental essays and guided writing practice.

## Install CollegeAtlas

CollegeAtlas supports macOS, Windows and Linux. Download the [latest release](https://github.com/yangsy57272/CollegeAtlas/releases/latest) for your device. The desktop installer includes its runtime and school catalog; no developer tools or AI account are required to start planning.

| Platform | Download |
| --- | --- |
| Windows x64 | [CollegeAtlas-Windows-x64.exe](https://github.com/yangsy57272/CollegeAtlas/releases/latest/download/CollegeAtlas-Windows-x64.exe) |
| macOS, Apple Silicon (M-series) | [CollegeAtlas-macOS-arm64.dmg](https://github.com/yangsy57272/CollegeAtlas/releases/latest/download/CollegeAtlas-macOS-arm64.dmg) |
| macOS, Intel | [CollegeAtlas-macOS-x64.dmg](https://github.com/yangsy57272/CollegeAtlas/releases/latest/download/CollegeAtlas-macOS-x64.dmg) |
| Linux x64 | [CollegeAtlas-Linux-x64.tar.gz](https://github.com/yangsy57272/CollegeAtlas/releases/latest/download/CollegeAtlas-Linux-x64.tar.gz) |
| Linux ARM64 | [CollegeAtlas-Linux-arm64.tar.gz](https://github.com/yangsy57272/CollegeAtlas/releases/latest/download/CollegeAtlas-Linux-arm64.tar.gz) |

[Verify downloads (SHA256)](https://github.com/yangsy57272/CollegeAtlas/releases/latest/download/SHA256SUMS.txt) · [Release notes](https://github.com/yangsy57272/CollegeAtlas/releases/latest)

On macOS, open the DMG and drag **CollegeAtlas** to Applications. ZIP archives are also available on the release page.

![CollegeAtlas native macOS drag-to-Applications installer](public/showcase/macos-installer.jpg)

For an upgrade from the earlier comprehensive TrueDraft application, follow the [installation and profile upgrade guide](docs/COLLEGEATLAS_DESKTOP.md).

## Privacy, language and AI

CollegeAtlas stores your application profile, plans and drafts locally. The user interface is available in English and Simplified Chinese. AI assistance is optional and uses a service you configure; an external provider receives the material you submit to it. Student records, personal references and credentials are kept in their local profiles.

## Develop or contribute

Node 22 and npm are required. Set up the environment using `.env.example`, migrate and seed the SQLite database, and start the app.

```sh
npm ci
npm run db:migrate
npm run db:seed
npm run scorecard:import
npm run cds:import
npm run supplements:import
npm run dev
```

For macOS desktop builds, use Python 3.10+ and install `python3 -m pip install -r scripts/desktop/dmg-requirements.txt` in your build environment. Set `DMG_PYTHON` to your virtual environment’s Python executable if needed.

Run `npm test`, `npm run typecheck`, `npm run lint` and `npm run quality:check` for verification; `npm run desktop:build` builds a desktop package. See the [contribution guide](CONTRIBUTING.md), [open issues](https://github.com/yangsy57272/CollegeAtlas/issues), and [MIT license](LICENSE). School data corrections and accessibility feedback are welcome.

CollegeAtlas grew from the comprehensive application planner originally developed in TrueDraft and is maintained in its own repository with independent releases.
