import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  Button,
  VStack,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  Select,
  useToast,
  Avatar,
  HStack,
  IconButton,
  Box,
} from '@chakra-ui/react';
import { useState, useEffect } from 'react';
import { RiCameraLine } from 'react-icons/ri';
import { ProfileData, useProfile } from '../../hooks/useProfile';

interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: ProfileData;
}

export const EditProfileModal = ({ isOpen, onClose, profile }: EditProfileModalProps) => {
  const { updateProfile } = useProfile();
  const toast = useToast();
  
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    headline: '',
    bio: '',
    about: '',
    location: '',
    phone: '',
    email: '',
    website: '',
    profile_visibility: 'public' as 'public' | 'connections' | 'private',
  });

  useEffect(() => {
    if (profile) {
      setFormData({
        name: profile.name || '',
        headline: profile.headline || '',
        bio: profile.bio || '',
        about: profile.about || '',
        location: profile.location || '',
        phone: profile.phone || '',
        email: profile.email || '',
        website: profile.website || '',
        profile_visibility: profile.profile_visibility || 'public',
      });
    }
  }, [profile]);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await updateProfile(formData);
      toast({
        title: 'Perfil atualizado',
        description: 'Suas informações foram atualizadas com sucesso.',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
      onClose();
    } catch (error: any) {
      toast({
        title: 'Erro ao atualizar perfil',
        description: error.message || 'Ocorreu um erro inesperado.',
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="xl" scrollBehavior="inside">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Editar Perfil</ModalHeader>
        <ModalCloseButton />
        
        <ModalBody>
          <VStack spacing={6}>
            {/* Avatar */}
            <Box position="relative">
              <Avatar size="xl" src={profile.avatar} name={profile.name} />
              <IconButton
                aria-label="Alterar foto"
                icon={<RiCameraLine />}
                size="sm"
                colorScheme="blue"
                rounded="full"
                position="absolute"
                bottom={0}
                right={0}
              />
            </Box>

            <VStack spacing={4} w="full">
              {/* Nome */}
              <FormControl>
                <FormLabel>Nome completo</FormLabel>
                <Input
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Seu nome completo"
                />
              </FormControl>

              {/* Headline */}
              <FormControl>
                <FormLabel>Headline profissional</FormLabel>
                <Input
                  value={formData.headline}
                  onChange={(e) => setFormData({ ...formData, headline: e.target.value })}
                  placeholder="Ex: Desenvolvedor Full Stack | React | Node.js"
                />
              </FormControl>

              {/* Bio */}
              <FormControl>
                <FormLabel>Bio (resumo)</FormLabel>
                <Textarea
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                  placeholder="Uma breve descrição sobre você..."
                  rows={3}
                  resize="vertical"
                />
              </FormControl>

              {/* Sobre */}
              <FormControl>
                <FormLabel>Sobre (descrição detalhada)</FormLabel>
                <Textarea
                  value={formData.about}
                  onChange={(e) => setFormData({ ...formData, about: e.target.value })}
                  placeholder="Conte mais sobre sua experiência, objetivos e aspirações profissionais..."
                  rows={6}
                  resize="vertical"
                />
              </FormControl>

              {/* Localização */}
              <FormControl>
                <FormLabel>Localização</FormLabel>
                <Input
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="Ex: São Paulo, SP, Brasil"
                />
              </FormControl>

              {/* Email */}
              <FormControl>
                <FormLabel>Email</FormLabel>
                <Input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="seu.email@exemplo.com"
                />
              </FormControl>

              {/* Telefone */}
              <FormControl>
                <FormLabel>Telefone</FormLabel>
                <Input
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="(11) 99999-9999"
                />
              </FormControl>

              {/* Website */}
              <FormControl>
                <FormLabel>Website/Portfolio</FormLabel>
                <Input
                  value={formData.website}
                  onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                  placeholder="https://seu-portfolio.com"
                />
              </FormControl>

              {/* Visibilidade do perfil */}
              <FormControl>
                <FormLabel>Visibilidade do perfil</FormLabel>
                <Select
                  value={formData.profile_visibility}
                  onChange={(e) => setFormData({ ...formData, profile_visibility: e.target.value as any })}
                >
                  <option value="public">Público - Qualquer pessoa pode ver</option>
                  <option value="connections">Conexões - Apenas suas conexões podem ver</option>
                  <option value="private">Privado - Apenas você pode ver</option>
                </Select>
              </FormControl>
            </VStack>
          </VStack>
        </ModalBody>

        <ModalFooter>
          <Button variant="ghost" mr={3} onClick={onClose}>
            Cancelar
          </Button>
          <Button colorScheme="blue" onClick={handleSubmit} isLoading={loading}>
            Salvar alterações
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};