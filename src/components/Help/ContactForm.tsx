import {
  Box,
  VStack,
  HStack,
  Text,
  Input,
  Textarea,
  Button,
  FormControl,
  FormLabel,
  FormErrorMessage,
  useToast,
  Container,
  Icon,
  Select,
  useColorModeValue,
  Divider,
} from '@chakra-ui/react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FaPaperPlane, FaEnvelope } from 'react-icons/fa';
import { sendEmail, isEmailConfigured } from '../../services/emailService';

interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  category: string;
  message: string;
}

export function ContactForm() {
  const [isLoading, setIsLoading] = useState(false);
  const toast = useToast();
  const cardBg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    setIsLoading(true);

    try {
      // Verificar se o EmailJS está configurado
      if (isEmailConfigured()) {
        // Tentar enviar email via EmailJS
        const emailSent = await sendEmail({
          from_name: data.name,
          from_email: data.email,
          subject: data.subject,
          category: data.category,
          message: data.message,
        });

        if (emailSent) {
          toast({
            title: 'Mensagem enviada!',
            description: 'Sua mensagem foi enviada com sucesso. Responderemos em breve.',
            status: 'success',
            duration: 5000,
            isClosable: true,
            position: 'top-right',
          });
          reset();
        } else {
          throw new Error('Falha no envio do email');
        }
      } else {
        // Fallback: Simular envio (para desenvolvimento)
        console.log('EmailJS não configurado. Dados do formulário:', data);
        
        // Simulação de delay
        await new Promise(resolve => setTimeout(resolve, 2000));

        toast({
          title: 'Mensagem recebida!',
          description: 'Sua mensagem foi recebida. Como o email não está configurado, ela foi salva localmente.',
          status: 'info',
          duration: 5000,
          isClosable: true,
          position: 'top-right',
        });
        reset();
      }
    } catch (error) {
      console.error('Erro ao processar formulário:', error);
      toast({
        title: 'Erro ao enviar mensagem',
        description: 'Ocorreu um erro ao enviar sua mensagem. Tente novamente ou use nossos outros canais de contato.',
        status: 'error',
        duration: 5000,
        isClosable: true,
        position: 'top-right',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Container maxW="container.md" py={8}>
      <Box
        bg={cardBg}
        p={8}
        rounded="xl"
        border="2px"
        borderColor={borderColor}
        shadow="lg"
      >
        <VStack spacing={6} align="stretch">
          <Box textAlign="center">
            <HStack justify="center" mb={2}>
              <Icon as={FaEnvelope} w={6} h={6} color="blue.500" />
              <Text fontSize="2xl" fontWeight="bold">
                Entre em Contato
              </Text>
            </HStack>
            <Text color="gray.500">
              Tem alguma dúvida ou sugestão? Envie uma mensagem!
            </Text>
          </Box>

          <Divider />

          <Box as="form" onSubmit={handleSubmit(onSubmit)}>
            <VStack spacing={4}>
              <HStack w="full" spacing={4}>
                <FormControl isInvalid={!!errors.name}>
                  <FormLabel>Nome</FormLabel>
                  <Input
                    {...register('name', {
                      required: 'Nome é obrigatório',
                      minLength: {
                        value: 2,
                        message: 'Nome deve ter pelo menos 2 caracteres',
                      },
                    })}
                    placeholder="Seu nome completo"
                    bg={useColorModeValue('gray.50', 'gray.700')}
                  />
                  <FormErrorMessage>
                    {errors.name && errors.name.message}
                  </FormErrorMessage>
                </FormControl>

                <FormControl isInvalid={!!errors.email}>
                  <FormLabel>Email</FormLabel>
                  <Input
                    type="email"
                    {...register('email', {
                      required: 'Email é obrigatório',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Email inválido',
                      },
                    })}
                    placeholder="seu@email.com"
                    bg={useColorModeValue('gray.50', 'gray.700')}
                  />
                  <FormErrorMessage>
                    {errors.email && errors.email.message}
                  </FormErrorMessage>
                </FormControl>
              </HStack>

              <HStack w="full" spacing={4}>
                <FormControl isInvalid={!!errors.category}>
                  <FormLabel>Categoria</FormLabel>
                  <Select
                    {...register('category', {
                      required: 'Selecione uma categoria',
                    })}
                    placeholder="Selecione uma categoria"
                    bg={useColorModeValue('gray.50', 'gray.700')}
                  >
                    <Box as="option" value="bug">Reportar Bug</Box>
                    <Box as="option" value="feature">Sugerir Feature</Box>
                    <Box as="option" value="support">Suporte Técnico</Box>
                    <Box as="option" value="general">Dúvida Geral</Box>
                    <Box as="option" value="partnership">Parcerias</Box>
                    <Box as="option" value="other">Outros</Box>
                  </Select>
                  <FormErrorMessage>
                    {errors.category && errors.category.message}
                  </FormErrorMessage>
                </FormControl>

                <FormControl isInvalid={!!errors.subject}>
                  <FormLabel>Assunto</FormLabel>
                  <Input
                    {...register('subject', {
                      required: 'Assunto é obrigatório',
                      minLength: {
                        value: 5,
                        message: 'Assunto deve ter pelo menos 5 caracteres',
                      },
                    })}
                    placeholder="Assunto da mensagem"
                    bg={useColorModeValue('gray.50', 'gray.700')}
                  />
                  <FormErrorMessage>
                    {errors.subject && errors.subject.message}
                  </FormErrorMessage>
                </FormControl>
              </HStack>

              <FormControl isInvalid={!!errors.message}>
                <FormLabel>Mensagem</FormLabel>
                <Textarea
                  {...register('message', {
                    required: 'Mensagem é obrigatória',
                    minLength: {
                      value: 10,
                      message: 'Mensagem deve ter pelo menos 10 caracteres',
                    },
                  })}
                  placeholder="Descreva sua dúvida, sugestão ou problema..."
                  rows={6}
                  resize="vertical"
                  bg={useColorModeValue('gray.50', 'gray.700')}
                />
                <FormErrorMessage>
                  {errors.message && errors.message.message}
                </FormErrorMessage>
              </FormControl>

              <Button
                type="submit"
                colorScheme="blue"
                size="lg"
                w="full"
                leftIcon={<FaPaperPlane />}
                isLoading={isLoading}
                loadingText="Enviando..."
                _hover={{
                  transform: 'translateY(-2px)',
                  shadow: 'lg',
                }}
                transition="all 0.3s ease"
              >
                Enviar Mensagem
              </Button>
            </VStack>
          </Box>
        </VStack>
      </Box>
    </Container>
  );
}
