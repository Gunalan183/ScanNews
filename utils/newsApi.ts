import { NewsArticle } from '@/types';

export async function fetchNewsFromAPI(): Promise<NewsArticle[]> {
  if (!process.env.NEWS_API_KEY) {
    return [];
  }

  try {
    const url = `https://newsdata.io/api/1/news?apikey=${process.env.NEWS_API_KEY}&country=in&language=en&size=50`;
    const response = await fetch(url);
    const data = await response.json();

    return data.results?.map((article: any) => ({
      id: `newsdata_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      title: article.title,
      description: article.description || '',
      content: article.content || article.description || '',
      imageUrl: article.image_url || '',
      category: mapNewsDataCategory(article.category),
      publishedAt: article.pubDate,
      source: article.source_id,
      isSensitive: detectSensitiveContent(article.title + ' ' + article.description),
      tags: article.keywords || []
    })) || [];
  } catch (error) {
    console.error('NewsData.io API fetch failed:', error);
    return [];
  }
}

function mapNewsDataCategory(categories: string[]): string {
  if (!categories || categories.length === 0) return 'technology';
  
  const category = categories[0].toLowerCase();
  
  if (category.includes('tech') || category.includes('science')) return 'technology';
  if (category.includes('sport')) return 'sports';
  if (category.includes('politic')) return 'politics';
  if (category.includes('education')) return 'education';
  if (category.includes('business') || category.includes('economy')) return 'business';
  
  return 'technology';
}

function categorizeArticle(text: string): string {
  const lower = text.toLowerCase();
  
  if (lower.match(/tech|software|ai|computer|digital|internet/)) return 'technology';
  if (lower.match(/sport|cricket|football|tennis|match|player/)) return 'sports';
  if (lower.match(/politic|election|government|minister|parliament/)) return 'politics';
  if (lower.match(/education|school|university|student|exam/)) return 'education';
  if (lower.match(/award|prize|honor|recognition/)) return 'awards';
  if (lower.match(/business|economy|market|stock|company/)) return 'business';
  
  return 'technology';
}

function detectSensitiveContent(text: string): boolean {
  const lower = text.toLowerCase();
  const sensitiveKeywords = [
    'murder', 'rape', 'assault', 'violence', 'crime', 'death',
    'sexual', 'abuse', 'terror', 'attack', 'killing'
  ];
  
  return sensitiveKeywords.some(keyword => lower.includes(keyword));
}
