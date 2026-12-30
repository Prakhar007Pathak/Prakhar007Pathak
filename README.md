<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/dark.svg">
  <img width="100%" src="assets/light.svg" alt="Prakhar Pathak — Software Engineering, Open Source, Artificial Intelligence, Machine Learning and GenAI">
</picture>

<p align="center"><strong>Backend engineering · AI/ML · Generative AI · Developer tooling · Open source</strong></p>

<p align="center">I build full-stack applications and GenAI tools for code analysis. My open-source work spans Node.js server lifecycles, browser tooling, build systems and regression testing.</p>

## `01 / ENGINEERING FOCUS`

**AI, machine learning & GenAI**  
I use source code, commit history and dependency graphs to give language models context for explaining code changes. My ML interests include classification, clustering and model evaluation.

**Backend systems**  
I work on how APIs validate input, serialize responses and release resources. In Fastify, that includes handling long-lived event streams during server shutdown and investigating when routes can share a compiled serializer.

## `02 / PROJECTS & OPEN SOURCE`

### Featured projects

**[CodeDNA](https://github.com/Prakhar007Pathak/CodeDNA)** · JavaScript · Gemini API · Static analysis

CodeDNA combines a function’s source and Git history to explain why it was introduced. Developers can inspect the commits behind an explanation, trace callers through a dependency graph and locate related tests before changing the function.

**[DataMinesPDF](https://github.com/Prakhar007Pathak/DataMinesPDF)** · Java · Tabula · CLI

A command-line utility that extracts tables from multi-page PDFs and exports them as CSV files. Batch processing lets users convert a collection of reports or invoices in one run and use the results in a spreadsheet or data analysis pipeline.

**[Elderly Healthcare Platform](https://github.com/Prakhar007Pathak/elderly-healthcare-platform)** · JWT · Role-based access control

Families can maintain patient profiles, book in-home care and track services. The platform verifies email addresses before registration and uses JWT authentication and role checks to control which records and actions patients, families, caregivers and administrators can access.

**[Healthy Harvest](https://github.com/Prakhar007Pathak/Healthy_Harvest)** · Node.js · Express · EJS · MongoDB

A full-stack storefront for produce and dry fruits. Express handles requests, MongoDB stores product data, and EJS renders the catalog on the server. The storefront is still in development.

<details>
<summary><strong>More projects</strong></summary>

- [EntreSkill Hub](https://github.com/Prakhar007Pathak/EntreSkill-Hub) connects practical skills with business ideas, launch plans and learning resources.
- [ChatBot System](https://github.com/Prakhar007Pathak/ChatBot-System) explores conversational interfaces and response selection in Java.
- [Midas Core](https://github.com/Prakhar007Pathak/forage-midas) is my Spring Boot training project for processing transactions with Kafka and H2.
- [Fastify SSE reproduction](https://github.com/Prakhar007Pathak/fastify-sse-empty-event-id-repro) isolates how the SSE plugin handles an empty event ID.
- **Other repositories** · [Calculator](https://github.com/Prakhar007Pathak/Calculator) · [Mishthan](https://github.com/Prakhar007Pathak/Mishthan) · [Candy Cove](https://github.com/Prakhar007Pathak/Candy-Cove) · [Create Account](https://github.com/Prakhar007Pathak/Create-Account)

</details>

### Contributions to other projects

**[PULSE](https://github.com/chiragjangiir/PULSE-Industrial-Predictive-Maintenance)** · [#2](https://github.com/chiragjangiir/PULSE-Industrial-Predictive-Maintenance/pull/2) · [#3](https://github.com/chiragjangiir/PULSE-Industrial-Predictive-Maintenance/pull/3)  
I built the React frontend for an industrial predictive maintenance dashboard. I split the application by route with `React.lazy` and `Suspense` so each view loads its code on demand.

**[Chrome DevTools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp)** · [#3037](https://github.com/ChromeDevTools/chrome-devtools-mcp/pull/3037)  
I migrated the `list_webmcp_tools` tests to mocks. Each test can specify which browser tools are available and verify the exact result the MCP handler returns.

**[Fastify](https://github.com/fastify/fastify)** · [#7121](https://github.com/fastify/fastify/pull/7121) · [#7106](https://github.com/fastify/fastify/pull/7106)  
I added support for disposable resources in the `onClose` hook so applications can release them during shutdown. I also documented how a browser’s automatic request for `/favicon.ico` can match a dynamic route.

**[Fastify SSE](https://github.com/fastify/sse)** · [#73](https://github.com/fastify/sse/pull/73)  
I added an opt-in shutdown mechanism for active server-sent event streams. Applications can now close long-lived streams as part of server shutdown instead of waiting for clients to disconnect.

**[fast-json-stringify-compiler](https://github.com/fastify/fast-json-stringify-compiler)** · [#99](https://github.com/fastify/fast-json-stringify-compiler/pull/99)  
I proposed reusing compiled serializers when routes share a response schema. The change targets repeated compilation during route registration.

**[Astro](https://github.com/withastro/astro)** · [#19011](https://github.com/withastro/astro/pull/19011)  
I fixed a metadata issue that caused emitted images to lose their original filenames. I preserved the source path through image emission and SVG deduplication and added regression tests.

**[Mermaid](https://github.com/mermaid-js/mermaid)** · [#9564](https://github.com/mermaid-js/mermaid/pull/9564)  
I submitted an XY chart documentation example showing how to quote accented category labels alongside plain labels on the same axis.

**[Payload CMS](https://github.com/payloadcms/payload)** · [#20170](https://github.com/payloadcms/payload/pull/20170) · [#20307](https://github.com/payloadcms/payload/pull/20307) · [#20309](https://github.com/payloadcms/payload/pull/20309)  
I proposed fixes to preserve publication status during a localization migration and check both draft and persisted records in document queries. A separate accessibility patch gives upload drag handles a name that screen readers can announce.

## `03 / TECHNOLOGY STACK`

**AI & model applications**  
Generative AI · Gemini API · LLM integration · Code analysis · Classification · Clustering · Neural networks

**Languages & foundations**  
JavaScript · Python · Java · C · C++ · SQL · Git

**Backend & APIs**  
Node.js · Express.js · Spring Boot · REST APIs · Server-sent events · JWT

**Frontend**  
React · EJS · HTML · CSS · Tailwind CSS · Bootstrap

**Data & infrastructure**  
MongoDB · MySQL · H2 · Kafka · Maven · GitHub Actions

## `04 / ENGINEERING ACTIVITY`

[Public contributions on GitHub](https://github.com/search?q=author%3APrakhar007Pathak+is%3Apr&type=pullrequests)

<!-- activity:start -->

![GitHub contribution calendar](assets/activity.svg)

126 contributions in the past year. Darker squares indicate less activity.

Primary languages by repository (up to 100 recently updated public, non-fork projects) · JavaScript 5 · Java 2 · HTML 2 · EJS 1 · CSS 1

<!-- activity:end -->

## `05 / CURRENTLY EXPLORING`

I’m exploring how to evaluate GenAI tools for code review by comparing their predictions about affected files with the files and tests that actually changed in a pull request.
