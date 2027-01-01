# Developer Handbook

A personal knowledge base that turns engineering problems into short, searchable lessons. AI assistants can suggest entries, but nothing is added to the handbook or published until I approve it.

Built by **Abhinav Mishra**, with AI coding assistants.

- **[Try the interactive demo](https://abhadimishra.github.io/developer-handbook-showcase/demo/):** follow one suggestion from an AI assistant to the public website. It runs in your browser and needs no sign-in.
- **[Open the live website](https://abhinav-handbook.pages.dev):** read the entries I have published.

[![The interactive demo, with its four steps and an open handbook entry](images/demo.png)](https://abhadimishra.github.io/developer-handbook-showcase/demo/)

*The demo and all screenshots use made-up entries.*

## The problem

I kept solving hard problems at work and forgetting the reasons a few months later. Notes were scattered, and useful answers from AI chats were hard to find again.

I wanted one place that:

- keeps the problem, the solution and the reason together
- accepts entries from the AI tools I already use
- never adds or publishes AI text without my approval
- costs nothing to run

## How it works

```mermaid
flowchart TD
    A[AI assistants] -->|suggest an entry| B[Online inbox]
    B --> C{I review it in the private app}
    C -->|reject| D[Kept out of the handbook]
    C -->|approve| E[(Private handbook)]
    E -->|only what I publish| F[(Published entries)]
    F --> G[Public website]
```

The private app is behind a sign-in that only I can pass. The public website has its own database, which holds only published entries, so it has no connection to the private ones.

The [detailed diagrams](#detailed-diagrams) show every part of the app and its databases.

## What I built

- **Review queue:** compare the current and proposed text, then approve or reject it.
- **Search:** find entries by keyword or by a short number such as E12.
- **AI connections:** assistants connect through the Model Context Protocol (MCP), a standard way to give AI tools access to other software.
- **Access keys:** each person or device gets its own key, which I can turn off at any time.
- **Publishing:** choose which approved entries go public, and take them down again.

| Reviewing a suggested edit | Managing access keys |
| --- | --- |
| ![Current and proposed text side by side, with the changed words marked](images/review.png) | ![A list of access keys with buttons to replace or turn off each one](images/keys.png) |

![An entry on the public website](images/website.png)

## How the design changed

The first design used the same green for the private app and the public website. In January 2027 I compared four colour palettes for the website and designed a separate look for the private app:

- **Two looks:** the public website uses warm clay colours, which are calm for reading. The private app is deep red with a side menu, so I can always tell which one I am in.
- **Light and dark:** both follow the device setting until you choose, then remember your choice.
- **Clearer decisions:** Approve is green with a tick, and Reject is a red outline with a cross. The colour is never the only sign.

| | First design | Current design |
| --- | --- | --- |
| **Public website** | <img src="images/first-website.png" alt="The public website in green" width="400"> | <img src="images/website.png" alt="The public website in clay colours" width="400"> |
| **Reviewing an edit** | <img src="images/first-review.png" alt="A suggested edit in the green design" width="400"> | <img src="images/review.png" alt="The same edit in the red design, with a green Approve button" width="400"> |
| **Access keys** | <img src="images/first-keys.png" alt="The keys page in green, with the menu at the top" width="400"> | <img src="images/keys.png" alt="The keys page in red, with the menu at the side" width="400"> |
| **Interactive demo** | <img src="images/first-demo.png" alt="The demo in green" width="400"> | <img src="images/demo.png" alt="The demo with clay steps around the red private app" width="400"> |

## Four problems I had to solve

### Publishing used too much processing time

The first version ran on my laptop. After I moved it online, publishing got slower as the handbook grew, and it passed the free plan's limit of about 10 ms of processing time per request. The main cause was converting the same text to HTML three times.

Converting it once, along with two smaller fixes, gave this result with 84 entries:

| Processing time to publish one entry | Before | After |
| --- | --- | --- |
| Average | 13.6 ms | 5.2 ms |
| Slowest | 34 ms | 11 ms |

*Measured on Cloudflare, which recorded 45 publishes before the change and 30 after it.*

### Moving the data without losing any

I rehearsed the move with made-up entries first. Then I copied the 84 real entries and compared every row with the original before switching over. The laptop version stayed in place as a way back.

### Keeping the cost at zero

The private app and the website count their own daily use. Each one pauses until the next day before it can use up the free allowance. A short pause is better than a surprise bill or a broken service.

### Trusting the backups

A backup that has never been restored might not work. Each weekly backup is restored into a test database and compared with the original before it counts as good.

## Main decisions

| Decision | Instead of | What it cost |
| --- | --- | --- |
| Run online on a free plan | Running on my laptop | I depend on one provider, and I gave up quizzes and search by meaning |
| Approve every entry by hand | Saving AI text automatically | It takes my time, but AI can sound certain and still be wrong |
| Keep published entries in a separate database | One database for everything | Publishing has to copy data and handle stopping halfway |
| Give each person or device a key | One shared password | There are more keys to manage |

## My role and how I used AI

I set the requirements, chose between the options and decided what to give up. I also reviewed the results and approved each release. AI coding assistants wrote most of the code and tests under my direction.

The source code is private. I am happy to run the app and walk through the code in an interview.

## Technology

- **App:** TypeScript, React and Vite
- **Hosting and data:** Cloudflare Workers, Pages and D1 (a SQLite database)
- **Sign-in:** Cloudflare Access
- **AI connection:** Model Context Protocol
- **First version, on my laptop:** Node.js, Fastify, PostgreSQL and Docker
- **Tests:** Node.js test runner, jsdom and Playwright

## Detailed diagrams

Select a diagram to see it full size.

### Online version (current)

**App:** the inbox, the private app and the public website are separate services on Cloudflare.

[![Diagram of the inbox, the private app, the public website, their databases and the weekly backup](images/online-app.svg)](images/online-app.svg)

**Databases:** each service has its own database, so the public website cannot reach private entries.

[![Diagram of the tables in the main, inbox and website databases, and how data is copied between them](images/online-databases.svg)](images/online-databases.svg)

### Laptop version (stopped)

**App:** the first version ran in Docker on my laptop. I stopped it after the move and kept it as an older copy.

[![Diagram of the first version: the app and its database on a laptop, with an inbox and a website on Cloudflare](images/laptop-app.svg)](images/laptop-app.svg)

**Database:** one PostgreSQL database held everything, including quizzes and search by meaning.

[![Diagram of the 12 tables in the laptop version's PostgreSQL database](images/laptop-databases.svg)](images/laptop-databases.svg)

## Testing

321 automated tests cover both versions, including sign-in, access rules, search, publishing, the data move and backups. Separate browser tests click through the private app and the demo. All of them passed on 31 December 2026.

## What I learned

- **Human review matters most.** Getting AI to write entries was easy. Making them correct and safe to keep was the real work.
- **Measure with real amounts of data.** Publishing looked fine with 5 entries and was too slow with 84.
- **Plan for failure.** Imports and publishing can stop halfway, so both had to be safe to run again.

## Connect your AI assistant

The setup guide for Claude Code, Codex and Antigravity is in [developer-handbook](https://github.com/AbhadiMishra/developer-handbook). It needs an access key from me.

---

© 2026 Abhinav Mishra. All rights reserved.
