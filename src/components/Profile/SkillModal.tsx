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
  Select,
  NumberInput,
  NumberInputField,
  NumberInputStepper,
  NumberIncrementStepper,
  NumberDecrementStepper,
  useToast,
} from '@chakra-ui/react';
import { useState } from 'react';
import { useProfile } from '../../hooks/useProfile';

interface SkillModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SkillModal = ({ isOpen, onClose }: SkillModalProps) => {
  const { addSkill } = useProfile();
  const toast = useToast();
  
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    level: 'intermediate' as 'beginner' | 'intermediate' | 'advanced' | 'expert',
    category: 'technical' as 'technical' | 'soft' | 'language' | 'tool' | 'framework' | 'other',
    years_of_experience: 1,
  });

  const resetForm = () => {
    setFormData({
      name: '',
      level: 'intermediate',
      category: 'technical',
      years_of_experience: 1,
    });
  };

  const handleSubmit = async () => {
    if (!formData.name) {
      toast({
        title: 'Campo obrigatório',
        description: 'Por favor, digite o nome da habilidade.',
        status: 'warning',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    setLoading(true);
    try {
      await addSkill(formData);
      toast({
        title: 'Habilidade adicionada',
        description: 'Sua habilidade foi adicionada com sucesso.',
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
      resetForm();
      onClose();
    } catch (error: any) {
      toast({
        title: 'Erro ao adicionar habilidade',
        description: error.message || 'Ocorreu um erro inesperado.',
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="md">
      <ModalOverlay />
      <ModalContent>
        <ModalHeader>Adicionar Habilidade</ModalHeader>
        <ModalCloseButton />
        
        <ModalBody>
          <VStack spacing={4}>
            {/* Nome da habilidade */}
            <FormControl isRequired>
              <FormLabel>Nome da habilidade</FormLabel>
              <Input
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Ex: React, JavaScript, Comunicação"
              />
            </FormControl>

            {/* Categoria */}
            <FormControl>
              <FormLabel>Categoria</FormLabel>
              <Select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
              >
                <option value="technical">Técnica</option>
                <option value="soft">Soft Skill</option>
                <option value="language">Linguagem de Programação</option>
                <option value="tool">Ferramenta</option>
                <option value="framework">Framework/Biblioteca</option>
                <option value="other">Outro</option>
              </Select>
            </FormControl>

            {/* Nível */}
            <FormControl>
              <FormLabel>Nível de proficiência</FormLabel>
              <Select
                value={formData.level}
                onChange={(e) => setFormData({ ...formData, level: e.target.value as any })}
              >
                <option value="beginner">Iniciante</option>
                <option value="intermediate">Intermediário</option>
                <option value="advanced">Avançado</option>
                <option value="expert">Especialista</option>
              </Select>
            </FormControl>

            {/* Anos de experiência */}
            <FormControl>
              <FormLabel>Anos de experiência</FormLabel>
              <NumberInput
                value={formData.years_of_experience}
                onChange={(_, value) => setFormData({ ...formData, years_of_experience: value })}
                min={0}
                max={50}
              >
                <NumberInputField />
                <NumberInputStepper>
                  <NumberIncrementStepper />
                  <NumberDecrementStepper />
                </NumberInputStepper>
              </NumberInput>
            </FormControl>
          </VStack>
        </ModalBody>

        <ModalFooter>
          <Button variant="ghost" mr={3} onClick={handleClose}>
            Cancelar
          </Button>
          <Button colorScheme="blue" onClick={handleSubmit} isLoading={loading}>
            Adicionar habilidade
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
};