import { Box, Text, Progress, HStack, VStack, Badge, Tooltip } from '@chakra-ui/react';
import { TechLanguage } from '../../hooks/useTechAnalytics';

interface LanguageChartProps {
    languages: TechLanguage[];
}

export const LanguageChart = ({ languages }: LanguageChartProps) => {
    return (
        <Box>
            <Text fontSize="lg" fontWeight="bold" mb={4}>
                🔥 Linguagens Mais Populares
            </Text>
            
            <VStack spacing={4} align="stretch">
                {languages.map((lang, index) => (
                    <Box key={lang.name}>
                        <HStack justify="space-between" mb={2}>
                            <HStack>
                                <Text fontSize="sm" fontWeight="medium">
                                    {lang.name}
                                </Text>
                                <Badge
                                    colorScheme={lang.growth > 0 ? 'green' : 'red'}
                                    variant="subtle"
                                    fontSize="xs"
                                >
                                    {lang.growth > 0 ? '+' : ''}{lang.growth}%
                                </Badge>
                            </HStack>
                            <Text fontSize="sm" color="gray.500">
                                {lang.percentage}%
                            </Text>
                        </HStack>
                        
                        <Tooltip label={lang.description} hasArrow>
                            <Box>
                                <Progress
                                    value={lang.percentage}
                                    size="md"
                                    colorScheme={getProgressColor(lang.color)}
                                    bg="gray.700"
                                    borderRadius="md"
                                />
                            </Box>
                        </Tooltip>
                        
                        <Text fontSize="xs" color="gray.400" mt={1}>
                            {lang.description}
                        </Text>
                    </Box>
                ))}
            </VStack>
            
            <Text fontSize="xs" color="gray.500" mt={4}>
                * Dados baseados em Stack Overflow Survey 2024 e GitHub
            </Text>
        </Box>
    );
};

// Mapear cores hex para esquemas de cores do Chakra UI
function getProgressColor(hexColor: string): string {
    const colorMap: { [key: string]: string } = {
        '#F7DF1E': 'yellow',
        '#3776AB': 'blue',
        '#3178C6': 'blue',
        '#ED8B00': 'orange',
        '#61DAFB': 'cyan',
        '#339933': 'green'
    };
    
    return colorMap[hexColor] || 'gray';
}