import { extendTheme } from '@chakra-ui/react'

export const theme = extendTheme({
    colors: {
        gray: {
            "900":"#181B23",
            "800":"#1F2029",
            "700":"#353646",
            "600":"#4B4D63",
            "500":"#616480",
            "400":"#797D9A",
            "300":"#9699B0",
            "200":"#B3B5C6",
            "100":"#D1D2DC",
            "50":"#EEEEF2",
        }
    },
    fonts: {
        heading: 'Poppins',
        body: 'Poppins',
    },
    styles: {
        global: {
            body: {
                bg: 'gray.900',
                color: 'gray.50'
            },
            '@keyframes heartBeat': {
                '0%': {
                    transform: 'scale(1)'
                },
                '14%': {
                    transform: 'scale(1.3)'
                },
                '28%': {
                    transform: 'scale(1)'
                },
                '42%': {
                    transform: 'scale(1.3)'
                },
                '70%': {
                    transform: 'scale(1)'
                }
            },
            '@keyframes pulse': {
                '0%': {
                    transform: 'scale(1)',
                    opacity: 1
                },
                '50%': {
                    transform: 'scale(1.05)',
                    opacity: 0.8
                },
                '100%': {
                    transform: 'scale(1)',
                    opacity: 1
                }
            }
        }
    }
})