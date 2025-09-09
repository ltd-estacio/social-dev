import {
  Box,
  VStack,
  HStack,
  Text,
  SimpleGrid,
  Stat,
  StatLabel,
  StatNumber,
  StatHelpText,
  Icon,
  Container,
  useColorModeValue,
  Badge,
  Progress,
} from '@chakra-ui/react';
import {
  FaUsers,
  FaComments,
  FaHeart,
  FaCode,
  FaRocket,
  FaBolt,
  FaShieldAlt,
  FaMobile,
} from 'react-icons/fa';

interface PlatformStat {
  label: string;
  value: string;
  helpText: string;
  icon: any;
  color: string;
  progress?: number;
}

interface PlatformFeature {
  name: string;
  description: string;
  icon: any;
  status: 'active' | 'beta' | 'coming-soon';
  statusLabel: string;
  statusColor: string;
}

const platformStats: PlatformStat[] = [
  {
    label: 'Desenvolvedores Ativos',
    value: '2.5K+',
    helpText: 'Usuários ativos nos últimos 30 dias',
    icon: FaUsers,
    color: 'blue.500',
    progress: 85,
  },
  {
    label: 'Posts Publicados',
    value: '12.8K+',
    helpText: 'Total de posts na plataforma',
    icon: FaComments,
    color: 'green.500',
    progress: 92,
  },
  {
    label: 'Curtidas Totais',
    value: '45.2K+',
    helpText: 'Engajamento da comunidade',
    icon: FaHeart,
    color: 'red.500',
    progress: 78,
  },
  {
    label: 'Contribuições Open Source',
    value: '320+',
    helpText: 'PRs e issues criadas',
    icon: FaCode,
    color: 'purple.500',
    progress: 65,
  },
];

const platformFeatures: PlatformFeature[] = [
  {
    name: 'Posts em Tempo Real',
    description: 'Sistema de posts com atualizações instantâneas',
    icon: FaBolt,
    status: 'active',
    statusLabel: 'Ativo',
    statusColor: 'green',
  },
  {
    name: 'Chat Privado',
    description: 'Mensagens em tempo real entre usuários',
    icon: FaComments,
    status: 'active',
    statusLabel: 'Ativo',
    statusColor: 'green',
  },
  {
    name: 'Segurança RLS',
    description: 'Row Level Security para proteção de dados',
    icon: FaShieldAlt,
    status: 'active',
    statusLabel: 'Ativo',
    statusColor: 'green',
  },
  {
    name: 'Design Responsivo',
    description: 'Interface otimizada para todos os dispositivos',
    icon: FaMobile,
    status: 'active',
    statusLabel: 'Ativo',
    statusColor: 'green',
  },
  {
    name: 'Analytics Avançado',
    description: 'Dashboard com métricas e insights',
    icon: FaRocket,
    status: 'beta',
    statusLabel: 'Beta',
    statusColor: 'yellow',
  },
  {
    name: 'API Pública',
    description: 'APIs para integração com outras ferramentas',
    icon: FaCode,
    status: 'coming-soon',
    statusLabel: 'Em Breve',
    statusColor: 'orange',
  },
];

export function PlatformOverview() {
  const cardBg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  return (
    <Container maxW="container.xl" py={8}>
      <VStack spacing={8} align="stretch">
        {/* Estatísticas da Plataforma */}
        <Box>
          <Text fontSize="2xl" fontWeight="bold" mb={6} textAlign="center">
            Estatísticas da Plataforma
          </Text>
          <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} spacing={6}>
            {platformStats.map((stat) => (
              <Box
                key={stat.label}
                bg={cardBg}
                p={6}
                rounded="xl"
                border="2px"
                borderColor={borderColor}
                _hover={{
                  transform: 'translateY(-4px)',
                  shadow: 'lg',
                  borderColor: stat.color,
                }}
                transition="all 0.3s ease"
              >
                <Stat>
                  <HStack justify="space-between" mb={3}>
                    <StatLabel fontSize="sm" color="gray.500">
                      {stat.label}
                    </StatLabel>
                    <Icon as={stat.icon} w={5} h={5} color={stat.color} />
                  </HStack>
                  <StatNumber fontSize="2xl" color={stat.color}>
                    {stat.value}
                  </StatNumber>
                  <StatHelpText fontSize="xs" mb={3}>
                    {stat.helpText}
                  </StatHelpText>
                  {stat.progress && (
                    <Progress
                      value={stat.progress}
                      size="sm"
                      colorScheme={stat.color.split('.')[0]}
                      rounded="full"
                    />
                  )}
                </Stat>
              </Box>
            ))}
          </SimpleGrid>
        </Box>

        {/* Recursos da Plataforma */}
        <Box>
          <Text fontSize="2xl" fontWeight="bold" mb={6} textAlign="center">
            Recursos da Plataforma
          </Text>
          <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
            {platformFeatures.map((feature) => (
              <Box
                key={feature.name}
                bg={cardBg}
                p={6}
                rounded="xl"
                border="2px"
                borderColor={borderColor}
                _hover={{
                  transform: 'translateY(-2px)',
                  shadow: 'md',
                }}
                transition="all 0.3s ease"
              >
                <VStack align="start" spacing={4}>
                  <HStack justify="space-between" w="full">
                    <Icon as={feature.icon} w={6} h={6} color="blue.500" />
                    <Badge
                      colorScheme={feature.statusColor}
                      variant={feature.status === 'active' ? 'solid' : 'outline'}
                    >
                      {feature.statusLabel}
                    </Badge>
                  </HStack>
                  
                  <VStack align="start" spacing={2} w="full">
                    <Text fontWeight="bold" fontSize="lg">
                      {feature.name}
                    </Text>
                    <Text color="gray.500" fontSize="sm">
                      {feature.description}
                    </Text>
                  </VStack>
                </VStack>
              </Box>
            ))}
          </SimpleGrid>
        </Box>

        {/* Informações Técnicas */}
        <Box
          bg={useColorModeValue('gray.50', 'gray.700')}
          p={8}
          rounded="xl"
          textAlign="center"
        >
          <Text fontSize="xl" fontWeight="bold" mb={4}>
            Stack Tecnológico
          </Text>
          <SimpleGrid columns={{ base: 2, md: 4 }} spacing={4}>
            <VStack>
              <Text fontWeight="semibold" color="blue.500">Frontend</Text>
              <Text fontSize="sm" color="gray.600" _dark={{ color: 'gray.400' }}>
                React 18 + TypeScript
              </Text>
            </VStack>
            <VStack>
              <Text fontWeight="semibold" color="green.500">Backend</Text>
              <Text fontSize="sm" color="gray.600" _dark={{ color: 'gray.400' }}>
                Supabase + PostgreSQL
              </Text>
            </VStack>
            <VStack>
              <Text fontWeight="semibold" color="purple.500">UI/UX</Text>
              <Text fontSize="sm" color="gray.600" _dark={{ color: 'gray.400' }}>
                Chakra UI + Framer Motion
              </Text>
            </VStack>
            <VStack>
              <Text fontWeight="semibold" color="orange.500">Deploy</Text>
              <Text fontSize="sm" color="gray.600" _dark={{ color: 'gray.400' }}>
                Vercel + Edge Functions
              </Text>
            </VStack>
          </SimpleGrid>
        </Box>
      </VStack>
    </Container>
  );
}
