import { useState, useEffect } from 'react';

export type NewsItem = {
    id: string;
    title: string;
    description: string;
    url: string;
    publishedAt: string;
    source: string;
}

export function useNews() {
    const [news, setNews] = useState<NewsItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchNews = async () => {
            try {
                setLoading(true);
                setError(null);

                // Usando HackerNews API + Dev.to API para buscar notícias de tecnologia
                const [hackerNews, devToNews] = await Promise.all([
                    fetchHackerNews(),
                    fetchDevToNews()
                ]);

                // Combinar e limitar as notícias
                const combinedNews = [...hackerNews, ...devToNews]
                    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
                    .slice(0, 6);

                setNews(combinedNews);
            } catch (err) {
                console.error('Error fetching news:', err);
                setError('Erro ao carregar notícias');
                // Fallback para notícias estáticas de tecnologia
                setNews(getFallbackNews());
            } finally {
                setLoading(false);
            }
        };

        fetchNews();
    }, []);

    return { news, loading, error };
}

// Buscar notícias do Dev.to
async function fetchDevToNews(): Promise<NewsItem[]> {
    try {
        const response = await fetch('https://dev.to/api/articles?per_page=10&tag=javascript');
        
        if (!response.ok) throw new Error('Dev.to API failed');
        
        const articles = await response.json();
        
        return articles.map((article: any, index: number) => ({
            id: `devto-${article.id}`,
            title: article.title,
            description: article.description || article.title,
            url: article.url,
            publishedAt: article.published_at,
            source: 'Dev.to'
        })).slice(0, 3);
    } catch (error) {
        console.error('Error fetching Dev.to news:', error);
        return [];
    }
}

// Buscar top stories do HackerNews
async function fetchHackerNews(): Promise<NewsItem[]> {
    try {
        // Buscar top stories IDs
        const topStoriesResponse = await fetch('https://hacker-news.firebaseio.com/v0/topstories.json');
        const topStoryIds = await topStoriesResponse.json();
        
        // Buscar detalhes das primeiras 5 stories
        const storyPromises = topStoryIds.slice(0, 5).map((id: number) =>
            fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`).then(r => r.json())
        );
        
        const stories = await Promise.all(storyPromises);
        
        return stories
            .filter(story => story && story.title && story.url) // Filtrar stories válidas
            .map((story, index) => ({
                id: `hn-${story.id}`,
                title: story.title,
                description: story.title, // HackerNews não tem description
                url: story.url,
                publishedAt: new Date(story.time * 1000).toISOString(),
                source: 'Hacker News'
            }))
            .slice(0, 3);
    } catch (error) {
        console.error('Error fetching HackerNews:', error);
        return [];
    }
}

// Notícias estáticas como fallback
function getFallbackNews(): NewsItem[] {
    return [
        {
            id: 'fallback-1',
            title: 'React 19 RC: Principais novidades e breaking changes',
            description: 'O React 19 Release Candidate traz novos hooks, melhorias de performance e mudanças importantes para desenvolvedores.',
            url: '#',
            publishedAt: new Date().toISOString(),
            source: 'React Blog'
        },
        {
            id: 'fallback-2',
            title: 'TypeScript 5.3: Novos recursos para desenvolvimento',
            description: 'A nova versão do TypeScript inclui melhorias no sistema de tipos e novas funcionalidades para produtividade.',
            url: '#',
            publishedAt: new Date(Date.now() - 3600000).toISOString(),
            source: 'Microsoft'
        },
        {
            id: 'fallback-3',
            title: 'Node.js 21: Performance e novas APIs',
            description: 'Node.js 21 traz melhorias significativas de performance e novas APIs experimentais.',
            url: '#',
            publishedAt: new Date(Date.now() - 7200000).toISOString(),
            source: 'Node.js Foundation'
        },
        {
            id: 'fallback-4',
            title: 'Supabase vs Firebase: Comparação 2025',
            description: 'Análise completa das principais diferenças entre Supabase e Firebase para desenvolvimento web.',
            url: '#',
            publishedAt: new Date(Date.now() - 10800000).toISOString(),
            source: 'Dev Community'
        },
        {
            id: 'fallback-5',
            title: 'GitHub Copilot Chat: IA para desenvolvimento',
            description: 'Nova funcionalidade do GitHub Copilot permite conversas com IA diretamente no VS Code.',
            url: '#',
            publishedAt: new Date(Date.now() - 14400000).toISOString(),
            source: 'GitHub'
        },
        {
            id: 'fallback-6',
            title: 'Next.js 14: App Router e Server Components',
            description: 'Next.js 14 estabiliza o App Router e melhora a experiência com Server Components.',
            url: '#',
            publishedAt: new Date(Date.now() - 18000000).toISOString(),
            source: 'Vercel'
        }
    ];
}