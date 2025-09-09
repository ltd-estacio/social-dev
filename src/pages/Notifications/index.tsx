import { Helmet } from 'react-helmet';
import { Grid, GridItem } from "@chakra-ui/react"
import { Header } from "../../components/Header";
import { SideBar } from "../../components/Sidebar";
import { NotificationsList } from '../../components/Notifications/NotificationsList';

export function Notifications() {
    const handleNotificationClick = (notification: any) => {
        // Lógica para lidar com clique na notificação
        if (notification.reference_type === 'post' && notification.reference_id) {
            // Navegar para o post
            window.location.href = `/#post-${notification.reference_id}`;
        } else if (notification.reference_type === 'user' && notification.reference_id) {
            // Navegar para o perfil do usuário ou conexões
            window.location.href = '/contacts';
        } else if (notification.type === 'message') {
            // Navegar para mensagens
            window.location.href = '/messages';
        }
    };

    return (
        <>
            <Helmet>
                <title>Notificações | Social Dev</title>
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
                    <NotificationsList onNotificationClick={handleNotificationClick} />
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