import { useState } from 'react';
import { Flex, Button, Stack, Heading, Text, useToast, Link } from '@chakra-ui/react'
import { Helmet } from 'react-helmet';
import { useHistory } from 'react-router'
import { Input } from '../../components/Form/Input'
import { useAuth } from '../../hooks/useAuth'

export function SignIn() {
    const history = useHistory();
    const { user, signIn, signUp, loading } = useAuth();
    const toast = useToast();
    
    const [isSignUp, setIsSignUp] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    async function handleSubmit() {
        if (!email || !password || (isSignUp && !name)) {
            toast({
                title: "Erro",
                description: "Preencha todos os campos",
                status: "error",
                duration: 4000,
                position: 'top',
                isClosable: true,
            });
            return;
        }

        setIsLoading(true);

        try {
            if (isSignUp) {
                await signUp(email, password, name);
                toast({
                    title: "Sucesso!",
                    description: "Conta criada com sucesso",
                    status: "success",
                    duration: 4000,
                    position: 'top',
                    isClosable: true,
                });
            } else {
                await signIn(email, password);
            }
            
            history.push('/');
        } catch (error: any) {
            toast({
                title: "Erro",
                description: error.message || "Erro ao fazer login",
                status: "error",
                duration: 4000,
                position: 'top',
                isClosable: true,
            });
        } finally {
            setIsLoading(false);
        }
    }

    if (user) {
        history.push('/');
        return null;
    }

    return (
        <>
        <Helmet>
            <title>{isSignUp ? 'Cadastro' : 'Login'} | Social Dev</title>
        </Helmet>
        <Flex
          w='100vw'
          h='100vh'
          align='center'
          justify='center'
        >
            <Flex
                flexDir='column'
                width='100%'
                maxW={['300px','360px']}
                bg='gray.800'
                p={['6','8']}
                borderRadius='8'
            >
                <Heading textAlign='center' as='h1' size='lg' mb='6' >
                    {isSignUp ? 'Cadastro' : 'Login'}
                </Heading>

                <Stack spacing={['3','4']} >
                    {isSignUp && (
                        <Input 
                            type='text' 
                            label='Nome' 
                            name='name'
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    )}
                    <Input 
                        type='email' 
                        label='Email' 
                        name='email'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <Input 
                        type='password' 
                        label='Senha' 
                        name='password'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </Stack>
                
                <Button
                  type='submit'
                  mt='6'
                  colorScheme='orange'
                  fontSize={['sm','md']}
                  size='lg'
                  isLoading={isLoading || loading}
                  onClick={handleSubmit}
                >
                    {isSignUp ? 'Criar conta' : 'Entrar'}
                </Button>
                
                <Text fontSize='sm' textAlign='center' my={['2','4']} >
                    {isSignUp ? 'Já tem uma conta?' : 'Não tem uma conta?'}
                </Text>
                
                <Link 
                    textAlign='center' 
                    color='orange.400' 
                    onClick={() => setIsSignUp(!isSignUp)}
                    cursor='pointer'
                >
                    {isSignUp ? 'Fazer login' : 'Criar conta'}
                </Link>
            </Flex>
        </Flex>
        </>
    )
}