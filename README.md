# Ankora

Ankora is a mobile-first web application for international students arriving at unibz. It brings arrival procedures into a personalized checklist with ordered steps, practical guides, deadlines and progress tracking.

## Team

- Mohammad Hussien: Product Owner and Developer
- Ali Hamza: Scrum Master and Developer

Both team members contribute to implementation, code review and testing.

## Product and Agile planning

The submitted Deliverable 2 defines 19 user stories totaling 65 story points. The original plan covers three two-week Sprints, with 52 points allocated and 13 points in the later backlog.

| Iteration | Stories | Planned points |
| --- | --- | ---: |
| Sprint 1 | PB-01 to PB-05 | 17 |
| Sprint 2 | PB-06 to PB-10 | 18 |
| Sprint 3 | PB-11 to PB-15 | 17 |
| Later | PB-16 to PB-19 | 13 |

**Original Sprint 1 goal:** A new international student can enter their profile and follow a personalised checklist, with step guides, for the codice fiscale and their right-to-stay procedure, on a public test URL.

### Project resources

- [Agile task board](https://github.com/users/Mohamed7422/projects/3/views/1)
- [Product Backlog: GitHub issues](https://github.com/Mohamed7422/ankora/issues)
- [Sprint 1: PB-01](https://github.com/Mohamed7422/ankora/issues/1), [PB-02](https://github.com/Mohamed7422/ankora/issues/2), [PB-03](https://github.com/Mohamed7422/ankora/issues/3), [PB-04](https://github.com/Mohamed7422/ankora/issues/4), [PB-05](https://github.com/Mohamed7422/ankora/issues/5)
- [Definition of Ready and Done](docs/definition-of-done.md)
- [Sprint 1 evidence and report preparation](docs/sprint-1-evidence.md)

### Working with GitHub issues

Each PB issue contains its original acceptance criteria, story points, priority, dependencies and allocation, plus a refined implementation checklist.

Suggested board workflow: **Backlog > To Do > In Progress > Done**. The board's status and custom fields must be configured in GitHub Projects. Do not mark an issue Done just because its tasks were checked off: verify the acceptance criteria and Definition of Done first.

## Planned technology

- React Native with Expo and TypeScript
- Expo web first; Android and iOS adaptation later
- GitHub repository, pull requests, code reviews and GitHub Actions CI
- Backend and hosting provider: to be selected

**Development status:** Initial Expo source code, onboarding UI, checklist rules, draft guide views, unit tests and a GitHub Actions workflow have been committed. Dependency installation, CI execution, browser/device checks, source verification and public deployment are still pending.

## Development setup

The source is configured for Expo SDK 58 and Node.js 22.13 or newer.

```bash
git clone https://github.com/Mohamed7422/ankora.git
cd ankora
npm install
npm run web
```

Other useful commands:

```bash
npm test
npm run typecheck
npm run build:web
npm run android
npm run ios
```

The CI workflow runs tests, TypeScript checking, and a web export. A public deployment has not been configured. If dependency versions cause an installation warning, use `npx expo install --fix` to align packages with Expo SDK 58 and record the result in the repository.

See [implementation status](docs/implementation-status.md) for what is implemented and what remains unverified.

## Legal guidance, quality and privacy

Ankora provides guidance, **not legal advice**. Verify current requirements, eligibility, legal deadlines, official URLs and last-checked dates before publishing a guide. Do not store passports, document scans or unnecessary personal information.
