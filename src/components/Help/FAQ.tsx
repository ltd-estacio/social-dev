import {
  Box,
  VStack,
  Text,
  Accordion,
  AccordionItem,
  AccordionButton,
  AccordionPanel,
  AccordionIcon,
  Container,
  Icon,
  useColorModeValue,
  Badge,
} from '@chakra-ui/react';
import { FaQuestionCircle, FaCode, FaBug, FaUsers, FaShieldAlt } from 'react-icons/fa';

interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'technical' | 'account' | 'features' | 'security';
  icon: any;
  isNew?: boolean;
}

const faqData: FAQItem[] = [
  {
    id: '1',
    question: 'Como criar uma conta no SocialDev?',
    answer: 'Para criar uma conta, clique no botão "Cadastrar" na página inicial e preencha suas informações. Você receberá um email de confirmação para ativar sua conta.',
    category: 'account',
    icon: FaUsers,
  },
  {
    id: '2',
    question: 'Como reportar um bug ou problema técnico?',
    answer: 'Você pode reportar bugs através do formulário de contato nesta página, selecionando a categoria "Reportar Bug", ou através do nosso GitHub Issues.',
    category: 'technical',
    icon: FaBug,
  },
  {
    id: '3',
    question: 'Posso sugerir novas funcionalidades?',
    answer: 'Sim! Adoramos feedback da comunidade. Use o formulário de contato com a categoria "Sugerir Feature" ou contribua diretamente no GitHub.',
    category: 'features',
    icon: FaCode,
    isNew: true,
  },
  {
    id: '4',
    question: 'Como funciona o sistema de mensagens?',
    answer: 'O sistema de mensagens permite conversas em tempo real entre usuários. Clique no perfil de qualquer usuário para iniciar uma conversa privada.',
    category: 'features',
    icon: FaUsers,
  },
  {
    id: '5',
    question: 'Meus dados estão seguros?',
    answer: 'Sim! Utilizamos as melhores práticas de segurança, incluindo criptografia de dados, autenticação JWT e políticas de segurança a nível de banco de dados (RLS).',
    category: 'security',
    icon: FaShieldAlt,
  },
  {
    id: '6',
    question: 'Como posso contribuir com o projeto?',
    answer: 'O SocialDev é open source! Você pode contribuir através do GitHub fazendo fork do projeto, criando issues ou enviando pull requests.',
    category: 'general',
    icon: FaCode,
    isNew: true,
  },
  {
    id: '7',
    question: 'Existe limite para posts ou conexões?',
    answer: 'Não há limites para posts ou conexões. Nossa plataforma é projetada para crescer com a comunidade de desenvolvedores.',
    category: 'features',
    icon: FaUsers,
  },
  {
    id: '8',
    question: 'Como posso deletar minha conta?',
    answer: 'Para deletar sua conta, acesse as configurações do perfil e procure pela opção "Deletar Conta". Esta ação é irreversível.',
    category: 'account',
    icon: FaUsers,
  }
];

const categoryColors = {
  general: 'blue',
  technical: 'red',
  account: 'green',
  features: 'purple',
  security: 'orange',
};

const categoryLabels = {
  general: 'Geral',
  technical: 'Técnico',
  account: 'Conta',
  features: 'Funcionalidades',
  security: 'Segurança',
};

export function FAQ() {
  const cardBg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');
  const hoverBg = useColorModeValue('gray.50', 'gray.700');

  return (
    <Container maxW="container.lg" py={8}>
      <VStack spacing={6} align="stretch">
        <Box textAlign="center">
          <Text fontSize="2xl" fontWeight="bold" mb={2}>
            Perguntas Frequentes
          </Text>
          <Text color="gray.500" fontSize="lg">
            Encontre respostas para as dúvidas mais comuns
          </Text>
        </Box>

        <Box
          bg={cardBg}
          rounded="xl"
          border="2px"
          borderColor={borderColor}
          overflow="hidden"
        >
          <Accordion allowMultiple>
            {faqData.map((faq) => (
              <AccordionItem key={faq.id} border="none">
                <AccordionButton
                  p={6}
                  _hover={{
                    bg: hoverBg,
                  }}
                  transition="all 0.2s"
                >
                  <Box flex="1" textAlign="left">
                    <VStack align="start" spacing={2}>
                      <Box>
                        <Badge
                          colorScheme={categoryColors[faq.category]}
                          variant="subtle"
                          mr={2}
                          fontSize="xs"
                        >
                          {categoryLabels[faq.category]}
                        </Badge>
                        {faq.isNew && (
                          <Badge colorScheme="green" variant="solid" fontSize="xs">
                            Novo
                          </Badge>
                        )}
                      </Box>
                      <Box>
                        <Icon as={faq.icon} w={4} h={4} mr={3} color="gray.500" display="inline" />
                        <Text fontWeight="medium" display="inline">
                          {faq.question}
                        </Text>
                      </Box>
                    </VStack>
                  </Box>
                  <AccordionIcon />
                </AccordionButton>
                <AccordionPanel p={6} pt={0}>
                  <Box
                    pl={8}
                    borderLeft="3px"
                    borderColor={`${categoryColors[faq.category]}.200`}
                    color="gray.600"
                    _dark={{ color: 'gray.400' }}
                  >
                    <Text>{faq.answer}</Text>
                  </Box>
                </AccordionPanel>
              </AccordionItem>
            ))}
          </Accordion>
        </Box>

        <Box
          bg={useColorModeValue('blue.50', 'blue.900')}
          p={6}
          rounded="lg"
          textAlign="center"
          border="1px"
          borderColor={useColorModeValue('blue.200', 'blue.700')}
        >
          <Icon as={FaQuestionCircle} w={8} h={8} color="blue.500" mb={3} />
          <Text fontWeight="bold" mb={2}>
            Não encontrou a resposta?
          </Text>
          <Text color="gray.600" _dark={{ color: 'gray.400' }}>
            Entre em contato conosco através do formulário abaixo ou pelos nossos canais de comunicação.
          </Text>
        </Box>
      </VStack>
    </Container>
  );
}
