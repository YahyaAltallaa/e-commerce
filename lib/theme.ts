import { extendTheme } from '@chakra-ui/react';

const colors = {
  brand: {
    black: '#000000',
    white: '#FFFFFF',
    green: '#00FF00',
    neon: '#39FF14',
  },
};

const theme = extendTheme({
  colors,
  config: {
    initialColorMode: 'dark',
    useSystemColorMode: false,
  },
  styles: {
    global: {
      body: {
        bg: '#000000',
        color: '#FFFFFF',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      },
      html: {
        bg: '#000000',
        scrollBehavior: 'smooth',
      },
    },
  },
  components: {
    Button: {
      baseStyle: {
        fontWeight: '600',
        borderRadius: 'md',
        transition: 'all 0.3s ease',
        _focus: {
          outline: 'none',
        },
      },
      variants: {
        cyber: {
          bg: '#000000',
          color: '#00FF00',
          border: '2px solid #00FF00',
          boxShadow: '0 0 10px #00FF00, 0 0 20px #00FF00',
          _hover: {
            boxShadow: '0 0 20px #00FF00, 0 0 40px #00FF00, 0 0 60px #00FF00',
            transform: 'translateY(-2px)',
          },
          _active: {
            transform: 'translateY(0)',
          },
        },
      },
      defaultProps: {
        variant: 'cyber',
      },
    },
    Card: {
      baseStyle: {
        bg: '#000000',
        borderColor: '#333333',
        boxShadow: '0 0 10px #00FF00, 0 0 20px #00FF00, 0 0 30px #00FF00',
        transition: 'all 0.3s ease',
        _hover: {
          boxShadow: '0 0 20px #00FF00, 0 0 40px #00FF00, 0 0 60px #00FF00',
          transform: 'translateY(-5px)',
        },
      },
    },
    Input: {
      baseStyle: {
        field: {
          bg: '#111111',
          borderColor: '#00FF00',
          color: '#FFFFFF',
          _focus: {
            borderColor: '#39FF14',
            boxShadow: '0 0 10px #00FF00',
          },
          _placeholder: {
            color: '#666666',
          },
        },
      },
    },
  },
} as any);

export default theme;

