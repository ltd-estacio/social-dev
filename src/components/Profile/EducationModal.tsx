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
  Checkbox,
  useToast,
  HStack,
} from '@chakra-ui/react';
import { useState, useEffect } from 'react';
import { EducationData, useProfile } from '../../hooks/useProfile';

interface EducationModalProps {
  isOpen: boolean;
  onClose: () => void;
  education?: EducationData;
  mode: 'add' | 'edit';
}

export const EducationModal = ({ isOpen, onClose, education, mode }: EducationModalProps) => {
  const { addEducation, updateEducation } = useProfile();
  const toast = useToast();
  
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    degree: '',
    institution: '',
    field_of_study: '',
    start_date: '',
    end_date: '',
    is_current: false,
    grade: '',
    description: '',
  });

  useEffect(() => {
    if (education) {
      setFormData({
        degree: education.degree || '',
        institution: education.institution || '',
        field_of_study: education.field_of_study || '',
        start_date: education.start_date || '',
        end_date: education.end_date || '',
        is_current: education.is_current || false,
        grade: education.grade || '',
        description: education.description || '',
      });
    } else {
      // Reset form for add mode
      setFormData({
        degree: '',
        institution: '',
        field_of_study: '',
        start_date: '',
        end_date: '',
        is_current: false,
        grade: '',
        description: '',
      });
    }
  }, [education, isOpen]);

  const handleSubmit = async () => {
    if (!formData.degree || !formData.institution || !formData.start_date) {
      toast({
        title: 'Campos obrigatórios',
        description: 'Por favor, preencha curso, instituição e data de início.',
        status: 'warning',
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    setLoading(true);
    try {
      if (mode === 'add') {
        await addEducation(formData);
        toast({
          title: 'Formação adicionada',
          description: 'Sua formação foi adicionada com sucesso.',
          status: 'success',
          duration: 3000,
          isClosable: true,
        });
      } else {
        await updateEducation(education!.id, formData);
        toast({
          title: 'Formação atualizada',
          description: 'Sua formação foi atualizada com sucesso.',
          status: 'success',
          duration: 3000,
          isClosable: true,
        });
      }
      onClose();
    } catch (error: any) {
      toast({
        title: `Erro ao ${mode === 'add' ? 'adicionar' : 'atualizar'} formação`,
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
          {mode === 'add' ? 'Adicionar Formação' : 'Editar Formação'}
        </ModalHeader>
        <ModalCloseButton />
        
        <ModalBody>
          <VStack spacing={4}>
            {/* Curso/Grau */}
            <FormControl isRequired>
              <FormLabel>Curso/Grau</FormLabel>
              <Input
                value={formData.degree}
                onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                placeholder="Ex: Bacharelado em Ciência da Computação"
              />
            </FormControl>

            {/* Instituição */}
            <FormControl isRequired>
              <FormLabel>Instituição</FormLabel>
              <Input
                value={formData.institution}
                onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                placeholder="Ex: Universidade de São Paulo"
              />
            </FormControl>

            {/* Área de estudo */}
            <FormControl>
              <FormLabel>Área de estudo</FormLabel>
              <Input
                value={formData.field_of_study}
                onChange={(e) => setFormData({ ...formData, field_of_study: e.target.value })}
                placeholder="Ex: Ciência da Computação"
              />
            </FormControl>

            {/* Nota/Conceito */}
            <FormControl>
              <FormLabel>Nota/Conceito</FormLabel>
              <Input
                value={formData.grade}
                onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                placeholder="Ex: 9.5, Magna Cum Laude, etc."
              />
            </FormControl>

            {/* Checkbox estudando atualmente */}
            <FormControl>
              <Checkbox
                isChecked={formData.is_current}
                onChange={(e) => setFormData({ 
                  ...formData, 
                  is_current: e.target.checked,
                  end_date: e.target.checked ? '' : formData.end_date
                })}
              >
                Estou cursando atualmente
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
                  <FormLabel>Data de conclusão</FormLabel>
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
                placeholder="Descreva atividades extracurriculares, projetos relevantes, etc..."
                rows={4}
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