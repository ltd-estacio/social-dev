import { useState, useRef, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import {
  Grid,
  GridItem,
  Box,
  VStack,
  HStack,
  Text,
  Input,
  Button,
  Avatar,
  Badge,
  IconButton,
  Tooltip,
  useColorModeValue,
  Spinner,
  Alert,
  AlertIcon,
  Flex,
  Divider,
  useDisclosure,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalFooter,
  ModalBody,
  ModalCloseButton,
  FormControl,
  FormLabel,
  Textarea,
  Select,
  NumberInput,
  NumberInputField,
  Switch,
  Code,
  Card,
  CardBody,
  CardHeader,
  Heading,
  SimpleGrid,
  Progress,
  Tag,
  Wrap,
  WrapItem,
} from '@chakra-ui/react';
import {
  RiSendPlaneLine,
  RiAddLine,
  RiCodeLine,
  RiBarChartLine,
  RiThumbUpLine,
  RiHeartLine,
  RiEmotionLine,
  RiFireLine,
  RiRocketLine,
  RiEyeLine,
  RiUserLine,
  RiMessageLine,
  RiTimeLine,
  RiHashtag,
  RiShieldLine,
  RiStarLine,
  RiEdit2Line,
  RiCheckLine,
} from 'react-icons/ri';
import { Header } from '../../components/Header';
import { SideBar } from '../../components/Sidebar';
import { useDevChat } from '../../hooks/useDevChat';

const REACTIONS = ['👍', '❤️', '😄', '🔥', '🚀'];

export function DevChat() {
  const {
    rooms,
    currentRoom,
    messages,
    members,
    loading,
    error,
    isJoined,
    joinRoom,
    leaveRoom,
    selectRoom,
    sendMessage,
    sendCodeSnippet,
    createPoll,
    addReaction,
    removeReaction,
  } = useDevChat();

  const [messageInput, setMessageInput] = useState('');
  const [selectedRoomFilter, setSelectedRoomFilter] = useState('all');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Modal states
  const { isOpen: isCodeModalOpen, onOpen: onCodeModalOpen, onClose: onCodeModalClose } = useDisclosure();
  const { isOpen: isPollModalOpen, onOpen: onPollModalOpen, onClose: onPollModalClose } = useDisclosure();

  // Code snippet modal state
  const [codeSnippet, setCodeSnippet] = useState({
    title: '',
    language: 'javascript',
    code: '',
    description: '',
  });

  // Poll modal state
  const [poll, setPoll] = useState({
    question: '',
    options: ['', ''],
    multipleChoice: false,
    expiresInMinutes: 60,
  });

  const bg = useColorModeValue('white', 'gray.800');
  const borderColor = useColorModeValue('gray.200', 'gray.700');
  const textColor = useColorModeValue('gray.600', 'gray.300');
  const bgSecondary = useColorModeValue('gray.50', 'gray.700');
  const activeBg = useColorModeValue('blue.50', 'blue.900');
  const activeColor = useColorModeValue('blue.600', 'blue.200');

  // Auto scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async () => {
    if (!messageInput.trim()) return;

    const success = await sendMessage(messageInput.trim());
    if (success) {
      setMessageInput('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleJoinRoom = async (roomId: string) => {
    await joinRoom(roomId);
  };

  const handleLeaveRoom = async (roomId: string) => {
    await leaveRoom(roomId);
  };

  const handleSendCodeSnippet = async () => {
    if (!codeSnippet.title || !codeSnippet.code) return;

    const success = await sendCodeSnippet(
      codeSnippet.title,
      codeSnippet.language,
      codeSnippet.code,
      codeSnippet.description
    );

    if (success) {
      setCodeSnippet({ title: '', language: 'javascript', code: '', description: '' });
      onCodeModalClose();
    }
  };

  const handleCreatePoll = async () => {
    const validOptions = poll.options.filter(opt => opt.trim());
    if (!poll.question || validOptions.length < 2) return;

    const success = await createPoll(
      poll.question,
      validOptions,
      poll.multipleChoice,
      poll.expiresInMinutes
    );

    if (success) {
      setPoll({ question: '', options: ['', ''], multipleChoice: false, expiresInMinutes: 60 });
      onPollModalClose();
    }
  };

  const addPollOption = () => {
    setPoll(prev => ({ ...prev, options: [...prev.options, ''] }));
  };

  const updatePollOption = (index: number, value: string) => {
    setPoll(prev => ({
      ...prev,
      options: prev.options.map((opt, i) => i === index ? value : opt)
    }));
  };

  const removePollOption = (index: number) => {
    if (poll.options.length > 2) {
      setPoll(prev => ({
        ...prev,
        options: prev.options.filter((_, i) => i !== index)
      }));
    }
  };

  const filteredRooms = rooms.filter(room => {
    if (selectedRoomFilter === 'all') return true;
    if (selectedRoomFilter === 'joined') return room.is_member;
    return room.technology === selectedRoomFilter;
  });

  const technologies = Array.from(new Set(rooms.map(room => room.technology)));

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

    if (diffInHours < 1) {
      const diffInMinutes = Math.floor(diffInHours * 60);
      return `${diffInMinutes}m`;
    } else if (diffInHours < 24) {
      return `${Math.floor(diffInHours)}h`;
    } else {
      return date.toLocaleDateString('pt-BR', { 
        day: '2-digit', 
        month: '2-digit' 
      });
    }
  };

  if (error) {
    return (
      <Alert status="error">
        <AlertIcon />
        {error}
      </Alert>
    );
  }

  return (
    <>
      <Helmet>
        <title>Dev Chat | Social Dev</title>
      </Helmet>
      <Header />
      <Grid
        templateColumns="repeat(12, 1fr)"
        maxW="1480px"
        mx="auto"
        px="6"
        gap="4"
        minH="calc(100vh - 80px)"
      >
        <GridItem colStart={1} colEnd={3}>
          <SideBar />
        </GridItem>

        {/* Rooms List */}
        <GridItem colStart={3} colEnd={5}>
          <VStack spacing={4} align="stretch">
            <Card bg={bg} border="1px" borderColor={borderColor}>
              <CardHeader pb={2}>
                <Heading size="md">Dev Chat Rooms</Heading>
              </CardHeader>
              <CardBody pt={0}>
                <VStack spacing={4} align="stretch">
                  {/* Filter */}
                  <Select
                    value={selectedRoomFilter}
                    onChange={(e) => setSelectedRoomFilter(e.target.value)}
                    size="sm"
                  >
                    <option value="all">Todas as salas</option>
                    <option value="joined">Minhas salas</option>
                    {technologies.map(tech => (
                      <option key={tech} value={tech}>
                        {tech.charAt(0).toUpperCase() + tech.slice(1)}
                      </option>
                    ))}
                  </Select>

                  {/* Rooms */}
                  {loading ? (
                    <Flex justify="center" p={4}>
                      <Spinner />
                    </Flex>
                  ) : (
                    <VStack spacing={2} align="stretch">
                      {filteredRooms.map((room) => (
                        <Box
                          key={room.id}
                          p={3}
                          rounded="md"
                          border="1px"
                          borderColor={currentRoom?.id === room.id ? activeColor : borderColor}
                          bg={currentRoom?.id === room.id ? activeBg : bg}
                          cursor="pointer"
                          onClick={() => selectRoom(room)}
                          _hover={{ bg: bgSecondary }}
                        >
                          <VStack spacing={2} align="stretch">
                            <HStack justify="space-between">
                              <HStack spacing={2}>
                                <Text fontSize="lg">{room.icon}</Text>
                                <VStack align="start" spacing={0}>
                                  <Text fontWeight="bold" fontSize="sm">
                                    {room.name}
                                  </Text>
                                  <Text fontSize="xs" color={textColor}>
                                    {room.description}
                                  </Text>
                                </VStack>
                              </HStack>
                              
                              {room.is_member ? (
                                <Badge colorScheme="green" size="sm">
                                  <RiCheckLine />
                                </Badge>
                              ) : (
                                <IconButton
                                  aria-label="Join room"
                                  icon={<RiAddLine />}
                                  size="sm"
                                  variant="ghost"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleJoinRoom(room.id);
                                  }}
                                />
                              )}
                            </HStack>

                            {room.stats && (
                              <HStack justify="space-between" fontSize="xs" color={textColor}>
                                <HStack>
                                  <RiUserLine />
                                  <Text>{room.stats.total_members}</Text>
                                </HStack>
                                <HStack>
                                  <RiMessageLine />
                                  <Text>{room.stats.messages_today}</Text>
                                </HStack>
                                <HStack>
                                  <RiEyeLine />
                                  <Text>{room.stats.active_members_24h}</Text>
                                </HStack>
                              </HStack>
                            )}
                          </VStack>
                        </Box>
                      ))}
                    </VStack>
                  )}
                </VStack>
              </CardBody>
            </Card>
          </VStack>
        </GridItem>

        {/* Chat Area */}
        <GridItem colStart={5} colEnd={11}>
          {currentRoom ? (
            <VStack spacing={4} h="full">
              {/* Chat Header */}
              <Card bg={bg} border="1px" borderColor={borderColor} w="full">
                <CardBody p={4}>
                  <HStack justify="space-between">
                    <HStack spacing={3}>
                      <Text fontSize="xl">{currentRoom.icon}</Text>
                      <VStack align="start" spacing={0}>
                        <Text fontWeight="bold">{currentRoom.name}</Text>
                        <Text fontSize="sm" color={textColor}>
                          {members.length} membros • {currentRoom.technology}
                        </Text>
                      </VStack>
                    </HStack>

                    <HStack>
                      {isJoined ? (
                        <>
                          <IconButton
                            aria-label="Share code"
                            icon={<RiCodeLine />}
                            size="sm"
                            variant="ghost"
                            onClick={onCodeModalOpen}
                          />
                          <IconButton
                            aria-label="Create poll"
                            icon={<RiBarChartLine />}
                            size="sm"
                            variant="ghost"
                            onClick={onPollModalOpen}
                          />
                          <Button
                            size="sm"
                            variant="outline"
                            colorScheme="red"
                            onClick={() => handleLeaveRoom(currentRoom.id)}
                          >
                            Sair
                          </Button>
                        </>
                      ) : (
                        <Button
                          size="sm"
                          colorScheme="blue"
                          onClick={() => handleJoinRoom(currentRoom.id)}
                        >
                          Entrar na sala
                        </Button>
                      )}
                    </HStack>
                  </HStack>
                </CardBody>
              </Card>

              {isJoined ? (
                <>
                  {/* Messages */}
                  <Box
                    flex={1}
                    w="full"
                    bg={bg}
                    border="1px"
                    borderColor={borderColor}
                    rounded="lg"
                    p={4}
                    overflowY="auto"
                    maxH="60vh"
                  >
                    <VStack spacing={4} align="stretch">
                      {messages.map((message) => (
                        <Box key={message.id}>
                          <HStack align="start" spacing={3}>
                            <Avatar
                              size="sm"
                              src={message.user_avatar}
                              name={message.user_name}
                            />
                            <VStack align="stretch" spacing={1} flex={1}>
                              <HStack justify="space-between">
                                <HStack spacing={2}>
                                  <Text fontWeight="bold" fontSize="sm">
                                    {message.user_name}
                                  </Text>
                                  {message.user_occupation && (
                                    <Text fontSize="xs" color={textColor}>
                                      {message.user_occupation}
                                    </Text>
                                  )}
                                  <Text fontSize="xs" color={textColor}>
                                    {formatTime(message.created_at)}
                                  </Text>
                                </HStack>
                              </HStack>

                              {message.message_type === 'code' ? (
                                <Box
                                  bg={bgSecondary}
                                  p={3}
                                  rounded="md"
                                  border="1px"
                                  borderColor={borderColor}
                                >
                                  <Code fontSize="sm">{message.content}</Code>
                                </Box>
                              ) : (
                                <Text fontSize="sm" whiteSpace="pre-wrap">
                                  {message.content}
                                </Text>
                              )}

                              {/* Reactions */}
                              {message.reactions && message.reactions.length > 0 && (
                                <HStack spacing={1} mt={2}>
                                  {message.reactions.map((reaction, idx) => (
                                    <Button
                                      key={idx}
                                      size="xs"
                                      variant="ghost"
                                      leftIcon={<Text>{reaction.emoji}</Text>}
                                    >
                                      {reaction.count}
                                    </Button>
                                  ))}
                                </HStack>
                              )}

                              {/* Quick reactions */}
                              <HStack spacing={1} opacity={0.7} _hover={{ opacity: 1 }}>
                                {REACTIONS.map((emoji) => (
                                  <IconButton
                                    key={emoji}
                                    aria-label={`React with ${emoji}`}
                                    icon={<Text fontSize="xs">{emoji}</Text>}
                                    size="xs"
                                    variant="ghost"
                                    onClick={() => addReaction(message.id, emoji)}
                                  />
                                ))}
                              </HStack>
                            </VStack>
                          </HStack>
                        </Box>
                      ))}
                      <div ref={messagesEndRef} />
                    </VStack>
                  </Box>

                  {/* Message Input */}
                  <HStack w="full" spacing={2}>
                    <Input
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      onKeyPress={handleKeyPress}
                      placeholder="Digite sua mensagem..."
                      bg={bg}
                      border="1px"
                      borderColor={borderColor}
                    />
                    <IconButton
                      aria-label="Send message"
                      icon={<RiSendPlaneLine />}
                      colorScheme="blue"
                      onClick={handleSendMessage}
                      isDisabled={!messageInput.trim()}
                    />
                  </HStack>
                </>
              ) : (
                <Flex justify="center" align="center" flex={1}>
                  <VStack spacing={4}>
                    <Text fontSize="lg" textAlign="center">
                      Entre na sala para participar das conversas!
                    </Text>
                    <Button
                      colorScheme="blue"
                      onClick={() => handleJoinRoom(currentRoom.id)}
                    >
                      Entrar na sala
                    </Button>
                  </VStack>
                </Flex>
              )}
            </VStack>
          ) : (
            <Flex justify="center" align="center" h="full">
              <VStack spacing={4} textAlign="center">
                <Text fontSize="xl">💬</Text>
                <Text fontSize="lg">Selecione uma sala para começar</Text>
                <Text color={textColor}>
                  Escolha uma das salas temáticas e conecte-se com outros desenvolvedores!
                </Text>
              </VStack>
            </Flex>
          )}
        </GridItem>

        {/* Members Sidebar */}
        <GridItem colStart={11} colEnd={13}>
          {currentRoom && isJoined && (
            <Card bg={bg} border="1px" borderColor={borderColor}>
              <CardHeader pb={2}>
                <Heading size="sm">Membros ({members.length})</Heading>
              </CardHeader>
              <CardBody pt={0}>
                <VStack spacing={2} align="stretch">
                  {members.map((member) => (
                    <HStack key={member.id} spacing={2}>
                      <Avatar size="xs" src={member.user_avatar} name={member.user_name} />
                      <VStack align="start" spacing={0} flex={1}>
                        <Text fontSize="sm" fontWeight="medium">
                          {member.user_name}
                        </Text>
                        {member.user_occupation && (
                          <Text fontSize="xs" color={textColor}>
                            {member.user_occupation}
                          </Text>
                        )}
                      </VStack>
                      {member.role !== 'member' && (
                        <Badge size="sm" colorScheme="blue">
                          {member.role === 'admin' ? <RiShieldLine /> : <RiStarLine />}
                        </Badge>
                      )}
                    </HStack>
                  ))}
                </VStack>
              </CardBody>
            </Card>
          )}
        </GridItem>
      </Grid>

      {/* Code Snippet Modal */}
      <Modal isOpen={isCodeModalOpen} onClose={onCodeModalClose} size="xl">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Compartilhar Código</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4}>
              <FormControl>
                <FormLabel>Título</FormLabel>
                <Input
                  value={codeSnippet.title}
                  onChange={(e) => setCodeSnippet({ ...codeSnippet, title: e.target.value })}
                  placeholder="Ex: Função para validar email"
                />
              </FormControl>

              <FormControl>
                <FormLabel>Linguagem</FormLabel>
                <Select
                  value={codeSnippet.language}
                  onChange={(e) => setCodeSnippet({ ...codeSnippet, language: e.target.value })}
                >
                  <option value="javascript">JavaScript</option>
                  <option value="typescript">TypeScript</option>
                  <option value="python">Python</option>
                  <option value="java">Java</option>
                  <option value="csharp">C#</option>
                  <option value="php">PHP</option>
                  <option value="sql">SQL</option>
                  <option value="html">HTML</option>
                  <option value="css">CSS</option>
                  <option value="other">Outro</option>
                </Select>
              </FormControl>

              <FormControl>
                <FormLabel>Código</FormLabel>
                <Textarea
                  value={codeSnippet.code}
                  onChange={(e) => setCodeSnippet({ ...codeSnippet, code: e.target.value })}
                  placeholder="Cole seu código aqui..."
                  rows={8}
                  fontFamily="monospace"
                />
              </FormControl>

              <FormControl>
                <FormLabel>Descrição (opcional)</FormLabel>
                <Textarea
                  value={codeSnippet.description}
                  onChange={(e) => setCodeSnippet({ ...codeSnippet, description: e.target.value })}
                  placeholder="Explique o que o código faz..."
                  rows={3}
                />
              </FormControl>
            </VStack>
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={onCodeModalClose}>
              Cancelar
            </Button>
            <Button
              colorScheme="blue"
              onClick={handleSendCodeSnippet}
              isDisabled={!codeSnippet.title || !codeSnippet.code}
            >
              Compartilhar
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      {/* Poll Modal */}
      <Modal isOpen={isPollModalOpen} onClose={onPollModalClose} size="lg">
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Criar Enquete</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <VStack spacing={4}>
              <FormControl>
                <FormLabel>Pergunta</FormLabel>
                <Input
                  value={poll.question}
                  onChange={(e) => setPoll({ ...poll, question: e.target.value })}
                  placeholder="Ex: Qual framework você prefere?"
                />
              </FormControl>

              <FormControl>
                <FormLabel>Opções</FormLabel>
                <VStack spacing={2}>
                  {poll.options.map((option, index) => (
                    <HStack key={index} w="full">
                      <Input
                        value={option}
                        onChange={(e) => updatePollOption(index, e.target.value)}
                        placeholder={`Opção ${index + 1}`}
                      />
                      {poll.options.length > 2 && (
                        <IconButton
                          aria-label="Remove option"
                          icon={<RiEdit2Line />}
                          size="sm"
                          variant="ghost"
                          onClick={() => removePollOption(index)}
                        />
                      )}
                    </HStack>
                  ))}
                </VStack>
                <Button size="sm" variant="ghost" onClick={addPollOption} mt={2}>
                  <RiAddLine /> Adicionar opção
                </Button>
              </FormControl>

              <HStack w="full" justify="space-between">
                <FormControl display="flex" alignItems="center">
                  <FormLabel htmlFor="multiple-choice" mb="0">
                    Múltipla escolha
                  </FormLabel>
                  <Switch
                    id="multiple-choice"
                    isChecked={poll.multipleChoice}
                    onChange={(e) => setPoll({ ...poll, multipleChoice: e.target.checked })}
                  />
                </FormControl>

                <FormControl w="200px">
                  <FormLabel>Expirar em (minutos)</FormLabel>
                  <NumberInput
                    value={poll.expiresInMinutes}
                    onChange={(_, value) => setPoll({ ...poll, expiresInMinutes: value })}
                    min={5}
                    max={1440}
                  >
                    <NumberInputField />
                  </NumberInput>
                </FormControl>
              </HStack>
            </VStack>
          </ModalBody>
          <ModalFooter>
            <Button variant="ghost" mr={3} onClick={onPollModalClose}>
              Cancelar
            </Button>
            <Button
              colorScheme="blue"
              onClick={handleCreatePoll}
              isDisabled={!poll.question || poll.options.filter(opt => opt.trim()).length < 2}
            >
              Criar Enquete
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}