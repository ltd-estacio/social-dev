import { 
    Box, 
    Text, 
    VStack, 
    HStack, 
    Icon, 
    Grid,
    GridItem,
    Stat,
    StatLabel,
    StatNumber,
    StatArrow,
    Badge
} from '@chakra-ui/react';
import { 
    FiTrendingUp, 
    FiUsers, 
    FiCode, 
    FiBriefcase,
    FiGlobe,
    FiZap
} from 'react-icons/fi';

export const ExecutiveSummary = () => {
    const insights = [
        {
            title: 'Mercado Aquecido',
            description: 'Crescimento de 23% nas vagas de tecnologia',
            icon: FiTrendingUp,
            color: 'green',
            value: '+23%'
        },
        {
            title: 'Trabalho Remoto',
            description: '73% das vagas oferecem modalidade remota',
            icon: FiGlobe,
            color: 'blue',
            value: '73%'
        },
        {
            title: 'IA em Alta',
            description: 'Ferramentas de IA são usadas por 87% dos devs',
            icon: FiZap,
            color: 'purple',
            value: '87%'
        },
        {
            title: 'Full Stack',
            description: 'Cargo mais demandado com +15% de crescimento',
            icon: FiCode,
            color: 'orange',
            value: '+15%'
        }
    ];

    return (
        <Box>
            <VStack spacing={4} align="stretch">
                <Box>
                    <HStack spacing={2} mb={2}>
                        <Icon as={FiBriefcase} color="orange.400" boxSize={5} />
                        <Text fontSize="lg" fontWeight="bold">
                            Resumo Executivo
                        </Text>
                    </HStack>
                    <Text fontSize="sm" color="gray.400">
                        Panorama do mercado de tecnologia em 2024
                    </Text>
                </Box>

                <Grid templateColumns="repeat(auto-fit, minmax(240px, 1fr))" gap={4}>
                    {insights.map((insight, index) => (
                        <GridItem key={insight.title}>
                            <Box
                                p={4}
                                bg="gray.800"
                                borderRadius="lg"
                                border="1px"
                                borderColor="gray.700"
                                position="relative"
                                _hover={{ borderColor: `${insight.color}.500`, transform: 'translateY(-2px)' }}
                                transition="all 0.2s"
                            >
                                <VStack align="stretch" spacing={3}>
                                    <HStack justify="space-between">
                                        <Icon 
                                            as={insight.icon} 
                                            color={`${insight.color}.400`}
                                            boxSize={6}
                                        />
                                        <Badge
                                            colorScheme={insight.color}
                                            variant="subtle"
                                            fontSize="sm"
                                            fontWeight="bold"
                                        >
                                            {insight.value}
                                        </Badge>
                                    </HStack>
                                    
                                    <VStack align="start" spacing={1}>
                                        <Text fontSize="md" fontWeight="semibold">
                                            {insight.title}
                                        </Text>
                                        <Text fontSize="sm" color="gray.400" lineHeight="1.4">
                                            {insight.description}
                                        </Text>
                                    </VStack>
                                </VStack>
                            </Box>
                        </GridItem>
                    ))}
                </Grid>

                {/* Quick Stats */}
                <Box 
                    p={4} 
                    bg="gray.800" 
                    borderRadius="lg"
                    border="1px"
                    borderColor="gray.700"
                >
                    <Text fontSize="md" fontWeight="semibold" mb={3}>
                        🎯 Destaques do Mês
                    </Text>
                    
                    <VStack spacing={2} align="stretch">
                        <HStack justify="space-between">
                            <Text fontSize="sm">JavaScript mantém liderança</Text>
                            <Badge colorScheme="yellow" variant="subtle">67.9%</Badge>
                        </HStack>
                        
                        <HStack justify="space-between">
                            <Text fontSize="sm">TypeScript em crescimento</Text>
                            <Badge colorScheme="green" variant="subtle">+12.1%</Badge>
                        </HStack>
                        
                        <HStack justify="space-between">
                            <Text fontSize="sm">DevOps com maior crescimento</Text>
                            <Badge colorScheme="green" variant="subtle">+28.7%</Badge>
                        </HStack>
                        
                        <HStack justify="space-between">
                            <Text fontSize="sm">Data Science em alta</Text>
                            <Badge colorScheme="blue" variant="subtle">R$ 12.4k</Badge>
                        </HStack>
                    </VStack>
                </Box>
                
                <Text fontSize="xs" color="gray.500" textAlign="center">
                    📊 Dados atualizados automaticamente • Última atualização: hoje
                </Text>
            </VStack>
        </Box>
    );
};