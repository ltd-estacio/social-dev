import { Helmet } from 'react-helmet';
import { 
  Grid, 
  GridItem, 
  VStack, 
  Box, 
  Text, 
  Container,
  HStack,
  Icon,
  Badge,
  useColorModeValue,
  Tabs,
  TabList,
  TabPanels,
  Tab,
  TabPanel
} from "@chakra-ui/react"
import { Header } from "../../components/Header";
import { SideBar } from "../../components/Sidebar";
import { 
  ProfileSettings,
  PrivacySettings,
  NotificationSettings,
  AppearanceSettings,
  AccountSettings
} from "../../components/Configurations";
import { 
  FaUser, 
  FaShieldAlt, 
  FaBell, 
  FaPalette, 
  FaCog 
} from 'react-icons/fa';

export function Configurations() {
    const headerBg = useColorModeValue('white', 'gray.800');
    const borderColor = useColorModeValue('gray.200', 'gray.700');

    return (
        <>
            <Helmet>
                <title>Configurações | Social Dev</title>
                <meta name="description" content="Personalize sua experiência no SocialDev. Configure perfil, privacidade, notificações e muito mais." />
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
                                        <Icon as={FaCog} w={10} h={10} color="blue.500" />
                                        <Text fontSize="4xl" fontWeight="bold" bgGradient="linear(to-r, blue.500, purple.600)" bgClip="text">
                                            Configurações
                                        </Text>
                                    </HStack>
                                    <Text fontSize="xl" color="gray.600" _dark={{ color: 'gray.400' }} maxW="2xl">
                                        Personalize sua experiência no SocialDev de acordo com suas preferências
                                    </Text>
                                    <HStack spacing={4}>
                                        <Badge colorScheme="blue" variant="solid" px={3} py={1} rounded="full">
                                            <Text fontSize="sm">Configurações Avançadas</Text>
                                        </Badge>
                                        <Badge colorScheme="green" variant="solid" px={3} py={1} rounded="full">
                                            <Text fontSize="sm">Sincronização Automática</Text>
                                        </Badge>
                                    </HStack>
                                </VStack>
                            </Box>

                            {/* Tabs de Configurações */}
                            <Tabs variant="enclosed" colorScheme="blue">
                                <TabList>
                                    <Tab>
                                        <HStack spacing={2}>
                                            <Icon as={FaUser} />
                                            <Text>Perfil</Text>
                                        </HStack>
                                    </Tab>
                                    <Tab>
                                        <HStack spacing={2}>
                                            <Icon as={FaShieldAlt} />
                                            <Text>Privacidade</Text>
                                        </HStack>
                                    </Tab>
                                    <Tab>
                                        <HStack spacing={2}>
                                            <Icon as={FaBell} />
                                            <Text>Notificações</Text>
                                        </HStack>
                                    </Tab>
                                    <Tab>
                                        <HStack spacing={2}>
                                            <Icon as={FaPalette} />
                                            <Text>Aparência</Text>
                                        </HStack>
                                    </Tab>
                                    <Tab>
                                        <HStack spacing={2}>
                                            <Icon as={FaCog} />
                                            <Text>Conta</Text>
                                        </HStack>
                                    </Tab>
                                </TabList>

                                <TabPanels>
                                    <TabPanel p={0} pt={6}>
                                        <ProfileSettings />
                                    </TabPanel>
                                    <TabPanel p={0} pt={6}>
                                        <PrivacySettings />
                                    </TabPanel>
                                    <TabPanel p={0} pt={6}>
                                        <NotificationSettings />
                                    </TabPanel>
                                    <TabPanel p={0} pt={6}>
                                        <AppearanceSettings />
                                    </TabPanel>
                                    <TabPanel p={0} pt={6}>
                                        <AccountSettings />
                                    </TabPanel>
                                </TabPanels>
                            </Tabs>

                            {/* Footer da Página */}
                            <Box
                                bg={useColorModeValue('gray.50', 'gray.700')}
                                p={6}
                                rounded="lg"
                                textAlign="center"
                            >
                                <Text color="gray.600" _dark={{ color: 'gray.400' }}>
                                    <Text as="span" fontWeight="bold">SocialDev</Text> • Suas configurações são salvas automaticamente ⚙️
                                </Text>
                                <Text fontSize="sm" color="gray.500" mt={2}>
                                    Todas as alterações são aplicadas instantaneamente
                                </Text>
                            </Box>
                        </VStack>
                    </Container>
                </GridItem>
            </Grid>
        </>
    )
}