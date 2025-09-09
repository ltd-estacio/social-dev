import {
  Box,
  VStack,
  Text,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  Button,
  Avatar,
  HStack,
  useColorModeValue,
  useToast,
  Flex,
  Icon,
  InputGroup,
  InputLeftElement,
  Divider
} from '@chakra-ui/react';
import { useState } from 'react';
import { FaUser, FaBriefcase, FaBuilding, FaEnvelope, FaCamera } from 'react-icons/fa';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../services/supabase';

export function ProfileSettings() {
  const { user } = useAuth();
  const toast = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    occupation: user?.occupation || '',
    company: user?.company || '',
    bio: '',
    location: '',
    website: '',
    linkedin: '',
    github: ''
  });

  const cardBg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      const { error } = await supabase
        .from('users')
        .update({
          name: formData.name,
          occupation: formData.occupation,
          company: formData.company,
          bio: formData.bio,
          location: formData.location,
          website: formData.website,
          linkedin: formData.linkedin,
          github: formData.github
        })
        .eq('id', user.id);

      if (error) throw error;

      toast({
        title: 'Perfil atualizado!',
        description: 'Suas informações foram salvas com sucesso.',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
    } catch (error) {
      toast({
        title: 'Erro ao salvar',
        description: 'Ocorreu um erro ao salvar suas informações.',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleAvatarUpload = () => {
    // Implementar upload de avatar aqui
    toast({
      title: 'Em desenvolvimento',
      description: 'A funcionalidade de upload de foto será implementada em breve.',
      status: 'info',
      duration: 3000,
      isClosable: true,
    });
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
          <Text fontSize="xl" fontWeight="bold" mb={2}>
            Informações do Perfil
          </Text>
          <Text color="gray.500" fontSize="sm">
            Atualize suas informações pessoais e profissionais
          </Text>
        </Box>

        <Divider />

        {/* Avatar Section */}
        <Flex align="center" gap={4}>
          <Avatar
            size="xl"
            src={user?.avatar}
            name={user?.name}
          />
          <VStack align="start" spacing={2}>
            <Text fontWeight="medium">Foto do Perfil</Text>
            <Text fontSize="sm" color="gray.500">
              JPG, PNG. Máximo 2MB.
            </Text>
            <Button
              size="sm"
              leftIcon={<Icon as={FaCamera} />}
              variant="outline"
              onClick={handleAvatarUpload}
            >
              Alterar Foto
            </Button>
          </VStack>
        </Flex>

        <Divider />

        {/* Personal Information */}
        <VStack spacing={4} align="stretch">
          <Text fontWeight="medium" color="gray.600" _dark={{ color: 'gray.300' }}>
            Informações Pessoais
          </Text>
          
          <HStack spacing={4}>
            <FormControl>
              <FormLabel>Nome Completo</FormLabel>
              <InputGroup>
                <InputLeftElement>
                  <Icon as={FaUser} color="gray.400" />
                </InputLeftElement>
                <Input
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Seu nome completo"
                />
              </InputGroup>
            </FormControl>

            <FormControl>
              <FormLabel>Email</FormLabel>
              <InputGroup>
                <InputLeftElement>
                  <Icon as={FaEnvelope} color="gray.400" />
                </InputLeftElement>
                <Input
                  value={user?.contact || ''}
                  isReadOnly
                  bg={useColorModeValue('gray.50', 'gray.700')}
                  color="gray.500"
                />
              </InputGroup>
            </FormControl>
          </HStack>

          <FormControl>
            <FormLabel>Localização</FormLabel>
            <Input
              value={formData.location}
              onChange={(e) => handleInputChange('location', e.target.value)}
              placeholder="Cidade, Estado, País"
            />
          </FormControl>

          <FormControl>
            <FormLabel>Bio</FormLabel>
            <Textarea
              value={formData.bio}
              onChange={(e) => handleInputChange('bio', e.target.value)}
              placeholder="Conte um pouco sobre você..."
              rows={3}
            />
          </FormControl>
        </VStack>

        <Divider />

        {/* Professional Information */}
        <VStack spacing={4} align="stretch">
          <Text fontWeight="medium" color="gray.600" _dark={{ color: 'gray.300' }}>
            Informações Profissionais
          </Text>

          <HStack spacing={4}>
            <FormControl>
              <FormLabel>Ocupação</FormLabel>
              <InputGroup>
                <InputLeftElement>
                  <Icon as={FaBriefcase} color="gray.400" />
                </InputLeftElement>
                <Input
                  value={formData.occupation}
                  onChange={(e) => handleInputChange('occupation', e.target.value)}
                  placeholder="Ex: Desenvolvedor Full Stack"
                />
              </InputGroup>
            </FormControl>

            <FormControl>
              <FormLabel>Empresa</FormLabel>
              <InputGroup>
                <InputLeftElement>
                  <Icon as={FaBuilding} color="gray.400" />
                </InputLeftElement>
                <Input
                  value={formData.company}
                  onChange={(e) => handleInputChange('company', e.target.value)}
                  placeholder="Ex: Tech Company Inc."
                />
              </InputGroup>
            </FormControl>
          </HStack>
        </VStack>

        <Divider />

        {/* Social Links */}
        <VStack spacing={4} align="stretch">
          <Text fontWeight="medium" color="gray.600" _dark={{ color: 'gray.300' }}>
            Links Sociais
          </Text>

          <HStack spacing={4}>
            <FormControl>
              <FormLabel>Website</FormLabel>
              <Input
                value={formData.website}
                onChange={(e) => handleInputChange('website', e.target.value)}
                placeholder="https://seusite.com"
              />
            </FormControl>

            <FormControl>
              <FormLabel>LinkedIn</FormLabel>
              <Input
                value={formData.linkedin}
                onChange={(e) => handleInputChange('linkedin', e.target.value)}
                placeholder="linkedin.com/in/seuperfil"
              />
            </FormControl>
          </HStack>

          <FormControl>
            <FormLabel>GitHub</FormLabel>
            <Input
              value={formData.github}
              onChange={(e) => handleInputChange('github', e.target.value)}
              placeholder="github.com/seuusuario"
            />
          </FormControl>
        </VStack>

        <Divider />

        {/* Save Button */}
        <Flex justify="flex-end">
          <Button
            colorScheme="blue"
            onClick={handleSave}
            isLoading={loading}
            loadingText="Salvando..."
          >
            Salvar Alterações
          </Button>
        </Flex>
      </VStack>
    </Box>
  );
}