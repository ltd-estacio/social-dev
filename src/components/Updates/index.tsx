import { useState } from 'react'
import { Text, Divider, Stack, Button, Spinner, Center, Alert, AlertIcon } from '@chakra-ui/react'
import { Container } from "../Container"
import { NewsItem } from './NewsItem'
import { useNews } from '../../hooks/useNews'

export const Updates = () => {
    const { news, loading, error } = useNews();
    const [showMore, setShowMore] = useState(false);

    if (loading) {
        return (
            <Container>
                <Text fontWeight='bold' fontSize='xl' mb='8'>
                    Novidades
                </Text>
                <Center py='8'>
                    <Spinner color='orange.500' size='md' />
                </Center>
            </Container>
        );
    }

    if (error) {
        return (
            <Container>
                <Text fontWeight='bold' fontSize='xl' mb='8'>
                    Novidades
                </Text>
                <Alert status='warning' borderRadius='md' mb='4'>
                    <AlertIcon />
                    {error}
                </Alert>
            </Container>
        );
    }

    const displayNews = showMore ? news : news.slice(0, 4);

    return (
        <Container>
            <Text
                fontWeight='bold'
                fontSize='xl'
                mb='8'
            >
                Novidades
            </Text>

            <Stack spacing='4'>
                {displayNews.map((newsItem, index) => (
                    <div key={newsItem.id}>
                        <NewsItem
                            title={newsItem.title}
                            description={newsItem.description}
                            url={newsItem.url}
                            source={newsItem.source}
                            publishedAt={newsItem.publishedAt}
                        />
                        {index < displayNews.length - 1 && (
                            <Divider borderColor='gray.700' mt='3' />
                        )}
                    </div>
                ))}
            </Stack>
            
            {news.length === 0 ? (
                <Text fontSize='sm' color='gray.500' textAlign='center' py='4'>
                    Nenhuma notícia disponível no momento
                </Text>
            ) : (
                news.length > 4 && (
                    <Button
                        size='xs'
                        variant="link"
                        colorScheme='orange'
                        mt='5'
                        onClick={() => setShowMore(!showMore)}
                    >
                        {showMore ? 'Ver menos' : 'Ver mais'}
                    </Button>
                )
            )}
        </Container>
    )
}