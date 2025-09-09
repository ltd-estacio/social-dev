import { 
    Box, 
    Text, 
    VStack, 
    HStack, 
    Badge, 
    Stat, 
    StatLabel, 
    StatNumber, 
    StatHelpText,
    StatArrow,
    Grid,
    GridItem,
    Wrap,
    WrapItem,
    Tag
} from '@chakra-ui/react';
import { JobMarket } from '../../hooks/useTechAnalytics';

interface JobMarketStatsProps {
    jobMarket: JobMarket;
}

export const JobMarketStats = ({ jobMarket }: JobMarketStatsProps) => {
    return (
        <VStack spacing={6} align="stretch">
            {/* Estatísticas Gerais */}
            <Box>
                <Text fontSize="lg" fontWeight="bold" mb={4}>
                    💼 Mercado de Trabalho
                </Text>
                
                <Grid templateColumns="repeat(auto-fit, minmax(200px, 1fr))" gap={4}>
                    <GridItem>
                        <Stat>
                            <StatLabel>Total de Vagas</StatLabel>
                            <StatNumber>{jobMarket.totalJobs.toLocaleString('pt-BR')}</StatNumber>
                            <StatHelpText>
                                <StatArrow type="increase" />
                                23% este mês
                            </StatHelpText>
                        </Stat>
                    </GridItem>
                    
                    <GridItem>
                        <Stat>
                            <StatLabel>Trabalho Remoto</StatLabel>
                            <StatNumber>{jobMarket.remotePercentage}%</StatNumber>
                            <StatHelpText>
                                <StatArrow type="increase" />
                                5% desde 2023
                            </StatHelpText>
                        </Stat>
                    </GridItem>
                </Grid>
            </Box>

            {/* Top Cargos */}
            <Box>
                <Text fontSize="md" fontWeight="semibold" mb={3}>
                    🚀 Cargos Mais Demandados
                </Text>
                
                <VStack spacing={3} align="stretch">
                    {jobMarket.topRoles.map((role, index) => (
                        <Box 
                            key={role.title}
                            p={3} 
                            bg="gray.800" 
                            borderRadius="md"
                            border="1px"
                            borderColor="gray.700"
                        >
                            <HStack justify="space-between" mb={2}>
                                <HStack>
                                    <Badge colorScheme="purple" variant="subtle">
                                        #{index + 1}
                                    </Badge>
                                    <Text fontSize="sm" fontWeight="medium">
                                        {role.title}
                                    </Text>
                                </HStack>
                                <Badge
                                    colorScheme="green"
                                    variant="subtle"
                                >
                                    +{role.growth}%
                                </Badge>
                            </HStack>
                            
                            <HStack justify="space-between">
                                <Text fontSize="xs" color="gray.400">
                                    {role.count.toLocaleString('pt-BR')} vagas
                                </Text>
                                <Text fontSize="xs" color="green.400" fontWeight="medium">
                                    {role.avgSalary}/mês
                                </Text>
                            </HStack>
                        </Box>
                    ))}
                </VStack>
            </Box>

            {/* Skills Mais Requisitadas */}
            <Box>
                <Text fontSize="md" fontWeight="semibold" mb={3}>
                    🛠️ Habilidades Mais Requisitadas
                </Text>
                
                <Wrap spacing={2}>
                    {jobMarket.topSkills.map((skill, index) => (
                        <WrapItem key={skill}>
                            <Tag
                                size="sm"
                                colorScheme={index < 3 ? 'orange' : 'gray'}
                                variant={index < 3 ? 'solid' : 'subtle'}
                            >
                                {skill}
                            </Tag>
                        </WrapItem>
                    ))}
                </Wrap>
                
                <Text fontSize="xs" color="gray.500" mt={3}>
                    * Baseado em análise de +100k vagas de emprego
                </Text>
            </Box>
        </VStack>
    );
};