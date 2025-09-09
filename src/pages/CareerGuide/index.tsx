import { Helmet } from 'react-helmet';
import { 
  Grid, 
  GridItem, 
  VStack, 
  Box, 
  Text, 
  Divider, 
  useColorModeValue,
  Container,
  HStack,
  Icon,
  Badge,
  SimpleGrid,
  Progress,
  Flex
} from "@chakra-ui/react";
import { Header } from "../../components/Header";
import { SideBar } from "../../components/Sidebar";
import { 
  FaRocket, 
  FaCode, 
  FaServer, 
  FaMobile, 
  FaChartLine, 
  FaShieldAlt, 
  FaRobot, 
  FaGamepad,
  FaPalette,
  FaDatabase,
  FaCloud,
  FaBug
} from 'react-icons/fa';

interface CareerPath {
  id: string;
  title: string;
  icon: any;
  color: string;
  description: string;
  skills: string[];
  salary: string;
  demand: number;
  difficulty: number;
  timeToLearn: string;
  popular: boolean;
}

const careerPaths: CareerPath[] = [
  {
    id: 'frontend',
    title: 'Desenvolvedor Front-end',
    icon: FaCode,
    color: '#3182CE',
    description: 'Criação de interfaces de usuário interativas e responsivas para web e mobile.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Vue.js', 'Angular', 'TypeScript'],
    salary: 'R$ 4.000 - R$ 15.000',
    demand: 95,
    difficulty: 6,
    timeToLearn: '6-12 meses',
    popular: true
  },
  {
    id: 'backend',
    title: 'Desenvolvedor Back-end',
    icon: FaServer,
    color: '#38A169',
    description: 'Desenvolvimento de APIs, serviços e lógica de negócio no lado servidor.',
    skills: ['Node.js', 'Python', 'Java', 'PHP', 'C#', 'Docker', 'AWS'],
    salary: 'R$ 5.000 - R$ 18.000',
    demand: 90,
    difficulty: 7,
    timeToLearn: '8-15 meses',
    popular: true
  },
  {
    id: 'fullstack',
    title: 'Desenvolvedor Full Stack',
    icon: FaRocket,
    color: '#805AD5',
    description: 'Domínio completo do desenvolvimento web, tanto front-end quanto back-end.',
    skills: ['JavaScript', 'React', 'Node.js', 'MongoDB', 'PostgreSQL', 'Git', 'Docker'],
    salary: 'R$ 6.000 - R$ 20.000',
    demand: 85,
    difficulty: 8,
    timeToLearn: '12-24 meses',
    popular: true
  },
  {
    id: 'mobile',
    title: 'Desenvolvedor Mobile',
    icon: FaMobile,
    color: '#DD6B20',
    description: 'Criação de aplicativos nativos e híbridos para iOS e Android.',
    skills: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Xamarin', 'Firebase'],
    salary: 'R$ 5.500 - R$ 16.000',
    demand: 80,
    difficulty: 7,
    timeToLearn: '10-18 meses',
    popular: false
  },
  {
    id: 'devops',
    title: 'DevOps Engineer',
    icon: FaCloud,
    color: '#319795',
    description: 'Automação de processos, CI/CD e gerenciamento de infraestrutura.',
    skills: ['Docker', 'Kubernetes', 'AWS', 'Jenkins', 'Terraform', 'Linux', 'Python'],
    salary: 'R$ 8.000 - R$ 25.000',
    demand: 75,
    difficulty: 9,
    timeToLearn: '18-36 meses',
    popular: false
  },
  {
    id: 'data',
    title: 'Cientista de Dados',
    icon: FaChartLine,
    color: '#E53E3E',
    description: 'Análise de dados, machine learning e desenvolvimento de modelos preditivos.',
    skills: ['Python', 'R', 'SQL', 'Pandas', 'TensorFlow', 'Power BI', 'Tableau'],
    salary: 'R$ 7.000 - R$ 22.000',
    demand: 85,
    difficulty: 8,
    timeToLearn: '15-30 meses',
    popular: false
  },
  {
    id: 'security',
    title: 'Especialista em Segurança',
    icon: FaShieldAlt,
    color: '#D53F8C',
    description: 'Proteção de sistemas, ethical hacking e implementação de segurança.',
    skills: ['Kali Linux', 'Penetration Testing', 'CISSP', 'Python', 'Networking', 'Cryptography'],
    salary: 'R$ 9.000 - R$ 30.000',
    demand: 70,
    difficulty: 9,
    timeToLearn: '24-48 meses',
    popular: false
  },
  {
    id: 'ai',
    title: 'Engenheiro de IA/ML',
    icon: FaRobot,
    color: '#805AD5',
    description: 'Desenvolvimento de sistemas de inteligência artificial e machine learning.',
    skills: ['Python', 'TensorFlow', 'PyTorch', 'OpenAI', 'Deep Learning', 'Neural Networks'],
    salary: 'R$ 10.000 - R$ 35.000',
    demand: 95,
    difficulty: 10,
    timeToLearn: '24-60 meses',
    popular: true
  },
  {
    id: 'game',
    title: 'Desenvolvedor de Jogos',
    icon: FaGamepad,
    color: '#38A169',
    description: 'Criação de jogos para diferentes plataformas usando engines especializadas.',
    skills: ['Unity', 'Unreal Engine', 'C#', 'C++', 'Blender', '3D Modeling', 'Game Design'],
    salary: 'R$ 4.000 - R$ 14.000',
    demand: 40,
    difficulty: 8,
    timeToLearn: '18-36 meses',
    popular: false
  },
  {
    id: 'ux',
    title: 'UX/UI Designer',
    icon: FaPalette,
    color: '#ED8936',
    description: 'Design de experiência do usuário e interfaces visuais atrativas.',
    skills: ['Figma', 'Adobe XD', 'Sketch', 'Prototyping', 'User Research', 'Design Systems'],
    salary: 'R$ 4.500 - R$ 16.000',
    demand: 75,
    difficulty: 6,
    timeToLearn: '6-18 meses',
    popular: false
  },
  {
    id: 'dba',
    title: 'Administrador de Banco de Dados',
    icon: FaDatabase,
    color: '#4299E1',
    description: 'Gerenciamento, otimização e manutenção de sistemas de banco de dados.',
    skills: ['SQL', 'PostgreSQL', 'MySQL', 'MongoDB', 'Oracle', 'Performance Tuning'],
    salary: 'R$ 6.000 - R$ 20.000',
    demand: 60,
    difficulty: 7,
    timeToLearn: '12-24 meses',
    popular: false
  },
  {
    id: 'qa',
    title: 'Analista de Qualidade (QA)',
    icon: FaBug,
    color: '#38B2AC',
    description: 'Testes de software, automação de testes e garantia de qualidade.',
    skills: ['Selenium', 'Cypress', 'Jest', 'Postman', 'JIRA', 'Test Planning', 'Python'],
    salary: 'R$ 4.000 - R$ 12.000',
    demand: 65,
    difficulty: 5,
    timeToLearn: '6-12 meses',
    popular: false
  }
];

function CareerCard({ career }: { career: CareerPath }) {
  const cardBg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  return (
    <Box
      bg={cardBg}
      p={6}
      rounded="xl"
      border="2px"
      borderColor={borderColor}
      position="relative"
      overflow="hidden"
      transition="all 0.3s ease"
      _hover={{
        transform: 'translateY(-4px)',
        shadow: 'xl',
        borderColor: career.color,
      }}
      cursor="pointer"
    >
      {career.popular && (
        <Badge
          position="absolute"
          top={3}
          right={3}
          colorScheme="yellow"
          variant="solid"
          fontSize="xs"
          rounded="full"
        >
          Popular
        </Badge>
      )}
      
      <VStack spacing={4} align="stretch">
        <HStack spacing={4}>
          <Box
            p={3}
            rounded="full"
            bg={`${career.color}15`}
            border="2px"
            borderColor={`${career.color}30`}
          >
            <Icon as={career.icon} w={6} h={6} color={career.color} />
          </Box>
          <VStack align="start" spacing={1} flex={1}>
            <Text fontWeight="bold" fontSize="lg" lineHeight="1.2">
              {career.title}
            </Text>
            <Text fontSize="sm" color="gray.500">
              {career.timeToLearn}
            </Text>
          </VStack>
        </HStack>

        <Text color="gray.600" _dark={{ color: 'gray.400' }} fontSize="sm" lineHeight="1.5">
          {career.description}
        </Text>

        <VStack spacing={3} align="stretch">
          <HStack justify="space-between">
            <Text fontSize="sm" fontWeight="medium">Demanda no Mercado</Text>
            <Text fontSize="sm" color={career.color} fontWeight="bold">{career.demand}%</Text>
          </HStack>
          <Progress value={career.demand} colorScheme={career.color.replace('#', '')} size="sm" rounded="full" />
        </VStack>

        <VStack spacing={3} align="stretch">
          <HStack justify="space-between">
            <Text fontSize="sm" fontWeight="medium">Dificuldade</Text>
            <HStack>
              {Array.from({ length: 10 }, (_, i) => (
                <Box
                  key={i}
                  w={2}
                  h={2}
                  rounded="full"
                  bg={i < career.difficulty ? career.color : 'gray.200'}
                  _dark={{ bg: i < career.difficulty ? career.color : 'gray.600' }}
                />
              ))}
            </HStack>
          </HStack>
        </VStack>

        <Divider />

        <VStack align="stretch" spacing={2}>
          <Text fontSize="sm" fontWeight="bold" color={career.color}>
            Principais Tecnologias:
          </Text>
          <Flex wrap="wrap" gap={2}>
            {career.skills.slice(0, 4).map((skill, index) => (
              <Badge
                key={index}
                variant="subtle"
                colorScheme="gray"
                fontSize="xs"
                px={2}
                py={1}
                rounded="full"
              >
                {skill}
              </Badge>
            ))}
            {career.skills.length > 4 && (
              <Badge
                variant="subtle"
                colorScheme="blue"
                fontSize="xs"
                px={2}
                py={1}
                rounded="full"
              >
                +{career.skills.length - 4} mais
              </Badge>
            )}
          </Flex>
        </VStack>

        <Box
          bg={useColorModeValue(`${career.color}10`, `${career.color}20`)}
          p={3}
          rounded="lg"
          textAlign="center"
        >
          <Text fontSize="sm" color="gray.600" _dark={{ color: 'gray.400' }}>
            Faixa Salarial
          </Text>
          <Text fontWeight="bold" color={career.color} fontSize="lg">
            {career.salary}
          </Text>
        </Box>
      </VStack>
    </Box>
  );
}

export function CareerGuide() {
  const headerBg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  const popularCareers = careerPaths.filter(career => career.popular);
  const otherCareers = careerPaths.filter(career => !career.popular);

  return (
    <>
      <Helmet>
        <title>Guia de Carreira | Social Dev</title>
        <meta name="description" content="Descubra os diferentes caminhos profissionais na área de TI. Salários, demanda, tecnologias e muito mais." />
      </Helmet>
      <Header />
      <Grid
        templateColumns="repeat(12, 1fr)"
        maxW='1480px'
        mx='auto'
        px='6'
        gap='4'
      >
        <GridItem 
          colStart={1} 
          colEnd={3}
        >
          <SideBar />
        </GridItem>
        <GridItem 
          colStart={3} 
          colEnd={13}
        >
          <Container maxW="full" py={6}>
            <VStack spacing={8} align="stretch">
              {/* Header da Página */}
              <Box
                bg={headerBg}
                p={8}
                rounded="xl"
                border="2px"
                borderColor={borderColor}
                textAlign="center"
                position="relative"
                overflow="hidden"
              >
                <Box
                  position="absolute"
                  top={0}
                  left={0}
                  right={0}
                  bottom={0}
                  bgGradient="linear(135deg, purple.500, blue.600, teal.500)"
                  opacity={0.1}
                  zIndex={0}
                />
                <VStack spacing={4} position="relative" zIndex={1}>
                  <HStack justify="center">
                    <Icon as={FaRocket} w={10} h={10} color="purple.500" />
                    <Text fontSize="4xl" fontWeight="bold" bgGradient="linear(to-r, purple.500, blue.500, teal.500)" bgClip="text">
                      Guia de Carreira em TI
                    </Text>
                  </HStack>
                  <Text fontSize="xl" color="gray.600" _dark={{ color: 'gray.400' }} maxW="3xl">
                    Explore os diferentes caminhos profissionais na área de tecnologia. 
                    Descubra salários, demanda do mercado, tecnologias necessárias e tempo de aprendizado.
                  </Text>
                  <HStack spacing={4}>
                    <Badge colorScheme="purple" variant="solid" px={3} py={1} rounded="full">
                      <HStack spacing={1}>
                        <Icon as={FaChartLine} w={3} h={3} />
                        <Text fontSize="sm">12+ Carreiras</Text>
                      </HStack>
                    </Badge>
                    <Badge colorScheme="blue" variant="solid" px={3} py={1} rounded="full">
                      <Text fontSize="sm">Dados Atualizados 2024</Text>
                    </Badge>
                    <Badge colorScheme="teal" variant="solid" px={3} py={1} rounded="full">
                      <Text fontSize="sm">Mercado Brasileiro</Text>
                    </Badge>
                  </HStack>
                </VStack>
              </Box>

              {/* Carreiras em Alta */}
              <VStack spacing={6} align="stretch">
                <Box textAlign="center">
                  <Text fontSize="2xl" fontWeight="bold" mb={2}>
                    🔥 Carreiras em Alta
                  </Text>
                  <Text color="gray.500" fontSize="lg">
                    As profissões mais procuradas e bem remuneradas do momento
                  </Text>
                </Box>

                <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
                  {popularCareers.map((career) => (
                    <CareerCard key={career.id} career={career} />
                  ))}
                </SimpleGrid>
              </VStack>

              <Divider />

              {/* Todas as Carreiras */}
              <VStack spacing={6} align="stretch">
                <Box textAlign="center">
                  <Text fontSize="2xl" fontWeight="bold" mb={2}>
                    💼 Todas as Carreiras
                  </Text>
                  <Text color="gray.500" fontSize="lg">
                    Explore todas as possibilidades profissionais em TI
                  </Text>
                </Box>

                <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
                  {otherCareers.map((career) => (
                    <CareerCard key={career.id} career={career} />
                  ))}
                </SimpleGrid>
              </VStack>

              <Divider />

              {/* Dicas Importantes */}
              <Box
                bg={useColorModeValue('blue.50', 'blue.900')}
                p={8}
                rounded="xl"
                border="2px"
                borderColor={useColorModeValue('blue.200', 'blue.700')}
              >
                <VStack spacing={4} textAlign="center">
                  <Icon as={FaRocket} w={8} h={8} color="blue.500" />
                  <Text fontSize="2xl" fontWeight="bold">
                    💡 Dicas para Escolher sua Carreira
                  </Text>
                  <SimpleGrid columns={{ base: 1, md: 2 }} spacing={6} w="full" mt={6}>
                    <VStack align="start" spacing={3}>
                      <Text fontWeight="bold" fontSize="lg" color="blue.500">
                        🎯 Considere seus Interesses
                      </Text>
                      <Text color="gray.600" _dark={{ color: 'gray.400' }}>
                        Escolha uma área que desperte sua curiosidade e paixão. 
                        O sucesso vem naturalmente quando você gosta do que faz.
                      </Text>
                    </VStack>
                    <VStack align="start" spacing={3}>
                      <Text fontWeight="bold" fontSize="lg" color="blue.500">
                        📚 Comece Gradualmente
                      </Text>
                      <Text color="gray.600" _dark={{ color: 'gray.400' }}>
                        Não tente aprender tudo de uma vez. Foque nos fundamentos 
                        e vá evoluindo progressivamente.
                      </Text>
                    </VStack>
                    <VStack align="start" spacing={3}>
                      <Text fontWeight="bold" fontSize="lg" color="blue.500">
                        🌐 Pratique Projetos Reais
                      </Text>
                      <Text color="gray.600" _dark={{ color: 'gray.400' }}>
                        A melhor forma de aprender é praticando. Crie projetos 
                        pessoais e contribua com projetos open source.
                      </Text>
                    </VStack>
                    <VStack align="start" spacing={3}>
                      <Text fontWeight="bold" fontSize="lg" color="blue.500">
                        🤝 Faça Networking
                      </Text>
                      <Text color="gray.600" _dark={{ color: 'gray.400' }}>
                        Conecte-se com outros profissionais, participe de eventos 
                        e mantenha-se ativo em comunidades como o SocialDev.
                      </Text>
                    </VStack>
                  </SimpleGrid>
                </VStack>
              </Box>

              {/* Footer da Página */}
              <Box
                bg={useColorModeValue('gray.50', 'gray.700')}
                p={6}
                rounded="lg"
                textAlign="center"
              >
                <Text color="gray.600" _dark={{ color: 'gray.400' }}>
                  <Text as="span" fontWeight="bold">SocialDev</Text> • Construindo o futuro da tecnologia juntos 🚀
                </Text>
                <Text fontSize="sm" color="gray.500" mt={2}>
                  Dados baseados em pesquisas de mercado brasileiro • Última atualização: 2024
                </Text>
              </Box>
            </VStack>
          </Container>
        </GridItem>
      </Grid>
    </>
  );
}