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
  Badge
} from "@chakra-ui/react";
import { Header } from "../../components/Header";
import { SideBar } from "../../components/Sidebar";
import { ContactChannels, ContactForm, FAQ, PlatformOverview } from "../../components/Help";
import { FaLifeRing, FaRocket } from 'react-icons/fa';

export function Help() {
    const headerBg = useColorModeValue('white', 'gray.800');
    const borderColor = useColorModeValue('gray.200', 'gray.700');

    return (
        <>
            <Helmet>
                <title>Central de Ajuda | Social Dev</title>
                <meta name="description" content="Central de ajuda e suporte do SocialDev. Encontre respostas, entre em contato e conheça nossa plataforma." />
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
                                    bgGradient="linear(135deg, blue.500, purple.600)"
                                    opacity={0.1}
                                    zIndex={0}
                                />
                                <VStack spacing={4} position="relative" zIndex={1}>
                                    <HStack justify="center">
                                        <Icon as={FaLifeRing} w={10} h={10} color="blue.500" />
                                        <Text fontSize="4xl" fontWeight="bold" bgGradient="linear(to-r, blue.500, purple.600)" bgClip="text">
                                            Central de Ajuda
                                        </Text>
                                    </HStack>
                                    <Text fontSize="xl" color="gray.600" _dark={{ color: 'gray.400' }} maxW="2xl">
                                        Bem-vindo à central de ajuda do SocialDev! Aqui você encontra tudo que precisa 
                                        para aproveitar ao máximo nossa plataforma de desenvolvedores.
                                    </Text>
                                    <HStack spacing={4}>
                                        <Badge colorScheme="blue" variant="solid" px={3} py={1} rounded="full">
                                            <HStack spacing={1}>
                                                <Icon as={FaRocket} w={3} h={3} />
                                                <Text fontSize="sm">Suporte 24/7</Text>
                                            </HStack>
                                        </Badge>
                                        <Badge colorScheme="green" variant="solid" px={3} py={1} rounded="full">
                                            <Text fontSize="sm">Open Source</Text>
                                        </Badge>
                                    </HStack>
                                </VStack>
                            </Box>

                            {/* Visão Geral da Plataforma */}
                            <PlatformOverview />

                            <Divider />

                            {/* FAQ */}
                            <FAQ />

                            <Divider />

                            {/* Canais de Comunicação */}
                            <ContactChannels />

                            <Divider />

                            {/* Formulário de Contato */}
                            <ContactForm />

                            {/* Footer da Página */}
                            <Box
                                bg={useColorModeValue('gray.50', 'gray.700')}
                                p={6}
                                rounded="lg"
                                textAlign="center"
                            >
                                <Text color="gray.600" _dark={{ color: 'gray.400' }}>
                                    <Text as="span" fontWeight="bold">SocialDev</Text> • Conectando desenvolvedores ao redor do mundo 🌍
                                </Text>
                                <Text fontSize="sm" color="gray.500" mt={2}>
                                    Feito com 💜 pela comunidade, para a comunidade
                                </Text>
                            </Box>
                        </VStack>
                    </Container>
                </GridItem>
            </Grid>
        </>
    )
}