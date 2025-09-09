import { Text, Link, Badge, HStack } from '@chakra-ui/react'

interface NewsItemProps {
    title: string;
    description: string;
    url: string;
    source: string;
    publishedAt: string;
}

export const NewsItem = ({ title, description, url, source, publishedAt }: NewsItemProps) => {
    // Formatar data para exibição
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diff = now.getTime() - date.getTime();
        
        const minutes = Math.floor(diff / (1000 * 60));
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        
        if (minutes < 60) {
            return `${minutes}m atrás`;
        } else if (hours < 24) {
            return `${hours}h atrás`;
        } else if (days < 7) {
            return `${days}d atrás`;
        } else {
            return date.toLocaleDateString('pt-BR');
        }
    };

    // Truncar descrição se for muito longa
    const truncateDescription = (text: string, maxLength: number = 100) => {
        if (text.length <= maxLength) return text;
        return text.substring(0, maxLength).trim() + '...';
    };

    // Definir cor do badge baseado na fonte
    const getBadgeColor = (source: string) => {
        const colors: { [key: string]: string } = {
            'Dev.to': 'purple',
            'Hacker News': 'orange',
            'React Blog': 'blue',
            'Microsoft': 'cyan',
            'Node.js Foundation': 'green',
            'Dev Community': 'pink',
            'GitHub': 'gray',
            'Vercel': 'teal'
        };
        return colors[source] || 'gray';
    };

    const handleClick = () => {
        if (url !== '#') {
            window.open(url, '_blank', 'noopener,noreferrer');
        }
    };

    return (
        <Link 
            onClick={handleClick}
            cursor={url !== '#' ? 'pointer' : 'default'}
            _hover={url !== '#' ? { opacity: 0.8 } : {}}
            display="block"
        >
            <Text
                fontWeight='semibold'
                fontSize='sm'
                lineHeight='1.3'
                mb='1'
            >
                {title}
            </Text>
            <Text
                fontSize='xs'
                color='gray.400'
                lineHeight='1.4'
                mb='2'
            >
                {truncateDescription(description)}
            </Text>
            <HStack spacing='2' justify='space-between'>
                <Badge 
                    size='sm' 
                    colorScheme={getBadgeColor(source)}
                    variant='subtle'
                >
                    {source}
                </Badge>
                <Text fontSize='xs' color='gray.500'>
                    {formatDate(publishedAt)}
                </Text>
            </HStack>
        </Link>
    );
};