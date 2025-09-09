import { Helmet } from 'react-helmet';
import { Grid, GridItem, VStack, Divider, useToast } from "@chakra-ui/react"
import { Header } from "../../components/Header";
import { SideBar } from "../../components/Sidebar";
import { SearchUsers } from '../../components/Connections/SearchUsers';
import { ConnectionsList } from '../../components/Connections/ConnectionsList';
import { useMessages } from '../../hooks/useMessages';

export function Contacts() {
    const { createConversation } = useMessages();
    const toast = useToast();

    const handleUserMessageClick = async (userId: string) => {
        try {
            const conversationId = await createConversation(userId);
            if (conversationId) {
                // Redirect to messages page
                window.location.href = '/messages';
            }
        } catch (error) {
            toast({
                title: "Erro ao criar conversa",
                status: "error",
                duration: 3000,
                isClosable: true
            });
        }
    };

    return (
        <>
            <Helmet>
                <title>Conexões | Social Dev</title>
            </Helmet>
            <Header />
            <Grid
              templateColumns="repeat(12, 1fr)"
              maxW='1480px'
              mx='auto'
              px='6'
              gap='4'
            >
                <GridItem 
                    colStart={1} 
                    colEnd={3}
                >
                    <SideBar />
                </GridItem>
                <GridItem 
                    colStart={3} 
                    colEnd={10}
                >
                    <VStack spacing={6} align="stretch">
                        <SearchUsers onUserMessageClick={handleUserMessageClick} />
                        <Divider borderColor="gray.700" />
                        <ConnectionsList onUserMessageClick={handleUserMessageClick} />
                    </VStack>
                </GridItem>
                <GridItem 
                    colStart={10} 
                    colEnd={13}
                >

                </GridItem>
            </Grid>
        </>
    )
}