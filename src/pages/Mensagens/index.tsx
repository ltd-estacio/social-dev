import { useState } from 'react';
import { Helmet } from 'react-helmet';
import { Grid, GridItem, Flex, Box, useBreakpointValue } from "@chakra-ui/react"
import { Header } from "../../components/Header";
import { SideBar } from "../../components/Sidebar";
import { ConversationList } from '../../components/Messages/ConversationList';
import { ChatWindow } from '../../components/Messages/ChatWindow';

export function Messages() {
    const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
    const isMobile = useBreakpointValue({ base: true, md: false });

    const handleConversationSelect = (conversationId: string) => {
        setSelectedConversation(conversationId);
    };

    const handleBackToList = () => {
        setSelectedConversation(null);
    };

    return (
        <>
            <Helmet>
                <title>Mensagens | Social Dev</title>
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
                    colEnd={13}
                >
                    <Flex h="calc(100vh - 120px)" gap={4}>
                        {/* Lista de conversas - oculta no mobile quando conversa selecionada */}
                        <Box
                            w={{ base: selectedConversation ? "0" : "100%", md: "300px" }}
                            display={{ base: selectedConversation ? "none" : "block", md: "block" }}
                            borderRadius="lg"
                            bg="gray.800"
                            borderWidth="1px"
                            borderColor="gray.700"
                        >
                            <ConversationList onConversationSelect={handleConversationSelect} />
                        </Box>

                        {/* Janela de chat */}
                        <Box 
                            flex="1" 
                            minH="0"
                            display={{ base: selectedConversation ? "block" : "none", md: "block" }}
                        >
                            <ChatWindow 
                                conversationId={selectedConversation} 
                                onBack={isMobile ? handleBackToList : undefined}
                            />
                        </Box>
                    </Flex>
                </GridItem>
            </Grid>
        </>
    )
}