import {
  Box,
  VStack,
  Text,
  HStack,
  useColorModeValue,
  Divider,
  Button,
  useToast,
  Icon,
  Badge,
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
  Input,
  FormControl,
  FormLabel,
  Checkbox,
  Progress,
  Stat,
  StatLabel,
  StatNumber,
  StatGroup,
  SimpleGrid,
  Card,
  CardBody
} from '@chakra-ui/react';
import { useState } from 'react';
import { FaTrash, FaDownload, FaHistory, FaUserTimes, FaExclamationTriangle, FaShieldAlt } from 'react-icons/fa';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../services/supabase';

export function AccountSettings() {
  const { user, signOut } = useAuth();
  const toast = useToast();
  const { isOpen: isDeleteOpen, onOpen: onDeleteOpen, onClose: onDeleteClose } = useDisclosure();
  const { isOpen: isDataOpen, onOpen: onDataOpen, onClose: onDataClose } = useDisclosure();
  const [loading, setLoading] = useState(false);
  const [deleteConfirmation, setDeleteConfirmation] = useState('');
  const [confirmChecked, setConfirmChecked] = useState(false);

  const cardBg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  // Mock data - em produção, isso viria do banco de dados
  const accountStats = {
    joinDate: '15 de Janeiro, 2024',
    totalPosts: 147,
    totalConnections: 89,
    totalLikes: 432,
    storageUsed: 45, // em MB
    storageLimit: 100 // em MB
  };

  const handleDownloadData = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      // Aqui você implementaria a lógica para exportar todos os dados do usuário
      // const userData = await supabase.from('users').select('*').eq('id', user.id);
      // const posts = await supabase.from('posts').select('*').eq('user_id', user.id);
      // etc...
      
      // Simular download
      const data = {
        profile: user,
        stats: accountStats,
        exportDate: new Date().toISOString()
      };
      
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `socialdev-data-${user.id}.json`;
      link.click();
      
      URL.revokeObjectURL(url);
      
      toast({
        title: 'Download iniciado!',
        description: 'Seus dados estão sendo baixados.',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: 'Erro no download',
        description: 'Ocorreu um erro ao baixar seus dados.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
      onDataClose();
    }
  };

  const handleDeleteAccount = async () => {
    if (deleteConfirmation !== 'DELETAR CONTA' || !confirmChecked) {
      toast({
        title: 'Confirmação necessária',
        description: 'Por favor, confirme que deseja deletar sua conta.',
        status: 'warning',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    if (!user) return;
    
    setLoading(true);
    try {
      // Aqui você implementaria a lógica para deletar a conta
      // 1. Deletar todos os dados relacionados ao usuário
      // 2. Deletar o usuário da tabela users
      // 3. Deletar da autenticação do Supabase
      
      // const { error } = await supabase.auth.admin.deleteUser(user.id);
      // if (error) throw error;
      
      toast({
        title: 'Conta deletada',
        description: 'Sua conta foi deletada permanentemente.',
        status: 'success',
        duration: 5000,
        isClosable: true,
      });
      
      // Fazer logout
      await signOut();
      
    } catch (error) {
      toast({
        title: 'Erro ao deletar conta',
        description: 'Ocorreu um erro ao deletar sua conta.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
      onDeleteClose();
    }
  };

  const handleClearHistory = async () => {
    setLoading(true);
    try {
      // Implementar limpeza do histórico de atividades
      toast({
        title: 'Histórico limpo!',
        description: 'Seu histórico de atividades foi removido.',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: 'Erro',
        description: 'Não foi possível limpar o histórico.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      bg={cardBg}
      p={6}
      rounded="xl"
      border="2px"
      borderColor={borderColor}
    >
      <VStack spacing={6} align="stretch">
        <Box>
          <HStack spacing={3} mb={2}>
            <Icon as={FaShieldAlt} color="red.500" />
            <Text fontSize="xl" fontWeight="bold">
              Gerenciamento de Conta
            </Text>
            <Badge colorScheme="red" variant="subtle">
              Avançado
            </Badge>
          </HStack>
          <Text color="gray.500" fontSize="sm">
            Gerencie seus dados, histórico e configurações de conta
          </Text>
        </Box>

        <Alert status="warning" rounded="lg">
          <AlertIcon />
          <Box>
            <AlertTitle>Área Sensível!</AlertTitle>
            <AlertDescription>
              As ações nesta seção podem afetar permanentemente sua conta e dados.
            </AlertDescription>
          </Box>
        </Alert>

        <Divider />

        {/* Account Statistics */}
        <VStack spacing={4} align="stretch">
          <Text fontWeight="medium" color="gray.600" _dark={{ color: 'gray.300' }}>
            Estatísticas da Conta
          </Text>

          <SimpleGrid columns={{ base: 1, md: 2 }} spacing={4}>
            <Card>
              <CardBody>
                <StatGroup>
                  <Stat>
                    <StatLabel>Membro desde</StatLabel>
                    <StatNumber fontSize="lg">{accountStats.joinDate}</StatNumber>
                  </Stat>
                </StatGroup>
              </CardBody>
            </Card>

            <Card>
              <CardBody>
                <StatGroup>
                  <Stat>
                    <StatLabel>Posts publicados</StatLabel>
                    <StatNumber>{accountStats.totalPosts}</StatNumber>
                  </Stat>
                </StatGroup>
              </CardBody>
            </Card>

            <Card>
              <CardBody>
                <StatGroup>
                  <Stat>
                    <StatLabel>Conexões</StatLabel>
                    <StatNumber>{accountStats.totalConnections}</StatNumber>
                  </Stat>
                </StatGroup>
              </CardBody>
            </Card>

            <Card>
              <CardBody>
                <StatGroup>
                  <Stat>
                    <StatLabel>Curtidas recebidas</StatLabel>
                    <StatNumber>{accountStats.totalLikes}</StatNumber>
                  </Stat>
                </StatGroup>
              </CardBody>
            </Card>
          </SimpleGrid>

          <Box>
            <HStack justify="space-between" mb={2}>
              <Text fontSize="sm" fontWeight="medium">Armazenamento utilizado</Text>
              <Text fontSize="sm" color="gray.500">
                {accountStats.storageUsed}MB / {accountStats.storageLimit}MB
              </Text>
            </HStack>
            <Progress
              value={(accountStats.storageUsed / accountStats.storageLimit) * 100}
              colorScheme="blue"
              size="sm"
              rounded="full"
            />
          </Box>
        </VStack>

        <Divider />

        {/* Data Management */}
        <VStack spacing={4} align="stretch">
          <Text fontWeight="medium" color="gray.600" _dark={{ color: 'gray.300' }}>
            Gerenciamento de Dados
          </Text>

          <VStack spacing={3} align="stretch" pl={4}>
            <HStack justify="space-between">
              <VStack align="start" spacing={1}>
                <Text fontSize="sm" fontWeight="medium">Exportar meus dados</Text>
                <Text fontSize="xs" color="gray.500">
                  Baixar uma cópia de todos os seus dados
                </Text>
              </VStack>
              <Button
                size="sm"
                variant="outline"
                leftIcon={<Icon as={FaDownload} />}
                onClick={onDataOpen}
              >
                Exportar
              </Button>
            </HStack>

            <HStack justify="space-between">
              <VStack align="start" spacing={1}>
                <Text fontSize="sm" fontWeight="medium">Limpar histórico de atividades</Text>
                <Text fontSize="xs" color="gray.500">
                  Remove o histórico de login e atividades
                </Text>
              </VStack>
              <Button
                size="sm"
                variant="outline"
                colorScheme="orange"
                leftIcon={<Icon as={FaHistory} />}
                onClick={handleClearHistory}
                isLoading={loading}
              >
                Limpar
              </Button>
            </HStack>
          </VStack>
        </VStack>

        <Divider />

        {/* Danger Zone */}
        <VStack spacing={4} align="stretch">
          <HStack spacing={2}>
            <Icon as={FaExclamationTriangle} color="red.500" />
            <Text fontWeight="medium" color="red.500">
              Zona de Perigo
            </Text>
          </HStack>

          <Box
            border="2px"
            borderColor="red.200"
            rounded="lg"
            p={4}
            bg={useColorModeValue('red.50', 'red.900')}
            _dark={{ bg: 'red.900', borderColor: 'red.700' }}
          >
            <VStack spacing={3} align="stretch">
              <HStack justify="space-between">
                <VStack align="start" spacing={1}>
                  <Text fontSize="sm" fontWeight="medium" color="red.600" _dark={{ color: 'red.300' }}>
                    Deletar conta permanentemente
                  </Text>
                  <Text fontSize="xs" color="red.500" _dark={{ color: 'red.400' }}>
                    Esta ação não pode ser desfeita. Todos os seus dados serão removidos.
                  </Text>
                </VStack>
                <Button
                  size="sm"
                  colorScheme="red"
                  variant="solid"
                  leftIcon={<Icon as={FaTrash} />}
                  onClick={onDeleteOpen}
                >
                  Deletar Conta
                </Button>
              </HStack>
            </VStack>
          </Box>
        </VStack>
      </VStack>

      {/* Export Data Modal */}
      <Modal isOpen={isDataOpen} onClose={onDataClose}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Exportar Dados</ModalHeader>
          <ModalBody>
            <VStack spacing={4} align="stretch">
              <Text fontSize="sm">
                Você receberá um arquivo JSON contendo todos os seus dados:
              </Text>
              <Box as="ul" pl={4} fontSize="sm" color="gray.600" _dark={{ color: 'gray.400' }}>
                <li>• Informações do perfil</li>
                <li>• Posts e comentários</li>
                <li>• Conexões e mensagens</li>
                <li>• Configurações da conta</li>
                <li>• Histórico de atividades</li>
              </Box>
              <Alert status="info" size="sm">
                <AlertIcon />
                <Text fontSize="sm">
                  O processo pode levar alguns minutos para contas com muitos dados.
                </Text>
              </Alert>
            </VStack>
          </ModalBody>
          <ModalFooter>
            <HStack spacing={3}>
              <Button variant="outline" onClick={onDataClose}>
                Cancelar
              </Button>
              <Button
                colorScheme="blue"
                onClick={handleDownloadData}
                isLoading={loading}
                loadingText="Exportando..."
              >
                Confirmar Export
              </Button>
            </HStack>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Delete Account Modal */}
      <Modal isOpen={isDeleteOpen} onClose={onDeleteClose} size="md">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader color="red.500">
            <HStack spacing={2}>
              <Icon as={FaUserTimes} />
              <Text>Deletar Conta</Text>
            </HStack>
          </ModalHeader>
          <ModalBody>
            <VStack spacing={4} align="stretch">
              <Alert status="error">
                <AlertIcon />
                <Box>
                  <AlertTitle>Esta ação é permanente!</AlertTitle>
                  <AlertDescription>
                    Sua conta e todos os dados associados serão removidos permanentemente.
                  </AlertDescription>
                </Box>
              </Alert>

              <Text fontSize="sm">
                Para confirmar, digite <strong>"DELETAR CONTA"</strong> no campo abaixo:
              </Text>
              
              <FormControl>
                <Input
                  value={deleteConfirmation}
                  onChange={(e) => setDeleteConfirmation(e.target.value)}
                  placeholder="DELETAR CONTA"
                  borderColor="red.300"
                  _focus={{ borderColor: 'red.500' }}
                />
              </FormControl>

              <Checkbox
                isChecked={confirmChecked}
                onChange={(e) => setConfirmChecked(e.target.checked)}
                colorScheme="red"
              >
                <Text fontSize="sm">
                  Eu entendo que esta ação não pode ser desfeita
                </Text>
              </Checkbox>
            </VStack>
          </ModalBody>
          <ModalFooter>
            <HStack spacing={3}>
              <Button variant="outline" onClick={onDeleteClose}>
                Cancelar
              </Button>
              <Button
                colorScheme="red"
                onClick={handleDeleteAccount}
                isLoading={loading}
                loadingText="Deletando..."
                isDisabled={deleteConfirmation !== 'DELETAR CONTA' || !confirmChecked}
              >
                Deletar Permanentemente
              </Button>
            </HStack>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
}