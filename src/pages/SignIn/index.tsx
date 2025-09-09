import { useState } from 'react';
import { 
  Flex, 
  Button, 
  Heading, 
  Text, 
  useToast, 
  Link,
  Box,
  VStack,
  HStack,
  Icon,
  useColorModeValue,
  SimpleGrid,
  Divider,
  Container,
  Input,
  InputGroup,
  InputLeftElement,
  InputRightElement,
  IconButton,
  Tooltip,
  Progress,
  Collapse,
  Alert,
  AlertIcon
} from '@chakra-ui/react'
import { Helmet } from 'react-helmet';
import { useHistory } from 'react-router'
// import { Input } from '../../components/Form/Input' // Usando Input do Chakra UI
import { useAuth } from '../../hooks/useAuth'
import { 
  FaCode, 
  FaUsers, 
  FaRocket, 
  FaGithub, 
  FaLinkedin,
  FaEnvelope,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaUser,
  FaCheckCircle,
  FaTimesCircle,
  FaShieldAlt,
  FaStar,
  FaHeart
} from 'react-icons/fa'

export function SignIn() {
    const history = useHistory();
    const { user, signIn, signUp, loading } = useAuth();
    const toast = useToast();
    
    const [isSignUp, setIsSignUp] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [occupation, setOccupation] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [passwordStrength, setPasswordStrength] = useState(0);

    const bgColor = useColorModeValue('gray.50', 'gray.900');
    const cardBg = useColorModeValue('white', 'gray.800');
    const borderColor = useColorModeValue('gray.200', 'gray.700');
    const headerTextColor = useColorModeValue('gray.800', 'white');

    const features = [
        {
            icon: FaCode,
            title: "Conecte-se com Devs",
            description: "Encontre desenvolvedores com interesses similares"
        },
        {
            icon: FaRocket,
            title: "Compartilhe Projetos",
            description: "Mostre seus projetos e colabore em outros"
        },
        {
            icon: FaUsers,
            title: "Comunidade Ativa",
            description: "Participe de discussões técnicas e aprenda"
        }
    ];

    const stats = [
        { label: "Desenvolvedores", value: "10K+" },
        { label: "Projetos", value: "2.5K+" },
        { label: "Linguagens", value: "50+" }
    ];

    const calculatePasswordStrength = (password: string) => {
        let strength = 0;
        if (password.length >= 8) strength += 25;
        if (/[a-z]/.test(password)) strength += 25;
        if (/[A-Z]/.test(password)) strength += 25;
        if (/[0-9]/.test(password)) strength += 25;
        return strength;
    };

    const handlePasswordChange = (value: string) => {
        setPassword(value);
        if (isSignUp) {
            setPasswordStrength(calculatePasswordStrength(value));
        }
    };

    async function handleSubmit() {
        if (!email || !password || (isSignUp && !name)) {
            toast({
                title: "Campos obrigatórios",
                description: "Preencha todos os campos necessários",
                status: "error",
                duration: 4000,
                position: 'top',
                isClosable: true,
            });
            return;
        }

        if (isSignUp && passwordStrength < 50) {
            toast({
                title: "Senha fraca",
                description: "Use pelo menos 8 caracteres com letras e números",
                status: "warning",
                duration: 4000,
                position: 'top',
                isClosable: true,
            });
            return;
        }

        setIsLoading(true);

        try {
            if (isSignUp) {
                await signUp(email, password, name);
                toast({
                    title: "🎉 Bem-vindo ao SocialDev!",
                    description: "Sua conta foi criada com sucesso",
                    status: "success",
                    duration: 5000,
                    position: 'top',
                    isClosable: true,
                });
            } else {
                await signIn(email, password);
                toast({
                    title: "Login realizado!",
                    description: "Bem-vindo de volta",
                    status: "success",
                    duration: 3000,
                    position: 'top',
                    isClosable: true,
                });
            }
            
            history.push('/');
        } catch (error: any) {
            toast({
                title: "Erro na autenticação",
                description: error.message || "Verifique suas credenciais",
                status: "error",
                duration: 4000,
                position: 'top',
                isClosable: true,
            });
        } finally {
            setIsLoading(false);
        }
    }

    if (user) {
        history.push('/');
        return null;
    }

    return (
        <>
        <Helmet>
            <title>{isSignUp ? 'Junte-se à Comunidade' : 'Entrar'} | SocialDev</title>
            <meta name="description" content="A maior rede social para desenvolvedores do Brasil. Conecte-se, compartilhe projetos e colabore." />
        </Helmet>
        
        <Flex minH="100vh" bg={bgColor}>
            {/* Left Side - Features and Information */}
            <Box
                flex={1}
                display={{ base: 'none', lg: 'block' }}
                position="relative"
                overflow="hidden"
            >
                {/* Background with gradient */}
                <Box
                    position="absolute"
                    top={0}
                    left={0}
                    right={0}
                    bottom={0}
                    bgGradient="linear(135deg, blue.600, purple.600, teal.500)"
                    opacity={0.9}
                />
                
                {/* Decorative pattern */}
                <Box
                    position="absolute"
                    top={0}
                    left={0}
                    right={0}
                    bottom={0}
                    opacity={0.05}
                    backgroundSize="30px 30px"
                    backgroundImage="radial-gradient(circle, white 1px, transparent 1px)"
                />

                <Container h="100vh" display="flex" flexDirection="column" justifyContent="center" position="relative" zIndex={1}>
                    <VStack spacing={8} align="start" color="white">
                        {/* Logo and Title */}
                        <VStack align="start" spacing={4}>
                            <HStack spacing={3}>
                                <Icon as={FaCode} w={12} h={12} color="white" />
                                <VStack align="start" spacing={1}>
                                    <Text fontSize="4xl" fontWeight="bold">
                                        SocialDev
                                    </Text>
                                    <Text fontSize="lg" color="whiteAlpha.800">
                                        A rede social dos desenvolvedores
                                    </Text>
                                </VStack>
                            </HStack>
                            
                            <Text fontSize="xl" color="whiteAlpha.900" maxW="lg" lineHeight="tall">
                                Conecte-se com desenvolvedores, compartilhe projetos, 
                                colabore em código e faça parte da maior comunidade tech do Brasil.
                            </Text>
                        </VStack>

                        {/* Statistics */}
                        <SimpleGrid columns={3} spacing={8} w="full" maxW="md">
                            {stats.map((stat, index) => (
                                <VStack key={index} align="center" spacing={1}>
                                    <Text fontSize="3xl" fontWeight="bold" color="white">
                                        {stat.value}
                                    </Text>
                                    <Text fontSize="sm" color="whiteAlpha.700" textAlign="center">
                                        {stat.label}
                                    </Text>
                                </VStack>
                            ))}
                        </SimpleGrid>

                        <Divider borderColor="whiteAlpha.300" />

                        {/* Features */}
                        <VStack spacing={6} align="start" w="full" maxW="lg">
                            {features.map((feature, index) => (
                                <HStack key={index} spacing={4} align="start">
                                    <Box
                                        p={3}
                                        rounded="lg"
                                        bg="whiteAlpha.200"
                                        backdropFilter="blur(10px)"
                                    >
                                        <Icon as={feature.icon} w={6} h={6} color="white" />
                                    </Box>
                                    <VStack align="start" spacing={1} flex={1}>
                                        <Text fontWeight="bold" color="white">
                                            {feature.title}
                                        </Text>
                                        <Text color="whiteAlpha.800" fontSize="sm">
                                            {feature.description}
                                        </Text>
                                    </VStack>
                                </HStack>
                            ))}
                        </VStack>

                        {/* Testimonial */}
                        <Box
                            p={6}
                            rounded="xl"
                            bg="whiteAlpha.100"
                            backdropFilter="blur(10px)"
                            border="1px solid"
                            borderColor="whiteAlpha.200"
                            maxW="lg"
                        >
                            <VStack align="start" spacing={3}>
                                <HStack spacing={1}>
                                    {[1,2,3,4,5].map((star) => (
                                        <Icon key={star} as={FaStar} color="yellow.400" w={4} h={4} />
                                    ))}
                                </HStack>
                                <Text color="whiteAlpha.900" fontStyle="italic">
                                    "O SocialDev mudou a forma como me conecto com outros devs. 
                                    Encontrei colaboradores incríveis para meus projetos!"
                                </Text>
                                <HStack spacing={3}>
                                    <Box w={10} h={10} rounded="full" bg="whiteAlpha.300" />
                                    <VStack align="start" spacing={0}>
                                        <Text fontWeight="medium" color="white">Ana Silva</Text>
                                        <Text fontSize="sm" color="whiteAlpha.700">Full Stack Developer</Text>
                                    </VStack>
                                </HStack>
                            </VStack>
                        </Box>
                    </VStack>
                </Container>
            </Box>

            {/* Right Side - Auth Form */}
            <Box
                flex={{ base: 1, lg: 0.6 }}
                display="flex"
                alignItems="center"
                justifyContent="center"
                p={8}
            >
                <Box
                    w="full"
                    maxW="md"
                    bg={cardBg}
                    p={8}
                    rounded="2xl"
                    border="1px solid"
                    borderColor={borderColor}
                    shadow="2xl"
                >
                    <VStack spacing={6} align="stretch">
                        {/* Mobile Logo (visible only on mobile) */}
                        <Box display={{ base: 'block', lg: 'none' }} textAlign="center">
                            <HStack justify="center" mb={2}>
                                <Icon as={FaCode} w={8} h={8} color="blue.500" />
                                <Text fontSize="2xl" fontWeight="bold">SocialDev</Text>
                            </HStack>
                            <Text color="gray.500" fontSize="sm">
                                A rede social dos desenvolvedores
                            </Text>
                        </Box>

                        {/* Form Header */}
                        <VStack spacing={2} textAlign="center">
                            <Heading size="lg" color={headerTextColor}>
                                {isSignUp ? '👋 Junte-se a nós!' : '🚀 Bem-vindo de volta!'}
                            </Heading>
                            <Text color="gray.500" fontSize="md">
                                {isSignUp 
                                    ? 'Crie sua conta e comece a se conectar'
                                    : 'Entre na sua conta para continuar'
                                }
                            </Text>
                        </VStack>

                        {/* Sign Up Notice */}
                        <Collapse in={isSignUp}>
                            <Alert status="info" rounded="lg" bg="blue.50" border="1px solid" borderColor="blue.200">
                                <AlertIcon color="blue.500" />
                                <VStack align="start" spacing={1}>
                                    <Text fontSize="sm" fontWeight="medium" color="blue.800">
                                        Junte-se a +10k desenvolvedores!
                                    </Text>
                                    <Text fontSize="xs" color="blue.600">
                                        Grátis para sempre • Sem spam • Open Source
                                    </Text>
                                </VStack>
                            </Alert>
                        </Collapse>

                        {/* Form Fields */}
                        <VStack spacing={4}>
                            {isSignUp && (
                                <>
                                    <Box w="full">
                                        <Text mb={2} fontSize="sm" fontWeight="medium" color="gray.700" _dark={{ color: 'gray.300' }}>
                                            Nome completo
                                        </Text>
                                        <InputGroup>
                                            <InputLeftElement>
                                                <Icon as={FaUser} color="gray.400" />
                                            </InputLeftElement>
                                            <Input
                                                placeholder="Seu nome completo"
                                                value={name}
                                                onChange={(e) => setName(e.target.value)}
                                                borderColor={borderColor}
                                                _focus={{ borderColor: 'blue.500', shadow: '0 0 0 1px blue.500' }}
                                                size="lg"
                                            />
                                        </InputGroup>
                                    </Box>

                                    <Box w="full">
                                        <Text mb={2} fontSize="sm" fontWeight="medium" color="gray.700" _dark={{ color: 'gray.300' }}>
                                            Ocupação (opcional)
                                        </Text>
                                        <InputGroup>
                                            <InputLeftElement>
                                                <Icon as={FaCode} color="gray.400" />
                                            </InputLeftElement>
                                            <Input
                                                placeholder="Ex: Desenvolvedor Frontend"
                                                value={occupation}
                                                onChange={(e) => setOccupation(e.target.value)}
                                                borderColor={borderColor}
                                                _focus={{ borderColor: 'blue.500', shadow: '0 0 0 1px blue.500' }}
                                                size="lg"
                                            />
                                        </InputGroup>
                                    </Box>
                                </>
                            )}

                            <Box w="full">
                                <Text mb={2} fontSize="sm" fontWeight="medium" color="gray.700" _dark={{ color: 'gray.300' }}>
                                    Email
                                </Text>
                                <InputGroup>
                                    <InputLeftElement>
                                        <Icon as={FaEnvelope} color="gray.400" />
                                    </InputLeftElement>
                                    <Input
                                        type="email"
                                        placeholder="seu@email.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        borderColor={borderColor}
                                        _focus={{ borderColor: 'blue.500', shadow: '0 0 0 1px blue.500' }}
                                        size="lg"
                                    />
                                </InputGroup>
                            </Box>

                            <Box w="full">
                                <HStack justify="space-between" mb={2}>
                                    <Text fontSize="sm" fontWeight="medium" color="gray.700" _dark={{ color: 'gray.300' }}>
                                        Senha
                                    </Text>
                                    {!isSignUp && (
                                        <Link fontSize="xs" color="blue.500" fontWeight="medium">
                                            Esqueceu a senha?
                                        </Link>
                                    )}
                                </HStack>
                                <InputGroup>
                                    <InputLeftElement>
                                        <Icon as={FaLock} color="gray.400" />
                                    </InputLeftElement>
                                    <Input
                                        type={showPassword ? "text" : "password"}
                                        placeholder={isSignUp ? "Crie uma senha segura" : "Sua senha"}
                                        value={password}
                                        onChange={(e) => handlePasswordChange(e.target.value)}
                                        borderColor={borderColor}
                                        _focus={{ borderColor: 'blue.500', shadow: '0 0 0 1px blue.500' }}
                                        size="lg"
                                    />
                                    <InputRightElement>
                                        <Tooltip label={showPassword ? "Ocultar senha" : "Mostrar senha"}>
                                            <IconButton
                                                variant="ghost"
                                                size="sm"
                                                icon={<Icon as={showPassword ? FaEyeSlash : FaEye} />}
                                                onClick={() => setShowPassword(!showPassword)}
                                                aria-label="toggle password visibility"
                                            />
                                        </Tooltip>
                                    </InputRightElement>
                                </InputGroup>

                                {/* Password Strength Indicator */}
                                <Collapse in={isSignUp && password.length > 0}>
                                    <Box mt={2}>
                                        <HStack justify="space-between" mb={1}>
                                            <Text fontSize="xs" color="gray.500">
                                                Força da senha
                                            </Text>
                                            <HStack spacing={1}>
                                                <Icon 
                                                    as={passwordStrength >= 75 ? FaCheckCircle : FaTimesCircle} 
                                                    color={passwordStrength >= 75 ? "green.500" : "gray.400"}
                                                    w={3} h={3} 
                                                />
                                                <Text fontSize="xs" color={passwordStrength >= 75 ? "green.500" : "gray.500"}>
                                                    {passwordStrength >= 75 ? "Forte" : passwordStrength >= 50 ? "Média" : "Fraca"}
                                                </Text>
                                            </HStack>
                                        </HStack>
                                        <Progress
                                            value={passwordStrength}
                                            size="xs"
                                            colorScheme={passwordStrength >= 75 ? "green" : passwordStrength >= 50 ? "yellow" : "red"}
                                            rounded="full"
                                        />
                                    </Box>
                                </Collapse>
                            </Box>
                        </VStack>

                        {/* Submit Button */}
                        <Button
                            size="lg"
                            colorScheme="blue"
                            isLoading={isLoading || loading}
                            loadingText={isSignUp ? "Criando conta..." : "Entrando..."}
                            onClick={handleSubmit}
                            leftIcon={<Icon as={isSignUp ? FaRocket : FaShieldAlt} />}
                            _hover={{ transform: 'translateY(-1px)', shadow: 'lg' }}
                            transition="all 0.2s"
                        >
                            {isSignUp ? 'Criar minha conta' : 'Entrar na plataforma'}
                        </Button>

                        {/* Social Login Options */}
                        <VStack spacing={3}>
                            <HStack w="full">
                                <Divider />
                                <Text color="gray.500" fontSize="sm" px={3}>
                                    ou continue com
                                </Text>
                                <Divider />
                            </HStack>
                            
                            <HStack spacing={3} w="full">
                                <Button
                                    flex={1}
                                    variant="outline"
                                    leftIcon={<Icon as={FaGithub} />}
                                    size="md"
                                    disabled
                                >
                                    GitHub
                                </Button>
                                <Button
                                    flex={1}
                                    variant="outline"
                                    leftIcon={<Icon as={FaLinkedin} />}
                                    size="md"
                                    colorScheme="linkedin"
                                    disabled
                                >
                                    LinkedIn
                                </Button>
                            </HStack>
                            <Text fontSize="xs" color="gray.500" textAlign="center">
                                Login social em breve
                            </Text>
                        </VStack>

                        {/* Toggle Form Type */}
                        <VStack spacing={2}>
                            <Text fontSize="sm" color="gray.600" _dark={{ color: 'gray.400' }} textAlign="center">
                                {isSignUp ? 'Já tem uma conta?' : 'Novo por aqui?'}
                            </Text>
                            <Button
                                variant="link"
                                colorScheme="blue"
                                fontWeight="medium"
                                onClick={() => setIsSignUp(!isSignUp)}
                                rightIcon={<Icon as={FaHeart} />}
                            >
                                {isSignUp ? 'Fazer login' : 'Criar conta grátis'}
                            </Button>
                        </VStack>

                        {/* Terms */}
                        {isSignUp && (
                            <Text fontSize="xs" color="gray.500" textAlign="center" lineHeight="tall">
                                Ao criar uma conta, você concorda com nossos{' '}
                                <Link color="blue.500" fontWeight="medium">
                                    Termos de Uso
                                </Link>{' '}
                                e{' '}
                                <Link color="blue.500" fontWeight="medium">
                                    Política de Privacidade
                                </Link>
                            </Text>
                        )}
                    </VStack>
                </Box>
            </Box>
        </Flex>
        </>
    )
}