import type { NextApiRequest, NextApiResponse } from 'next';

// Mock article data for demo
const mockArticles: any = {};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { id } = req.query;

  try {
    // Check if we have this article cached
    if (mockArticles[id as string]) {
      return res.status(200).json({ article: mockArticles[id as string] });
    }

    // Try to fetch from NewsData.io
    if (process.env.NEWS_API_KEY) {
      const url = `https://newsdata.io/api/1/news?apikey=${process.env.NEWS_API_KEY}&country=in&language=en&size=50`;
      const newsApiRes = await fetch(url);
      const newsData = await newsApiRes.json();

      if (newsData.results) {
        const article = newsData.results.find((a: any) => 
          `news_${a.article_id}` === id || a.link?.includes(id as string)
        );

        if (article) {
          const formattedArticle = {
            id: id as string,
            title: article.title || 'Untitled',
            description: article.description || '',
            content: article.content || article.description || 'No content available',
            imageUrl: article.image_url || '',
            category: article.category?.[0] || 'technology',
            publishedAt: article.pubDate || new Date().toISOString(),
            source: article.source_id || 'Unknown',
            isSensitive: false,
            tags: article.keywords || []
          };

          mockArticles[id as string] = formattedArticle;
          return res.status(200).json({ article: formattedArticle });
        }
      }
    }

    res.status(404).json({ error: 'Article not found' });
  } catch (error: any) {
    console.error('Failed to fetch article:', error);
    res.status(500).json({ error: 'Failed to fetch article' });
  }
}
