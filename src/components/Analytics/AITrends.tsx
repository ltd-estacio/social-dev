import { 
    Box, 
    Text, 
    VStack, 
    HStack, 
    Progress, 
    Badge, 
    Grid,
    GridItem,
    Icon
} from '@chakra-ui/react';
import { FiCpu, FiTool, FiDatabase, FiCode } from 'react-icons/fi';
import { AITrend } from '../../hooks/useTechAnalytics';

interface AITrendsProps {
    trends: AITrend[];
}

export const AITrends = ({ trends }: AITrendsProps) => {
    const getCategoryIcon = (category: AITrend['category']) => {
        const icons = {
            'Framework': FiCode,
            'Tool': FiTool,
            'Platform': FiDatabase,
            'Language': FiCpu
        };
        return icons[category];
    };

    const getCategoryColor = (category: AITrend['category']) => {
        const colors = {
            'Framework': 'blue',
            'Tool': 'green',
            'Platform': 'purple',
            'Language': 'orange'
        };
        return colors[category];
    };

    return (
        <Box>
            <Text fontSize="lg" fontWeight="bold" mb={4}>
                🤖 Tendências em IA & Machine Learning
            </Text>
            
            <VStack spacing={4} align="stretch">
                {trends.map((trend, index) => (
                    <Box 
                        key={trend.name}
                        p={4} 
                        bg="gray.800" 
                        borderRadius="lg"
                        border="1px"
                        borderColor="gray.700"
                        position="relative"
                        overflow="hidden"
                    >
                        {/* Badge de ranking */}
                        {index < 3 && (
                            <Badge
                                position="absolute"
                                top={2}
                                right={2}
                                colorScheme={index === 0 ? 'yellow' : index === 1 ? 'gray' : 'orange'}
                                variant="solid"
                                fontSize="xs"
                            >
                                #{index + 1}
                            </Badge>
                        )}
                        
                        <VStack align="stretch" spacing={3}>
                            {/* Header */}
                            <HStack justify="space-between">
                                <HStack spacing={3}>
                                    <Icon 
                                        as={getCategoryIcon(trend.category)} 
                                        color={`${getCategoryColor(trend.category)}.400`}
                                        boxSize={5}
                                    />
                                    <VStack align="start" spacing={0}>
                                        <Text fontSize="md" fontWeight="semibold">
                                            {trend.name}
                                        </Text>
                                        <Badge 
                                            colorScheme={getCategoryColor(trend.category)}
                                            variant="subtle"
                                            size="sm"
                                        >
                                            {trend.category}
                                        </Badge>
                                    </VStack>
                                </HStack>
                                
                                <Text fontSize="lg" fontWeight="bold" color="green.400">
                                    {trend.popularity}%
                                </Text>
                            </HStack>
                            
                            {/* Progress Bar */}
                            <Progress
                                value={trend.popularity}
                                size="sm"
                                colorScheme={getCategoryColor(trend.category)}
                                bg="gray.700"
                                borderRadius="full"
                            />
                            
                            {/* Description */}
                            <Text fontSize="sm" color="gray.400">
                                {trend.description}
                            </Text>
                        </VStack>
                    </Box>
                ))}
            </VStack>
            
            {/* Stats Summary */}
            <Grid templateColumns="repeat(auto-fit, minmax(150px, 1fr))" gap={4} mt={6}>
                <GridItem>
                    <Box textAlign="center" p={3} bg="gray.800" borderRadius="md">
                        <Text fontSize="2xl" fontWeight="bold" color="blue.400">
                            87%
                        </Text>
                        <Text fontSize="xs" color="gray.400">
                            Devs usando IA
                        </Text>
                    </Box>
                </GridItem>
                
                <GridItem>
                    <Box textAlign="center" p={3} bg="gray.800" borderRadius="md">
                        <Text fontSize="2xl" fontWeight="bold" color="green.400">
                            +156%
                        </Text>
                        <Text fontSize="xs" color="gray.400">
                            Crescimento em 2024
                        </Text>
                    </Box>
                </GridItem>
                
                <GridItem>
                    <Box textAlign="center" p={3} bg="gray.800" borderRadius="md">
                        <Text fontSize="2xl" fontWeight="bold" color="purple.400">
                            42%
                        </Text>
                        <Text fontSize="xs" color="gray.400">
                            Economiza tempo
                        </Text>
                    </Box>
                </GridItem>
            </Grid>
            
            <Text fontSize="xs" color="gray.500" mt={4}>
                * Dados baseados em pesquisas com desenvolvedores e análise de repositórios GitHub
            </Text>
        </Box>
    );
};