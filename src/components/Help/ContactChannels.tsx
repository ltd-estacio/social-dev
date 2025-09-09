import {
  Box,
  VStack,
  HStack,
  Text,
  Icon,
  Link,
  useColorModeValue,
  Container,
  SimpleGrid,
  Badge,
  Tooltip,
} from '@chakra-ui/react';
import {
  FaLinkedin,
  FaDiscord,
  FaEnvelope,
  FaGithub,
  FaWhatsapp,
  FaExternalLinkAlt,
} from 'react-icons/fa';

interface ContactChannel {
  name: string;
  icon: any;
  color: string;
  url: string;
  description: string;
  isAvailable: boolean;
}

const contactChannels: ContactChannel[] = [
  {
    name: 'LinkedIn',
    icon: FaLinkedin,
    color: '#0077B5',
    url: 'https://www.linkedin.com/in/estevam-souza/',
    description: 'Conecte-se profissionalmente',
    isAvailable: true,
  },
  {
    name: 'GitHub',
    icon: FaGithub,
    color: '#333',
    url: 'https://github.com/estevam5s',
    description: 'Contribua com o projeto',
    isAvailable: true,
  },
  {
    name: 'Discord',
    icon: FaDiscord,
    color: '#5865F2',
    url: 'https://discord.gg/socialdev',
    description: 'Comunidade de desenvolvedores',
    isAvailable: true,
  },
  {
    name: 'Gmail',
    icon: FaEnvelope,
    color: '#EA4335',
    url: 'mailto:contato@estevamsouza.com.br',
    description: 'Suporte por email',
    isAvailable: true,
  },
  {
    name: 'WhatsApp',
    icon: FaWhatsapp,
    color: '#25D366',
    url: 'https://wa.me/5511999999999',
    description: 'Suporte rápido',
    isAvailable: false,
  },
];

export function ContactChannels() {
  const cardBg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  return (
    <Container maxW="container.lg" py={8}>
      <VStack spacing={6} align="stretch">
        <Box textAlign="center">
          <Text fontSize="2xl" fontWeight="bold" mb={2}>
            Canais de Comunicação
          </Text>
          <Text color="gray.500" fontSize="lg">
            Entre em contato conosco através dos canais abaixo
          </Text>
        </Box>

        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6}>
          {contactChannels.map((channel) => (
            <Tooltip
              key={channel.name}
              label={channel.isAvailable ? 'Clique para acessar' : 'Em breve'}
              placement="top"
            >
              {channel.isAvailable ? (
                <Link
                  href={channel.url}
                  isExternal
                  _hover={{
                    transform: 'translateY(-4px)',
                    shadow: 'lg',
                    borderColor: channel.color,
                  }}
                  transition="all 0.3s ease"
                  cursor="pointer"
                  opacity={1}
                >
                  <Box
                    bg={cardBg}
                    p={6}
                    rounded="xl"
                    border="2px"
                    borderColor={borderColor}
                    position="relative"
                    overflow="hidden"
                  >
                    <VStack spacing={4} align="center">
                      <Box
                        p={4}
                        rounded="full"
                        bg={`${channel.color}15`}
                        border="2px"
                        borderColor={`${channel.color}30`}
                      >
                        <Icon
                          as={channel.icon}
                          w={8}
                          h={8}
                          color={channel.color}
                        />
                      </Box>
                      
                      <VStack spacing={1} textAlign="center">
                        <HStack>
                          <Text fontWeight="bold" fontSize="lg">
                            {channel.name}
                          </Text>
                          <Icon
                            as={FaExternalLinkAlt}
                            w={3}
                            h={3}
                            color="gray.500"
                          />
                        </HStack>
                        <Text color="gray.500" fontSize="sm">
                          {channel.description}
                        </Text>
                      </VStack>
                    </VStack>
                  </Box>
                </Link>
              ) : (
                <Box
                  _hover={{ opacity: 0.7 }}
                  transition="all 0.3s ease"
                  cursor="not-allowed"
                  opacity={0.6}
                >
                  <Box
                    bg={cardBg}
                    p={6}
                    rounded="xl"
                    border="2px"
                    borderColor={borderColor}
                    position="relative"
                    overflow="hidden"
                  >
                    <Badge
                      position="absolute"
                      top={2}
                      right={2}
                      colorScheme="orange"
                      variant="solid"
                      fontSize="xs"
                    >
                      Em breve
                    </Badge>
                    
                    <VStack spacing={4} align="center">
                      <Box
                        p={4}
                        rounded="full"
                        bg={`${channel.color}15`}
                        border="2px"
                        borderColor={`${channel.color}30`}
                      >
                        <Icon
                          as={channel.icon}
                          w={8}
                          h={8}
                          color={channel.color}
                        />
                      </Box>
                      
                      <VStack spacing={1} textAlign="center">
                        <HStack>
                          <Text fontWeight="bold" fontSize="lg">
                            {channel.name}
                          </Text>
                        </HStack>
                        <Text color="gray.500" fontSize="sm">
                          {channel.description}
                        </Text>
                      </VStack>
                    </VStack>
                  </Box>
                </Box>
              )}
            </Tooltip>
          ))}
        </SimpleGrid>
      </VStack>
    </Container>
  );
}
