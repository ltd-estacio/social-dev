import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import {
  Box,
  Container,
  Grid,
  GridItem,
  VStack,
  HStack,
  Text,
  Avatar,
  Button,
  Badge,
  Divider,
  Icon,
  useColorModeValue,
  Skeleton,
  SkeletonText,
  useDisclosure,
  Tooltip,
  Progress,
  Stat,
  StatLabel,
  StatNumber,
  SimpleGrid,
  Card,
  CardBody,
  CardHeader,
  Heading,
  Link,
  Tag,
  Wrap,
  WrapItem,
  IconButton,
} from '@chakra-ui/react';
import {
  RiEditLine,
  RiGlobalLine,
  RiMapPinLine,
  RiPhoneLine,
  RiMailLine,
  RiBriefcaseLine,
  RiGraduationCapLine,
  RiAwardLine,
  RiCodeLine,
  RiBookLine,
  RiTranslate,
  RiServiceLine,
  RiUserFollowLine,
  RiThumbUpLine,
  RiStarLine,
  RiExternalLinkLine,
  RiCalendarLine,
  RiTimeLine,
} from 'react-icons/ri';
import { useProfile } from '../../hooks/useProfile';
import { useAuth } from '../../hooks/useAuth';
import { useConnections } from '../../hooks/useConnections';
// import { format, parseISO } from 'date-fns';
// import { ptBR } from 'date-fns/locale';
import { EditProfileModal } from '../../components/Profile/EditProfileModal';
import { ExperienceModal } from '../../components/Profile/ExperienceModal';
import { EducationModal } from '../../components/Profile/EducationModal';
import { SkillModal } from '../../components/Profile/SkillModal';

interface ProfileParams {
  userId: string;
}

export const Profile = () => {
  const { userId } = useParams<ProfileParams>();
  const { user } = useAuth();
  const isOwnProfile = !userId || userId === user?.id;
  
  const {
    profile,
    experience,
    education,
    certifications,
    projects,
    skills,
    courses,
    languages,
    services,
    loading,
    error,
    endorseSkill
  } = useProfile(userId);

  const { followUser, unfollowUser, isFollowing, loading: loadingConnection } = useConnections();

  // Modal states
  const { isOpen: isEditProfileOpen, onOpen: onEditProfileOpen, onClose: onEditProfileClose } = useDisclosure();
  const { isOpen: isExperienceModalOpen, onOpen: onExperienceModalOpen, onClose: onExperienceModalClose } = useDisclosure();
  const { isOpen: isEducationModalOpen, onOpen: onEducationModalOpen, onClose: onEducationModalClose } = useDisclosure();
  const { isOpen: isSkillModalOpen, onOpen: onSkillModalOpen, onClose: onSkillModalClose } = useDisclosure();
  
  const [editingExperience, setEditingExperience] = useState<any>(null);
  const [editingEducation, setEditingEducation] = useState<any>(null);

  const bg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');
  const textColor = useColorModeValue('gray.600', 'gray.300');
  const headingColor = useColorModeValue('gray.900', 'white');

  const handleFollowToggle = async () => {
    if (!profile) return;
    
    if (isFollowing(profile.id)) {
      await unfollowUser(profile.id);
    } else {
      await followUser(profile.id);
    }
  };

  const formatDate = (date: string | null) => {
    if (!date) return 'Presente';
    const dateObj = new Date(date);
    return dateObj.toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' });
  };

  const getSkillLevelColor = (level: string) => {
    switch (level) {
      case 'beginner': return 'blue';
      case 'intermediate': return 'green';
      case 'advanced': return 'orange';
      case 'expert': return 'purple';
      default: return 'gray';
    }
  };

  const getProficiencyText = (proficiency: string) => {
    const proficiencyMap = {
      'elementary': 'Básico',
      'limited_working': 'Intermediário',
      'professional_working': 'Profissional',
      'full_professional': 'Fluente',
      'native': 'Nativo'
    };
    return proficiencyMap[proficiency as keyof typeof proficiencyMap] || proficiency;
  };

  if (loading) {
    return (
      <Container maxW="7xl" py={8}>
        <Grid templateColumns={{ base: '1fr', lg: '1fr 2fr' }} gap={8}>
          <GridItem>
            <VStack spacing={6}>
              <Box bg={bg} p={6} rounded="lg" border="1px" borderColor={borderColor} w="full">
                <VStack spacing={4}>
                  <Skeleton height="120px" width="120px" rounded="full" />
                  <SkeletonText mt="4" noOfLines={2} spacing="4" />
                  <Skeleton height="20px" width="80%" />
                </VStack>
              </Box>
            </VStack>
          </GridItem>
          <GridItem>
            <VStack spacing={6}>
              {[...Array(3)].map((_, i) => (
                <Box key={i} bg={bg} p={6} rounded="lg" border="1px" borderColor={borderColor} w="full">
                  <SkeletonText mt="4" noOfLines={4} spacing="4" />
                </Box>
              ))}
            </VStack>
          </GridItem>
        </Grid>
      </Container>
    );
  }

  if (error || !profile) {
    return (
      <Container maxW="7xl" py={8}>
        <Text color="red.500" textAlign="center">
          {error || 'Perfil não encontrado'}
        </Text>
      </Container>
    );
  }

  return (
    <Container maxW="7xl" py={8}>
      <Grid templateColumns={{ base: '1fr', lg: '1fr 2fr' }} gap={8}>
        {/* Sidebar - Informações básicas */}
        <GridItem>
          <VStack spacing={6}>
            {/* Card do perfil principal */}
            <Card bg={bg} border="1px" borderColor={borderColor} w="full">
              <CardBody p={6}>
                <VStack spacing={4} align="center">
                  <Avatar 
                    size="2xl" 
                    src={profile.avatar} 
                    name={profile.name}
                    border="4px solid"
                    borderColor="blue.500"
                  />
                  
                  <VStack spacing={2} textAlign="center">
                    <Heading size="lg" color={headingColor}>
                      {profile.name}
                    </Heading>
                    
                    {profile.headline && (
                      <Text fontSize="md" color={textColor} fontWeight="medium">
                        {profile.headline}
                      </Text>
                    )}
                    
                    {profile.location && (
                      <HStack color={textColor}>
                        <Icon as={RiMapPinLine} />
                        <Text fontSize="sm">{profile.location}</Text>
                      </HStack>
                    )}
                  </VStack>

                  {!isOwnProfile && (
                    <Button
                      colorScheme={isFollowing(profile.id) ? 'gray' : 'blue'}
                      size="md"
                      leftIcon={<Icon as={RiUserFollowLine} />}
                      onClick={handleFollowToggle}
                      isLoading={loadingConnection}
                      w="full"
                    >
                      {isFollowing(profile.id) ? 'Deixar de seguir' : 'Seguir'}
                    </Button>
                  )}

                  {isOwnProfile && (
                    <Button
                      variant="outline"
                      leftIcon={<Icon as={RiEditLine} />}
                      w="full"
                      onClick={onEditProfileOpen}
                    >
                      Editar perfil
                    </Button>
                  )}
                </VStack>
              </CardBody>
            </Card>

            {/* Estatísticas do perfil */}
            {profile.stats && (
              <Card bg={bg} border="1px" borderColor={borderColor} w="full">
                <CardHeader pb={2}>
                  <Heading size="md">Estatísticas</Heading>
                </CardHeader>
                <CardBody pt={0}>
                  <SimpleGrid columns={2} spacing={4}>
                    <Stat>
                      <StatLabel fontSize="xs">Visualizações (30d)</StatLabel>
                      <StatNumber fontSize="md">{profile.stats.profile_views_last_30_days}</StatNumber>
                    </Stat>
                    <Stat>
                      <StatLabel fontSize="xs">Conexões</StatLabel>
                      <StatNumber fontSize="md">{profile.stats.total_connections}</StatNumber>
                    </Stat>
                    <Stat>
                      <StatLabel fontSize="xs">Habilidades</StatLabel>
                      <StatNumber fontSize="md">{profile.stats.skills_count}</StatNumber>
                    </Stat>
                    <Stat>
                      <StatLabel fontSize="xs">Endorsements</StatLabel>
                      <StatNumber fontSize="md">{profile.stats.endorsements_count}</StatNumber>
                    </Stat>
                  </SimpleGrid>
                  
                  {isOwnProfile && (
                    <Box mt={4}>
                      <Text fontSize="xs" color={textColor} mb={2}>
                        Completude do perfil: {profile.profile_completion_percentage}%
                      </Text>
                      <Progress 
                        value={profile.profile_completion_percentage} 
                        colorScheme="blue" 
                        size="sm" 
                        rounded="md"
                      />
                    </Box>
                  )}
                </CardBody>
              </Card>
            )}

            {/* Informações de contato */}
            <Card bg={bg} border="1px" borderColor={borderColor} w="full">
              <CardHeader pb={2}>
                <Heading size="md">Contato</Heading>
              </CardHeader>
              <CardBody pt={0}>
                <VStack spacing={3} align="stretch">
                  {profile.email && (
                    <HStack>
                      <Icon as={RiMailLine} color="blue.500" />
                      <Link href={`mailto:${profile.email}`} color="blue.500" fontSize="sm">
                        {profile.email}
                      </Link>
                    </HStack>
                  )}
                  
                  {profile.phone && (
                    <HStack>
                      <Icon as={RiPhoneLine} color="green.500" />
                      <Text fontSize="sm">{profile.phone}</Text>
                    </HStack>
                  )}
                  
                  {profile.website && (
                    <HStack>
                      <Icon as={RiGlobalLine} color="purple.500" />
                      <Link href={profile.website} isExternal color="blue.500" fontSize="sm">
                        Website <Icon as={RiExternalLinkLine} mx={1} />
                      </Link>
                    </HStack>
                  )}
                </VStack>
              </CardBody>
            </Card>

            {/* Idiomas */}
            {languages.length > 0 && (
              <Card bg={bg} border="1px" borderColor={borderColor} w="full">
                <CardHeader pb={2}>
                  <HStack>
                    <Icon as={RiTranslate} color="blue.500" />
                    <Heading size="md">Idiomas</Heading>
                  </HStack>
                </CardHeader>
                <CardBody pt={0}>
                  <VStack spacing={3} align="stretch">
                    {languages.map((lang) => (
                      <HStack key={lang.id} justify="space-between">
                        <Text fontWeight="medium">{lang.language}</Text>
                        <Badge colorScheme="blue" variant="subtle">
                          {getProficiencyText(lang.proficiency)}
                        </Badge>
                      </HStack>
                    ))}
                  </VStack>
                </CardBody>
              </Card>
            )}
          </VStack>
        </GridItem>

        {/* Conteúdo principal */}
        <GridItem>
          <VStack spacing={6}>
            {/* Sobre */}
            {profile.about && (
              <Card bg={bg} border="1px" borderColor={borderColor} w="full">
                <CardHeader pb={2}>
                  <Heading size="md">Sobre</Heading>
                </CardHeader>
                <CardBody pt={0}>
                  <Text whiteSpace="pre-line" lineHeight={1.6}>
                    {profile.about}
                  </Text>
                </CardBody>
              </Card>
            )}

            {/* Experiência */}
            {(experience.length > 0 || isOwnProfile) && (
              <Card bg={bg} border="1px" borderColor={borderColor} w="full">
                <CardHeader pb={2}>
                  <HStack justify="space-between">
                    <HStack>
                      <Icon as={RiBriefcaseLine} color="blue.500" />
                      <Heading size="md">Experiência</Heading>
                    </HStack>
                    {isOwnProfile && (
                      <Button 
                        size="sm" 
                        leftIcon={<Icon as={RiEditLine} />}
                        onClick={() => {
                          setEditingExperience(null);
                          onExperienceModalOpen();
                        }}
                      >
                        Adicionar
                      </Button>
                    )}
                  </HStack>
                </CardHeader>
                <CardBody pt={0}>
                  <VStack spacing={6} align="stretch">
                    {experience.map((exp, index) => (
                      <Box key={exp.id}>
                        <HStack align="start" spacing={4}>
                          <Box
                            w={12}
                            h={12}
                            bg="blue.500"
                            rounded="md"
                            display="flex"
                            alignItems="center"
                            justifyContent="center"
                            flexShrink={0}
                          >
                            <Icon as={RiBriefcaseLine} color="white" />
                          </Box>
                          
                          <VStack align="stretch" spacing={2} flex={1}>
                            <HStack justify="space-between" align="start">
                              <VStack align="stretch" spacing={1}>
                                <Text fontWeight="bold" fontSize="lg">{exp.position}</Text>
                                <Text color={textColor} fontWeight="medium">{exp.company}</Text>
                                <HStack>
                                  <Badge colorScheme="blue" variant="subtle">
                                    {exp.employment_type.replace('-', ' ')}
                                  </Badge>
                                  {exp.location && (
                                    <HStack fontSize="sm" color={textColor}>
                                      <Icon as={RiMapPinLine} />
                                      <Text>{exp.location}</Text>
                                    </HStack>
                                  )}
                                </HStack>
                              </VStack>
                              
                              {isOwnProfile && (
                                <IconButton
                                  aria-label="Editar experiência"
                                  icon={<RiEditLine />}
                                  size="sm"
                                  variant="ghost"
                                  onClick={() => {
                                    setEditingExperience(exp);
                                    onExperienceModalOpen();
                                  }}
                                />
                              )}
                            </HStack>
                            
                            <HStack fontSize="sm" color={textColor}>
                              <Icon as={RiCalendarLine} />
                              <Text>
                                {formatDate(exp.start_date)} - {exp.is_current ? 'Presente' : formatDate(exp.end_date)}
                              </Text>
                            </HStack>
                            
                            {exp.description && (
                              <Text mt={2} whiteSpace="pre-line" lineHeight={1.6}>
                                {exp.description}
                              </Text>
                            )}
                          </VStack>
                        </HStack>
                        
                        {index < experience.length - 1 && <Divider mt={6} />}
                      </Box>
                    ))}
                  </VStack>
                </CardBody>
              </Card>
            )}

            {/* Habilidades */}
            {(skills.length > 0 || isOwnProfile) && (
              <Card bg={bg} border="1px" borderColor={borderColor} w="full">
                <CardHeader pb={2}>
                  <HStack justify="space-between">
                    <HStack>
                      <Icon as={RiCodeLine} color="purple.500" />
                      <Heading size="md">Habilidades</Heading>
                    </HStack>
                    {isOwnProfile && (
                      <Button 
                        size="sm" 
                        leftIcon={<Icon as={RiEditLine} />}
                        onClick={onSkillModalOpen}
                      >
                        Adicionar
                      </Button>
                    )}
                  </HStack>
                </CardHeader>
                <CardBody pt={0}>
                  <Wrap spacing={3}>
                    {skills.map((skill) => (
                      <WrapItem key={skill.id}>
                        <Tooltip 
                          label={`${skill.level} • ${skill.years_of_experience || 0} anos de experiência`}
                          placement="top"
                        >
                          <Tag
                            size="lg"
                            colorScheme={getSkillLevelColor(skill.level)}
                            variant="subtle"
                            cursor="default"
                          >
                            <HStack spacing={2}>
                              <Text>{skill.name}</Text>
                              {!isOwnProfile && (
                                <IconButton
                                  aria-label="Endorse skill"
                                  icon={<RiThumbUpLine />}
                                  size="xs"
                                  variant="ghost"
                                  onClick={() => endorseSkill(skill.id)}
                                />
                              )}
                              {skill.endorsements_count && skill.endorsements_count > 0 && (
                                <Badge variant="solid" colorScheme={getSkillLevelColor(skill.level)}>
                                  {skill.endorsements_count}
                                </Badge>
                              )}
                            </HStack>
                          </Tag>
                        </Tooltip>
                      </WrapItem>
                    ))}
                  </Wrap>
                </CardBody>
              </Card>
            )}
          </VStack>
        </GridItem>
      </Grid>

      {/* Modals */}
      {profile && (
        <EditProfileModal
          isOpen={isEditProfileOpen}
          onClose={onEditProfileClose}
          profile={profile}
        />
      )}

      <ExperienceModal
        isOpen={isExperienceModalOpen}
        onClose={onExperienceModalClose}
        experience={editingExperience}
        mode={editingExperience ? 'edit' : 'add'}
      />

      <EducationModal
        isOpen={isEducationModalOpen}
        onClose={onEducationModalClose}
        education={editingEducation}
        mode={editingEducation ? 'edit' : 'add'}
      />

      <SkillModal
        isOpen={isSkillModalOpen}
        onClose={onSkillModalClose}
      />
    </Container>
  );
};