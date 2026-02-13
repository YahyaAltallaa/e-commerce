'use client';

import {
  Box,
  Button,
  Card,
  CardBody,
  Container,
  FormControl,
  FormLabel,
  Grid,
  GridItem,
  Heading,
  Input,
  Link as ChakraLink,
  Stack,
  Text,
  useToast,
  VStack,
} from '@chakra-ui/react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function LoginPage() {
  const router = useRouter();
  const toast = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      toast({
        title: 'Login successful!',
        status: 'success',
        duration: 3,
        isClosable: true,
      });

      router.push('/dashboard');
    } catch (error) {
      toast({
        title: 'Login failed',
        description: 'Invalid email or password',
        status: 'error',
        duration: 3,
        isClosable: true,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box bg="#000000" minH="100vh" py={20}>
      <Container maxW="container.sm">
        <Grid gap={8}>
          <VStack spacing={4} textAlign="center">
            <Heading size="2xl" className="cyber-text">
              LOGIN
            </Heading>
            <Text color="#AAAAAA">
              Welcome back to CyberMart
            </Text>
          </VStack>

          <Card className="glow-effect card">
            <CardBody>
              <form onSubmit={handleSubmit}>
                <Stack spacing={6}>
                  <FormControl>
                    <FormLabel color="#FFFFFF">Email Address</FormLabel>
                    <Input
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) =>
                        handleInputChange('email', e.target.value)
                      }
                      bg="#111111"
                      borderColor="#333333"
                      _focus={{ borderColor: '#00FF00', boxShadow: '0 0 10px #00FF00' }}
                      required
                    />
                  </FormControl>

                  <FormControl>
                    <FormLabel color="#FFFFFF">Password</FormLabel>
                    <Input
                      type="password"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={(e) =>
                        handleInputChange('password', e.target.value)
                      }
                      bg="#111111"
                      borderColor="#333333"
                      _focus={{ borderColor: '#00FF00', boxShadow: '0 0 10px #00FF00' }}
                      required
                    />
                  </FormControl>

                  <Button
                    type="submit"
                    variant="cyber"
                    size="lg"
                    isLoading={isLoading}
                  >
                    SIGN IN
                  </Button>

                  <VStack spacing={4}>
                    <Link href="/auth/forgot-password">
                      <ChakraLink color="#00FF00" _hover={{ textDecoration: 'underline' }}>
                        Forgot password?
                      </ChakraLink>
                    </Link>

                    <Text color="#AAAAAA">
                      Don't have an account?{' '}
                      <Link href="/auth/register">
                        <ChakraLink color="#00FF00" _hover={{ textDecoration: 'underline' }}>
                          Register here
                        </ChakraLink>
                      </Link>
                    </Text>
                  </VStack>
                </Stack>
              </form>
            </CardBody>
          </Card>
        </Grid>
      </Container>
    </Box>
  );
}
