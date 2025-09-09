import {
  Box,
  VStack,
  Text,
  HStack,
  useColorModeValue,
  useColorMode,
  Divider,
  Button,
  useToast,
  Icon,
  Badge,
  SimpleGrid,
  Select,
  FormControl,
  FormLabel,
  Switch,
  Slider,
  SliderTrack,
  SliderFilledTrack,
  SliderThumb,
  Radio,
  RadioGroup
} from '@chakra-ui/react';
import { useState } from 'react';
import { FaPalette, FaMoon, FaSun, FaDesktop, FaFont, FaEye } from 'react-icons/fa';

interface AppearanceConfig {
  theme: 'light' | 'dark' | 'system';
  accentColor: string;
  fontSize: number;
  compactMode: boolean;
  showAnimations: boolean;
  highContrast: boolean;
  language: string;
  dateFormat: string;
  timeFormat: '12h' | '24h';
}

const accentColors = [
  { name: 'Azul', value: 'blue', color: '#3182CE' },
  { name: 'Púrpura', value: 'purple', color: '#805AD5' },
  { name: 'Verde', value: 'green', color: '#38A169' },
  { name: 'Laranja', value: 'orange', color: '#DD6B20' },
  { name: 'Rosa', value: 'pink', color: '#D53F8C' },
  { name: 'Teal', value: 'teal', color: '#319795' },
  { name: 'Vermelho', value: 'red', color: '#E53E3E' },
  { name: 'Amarelo', value: 'yellow', color: '#D69E2E' }
];

const languages = [
  { value: 'pt-BR', label: 'Português (Brasil)' },
  { value: 'en-US', label: 'English (US)' },
  { value: 'es-ES', label: 'Español' },
  { value: 'fr-FR', label: 'Français' }
];

export function AppearanceSettings() {
  const { colorMode, toggleColorMode } = useColorMode();
  const toast = useToast();
  const [loading, setLoading] = useState(false);

  const [settings, setSettings] = useState<AppearanceConfig>({
    theme: colorMode as 'light' | 'dark',
    accentColor: 'blue',
    fontSize: 16,
    compactMode: false,
    showAnimations: true,
    highContrast: false,
    language: 'pt-BR',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: '24h'
  });

  const cardBg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  const handleSettingChange = (key: keyof AppearanceConfig, value: any) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));

    // Apply theme change immediately
    if (key === 'theme' && value !== 'system') {
      if ((value === 'dark' && colorMode === 'light') || 
          (value === 'light' && colorMode === 'dark')) {
        toggleColorMode();
      }
    }
  };

  const handleSaveSettings = async () => {
    setLoading(true);
    try {
      // Aqui você salvaria as configurações de aparência no banco
      // const { error } = await supabase...
      
      // Apply settings to document root for CSS variables
      document.documentElement.style.setProperty('--font-size-base', `${settings.fontSize}px`);
      
      toast({
        title: 'Configurações salvas!',
        description: 'Suas preferências de aparência foram aplicadas.',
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

  const previewStyle = {
    fontSize: `${settings.fontSize}px`,
    filter: settings.highContrast ? 'contrast(120%)' : 'none',
    transition: settings.showAnimations ? 'all 0.3s ease' : 'none'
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
            <Icon as={FaPalette} color="purple.500" />
            <Text fontSize="xl" fontWeight="bold">
              Aparência e Tema
            </Text>
            <Badge colorScheme="purple" variant="subtle">
              Personalizável
            </Badge>
          </HStack>
          <Text color="gray.500" fontSize="sm">
            Personalize a aparência da plataforma de acordo com suas preferências
          </Text>
        </Box>

        {/* Preview Box */}
        <Box
          bg={useColorModeValue('gray.50', 'gray.700')}
          p={4}
          rounded="lg"
          style={previewStyle}
        >
          <VStack spacing={2} align="start">
            <Text fontWeight="bold" color={`${settings.accentColor}.500`}>
              Prévia do Tema
            </Text>
            <Text fontSize="sm">
              Esta é uma prévia de como a plataforma aparecerá com suas configurações.
            </Text>
            <Button size="xs" colorScheme={settings.accentColor}>
              Botão de exemplo
            </Button>
          </VStack>
        </Box>

        <Divider />

        {/* Theme Selection */}
        <VStack spacing={4} align="stretch">
          <Text fontWeight="medium" color="gray.600" _dark={{ color: 'gray.300' }}>
            Modo de Cor
          </Text>

          <RadioGroup
            value={settings.theme}
            onChange={(value) => handleSettingChange('theme', value)}
          >
            <SimpleGrid columns={{ base: 1, md: 3 }} spacing={4}>
              <Box
                p={4}
                rounded="lg"
                border="2px"
                borderColor={settings.theme === 'light' ? 'blue.500' : borderColor}
                cursor="pointer"
                onClick={() => handleSettingChange('theme', 'light')}
                bg={useColorModeValue('white', 'gray.100')}
                color="gray.900"
              >
                <VStack spacing={2}>
                  <Icon as={FaSun} w={6} h={6} color="yellow.500" />
                  <Radio value="light" colorScheme="blue">
                    <Text fontWeight="medium">Claro</Text>
                  </Radio>
                  <Text fontSize="xs" color="gray.600">
                    Aparência clara
                  </Text>
                </VStack>
              </Box>

              <Box
                p={4}
                rounded="lg"
                border="2px"
                borderColor={settings.theme === 'dark' ? 'blue.500' : borderColor}
                cursor="pointer"
                onClick={() => handleSettingChange('theme', 'dark')}
                bg="gray.800"
                color="white"
              >
                <VStack spacing={2}>
                  <Icon as={FaMoon} w={6} h={6} color="blue.300" />
                  <Radio value="dark" colorScheme="blue">
                    <Text fontWeight="medium">Escuro</Text>
                  </Radio>
                  <Text fontSize="xs" color="gray.400">
                    Aparência escura
                  </Text>
                </VStack>
              </Box>

              <Box
                p={4}
                rounded="lg"
                border="2px"
                borderColor={settings.theme === 'system' ? 'blue.500' : borderColor}
                cursor="pointer"
                onClick={() => handleSettingChange('theme', 'system')}
                bg={useColorModeValue('gray.50', 'gray.700')}
              >
                <VStack spacing={2}>
                  <Icon as={FaDesktop} w={6} h={6} color="gray.500" />
                  <Radio value="system" colorScheme="blue">
                    <Text fontWeight="medium">Sistema</Text>
                  </Radio>
                  <Text fontSize="xs" color="gray.500">
                    Seguir o sistema
                  </Text>
                </VStack>
              </Box>
            </SimpleGrid>
          </RadioGroup>
        </VStack>

        <Divider />

        {/* Accent Color */}
        <VStack spacing={4} align="stretch">
          <Text fontWeight="medium" color="gray.600" _dark={{ color: 'gray.300' }}>
            Cor de Destaque
          </Text>

          <SimpleGrid columns={{ base: 4, md: 8 }} spacing={3}>
            {accentColors.map((color) => (
              <Button
                key={color.value}
                variant={settings.accentColor === color.value ? "solid" : "outline"}
                colorScheme={color.value}
                size="sm"
                onClick={() => handleSettingChange('accentColor', color.value)}
                leftIcon={
                  <Box
                    w={3}
                    h={3}
                    rounded="full"
                    bg={color.color}
                  />
                }
              >
                {color.name}
              </Button>
            ))}
          </SimpleGrid>
        </VStack>

        <Divider />

        {/* Typography */}
        <VStack spacing={4} align="stretch">
          <Text fontWeight="medium" color="gray.600" _dark={{ color: 'gray.300' }}>
            Tipografia
          </Text>

          <FormControl>
            <FormLabel>
              <HStack spacing={2}>
                <Icon as={FaFont} color="gray.500" />
                <Text>Tamanho da Fonte: {settings.fontSize}px</Text>
              </HStack>
            </FormLabel>
            <Slider
              value={settings.fontSize}
              onChange={(value) => handleSettingChange('fontSize', value)}
              min={12}
              max={20}
              step={1}
              colorScheme={settings.accentColor}
            >
              <SliderTrack>
                <SliderFilledTrack />
              </SliderTrack>
              <SliderThumb />
            </Slider>
            <HStack justify="space-between" mt={1}>
              <Text fontSize="xs" color="gray.500">Pequena</Text>
              <Text fontSize="xs" color="gray.500">Grande</Text>
            </HStack>
          </FormControl>
        </VStack>

        <Divider />

        {/* Advanced Settings */}
        <VStack spacing={4} align="stretch">
          <Text fontWeight="medium" color="gray.600" _dark={{ color: 'gray.300' }}>
            Configurações Avançadas
          </Text>

          <VStack spacing={3} align="stretch" pl={4}>
            <HStack justify="space-between">
              <VStack align="start" spacing={1}>
                <Text fontSize="sm" fontWeight="medium">Modo Compacto</Text>
                <Text fontSize="xs" color="gray.500">
                  Interface mais compacta com menos espaçamento
                </Text>
              </VStack>
              <Switch
                isChecked={settings.compactMode}
                onChange={(e) => handleSettingChange('compactMode', e.target.checked)}
                colorScheme={settings.accentColor}
              />
            </HStack>

            <HStack justify="space-between">
              <VStack align="start" spacing={1}>
                <Text fontSize="sm" fontWeight="medium">Animações</Text>
                <Text fontSize="xs" color="gray.500">
                  Mostrar animações e transições
                </Text>
              </VStack>
              <Switch
                isChecked={settings.showAnimations}
                onChange={(e) => handleSettingChange('showAnimations', e.target.checked)}
                colorScheme={settings.accentColor}
              />
            </HStack>

            <HStack justify="space-between">
              <HStack spacing={2}>
                <Icon as={FaEye} color="gray.500" />
                <VStack align="start" spacing={1}>
                  <Text fontSize="sm" fontWeight="medium">Alto Contraste</Text>
                  <Text fontSize="xs" color="gray.500">
                    Melhorar a visibilidade do conteúdo
                  </Text>
                </VStack>
              </HStack>
              <Switch
                isChecked={settings.highContrast}
                onChange={(e) => handleSettingChange('highContrast', e.target.checked)}
                colorScheme={settings.accentColor}
              />
            </HStack>
          </VStack>
        </VStack>

        <Divider />

        {/* Localization */}
        <VStack spacing={4} align="stretch">
          <Text fontWeight="medium" color="gray.600" _dark={{ color: 'gray.300' }}>
            Localização
          </Text>

          <HStack spacing={4}>
            <FormControl>
              <FormLabel>Idioma</FormLabel>
              <Select
                value={settings.language}
                onChange={(e) => handleSettingChange('language', e.target.value)}
                size="sm"
              >
                {languages.map((lang) => (
                  <option key={lang.value} value={lang.value}>
                    {lang.label}
                  </option>
                ))}
              </Select>
            </FormControl>

            <FormControl>
              <FormLabel>Formato de Data</FormLabel>
              <Select
                value={settings.dateFormat}
                onChange={(e) => handleSettingChange('dateFormat', e.target.value)}
                size="sm"
              >
                <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                <option value="YYYY-MM-DD">YYYY-MM-DD</option>
              </Select>
            </FormControl>

            <FormControl>
              <FormLabel>Formato de Hora</FormLabel>
              <Select
                value={settings.timeFormat}
                onChange={(e) => handleSettingChange('timeFormat', e.target.value as '12h' | '24h')}
                size="sm"
              >
                <option value="12h">12 horas</option>
                <option value="24h">24 horas</option>
              </Select>
            </FormControl>
          </HStack>
        </VStack>

        <Divider />

        {/* Save Button */}
        <HStack justify="flex-end" spacing={3}>
          <Button variant="outline">
            Resetar Padrões
          </Button>
          <Button
            colorScheme={settings.accentColor}
            onClick={handleSaveSettings}
            isLoading={loading}
            loadingText="Aplicando..."
          >
            Aplicar Configurações
          </Button>
        </HStack>
      </VStack>
    </Box>
  );
}