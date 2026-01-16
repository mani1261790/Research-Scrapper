import { NextResponse } from 'next/server';
import { Readability } from '@mozilla/readability';
import { JSDOM } from 'jsdom';
import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(req: Request) {
    try {
        const { url } = await req.json();

        if (!url) {
            return NextResponse.json({ error: 'URL is required' }, { status: 400 });
        }

        // 1. Fetch HTML
        const response = await fetch(url, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
            },
        });

        if (!response.ok) {
            return NextResponse.json({ error: 'Failed to fetch the URL' }, { status: response.status });
        }

        const html = await response.text();

        // 2. Parse with JSDOM and Readability
        const dom = new JSDOM(html, { url });
        const reader = new Readability(dom.window.document);
        const article = reader.parse();

        if (!article) {
            return NextResponse.json({ error: 'Failed to parse content' }, { status: 500 });
        }

        const extractedText = article.content || article.textContent || '';

        // 3. AI Processing
        const prompt = `
      Analyze the following article content and generate a structured output in Markdown format.
      
      Content:
      ${extractedText.slice(0, 15000)} // Truncate to avoid token limits if necessary

      Instructions:
      1. **Title**: The main title of the article.
      2. **Summary**: A 3-line summary of the content.
      3. **Tags**: 5 important keywords/tags.
      4. **YouTube Search Query**: A query to find relevant YouTube videos.
      5. **Suggested YouTube Links**: 3 hypothetical or real-looking links based on the topic (Markdown links).
      6. **Markdown Content**: The main content formatted as clean, structured Markdown (H2, H3, bullet points).

      Output must be a JSON object with the following keys:
      {
        "title": "...",
        "summary": "...",
        "tags": ["...", ...],
        "youtube_query": "...",
        "youtube_links": ["...", ...], // Array of markdown strings
        "markdown_content": "..."
      }
      
      Respond ONLY with the JSON object.
    `;

        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                { role: "system", content: "You are a helpful research assistant that converts web content into structured knowledge." },
                { role: "user", content: prompt },
            ],
            response_format: { type: "json_object" },
        });

        const content = completion.choices[0].message.content;
        const jsonResponse = JSON.parse(content || '{}');

        return NextResponse.json({
            ...jsonResponse,
            original_url: url,
        });

    } catch (error: any) {
        console.error('Scraping error:', error);
        return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
    }
}
