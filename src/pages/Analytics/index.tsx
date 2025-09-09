import { Helmet } from 'react-helmet';
import { Grid, GridItem, VStack, Spinner, Center, Alert, AlertIcon, Text } from "@chakra-ui/react"
import { Header } from "../../components/Header";
import { SideBar } from "../../components/Sidebar";
import { Container } from "../../components/Container";
import { ExecutiveSummary } from "../../components/Analytics/ExecutiveSummary";
import { LanguageChart } from "../../components/Analytics/LanguageChart";
import { JobMarketStats } from "../../components/Analytics/JobMarketStats";
import { AITrends } from "../../components/Analytics/AITrends";
import { useTechAnalytics } from "../../hooks/useTechAnalytics";

export function Analytics() {
    const { data, loading, error } = useTechAnalytics();

    if (loading) {
        return (
            <>
                <Helmet>
                    <title>Estatísticas | Social Dev</title>
                </Helmet>
                <Header />
                <Grid
                  templateColumns="repeat(12, 1fr)"
                  maxW='1480px'
                  mx='auto'
                  px='6'
                  gap='4'
                >
                    <GridItem colStart={1} colEnd={3}>
                        <SideBar />
                    </GridItem>
                    <GridItem colStart={3} colEnd={13}>
                        <Container>
                            <Center py='20'>
                                <VStack spacing={4}>
                                    <Spinner size='xl' color='orange.500' thickness='4px' />
                                    <Text color='gray.400'>Carregando dados de analytics...</Text>
                                </VStack>
                            </Center>
                        </Container>
                    </GridItem>
                </Grid>
            </>
        );
    }

    if (error || !data) {
        return (
            <>
                <Helmet>
                    <title>Estatísticas | Social Dev</title>
                </Helmet>
                <Header />
                <Grid
                  templateColumns="repeat(12, 1fr)"
                  maxW='1480px'
                  mx='auto'
                  px='6'
                  gap='4'
                >
                    <GridItem colStart={1} colEnd={3}>
                        <SideBar />
                    </GridItem>
                    <GridItem colStart={3} colEnd={13}>
                        <Container>
                            <Alert status='error' borderRadius='lg'>
                                <AlertIcon />
                                {error || 'Erro ao carregar dados de analytics'}
                            </Alert>
                        </Container>
                    </GridItem>
                </Grid>
            </>
        );
    }

    return (
        <>
            <Helmet>
                <title>Estatísticas | Social Dev</title>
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
                    colEnd={9}
                >
                    <VStack spacing={8} align="stretch">
                        {/* Resumo Executivo */}
                        <Container>
                            <ExecutiveSummary />
                        </Container>

                        {/* Linguagens de Programação */}
                        <Container>
                            <LanguageChart languages={data.languages} />
                        </Container>

                        {/* Mercado de Trabalho */}
                        <Container>
                            <JobMarketStats jobMarket={data.jobMarket} />
                        </Container>
                    </VStack>
                </GridItem>
                
                <GridItem 
                    colStart={9} 
                    colEnd={13}
                >
                    <VStack spacing={6} align="stretch">
                        {/* Tendências de IA */}
                        <Container>
                            <AITrends trends={data.aiTrends} />
                        </Container>
                    </VStack>
                </GridItem>
            </Grid>
        </>
    )
}