import {
  Box,
  VStack,
  Text,
  Switch,
  HStack,
  useColorModeValue,
  Divider,
  Button,
  FormControl,
  FormLabel,
  Input,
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
  InputGroup,
  InputRightElement
} from '@chakra-ui/react';
import { useState } from 'react';
import { FaShieldAlt, FaKey, FaEye, FaEyeSlash, FaLock } from 'react-icons/fa';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../services/supabase';

interface PrivacyConfig {
  profileVisibility: 'public' | 'private' | 'friends';
  showEmail: boolean;
  showLocation: boolean;
  allowMessages: boolean;
  allowConnectionRequests: boolean;
  showActivity: boolean;
  twoFactorEnabled: boolean;
}

export function PrivacySettings() {
  const { user } = useAuth();
  const toast = useToast();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [loading, setLoading] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [settings, setSettings] = useState<PrivacyConfig>({
    profileVisibility: 'public',
    showEmail: false,
    showLocation: true,
    allowMessages: true,
    allowConnectionRequests: true,
    showActivity: true,
    twoFactorEnabled: false
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const cardBg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  const handleSettingChange = (key: keyof PrivacyConfig, value: any) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSavePrivacySettings = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      // Aqui você salvaria as configurações de privacidade no banco
      // const { error } = await supabase...
      
      toast({
        title: 'Configurações salvas!',
        description: 'Suas configurações de privacidade foram atualizadas.',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: 'Erro ao salvar',
        description: 'Ocorreu um erro ao salvar suas configurações.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast({
        title: 'Erro',
        description: 'As senhas não coincidem.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    if (passwordData.newPassword.length < 6) {
      toast({
        title: 'Erro',
        description: 'A nova senha deve ter pelo menos 6 caracteres.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.auth.updateUser({
        password: passwordData.newPassword
      });

      if (error) throw error;

      toast({
        title: 'Senha alterada!',
        description: 'Sua senha foi alterada com sucesso.',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });

      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      onClose();
    } catch (error) {
      toast({
        title: 'Erro ao alterar senha',
        description: 'Ocorreu um erro ao alterar sua senha.',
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
            <Icon as={FaShieldAlt} color="green.500" />
            <Text fontSize="xl" fontWeight="bold">
              Privacidade e Segurança
            </Text>
            <Badge colorScheme="green" variant="subtle">
              Seguro
            </Badge>
          </HStack>
          <Text color="gray.500" fontSize="sm">
            Controle quem pode ver suas informações e como você interage na plataforma
          </Text>
        </Box>

        <Alert status="info" rounded="lg">
          <AlertIcon />
          <Box>
            <AlertTitle>Sua privacidade é importante!</AlertTitle>
            <AlertDescription>
              Essas configurações ajudam a proteger suas informações pessoais.
            </AlertDescription>
          </Box>
        </Alert>

        <Divider />

        {/* Profile Visibility */}
        <VStack spacing={4} align="stretch">
          <Text fontWeight="medium" color="gray.600" _dark={{ color: 'gray.300' }}>
            Visibilidade do Perfil
          </Text>

          <VStack spacing={3} align="stretch" pl={4}>
            <HStack justify="space-between">
              <VStack align="start" spacing={1}>
                <Text fontSize="sm" fontWeight="medium">Perfil Público</Text>
                <Text fontSize="xs" color="gray.500">
                  Qualquer pessoa pode ver seu perfil
                </Text>
              </VStack>
              <Switch
                isChecked={settings.profileVisibility === 'public'}
                onChange={() => handleSettingChange('profileVisibility', 'public')}
                colorScheme="blue"
              />
            </HStack>

            <HStack justify="space-between">
              <VStack align="start" spacing={1}>
                <Text fontSize="sm" fontWeight="medium">Mostrar Email</Text>
                <Text fontSize="xs" color="gray.500">
                  Seu email será visível no perfil
                </Text>
              </VStack>
              <Switch
                isChecked={settings.showEmail}
                onChange={(e) => handleSettingChange('showEmail', e.target.checked)}
                colorScheme="blue"
              />
            </HStack>

            <HStack justify="space-between">
              <VStack align="start" spacing={1}>
                <Text fontSize="sm" fontWeight="medium">Mostrar Localização</Text>
                <Text fontSize="xs" color="gray.500">
                  Sua localização será visível no perfil
                </Text>
              </VStack>
              <Switch
                isChecked={settings.showLocation}
                onChange={(e) => handleSettingChange('showLocation', e.target.checked)}
                colorScheme="blue"
              />
            </HStack>
          </VStack>
        </VStack>

        <Divider />

        {/* Communication Settings */}
        <VStack spacing={4} align="stretch">
          <Text fontWeight="medium" color="gray.600" _dark={{ color: 'gray.300' }}>
            Configurações de Comunicação
          </Text>

          <VStack spacing={3} align="stretch" pl={4}>
            <HStack justify="space-between">
              <VStack align="start" spacing={1}>
                <Text fontSize="sm" fontWeight="medium">Permitir Mensagens</Text>
                <Text fontSize="xs" color="gray.500">
                  Outros usuários podem te enviar mensagens
                </Text>
              </VStack>
              <Switch
                isChecked={settings.allowMessages}
                onChange={(e) => handleSettingChange('allowMessages', e.target.checked)}
                colorScheme="blue"
              />
            </HStack>

            <HStack justify="space-between">
              <VStack align="start" spacing={1}>
                <Text fontSize="sm" fontWeight="medium">Solicitações de Conexão</Text>
                <Text fontSize="xs" color="gray.500">
                  Outros usuários podem te enviar solicitações
                </Text>
              </VStack>
              <Switch
                isChecked={settings.allowConnectionRequests}
                onChange={(e) => handleSettingChange('allowConnectionRequests', e.target.checked)}
                colorScheme="blue"
              />
            </HStack>

            <HStack justify="space-between">
              <VStack align="start" spacing={1}>
                <Text fontSize="sm" fontWeight="medium">Mostrar Atividade</Text>
                <Text fontSize="xs" color="gray.500">
                  Mostrar quando você está online
                </Text>
              </VStack>
              <Switch
                isChecked={settings.showActivity}
                onChange={(e) => handleSettingChange('showActivity', e.target.checked)}
                colorScheme="blue"
              />
            </HStack>
          </VStack>
        </VStack>

        <Divider />

        {/* Security Settings */}
        <VStack spacing={4} align="stretch">
          <Text fontWeight="medium" color="gray.600" _dark={{ color: 'gray.300' }}>
            Configurações de Segurança
          </Text>

          <VStack spacing={3} align="stretch" pl={4}>
            <HStack justify="space-between">
              <VStack align="start" spacing={1}>
                <Text fontSize="sm" fontWeight="medium">Autenticação de Dois Fatores</Text>
                <Text fontSize="xs" color="gray.500">
                  Adicione uma camada extra de segurança
                </Text>
              </VStack>
              <HStack spacing={2}>
                {settings.twoFactorEnabled && (
                  <Badge colorScheme="green" size="sm">Ativo</Badge>
                )}
                <Switch
                  isChecked={settings.twoFactorEnabled}
                  onChange={(e) => handleSettingChange('twoFactorEnabled', e.target.checked)}
                  colorScheme="green"
                />
              </HStack>
            </HStack>

            <HStack justify="space-between">
              <VStack align="start" spacing={1}>
                <Text fontSize="sm" fontWeight="medium">Alterar Senha</Text>
                <Text fontSize="xs" color="gray.500">
                  Mantenha sua conta segura
                </Text>
              </VStack>
              <Button
                size="sm"
                variant="outline"
                leftIcon={<Icon as={FaKey} />}
                onClick={onOpen}
              >
                Alterar
              </Button>
            </HStack>
          </VStack>
        </VStack>

        <Divider />

        {/* Save Button */}
        <HStack justify="flex-end" spacing={3}>
          <Button variant="outline">
            Cancelar
          </Button>
          <Button
            colorScheme="blue"
            onClick={handleSavePrivacySettings}
            isLoading={loading}
            loadingText="Salvando..."
          >
            Salvar Configurações
          </Button>
        </HStack>
      </VStack>

      {/* Change Password Modal */}
      <Modal isOpen={isOpen} onClose={onClose} size="md">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>
            <HStack spacing={2}>
              <Icon as={FaLock} color="blue.500" />
              <Text>Alterar Senha</Text>
            </HStack>
          </ModalHeader>
          <ModalBody>
            <VStack spacing={4}>
              <FormControl>
                <FormLabel>Senha Atual</FormLabel>
                <InputGroup>
                  <Input
                    type={showCurrentPassword ? "text" : "password"}
                    value={passwordData.currentPassword}
                    onChange={(e) => setPasswordData(prev => ({ ...prev, currentPassword: e.target.value }))}
                    placeholder="Digite sua senha atual"
                  />
                  <InputRightElement>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    >
                      <Icon as={showCurrentPassword ? FaEyeSlash : FaEye} />
                    </Button>
                  </InputRightElement>
                </InputGroup>
              </FormControl>

              <FormControl>
                <FormLabel>Nova Senha</FormLabel>
                <InputGroup>
                  <Input
                    type={showNewPassword ? "text" : "password"}
                    value={passwordData.newPassword}
                    onChange={(e) => setPasswordData(prev => ({ ...prev, newPassword: e.target.value }))}
                    placeholder="Digite sua nova senha"
                  />
                  <InputRightElement>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                    >
                      <Icon as={showNewPassword ? FaEyeSlash : FaEye} />
                    </Button>
                  </InputRightElement>
                </InputGroup>
              </FormControl>

              <FormControl>
                <FormLabel>Confirmar Nova Senha</FormLabel>
                <InputGroup>
                  <Input
                    type={showConfirmPassword ? "text" : "password"}
                    value={passwordData.confirmPassword}
                    onChange={(e) => setPasswordData(prev => ({ ...prev, confirmPassword: e.target.value }))}
                    placeholder="Confirme sua nova senha"
                  />
                  <InputRightElement>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    >
                      <Icon as={showConfirmPassword ? FaEyeSlash : FaEye} />
                    </Button>
                  </InputRightElement>
                </InputGroup>
              </FormControl>
            </VStack>
          </ModalBody>
          <ModalFooter>
            <HStack spacing={3}>
              <Button variant="outline" onClick={onClose}>
                Cancelar
              </Button>
              <Button
                colorScheme="blue"
                onClick={handleChangePassword}
                isLoading={loading}
                loadingText="Alterando..."
              >
                Alterar Senha
              </Button>
            </HStack>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
}