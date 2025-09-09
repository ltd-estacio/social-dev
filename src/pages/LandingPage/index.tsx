import { 
  Box, 
  Button, 
  Container, 
  Flex, 
  Text, 
  VStack, 
  HStack,
  Heading,
  Icon,
  SimpleGrid,
  Divider,
  Link,
  Badge,
  useColorModeValue,
  Avatar,
  Card,
  CardBody,
  Stat,
  StatLabel,
  StatNumber,
  Center
} from '@chakra-ui/react';
import { Helmet } from 'react-helmet';
import { useHistory } from 'react-router-dom';
import { 
  FaCode, 
  FaUsers, 
  FaRocket, 
  FaGithub, 
  FaLinkedin,
  FaTwitter,
  FaInstagram,
  FaHeart,
  FaStar,
  FaShieldAlt,
  FaGlobe,
  FaLightbulb,
  FaHandshake,
  FaArrowRight,
  FaPlay,
  FaEnvelope,
  FaMapMarkerAlt
} from 'react-icons/fa';

export function LandingPage() {
  const history = useHistory();
  const bgColor = useColorModeValue('white', 'gray.900');
  const textColor = useColorModeValue('gray.600', 'gray.300');
  const cardBg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  const features = [
    {
      icon: FaUsers,
      title: 'Networking Inteligente',
      description: 'Conecte-se com desenvolvedores que compartilham seus interesses e tecnologias favoritas.',
      color: 'blue.500'
    },
    {
      icon: FaCode,
      title: 'Compartilhamento de Projetos',
      description: 'Mostre seus projetos, receba feedback e colabore com outros desenvolvedores.',
      color: 'purple.500'
    },
    {
      icon: FaRocket,
      title: 'Oportunidades de Carreira',
      description: 'Descubra vagas, freelances e oportunidades de crescimento profissional.',
      color: 'green.500'
    },
    {
      icon: FaLightbulb,
      title: 'Aprendizado Contínuo',
      description: 'Participe de discussões técnicas, tutoriais e workshops da comunidade.',
      color: 'orange.500'
    },
    {
      icon: FaShieldAlt,
      title: 'Ambiente Seguro',
      description: 'Plataforma segura com moderação ativa e políticas anti-spam.',
      color: 'red.500'
    },
    {
      icon: FaGlobe,
      title: 'Comunidade Global',
      description: 'Faça parte de uma comunidade internacional de desenvolvedores brasileiros.',
      color: 'teal.500'
    }
  ];

  const stats = [
    { label: 'Desenvolvedores Ativos', value: '15.2K+', icon: FaUsers },
    { label: 'Projetos Compartilhados', value: '3.8K+', icon: FaCode },
    { label: 'Conexões Realizadas', value: '25K+', icon: FaHandshake },
    { label: 'Vagas Publicadas', value: '1.2K+', icon: FaRocket }
  ];

  const testimonials = [
    {
      name: 'Ana Silva',
      role: 'Full Stack Developer',
      company: 'TechCorp',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b332e234?w=150',
      text: 'O SocialDev revolucionou minha carreira! Encontrei mentores incríveis e oportunidades que mudaram minha vida profissional.',
      rating: 5
    },
    {
      name: 'Carlos Oliveira',
      role: 'Frontend Developer',
      company: 'StartupXYZ',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
      text: 'A melhor plataforma para desenvolvedores no Brasil. A qualidade das discussões e projetos é impressionante.',
      rating: 5
    },
    {
      name: 'Maria Santos',
      role: 'DevOps Engineer',
      company: 'CloudTech',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150',
      text: 'Consegui meu atual emprego através de uma conexão no SocialDev. A comunidade é muito acolhedora e profissional.',
      rating: 5
    }
  ];

  const teamMembers = [
    {
      name: 'João Developer',
      role: 'Founder & CEO',
      bio: 'Desenvolvedor Full Stack com 10+ anos de experiência, apaixonado por conectar pessoas.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
      social: {
        github: 'https://github.com/joao',
        linkedin: 'https://linkedin.com/in/joao'
      }
    },
    {
      name: 'Maria Tech',
      role: 'CTO',
      bio: 'Especialista em arquitetura de sistemas e comunidades online.',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b332e234?w=200',
      social: {
        github: 'https://github.com/maria',
        linkedin: 'https://linkedin.com/in/maria'
      }
    },
    {
      name: 'Pedro Code',
      role: 'Head of Community',
      bio: 'Desenvolvedor apaixonado por construir comunidades inclusivas e acolhedoras.',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200',
      social: {
        github: 'https://github.com/pedro',
        linkedin: 'https://linkedin.com/in/pedro'
      }
    }
  ];

  return (
    <>
      <Helmet>
        <title>SocialDev - A Rede Social dos Desenvolvedores</title>
        <meta name="description" content="Conecte-se com desenvolvedores, compartilhe projetos e cresça sua carreira na maior rede social tech do Brasil." />
      </Helmet>

      <Box bg={bgColor} minH="100vh">
        {/* Navigation Header */}
        <Box 
          position="sticky" 
          top={0} 
          bg={useColorModeValue('rgba(255,255,255,0.9)', 'rgba(26,32,44,0.9)')}
          backdropFilter="blur(10px)"
          borderBottom="1px solid"
          borderColor={borderColor}
          zIndex={1000}
        >
          <Container maxW="container.xl" py={4}>
            <Flex justify="space-between" align="center">
              <HStack spacing={3}>
                <Icon as={FaCode} w={8} h={8} color="blue.500" />
                <Text fontSize="2xl" fontWeight="bold">
                  SocialDev
                </Text>
              </HStack>
              
              <HStack spacing={8} display={{ base: 'none', md: 'flex' }}>
                <Link href="#home" fontWeight="medium">Início</Link>
                <Link href="#features" fontWeight="medium">Recursos</Link>
                <Link href="#about" fontWeight="medium">Sobre</Link>
                <Link href="#contact" fontWeight="medium">Contato</Link>
              </HStack>

              <HStack spacing={3}>
                <Button
                  variant="outline"
                  colorScheme="blue"
                  onClick={() => history.push('/auth')}
                >
                  Entrar
                </Button>
                <Button
                  colorScheme="blue"
                  rightIcon={<Icon as={FaArrowRight} />}
                  onClick={() => history.push('/auth')}
                >
                  Cadastre-se
                </Button>
              </HStack>
            </Flex>
          </Container>
        </Box>

        {/* Hero Section */}
        <Box id="home" position="relative" overflow="hidden">
          {/* Background Pattern */}
          <Box
            position="absolute"
            top={0}
            left={0}
            right={0}
            bottom={0}
            opacity={0.05}
            backgroundSize="50px 50px"
            backgroundImage="radial-gradient(circle, currentColor 1px, transparent 1px)"
          />

          <Container maxW="container.xl" py={{ base: 16, md: 24 }}>
            <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={12} alignItems="center">
              <VStack align="start" spacing={8}>
                <VStack align="start" spacing={4}>
                  <Badge 
                    colorScheme="blue" 
                    px={4} 
                    py={2} 
                    rounded="full" 
                    fontSize="sm"
                    display="flex"
                    alignItems="center"
                    gap={2}
                  >
                    <Icon as={FaHeart} />
                    Feito por desenvolvedores, para desenvolvedores
                  </Badge>
                  
                  <Heading 
                    size="3xl" 
                    lineHeight="1.1"
                    bgGradient="linear(to-r, blue.500, purple.500, teal.500)"
                    bgClip="text"
                  >
                    A Rede Social que{' '}
                    <Text as="span" color="blue.500">
                      Conecta Desenvolvedores
                    </Text>
                  </Heading>

                  <Text fontSize="xl" color={textColor} maxW="lg" lineHeight="tall">
                    Junte-se à maior comunidade de desenvolvedores do Brasil. 
                    Compartilhe projetos, encontre colaboradores e acelere sua carreira tech.
                  </Text>
                </VStack>

                <HStack spacing={4} wrap="wrap">
                  <Button
                    size="lg"
                    colorScheme="blue"
                    rightIcon={<Icon as={FaRocket} />}
                    onClick={() => history.push('/auth')}
                    _hover={{ transform: 'translateY(-2px)', shadow: 'xl' }}
                    transition="all 0.3s"
                  >
                    Comece Agora - É Grátis!
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    leftIcon={<Icon as={FaPlay} />}
                    _hover={{ transform: 'translateY(-2px)' }}
                    transition="all 0.3s"
                  >
                    Ver Demo
                  </Button>
                </HStack>

                {/* Trust Indicators */}
                <HStack spacing={6} wrap="wrap" pt={4}>
                  <HStack spacing={2}>
                    <Icon as={FaShieldAlt} color="green.500" />
                    <Text fontSize="sm" color={textColor}>100% Seguro</Text>
                  </HStack>
                  <HStack spacing={2}>
                    <Icon as={FaHeart} color="red.500" />
                    <Text fontSize="sm" color={textColor}>Open Source</Text>
                  </HStack>
                  <HStack spacing={2}>
                    <Icon as={FaGlobe} color="blue.500" />
                    <Text fontSize="sm" color={textColor}>Comunidade Brasileira</Text>
                  </HStack>
                </HStack>
              </VStack>

              {/* Hero Image/Illustration */}
              <Center>
                <Box
                  w="full"
                  maxW="500px"
                  h="400px"
                  bg="gray.100"
                  rounded="2xl"
                  position="relative"
                  overflow="hidden"
                  border="2px solid"
                  borderColor={borderColor}
                  _dark={{ bg: 'gray.700' }}
                >
                  {/* Simulated Interface */}
                  <VStack spacing={4} p={8} align="stretch" h="full">
                    <HStack spacing={3}>
                      <Box w={3} h={3} rounded="full" bg="red.400" />
                      <Box w={3} h={3} rounded="full" bg="yellow.400" />
                      <Box w={3} h={3} rounded="full" bg="green.400" />
                    </HStack>
                    
                    <VStack spacing={4} align="stretch" flex={1}>
                      <Box h={8} bg="blue.100" rounded="md" _dark={{ bg: 'blue.800' }} />
                      <HStack spacing={3}>
                        <Box w={12} h={12} rounded="full" bg="purple.200" _dark={{ bg: 'purple.700' }} />
                        <VStack align="start" spacing={1} flex={1}>
                          <Box h={4} w="60%" bg="gray.300" rounded="sm" _dark={{ bg: 'gray.600' }} />
                          <Box h={3} w="40%" bg="gray.200" rounded="sm" _dark={{ bg: 'gray.500' }} />
                        </VStack>
                      </HStack>
                      <Box h={6} bg="gray.200" rounded="md" _dark={{ bg: 'gray.600' }} />
                      <Box h={6} bg="gray.200" rounded="md" _dark={{ bg: 'gray.600' }} />
                    </VStack>
                  </VStack>
                  
                  {/* Floating Elements */}
                  <Box
                    position="absolute"
                    top="20%"
                    right="-10px"
                    bg="blue.500"
                    color="white"
                    p={2}
                    rounded="lg"
                    fontSize="xs"
                    fontWeight="bold"
                    transform="rotate(15deg)"
                    shadow="lg"
                  >
                    15K+ Devs
                  </Box>
                  <Box
                    position="absolute"
                    bottom="30%"
                    left="-10px"
                    bg="purple.500"
                    color="white"
                    p={2}
                    rounded="lg"
                    fontSize="xs"
                    fontWeight="bold"
                    transform="rotate(-15deg)"
                    shadow="lg"
                  >
                    Open Source
                  </Box>
                </Box>
              </Center>
            </SimpleGrid>
          </Container>
        </Box>

        {/* Stats Section */}
        <Box bg={useColorModeValue('gray.50', 'gray.800')} py={16}>
          <Container maxW="container.xl">
            <SimpleGrid columns={{ base: 2, md: 4 }} spacing={8}>
              {stats.map((stat, index) => (
                <VStack key={index} spacing={3}>
                  <Icon as={stat.icon} w={8} h={8} color="blue.500" />
                  <Stat textAlign="center">
                    <StatNumber fontSize="3xl" fontWeight="bold" color="blue.500">
                      {stat.value}
                    </StatNumber>
                    <StatLabel fontSize="sm" color={textColor}>
                      {stat.label}
                    </StatLabel>
                  </Stat>
                </VStack>
              ))}
            </SimpleGrid>
          </Container>
        </Box>

        {/* Features Section */}
        <Box id="features" py={20}>
          <Container maxW="container.xl">
            <VStack spacing={16}>
              <VStack spacing={4} textAlign="center">
                <Heading size="2xl">
                  Por que escolher o{' '}
                  <Text as="span" color="blue.500">SocialDev</Text>?
                </Heading>
                <Text fontSize="xl" color={textColor} maxW="3xl">
                  Descubra os recursos que fazem do SocialDev a plataforma ideal 
                  para desenvolvedores que querem crescer e se conectar.
                </Text>
              </VStack>

              <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={8}>
                {features.map((feature, index) => (
                  <Card
                    key={index}
                    bg={cardBg}
                    border="1px solid"
                    borderColor={borderColor}
                    _hover={{
                      transform: 'translateY(-4px)',
                      shadow: 'xl',
                      borderColor: feature.color
                    }}
                    transition="all 0.3s"
                    cursor="pointer"
                  >
                    <CardBody p={8}>
                      <VStack spacing={4} align="start">
                        <Box
                          p={3}
                          rounded="lg"
                          bg={`${feature.color}15`}
                          border="2px solid"
                          borderColor={`${feature.color}30`}
                        >
                          <Icon as={feature.icon} w={6} h={6} color={feature.color} />
                        </Box>
                        <VStack spacing={2} align="start">
                          <Heading size="md">{feature.title}</Heading>
                          <Text color={textColor} lineHeight="tall">
                            {feature.description}
                          </Text>
                        </VStack>
                      </VStack>
                    </CardBody>
                  </Card>
                ))}
              </SimpleGrid>
            </VStack>
          </Container>
        </Box>

        {/* Testimonials Section */}
        <Box bg={useColorModeValue('gray.50', 'gray.800')} py={20}>
          <Container maxW="container.xl">
            <VStack spacing={12}>
              <VStack spacing={4} textAlign="center">
                <Heading size="2xl">O que dizem nossos{' '}
                  <Text as="span" color="blue.500">Desenvolvedores</Text>
                </Heading>
                <Text fontSize="xl" color={textColor} maxW="2xl">
                  Histórias reais de desenvolvedores que transformaram suas carreiras no SocialDev
                </Text>
              </VStack>

              <SimpleGrid columns={{ base: 1, lg: 3 }} spacing={8}>
                {testimonials.map((testimonial, index) => (
                  <Card
                    key={index}
                    bg={cardBg}
                    border="1px solid"
                    borderColor={borderColor}
                    _hover={{ transform: 'translateY(-2px)', shadow: 'lg' }}
                    transition="all 0.3s"
                  >
                    <CardBody p={8}>
                      <VStack spacing={6} align="start">
                        <HStack spacing={1}>
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Icon key={i} as={FaStar} color="yellow.400" />
                          ))}
                        </HStack>
                        
                        <Text fontStyle="italic" lineHeight="tall" color={textColor}>
                          "{testimonial.text}"
                        </Text>
                        
                        <HStack spacing={4}>
                          <Avatar src={testimonial.avatar} name={testimonial.name} />
                          <VStack align="start" spacing={0}>
                            <Text fontWeight="bold">{testimonial.name}</Text>
                            <Text fontSize="sm" color={textColor}>
                              {testimonial.role} • {testimonial.company}
                            </Text>
                          </VStack>
                        </HStack>
                      </VStack>
                    </CardBody>
                  </Card>
                ))}
              </SimpleGrid>
            </VStack>
          </Container>
        </Box>

        {/* About Section */}
        <Box id="about" py={20}>
          <Container maxW="container.xl">
            <VStack spacing={16}>
              <VStack spacing={4} textAlign="center">
                <Heading size="2xl">
                  Conheça nossa{' '}
                  <Text as="span" color="blue.500">Missão</Text>
                </Heading>
                <Text fontSize="xl" color={textColor} maxW="3xl">
                  O SocialDev nasceu da paixão por tecnologia e do desejo de criar 
                  uma comunidade onde desenvolvedores brasileiros possam crescer juntos.
                </Text>
              </VStack>

              {/* Mission Statement */}
              <Box
                bg={useColorModeValue('blue.50', 'blue.900')}
                p={12}
                rounded="2xl"
                border="1px solid"
                borderColor="blue.200"
                position="relative"
                overflow="hidden"
              >
                <Box
                  position="absolute"
                  top={0}
                  right={0}
                  w={32}
                  h={32}
                  bg="blue.100"
                  _dark={{ bg: 'blue.800' }}
                  rounded="full"
                  transform="translate(50%, -50%)"
                  opacity={0.5}
                />
                <VStack spacing={6} position="relative" zIndex={1}>
                  <Icon as={FaLightbulb} w={16} h={16} color="blue.500" />
                  <VStack spacing={4} textAlign="center">
                    <Heading size="lg" color="blue.600" _dark={{ color: 'blue.300' }}>
                      Nossa Missão
                    </Heading>
                    <Text fontSize="lg" color="blue.700" _dark={{ color: 'blue.200' }} maxW="2xl" lineHeight="tall">
                      Democratizar o acesso ao conhecimento tecnológico, conectando desenvolvedores 
                      de todos os níveis em uma comunidade colaborativa, inclusiva e inovadora.
                    </Text>
                  </VStack>
                </VStack>
              </Box>

              {/* Team Section */}
              <VStack spacing={8}>
                <Heading size="xl" textAlign="center">Nosso Time</Heading>
                <SimpleGrid columns={{ base: 1, md: 3 }} spacing={8}>
                  {teamMembers.map((member, index) => (
                    <VStack key={index} spacing={4} textAlign="center">
                      <Avatar src={member.avatar} name={member.name} size="xl" />
                      <VStack spacing={2}>
                        <Heading size="md">{member.name}</Heading>
                        <Text color="blue.500" fontWeight="medium">{member.role}</Text>
                        <Text color={textColor} fontSize="sm" maxW="250px">
                          {member.bio}
                        </Text>
                      </VStack>
                      <HStack spacing={3}>
                        <Link href={member.social.github} isExternal>
                          <Icon as={FaGithub} w={5} h={5} color="gray.600" _hover={{ color: 'blue.500' }} />
                        </Link>
                        <Link href={member.social.linkedin} isExternal>
                          <Icon as={FaLinkedin} w={5} h={5} color="gray.600" _hover={{ color: 'blue.500' }} />
                        </Link>
                      </HStack>
                    </VStack>
                  ))}
                </SimpleGrid>
              </VStack>
            </VStack>
          </Container>
        </Box>

        {/* CTA Section */}
        <Box 
          bg="blue.500"
          py={20}
          position="relative"
          overflow="hidden"
        >
          <Box
            position="absolute"
            top={0}
            left={0}
            right={0}
            bottom={0}
            opacity={0.1}
            backgroundSize="50px 50px"
            backgroundImage="radial-gradient(circle, white 1px, transparent 1px)"
          />
          <Container maxW="container.xl" position="relative" zIndex={1}>
            <VStack spacing={8} textAlign="center" color="white">
              <VStack spacing={4}>
                <Heading size="2xl">
                  Pronto para acelerar sua carreira?
                </Heading>
                <Text fontSize="xl" maxW="2xl" opacity={0.9}>
                  Junte-se a milhares de desenvolvedores que já estão construindo 
                  o futuro da tecnologia no SocialDev.
                </Text>
              </VStack>
              
              <HStack spacing={4} wrap="wrap">
                <Button
                  size="lg"
                  bg="white"
                  color="blue.500"
                  _hover={{ bg: 'gray.100' }}
                  rightIcon={<Icon as={FaRocket} />}
                  onClick={() => history.push('/auth')}
                >
                  Criar Conta Gratuita
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  color="white"
                  borderColor="white"
                  _hover={{ bg: 'whiteAlpha.200' }}
                >
                  Saiba Mais
                </Button>
              </HStack>

              <Text fontSize="sm" opacity={0.8}>
                ✓ Grátis para sempre  ✓ Sem spam  ✓ Cancele quando quiser
              </Text>
            </VStack>
          </Container>
        </Box>

        {/* Footer */}
        <Box id="contact" bg={useColorModeValue('gray.900', 'gray.900')} color="white" py={16}>
          <Container maxW="container.xl">
            <SimpleGrid columns={{ base: 1, md: 4 }} spacing={8}>
              {/* Brand */}
              <VStack align="start" spacing={4}>
                <HStack spacing={3}>
                  <Icon as={FaCode} w={8} h={8} color="blue.400" />
                  <Text fontSize="2xl" fontWeight="bold">SocialDev</Text>
                </HStack>
                <Text color="gray.400" maxW="250px">
                  A maior rede social para desenvolvedores do Brasil. 
                  Conectando talentos e construindo o futuro da tecnologia.
                </Text>
                <HStack spacing={4}>
                  <Link href="#" isExternal>
                    <Icon as={FaGithub} w={5} h={5} color="gray.400" _hover={{ color: 'white' }} />
                  </Link>
                  <Link href="#" isExternal>
                    <Icon as={FaLinkedin} w={5} h={5} color="gray.400" _hover={{ color: 'white' }} />
                  </Link>
                  <Link href="#" isExternal>
                    <Icon as={FaTwitter} w={5} h={5} color="gray.400" _hover={{ color: 'white' }} />
                  </Link>
                  <Link href="#" isExternal>
                    <Icon as={FaInstagram} w={5} h={5} color="gray.400" _hover={{ color: 'white' }} />
                  </Link>
                </HStack>
              </VStack>

              {/* Quick Links */}
              <VStack align="start" spacing={3}>
                <Heading size="md" mb={2}>Links Rápidos</Heading>
                <Link href="#home" color="gray.400" _hover={{ color: 'white' }}>Início</Link>
                <Link href="#features" color="gray.400" _hover={{ color: 'white' }}>Recursos</Link>
                <Link href="#about" color="gray.400" _hover={{ color: 'white' }}>Sobre</Link>
                <Link href="/auth" color="gray.400" _hover={{ color: 'white' }}>Entrar</Link>
              </VStack>

              {/* Legal */}
              <VStack align="start" spacing={3}>
                <Heading size="md" mb={2}>Legal</Heading>
                <Link color="gray.400" _hover={{ color: 'white' }}>Política de Privacidade</Link>
                <Link color="gray.400" _hover={{ color: 'white' }}>Termos de Uso</Link>
                <Link color="gray.400" _hover={{ color: 'white' }}>Código de Conduta</Link>
                <Link color="gray.400" _hover={{ color: 'white' }}>FAQ</Link>
              </VStack>

              {/* Contact */}
              <VStack align="start" spacing={3}>
                <Heading size="md" mb={2}>Contato</Heading>
                <HStack spacing={2} color="gray.400">
                  <Icon as={FaEnvelope} />
                  <Text fontSize="sm">contato@socialdev.com.br</Text>
                </HStack>
                <HStack spacing={2} color="gray.400">
                  <Icon as={FaMapMarkerAlt} />
                  <Text fontSize="sm">São Paulo, Brasil</Text>
                </HStack>
                <Text color="gray.400" fontSize="sm">
                  Suporte: Segunda à Sexta, 9h-18h
                </Text>
              </VStack>
            </SimpleGrid>

            <Divider my={8} borderColor="gray.700" />

            <Flex
              direction={{ base: 'column', md: 'row' }}
              justify="space-between"
              align="center"
              gap={4}
            >
              <Text color="gray.400" fontSize="sm">
                © 2024 SocialDev. Todos os direitos reservados.
              </Text>
              <HStack spacing={6}>
                <Text color="gray.400" fontSize="sm">
                  Feito com <Icon as={FaHeart} color="red.400" /> no Brasil
                </Text>
              </HStack>
            </Flex>
          </Container>
        </Box>
      </Box>
    </>
  );
}