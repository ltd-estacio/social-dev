import { FormEvent, useState } from 'react'
import { 
    Flex, 
    Avatar, 
    Stack, 
    Textarea, 
    Button, 
    Text, 
    Icon, 
    useToast,
    useBreakpointValue 
} from '@chakra-ui/react'
import { RiLockUnlockLine } from 'react-icons/ri'
import { useAuth } from '../../hooks/useAuth'
import { supabase } from '../../services/supabase';
import { Container } from '../Container'

export const CreatePost = () => {
    const [post, setPost] = useState('');
    const [isButtonLoading, setIsButtonLoading] = useState(false);
    const { user } = useAuth();
    const toast = useToast();

    const isWideSize = useBreakpointValue({
        base: false,
        md: true,
        lg: true, 
    })

    async function handleCreatePost(ev: FormEvent) {
        ev.preventDefault()
        setIsButtonLoading(true);

        // Debug: Log do usuário atual
        console.log('User object:', user);
        console.log('User ID:', user?.id);

        if(post.trim() === '') {
            toast({
                title: "Algo deu errado",
                description: "Preencha o campo corretamente.",
                status: "error",
                duration: 4000,
                position: 'top',
                isClosable: true,
            });

            setIsButtonLoading(false);
            return;
        }

        // Verificar se o usuário está logado
        if (!user || !user.id) {
            toast({
                title: "Erro de autenticação",
                description: "Você precisa estar logado para publicar.",
                status: "error",
                duration: 4000,
                position: 'top',
                isClosable: true,
            });
            setIsButtonLoading(false);
            return;
        }

        try {
            console.log('Tentando inserir post:', { user_id: user.id, content: post });

            const { data, error } = await supabase
                .from('posts')
                .insert([
                    {
                        user_id: user.id,
                        content: post
                    }
                ])
                .select();

            console.log('Resposta do Supabase:', { data, error });

            if (error) {
                console.error('Erro detalhado do Supabase:', error);
                throw error;
            }

            setPost('');

            toast({
                title: "Sucesso !",
                description: "Seu post foi publicado",
                status: "success",
                duration: 4000,
                position: 'top',
                isClosable: true,
            })

        } catch (error) {
            console.error('Erro completo:', error);
            toast({
                title: "Erro",
                description: `Erro ao publicar post: ${error}`,
                status: "error",
                duration: 4000,
                position: 'top',
                isClosable: true,
            });
        } finally {
            setIsButtonLoading(false);
        }
    }

    return (
        <Container>
            <Flex>
                {
                    isWideSize && (
                    <Avatar
                        name={user?.name}
                        src={user?.avatar}
                        border='1px solid #ed8936'
                        size={ isWideSize ? 'lg' : 'md'} 
                    />
                    )
                }
               
                <Stack
                    flex='1'
                    ml={['0','0','5']}
                >
                    <Textarea 
                        placeholder='O que está pensando ?' 
                        fontSize={['xs','sm']}
                        maxH='150px'
                        focusBorderColor='orange.500'
                        borderColor='gray.700'
                        bg='gray.900'
                        _hover={{ 
                            bg: 'gray.900'
                        }}
                        value={post}
                        onChange={(ev) => setPost(ev.target.value)}
                    />
                    <Flex>
                        <Flex align='center' >
                            <Icon as={RiLockUnlockLine} fontSize={['15','20']} />
                            <Text fontSize={['xx-small','xs']} ml='2' >Esse post será público</Text>
                        </Flex>
                        <Button colorScheme='orange' ml='auto' px={['4','7']} onClick={handleCreatePost} isLoading={isButtonLoading} >
                            <Text fontSize={['xs','sm']} >Postar</Text>
                        </Button>
                    </Flex>
                </Stack>
            </Flex>
        </Container>
    )
}