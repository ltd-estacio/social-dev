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
  Checkbox,
  useToast,
  HStack,
} from '@chakra-ui/react';
import { useState, useEffect } from 'react';
import { ExperienceData, useProfile } from '../../hooks/useProfile';

interface ExperienceModalProps {
  isOpen: boolean;
  onClose: () => void;
  experience?: ExperienceData;
  mode: 'add' | 'edit';
}

export const ExperienceModal = ({ isOpen, onClose, experience, mode }: ExperienceModalProps) => {
  const { addExperience, updateExperience } = useProfile();
  const toast = useToast();
  
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    position: '',
    company: '',
    employment_type: 'full-time' as ExperienceData['employment_type'],
    location: '',
    start_date: '',
    end_date: '',
    is_current: false,
    description: '',
  });

  useEffect(() => {
    if (experience) {
      setFormData({
        position: experience.position || '',
        company: experience.company || '',
        employment_type: experience.employment_type || 'full-time',
        location: experience.location || '',
        start_date: experience.start_date || '',
        end_date: experience.end_date || '',
        is_current: experience.is_current || false,
        description: experience.description || '',
      });
    } else {
      // Reset form for add mode
      setFormData({
        position: '',
        company: '',
        employment_type: 'full-time',
        location: '',
        start_date: '',
        end_date: '',
        is_current: false,
        description: '',
      });
    }
  }, [experience, isOpen]);

  const handleSubmit = async () => {
    if (!formData.position || !formData.company || !formData.start_date) {
      toast({
        title: 'Campos obrigatórios',
        description: 'Por favor, preencha cargo, empresa e data de início.',
        status: 'warning',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    setLoading(true);
    try {
      if (mode === 'add') {
        await addExperience(formData);
        toast({
          title: 'Experiência adicionada',
          description: 'Sua experiência foi adicionada com sucesso.',
          status: 'success',
          duration: 3000,
          isClosable: true,
        });
      } else {
        await updateExperience(experience!.id, formData);
        toast({
          title: 'Experiência atualizada',
          description: 'Sua experiência foi atualizada com sucesso.',
          status: 'success',
          duration: 3000,
          isClosable: true,
        });
      }
      onClose();
    } catch (error: any) {
      toast({
        title: `Erro ao ${mode === 'add' ? 'adicionar' : 'atualizar'} experiência`,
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
        <ModalHeader>
          {mode === 'add' ? 'Adicionar Experiência' : 'Editar Experiência'}
        </ModalHeader>
        <ModalCloseButton />
        
        <ModalBody>
          <VStack spacing={4}>
            {/* Cargo */}
            <FormControl isRequired>
              <FormLabel>Cargo</FormLabel>
              <Input
                value={formData.position}
                onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                placeholder="Ex: Desenvolvedor Full Stack"
              />
            </FormControl>

            {/* Empresa */}
            <FormControl isRequired>
              <FormLabel>Empresa</FormLabel>
              <Input
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                placeholder="Ex: Empresa XYZ Ltda"
              />
            </FormControl>

            {/* Tipo de emprego */}
            <FormControl>
              <FormLabel>Tipo de emprego</FormLabel>
              <Select
                value={formData.employment_type}
                onChange={(e) => setFormData({ ...formData, employment_type: e.target.value as any })}
              >
                <option value="full-time">Tempo integral</option>
                <option value="part-time">Meio período</option>
                <option value="contract">Contrato</option>
                <option value="freelance">Freelance</option>
                <option value="internship">Estágio</option>
                <option value="volunteer">Voluntário</option>
              </Select>
            </FormControl>

            {/* Localização */}
            <FormControl>
              <FormLabel>Localização</FormLabel>
              <Input
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="Ex: São Paulo, SP"
              />
            </FormControl>

            {/* Checkbox trabalho atual */}
            <FormControl>
              <Checkbox
                isChecked={formData.is_current}
                onChange={(e) => setFormData({ 
                  ...formData, 
                  is_current: e.target.checked,
                  end_date: e.target.checked ? '' : formData.end_date
                })}
              >
                Este é meu trabalho atual
              </Checkbox>
            </FormControl>

            {/* Datas */}
            <HStack w="full" spacing={4}>
              <FormControl isRequired>
                <FormLabel>Data de início</FormLabel>
                <Input
                  type="date"
                  value={formData.start_date}
                  onChange={(e) => setFormData({ ...formData, start_date: e.target.value })}
                />
              </FormControl>

              {!formData.is_current && (
                <FormControl>
                  <FormLabel>Data de término</FormLabel>
                  <Input
                    type="date"
                    value={formData.end_date}
                    onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                  />
                </FormControl>
              )}
            </HStack>

            {/* Descrição */}
            <FormControl>
              <FormLabel>Descrição</FormLabel>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Descreva suas principais responsabilidades e conquistas neste cargo..."
                rows={6}
                resize="vertical"
              />
            </FormControl>
          </VStack>
        </ModalBody>

        <ModalFooter>
          <Button variant="ghost" mr={3} onClick={onClose}>
            Cancelar
          </Button>
          <Button colorScheme="blue" onClick={handleSubmit} isLoading={loading}>
            {mode === 'add' ? 'Adicionar' : 'Salvar alterações'}
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};