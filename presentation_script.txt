# Research Scrapper - Technical Deep Dive Script

## Slide 1: Title
"Welcome to Research Scrapper.
Tonight, we aren't just looking at a feature.
We are looking under the hood of a production-grade AI Knowledge Engine."

## Slide 2: The Core Conflict
"The Problem isn't information. It's **Entropy**.
The Web is messy. DOM structures are chaotic.
And as engineers, our context window—both mental and digital—is finite.
We are drowning in unoptimized data."

## Slide 3: The Pipeline
"This is the pipeline we built to Solve Entropy.
It's a Linear Extraction System.
1. **Raw URL**: We take the chaos.
2. **Extraction**: We strip the noise (ads, navs, scripts).
3. **Synthesis**: We inject intelligence via LLM.
4. **Knowledge**: We store structured, typed data."

## Slide 4: The Interface
"The Interface reflects this purity.
We call it 'Optimistic UI'.
You drag, you drop, you edit.
Behind the scenes, Server Actions are handling the mutations.
It feels like a local app, because we optimized for <100ms interaction latency."

## Slide 5: Request Lifecycle (The Trace)
"Let's look at the **Trace Log** for a single request.
Follow the timeline:
*   **0ms**: Request hits our edge region.
*   **20ms**: Middleware checks Redis for Rate Limiting. Security first.
*   **45ms**: Cold Boot. We spin up the Vercel Function.
*   **150ms**: JSDOM parsing. We walk the DOM tree, stripping 60% of tokens before we even think about AI.
*   **180ms**: We verify context window constraints (15k chars) and dispatch to OpenAI.
*   **2400ms**: The longest wait is token generation. But notice—it's deterministic."

## Slide 6: Deterministic AI (Schema)
"how do we make it deterministic?
We **don't** chat with the model.
We treat GPT-4o as a Text-to-JSON transformation layer.
Look at the code on the right.
That is **Zod**.
We define a strict `ScrapSchema` at runtime.
If the LLM hallucinates a field? Zod catches it.
If the summary is missing? The request fails safely.
This is Type-Safe AI."

## Slide 7: Persistence Layer (SQL)
"We chose PostgreSQL. Not Mongo. Not Firebase.
Why? **ACID** compliance and **Indexability**.
Look at the SQL definition:
`tags text[]`: We use a **GIN Index** for specific tag lookups. That's O(1) complexity.
`content_vector`: We are pre-provisioned for `pgvector`.
And finally, **Zero Trust Security** via RLS policies. Even if the API is breached, the database enforces ownership at the row level."

## Slide 8: Security & Scale
"This architecture is Stateless.
We can scale from 1 user to 100k users by simply increasing the lambda concurrency limit.
We don't manage servers. We manage **Logic**."

## Slide 9: Roadmap (RAG)
"What's next?
We turn that `content_vector` column on.
We implement **Retrieval Augmented Generation**.
So you don't just 'search' your bookmarks.
You ask: 'What was that paper about React Server Components?'
And we find it, semantically."

## Slide 10: Conclusion
"Research Scrapper.
Built with Standards. Engineered for Scale.
Thank you."
