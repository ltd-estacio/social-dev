import {
  Box,
  VStack,
  Text,
  Switch,
  HStack,
  useColorModeValue,
  Divider,
  Button,
  useToast,
  Icon,
  Badge,
  Select,
  FormControl,
  FormLabel,
  Slider,
  SliderTrack,
  SliderFilledTrack,
  SliderThumb,
  Alert,
  AlertIcon
} from '@chakra-ui/react';
import { useState } from 'react';
import { FaBell, FaEnvelope, FaMobile, FaDesktop } from 'react-icons/fa';
import { useAuth } from '../../hooks/useAuth';

interface NotificationConfig {
  emailNotifications: boolean;
  pushNotifications: boolean;
  desktopNotifications: boolean;
  soundEnabled: boolean;
  
  // Email preferences
  emailComments: boolean;
  emailLikes: boolean;
  emailConnections: boolean;
  emailMessages: boolean;
  emailMentions: boolean;
  emailWeeklyDigest: boolean;
  
  // Push preferences
  pushComments: boolean;
  pushLikes: boolean;
  pushConnections: boolean;
  pushMessages: boolean;
  pushMentions: boolean;
  
  // Timing
  quietHoursEnabled: boolean;
  quietHourStart: number;
  quietHourEnd: number;
  emailFrequency: 'immediate' | 'daily' | 'weekly' | 'never';
}

export function NotificationSettings() {
  const { user } = useAuth();
  const toast = useToast();
  const [loading, setLoading] = useState(false);

  const [settings, setSettings] = useState<NotificationConfig>({
    emailNotifications: true,
    pushNotifications: true,
    desktopNotifications: false,
    soundEnabled: true,
    
    emailComments: true,
    emailLikes: false,
    emailConnections: true,
    emailMessages: true,
    emailMentions: true,
    emailWeeklyDigest: true,
    
    pushComments: true,
    pushLikes: true,
    pushConnections: true,
    pushMessages: true,
    pushMentions: true,
    
    quietHoursEnabled: false,
    quietHourStart: 22,
    quietHourEnd: 8,
    emailFrequency: 'immediate'
  });

  const cardBg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  const handleSettingChange = (key: keyof NotificationConfig, value: any) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSaveSettings = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      // Aqui você salvaria as configurações de notificação no banco
      // const { error } = await supabase...
      
      toast({
        title: 'Configurações salvas!',
        description: 'Suas preferências de notificação foram atualizadas.',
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

  const formatHour = (hour: number) => {
    return `${hour.toString().padStart(2, '0')}:00`;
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
            <Icon as={FaBell} color="blue.500" />
            <Text fontSize="xl" fontWeight="bold">
              Preferências de Notificação
            </Text>
            <Badge colorScheme="blue" variant="subtle">
              Personalizável
            </Badge>
          </HStack>
          <Text color="gray.500" fontSize="sm">
            Controle como e quando você quer receber notificações
          </Text>
        </Box>

        <Alert status="info" rounded="lg">
          <AlertIcon />
          <Text fontSize="sm">
            Mantenha-se atualizado com as atividades que importam para você.
          </Text>
        </Alert>

        <Divider />

        {/* General Settings */}
        <VStack spacing={4} align="stretch">
          <Text fontWeight="medium" color="gray.600" _dark={{ color: 'gray.300' }}>
            Configurações Gerais
          </Text>

          <VStack spacing={3} align="stretch" pl={4}>
            <HStack justify="space-between">
              <HStack spacing={3}>
                <Icon as={FaEnvelope} color="gray.500" />
                <VStack align="start" spacing={1}>
                  <Text fontSize="sm" fontWeight="medium">Notificações por Email</Text>
                  <Text fontSize="xs" color="gray.500">
                    Receber notificações no seu email
                  </Text>
                </VStack>
              </HStack>
              <Switch
                isChecked={settings.emailNotifications}
                onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
                colorScheme="blue"
              />
            </HStack>

            <HStack justify="space-between">
              <HStack spacing={3}>
                <Icon as={FaMobile} color="gray.500" />
                <VStack align="start" spacing={1}>
                  <Text fontSize="sm" fontWeight="medium">Notificações Push</Text>
                  <Text fontSize="xs" color="gray.500">
                    Receber notificações no dispositivo
                  </Text>
                </VStack>
              </HStack>
              <Switch
                isChecked={settings.pushNotifications}
                onChange={(e) => handleSettingChange('pushNotifications', e.target.checked)}
                colorScheme="blue"
              />
            </HStack>

            <HStack justify="space-between">
              <HStack spacing={3}>
                <Icon as={FaDesktop} color="gray.500" />
                <VStack align="start" spacing={1}>
                  <Text fontSize="sm" fontWeight="medium">Notificações Desktop</Text>
                  <Text fontSize="xs" color="gray.500">
                    Mostrar notificações na área de trabalho
                  </Text>
                </VStack>
              </HStack>
              <Switch
                isChecked={settings.desktopNotifications}
                onChange={(e) => handleSettingChange('desktopNotifications', e.target.checked)}
                colorScheme="blue"
              />
            </HStack>

            <HStack justify="space-between">
              <VStack align="start" spacing={1}>
                <Text fontSize="sm" fontWeight="medium">Som de Notificação</Text>
                <Text fontSize="xs" color="gray.500">
                  Reproduzir som ao receber notificações
                </Text>
              </VStack>
              <Switch
                isChecked={settings.soundEnabled}
                onChange={(e) => handleSettingChange('soundEnabled', e.target.checked)}
                colorScheme="blue"
              />
            </HStack>
          </VStack>
        </VStack>

        <Divider />

        {/* Email Preferences */}
        {settings.emailNotifications && (
          <>
            <VStack spacing={4} align="stretch">
              <Text fontWeight="medium" color="gray.600" _dark={{ color: 'gray.300' }}>
                Preferências de Email
              </Text>

              <FormControl>
                <FormLabel fontSize="sm">Frequência de Email</FormLabel>
                <Select
                  value={settings.emailFrequency}
                  onChange={(e) => handleSettingChange('emailFrequency', e.target.value)}
                  size="sm"
                >
                  <option value="immediate">Imediato</option>
                  <option value="daily">Resumo Diário</option>
                  <option value="weekly">Resumo Semanal</option>
                  <option value="never">Nunca</option>
                </Select>
              </FormControl>

              <VStack spacing={3} align="stretch" pl={4}>
                <HStack justify="space-between">
                  <VStack align="start" spacing={1}>
                    <Text fontSize="sm" fontWeight="medium">Comentários</Text>
                    <Text fontSize="xs" color="gray.500">
                      Quando alguém comenta em seus posts
                    </Text>
                  </VStack>
                  <Switch
                    isChecked={settings.emailComments}
                    onChange={(e) => handleSettingChange('emailComments', e.target.checked)}
                    colorScheme="blue"
                    size="sm"
                  />
                </HStack>

                <HStack justify="space-between">
                  <VStack align="start" spacing={1}>
                    <Text fontSize="sm" fontWeight="medium">Curtidas</Text>
                    <Text fontSize="xs" color="gray.500">
                      Quando alguém curte seus posts
                    </Text>
                  </VStack>
                  <Switch
                    isChecked={settings.emailLikes}
                    onChange={(e) => handleSettingChange('emailLikes', e.target.checked)}
                    colorScheme="blue"
                    size="sm"
                  />
                </HStack>

                <HStack justify="space-between">
                  <VStack align="start" spacing={1}>
                    <Text fontSize="sm" fontWeight="medium">Novas Conexões</Text>
                    <Text fontSize="xs" color="gray.500">
                      Solicitações e aceites de conexão
                    </Text>
                  </VStack>
                  <Switch
                    isChecked={settings.emailConnections}
                    onChange={(e) => handleSettingChange('emailConnections', e.target.checked)}
                    colorScheme="blue"
                    size="sm"
                  />
                </HStack>

                <HStack justify="space-between">
                  <VStack align="start" spacing={1}>
                    <Text fontSize="sm" fontWeight="medium">Mensagens</Text>
                    <Text fontSize="xs" color="gray.500">
                      Novas mensagens diretas
                    </Text>
                  </VStack>
                  <Switch
                    isChecked={settings.emailMessages}
                    onChange={(e) => handleSettingChange('emailMessages', e.target.checked)}
                    colorScheme="blue"
                    size="sm"
                  />
                </HStack>

                <HStack justify="space-between">
                  <VStack align="start" spacing={1}>
                    <Text fontSize="sm" fontWeight="medium">Menções</Text>
                    <Text fontSize="xs" color="gray.500">
                      Quando você é mencionado em posts
                    </Text>
                  </VStack>
                  <Switch
                    isChecked={settings.emailMentions}
                    onChange={(e) => handleSettingChange('emailMentions', e.target.checked)}
                    colorScheme="blue"
                    size="sm"
                  />
                </HStack>

                <HStack justify="space-between">
                  <VStack align="start" spacing={1}>
                    <Text fontSize="sm" fontWeight="medium">Resumo Semanal</Text>
                    <Text fontSize="xs" color="gray.500">
                      Resumo das atividades da semana
                    </Text>
                  </VStack>
                  <Switch
                    isChecked={settings.emailWeeklyDigest}
                    onChange={(e) => handleSettingChange('emailWeeklyDigest', e.target.checked)}
                    colorScheme="blue"
                    size="sm"
                  />
                </HStack>
              </VStack>
            </VStack>

            <Divider />
          </>
        )}

        {/* Push Preferences */}
        {settings.pushNotifications && (
          <>
            <VStack spacing={4} align="stretch">
              <Text fontWeight="medium" color="gray.600" _dark={{ color: 'gray.300' }}>
                Preferências de Push
              </Text>

              <VStack spacing={3} align="stretch" pl={4}>
                <HStack justify="space-between">
                  <VStack align="start" spacing={1}>
                    <Text fontSize="sm" fontWeight="medium">Comentários</Text>
                  </VStack>
                  <Switch
                    isChecked={settings.pushComments}
                    onChange={(e) => handleSettingChange('pushComments', e.target.checked)}
                    colorScheme="blue"
                    size="sm"
                  />
                </HStack>

                <HStack justify="space-between">
                  <VStack align="start" spacing={1}>
                    <Text fontSize="sm" fontWeight="medium">Curtidas</Text>
                  </VStack>
                  <Switch
                    isChecked={settings.pushLikes}
                    onChange={(e) => handleSettingChange('pushLikes', e.target.checked)}
                    colorScheme="blue"
                    size="sm"
                  />
                </HStack>

                <HStack justify="space-between">
                  <VStack align="start" spacing={1}>
                    <Text fontSize="sm" fontWeight="medium">Conexões</Text>
                  </VStack>
                  <Switch
                    isChecked={settings.pushConnections}
                    onChange={(e) => handleSettingChange('pushConnections', e.target.checked)}
                    colorScheme="blue"
                    size="sm"
                  />
                </HStack>

                <HStack justify="space-between">
                  <VStack align="start" spacing={1}>
                    <Text fontSize="sm" fontWeight="medium">Mensagens</Text>
                  </VStack>
                  <Switch
                    isChecked={settings.pushMessages}
                    onChange={(e) => handleSettingChange('pushMessages', e.target.checked)}
                    colorScheme="blue"
                    size="sm"
                  />
                </HStack>

                <HStack justify="space-between">
                  <VStack align="start" spacing={1}>
                    <Text fontSize="sm" fontWeight="medium">Menções</Text>
                  </VStack>
                  <Switch
                    isChecked={settings.pushMentions}
                    onChange={(e) => handleSettingChange('pushMentions', e.target.checked)}
                    colorScheme="blue"
                    size="sm"
                  />
                </HStack>
              </VStack>
            </VStack>

            <Divider />
          </>
        )}

        {/* Quiet Hours */}
        <VStack spacing={4} align="stretch">
          <Text fontWeight="medium" color="gray.600" _dark={{ color: 'gray.300' }}>
            Horário Silencioso
          </Text>

          <HStack justify="space-between">
            <VStack align="start" spacing={1}>
              <Text fontSize="sm" fontWeight="medium">Ativar Modo Silencioso</Text>
              <Text fontSize="xs" color="gray.500">
                Não receber notificações durante este período
              </Text>
            </VStack>
            <Switch
              isChecked={settings.quietHoursEnabled}
              onChange={(e) => handleSettingChange('quietHoursEnabled', e.target.checked)}
              colorScheme="purple"
            />
          </HStack>

          {settings.quietHoursEnabled && (
            <VStack spacing={4} align="stretch" pl={4}>
              <FormControl>
                <FormLabel fontSize="sm">Horário de Início: {formatHour(settings.quietHourStart)}</FormLabel>
                <Slider
                  value={settings.quietHourStart}
                  onChange={(value) => handleSettingChange('quietHourStart', value)}
                  min={0}
                  max={23}
                  step={1}
                  colorScheme="purple"
                >
                  <SliderTrack>
                    <SliderFilledTrack />
                  </SliderTrack>
                  <SliderThumb />
                </Slider>
              </FormControl>

              <FormControl>
                <FormLabel fontSize="sm">Horário de Fim: {formatHour(settings.quietHourEnd)}</FormLabel>
                <Slider
                  value={settings.quietHourEnd}
                  onChange={(value) => handleSettingChange('quietHourEnd', value)}
                  min={0}
                  max={23}
                  step={1}
                  colorScheme="purple"
                >
                  <SliderTrack>
                    <SliderFilledTrack />
                  </SliderTrack>
                  <SliderThumb />
                </Slider>
              </FormControl>
            </VStack>
          )}
        </VStack>

        <Divider />

        {/* Save Button */}
        <HStack justify="flex-end" spacing={3}>
          <Button variant="outline">
            Resetar Padrões
          </Button>
          <Button
            colorScheme="blue"
            onClick={handleSaveSettings}
            isLoading={loading}
            loadingText="Salvando..."
          >
            Salvar Preferências
          </Button>
        </HStack>
      </VStack>
    </Box>
  );
}