import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    let articles = [];

    // Fetch from NewsData.io
    if (process.env.NEWS_API_KEY) {
      try {
        const url = `https://newsdata.io/api/1/news?apikey=${process.env.NEWS_API_KEY}&country=in&language=en`;
        console.log('Fetching from NewsData.io...');
        
        const newsApiRes = await fetch(url);
        const newsData = await newsApiRes.json();

        console.log('NewsData.io response:', newsData);

        if (newsData.status === 'success' && newsData.results) {
          articles = newsData.results.map((a: any, index: number) => ({
            id: a.article_id || `news_${Date.now()}_${index}`,
            title: a.title || 'Untitled',
            description: a.description || a.title || '',
            content: a.content || a.description || 'Content not available. Click source link to read more.',
            imageUrl: a.image_url || 'https://via.placeholder.com/400x300?text=News',
            category: mapCategory(a.category),
            publishedAt: a.pubDate || new Date().toISOString(),
            source: a.source_name || a.source_id || 'Unknown',
            isSensitive: detectSensitive(a.title + ' ' + (a.description || '')),
            tags: a.keywords || [],
            link: a.link
          }));
          
          console.log(`Fetched ${articles.length} articles`);
        } else {
          console.error('NewsData.io error:', newsData);
        }
      } catch (err: any) {
        console.error('NewsData.io API fetch failed:', err.message);
      }
    } else {
      console.error('NEWS_API_KEY not configured');
    }

    // If no articles, return sample data
    if (articles.length === 0) {
      articles = getSampleArticles();
    }

    function mapCategory(categories: string[] | undefined): string {
      if (!categories || categories.length === 0) return 'technology';
      const cat = categories[0].toLowerCase();
      if (cat.includes('tech') || cat.includes('science')) return 'technology';
      if (cat.includes('sport')) return 'sports';
      if (cat.includes('politic')) return 'politics';
      if (cat.includes('education')) return 'education';
      if (cat.includes('business')) return 'business';
      return 'technology';
    }

    function detectSensitive(text: string): boolean {
      if (!text) return false;
      const lower = text.toLowerCase();
      const keywords = ['murder', 'rape', 'assault', 'violence', 'crime', 'death', 'sexual', 'abuse'];
      return keywords.some(k => lower.includes(k));
    }

    function getSampleArticles() {
      return [
        {
          id: 'sample_1',
          title: 'India Launches New Digital Initiative for Rural Areas',
          description: 'Government announces comprehensive digital literacy program targeting rural communities across the nation.',
          content: 'The Indian government has launched a new digital initiative aimed at bringing technology to rural areas. The program includes free internet access, digital literacy training, and support for local businesses to go online.',
          imageUrl: '',
          category: 'technology',
          publishedAt: new Date().toISOString(),
          source: 'Sample News',
          isSensitive: false,
          tags: ['technology', 'india', 'digital']
        },
        {
          id: 'sample_2',
          title: 'Cricket World Cup: India Advances to Finals',
          description: 'Team India secures victory in semi-finals with outstanding performance.',
          content: 'In an exciting match, the Indian cricket team has advanced to the finals of the World Cup. The team showed exceptional skill and determination throughout the tournament.',
          imageUrl: '',
          category: 'sports',
          publishedAt: new Date().toISOString(),
          source: 'Sample News',
          isSensitive: false,
          tags: ['cricket', 'sports', 'india']
        },
        {
          id: 'sample_3',
          title: 'New Education Policy Shows Promising Results',
          description: 'Recent studies indicate positive outcomes from the reformed education system.',
          content: 'The new education policy implemented last year is showing promising results. Student engagement has increased, and learning outcomes have improved across various metrics.',
          imageUrl: '',
          category: 'education',
          publishedAt: new Date().toISOString(),
          source: 'Sample News',
          isSensitive: false,
          tags: ['education', 'policy']
        },
        {
          id: 'sample_4',
          title: 'Indian Startup Ecosystem Reaches New Milestone',
          description: 'Record number of unicorns created this year, showcasing innovation and growth.',
          content: 'The Indian startup ecosystem has reached a significant milestone with a record number of unicorns being created this year. This growth demonstrates the innovation and entrepreneurial spirit in the country.',
          imageUrl: '',
          category: 'business',
          publishedAt: new Date().toISOString(),
          source: 'Sample News',
          isSensitive: false,
          tags: ['business', 'startup', 'india']
        },
        {
          id: 'sample_5',
          title: 'Scientists Discover New Species in Western Ghats',
          description: 'Biodiversity hotspot reveals previously unknown flora and fauna.',
          content: 'Scientists have discovered several new species in the Western Ghats, one of the world\'s biodiversity hotspots. The findings highlight the importance of conservation efforts in the region.',
          imageUrl: '',
          category: 'technology',
          publishedAt: new Date().toISOString(),
          source: 'Sample News',
          isSensitive: false,
          tags: ['science', 'environment', 'discovery']
        },
        {
          id: 'sample_6',
          title: 'National Award Winners Announced for Excellence in Arts',
          description: 'Prestigious awards recognize outstanding contributions to Indian cinema and arts.',
          content: 'The National Awards have been announced, recognizing excellence in Indian cinema and arts. The winners represent diverse talents from across the country.',
          imageUrl: '',
          category: 'awards',
          publishedAt: new Date().toISOString(),
          source: 'Sample News',
          isSensitive: false,
          tags: ['awards', 'cinema', 'arts']
        }
      ];
    }

    res.status(200).json({ articles });
  } catch (error: any) {
    console.error('Failed to fetch news:', error);
    res.status(500).json({ error: 'Failed to fetch news', articles: [] });
  }
}
