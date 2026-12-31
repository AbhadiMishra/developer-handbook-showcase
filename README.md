# Developer Handbook

A personal knowledge base that turns engineering problems into short, searchable lessons. AI assistants can suggest entries, but nothing is saved to the handbook or published until a person approves it.

Built by **Abhinav Mishra**, with AI coding assistants. The source code is private. I am happy to run the app and walk through the code in an interview.

**[Try the interactive demo](https://abhadimishra.github.io/developer-handbook-showcase/demo/)** in your browser. It uses made-up entries and needs no sign-in.

**[Open the live website](https://abhinav-handbook.pages.dev)** to read the published entries.

![A handbook entry open in the reader](images/reader.png)

*All screenshots use made-up sample entries.*

## The problem

I kept solving hard problems at work and forgetting the reasons a few months later. Notes were scattered, and AI chats held useful answers that were hard to find again.

I wanted one place that:

- keeps the problem, the solution and the reason together
- accepts entries from the AI tools I already use
- never saves or publishes AI text without my approval
- costs nothing to run and keeps private data on my own computer

## How it works

```mermaid
flowchart TD
    A[AI assistants] -->|suggest an entry| B[Online inbox]
    B -->|collected by| C[Private app on my laptop]
    C --> D{I review it}
    D -->|reject| E[Kept out of the handbook]
    D -->|approve| F[Handbook]
    F -->|only what I publish| G[Public website]
```

The laptop collects suggestions from the inbox, so the internet never needs a way into the laptop.

## What I built

- **Review queue:** approve, edit or reject every suggestion.
- **Search:** find entries by keyword, close spelling or short ID.
- **AI connections:** assistants connect through the Model Context Protocol (MCP), a standard way to give AI tools access to other software.
- **Access keys:** each person or device gets its own key, which I can turn off at any time.
- **Quizzes:** scheduled questions help me remember what I wrote.
- **Publishing:** approved entries can be exported to a website that works while my laptop is off.

| Review queue | Access keys |
| --- | --- |
| ![Entries waiting for review](images/review.png) | ![The page for managing access keys](images/keys.png) |

## Main decisions

| Decision | Instead of | Why |
| --- | --- | --- |
| Keep the main database on my laptop | An always-on cloud server | Private data stays with me, and there is no monthly cost |
| Use a small online inbox | Opening the laptop to the internet | Suggestions arrive even when the laptop is off |
| Require approval for every entry | Saving AI text automatically | AI can sound certain and still be wrong |
| Publish a static website | Serving readers from the app | Readers never touch the private app |
| Give each person a separate key | One shared password | I can turn off one person without affecting the rest |

## Technology

- **App:** TypeScript, Node.js, Fastify, React and Vite
- **Data:** PostgreSQL in Docker
- **Online parts:** Cloudflare Workers, D1 and Pages
- **AI connection:** Model Context Protocol
- **Tests:** Node.js test runner, jsdom and Playwright

## Testing

291 automated tests cover the app and the online inbox, including sign-in, access rules, imports, search and publishing. All of them passed on 31 December 2026.

## What I learned

- **Human review matters most.** Getting AI to write entries was easy. Making them safe and correct to keep was the real work.
- **Simple setups are easier to protect.** I planned an always-on server, then dropped it because an inbox and a static website did the job.
- **Plan for failure.** Imports and publishing can stop halfway, so both had to be safe to run again.

## Try the AI connection

The setup guide for Claude Code, Codex and Antigravity is in [developer-handbook](https://github.com/AbhadiMishra/developer-handbook). It needs an access key from me.

---

© 2026 Abhinav Mishra. All rights reserved.
