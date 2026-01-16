export interface ScrapData {
    title: string;
    summary: string;
    tags: string[];
    markdown_content: string;
    youtube_links?: string[]; // Note: schema says text, but we might store as JSON or just in markdown
    // For saving to DB, we strictly map to table columns:
    url?: string;
    source_type?: string;
}

export interface Scrap extends ScrapData {
    id: string;
    created_at: string;
}
