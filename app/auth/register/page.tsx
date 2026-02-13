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

export default function RegisterPage() {
  const router = useRouter();
  const toast = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast({
        title: 'Passwords do not match',
        status: 'error',
        duration: 3,
        isClosable: true,
      });
      return;
    }

    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      toast({
        title: 'Registration successful!',
        description: 'Please check your email to verify your account',
        status: 'success',
        duration: 3,
        isClosable: true,
      });

      router.push('/auth/login');
    } catch (error) {
      toast({
        title: 'Registration failed',
        description: 'Please try again',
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
              CREATE ACCOUNT
            </Heading>
            <Text color="#AAAAAA">
              Join CyberMart and start shopping
            </Text>
          </VStack>

          <Card className="glow-effect card">
            <CardBody>
              <form onSubmit={handleSubmit}>
                <Stack spacing={6}>
                  <FormControl>
                    <FormLabel color="#FFFFFF">Full Name</FormLabel>
                    <Input
                      type="text"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) =>
                        handleInputChange('name', e.target.value)
                      }
                      bg="#111111"
                      borderColor="#333333"
                      _focus={{ borderColor: '#00FF00', boxShadow: '0 0 10px #00FF00' }}
                      required
                    />
                  </FormControl>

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

                  <FormControl>
                    <FormLabel color="#FFFFFF">Confirm Password</FormLabel>
                    <Input
                      type="password"
                      placeholder="••••••••"
                      value={formData.confirmPassword}
                      onChange={(e) =>
                        handleInputChange('confirmPassword', e.target.value)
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
                    CREATE ACCOUNT
                  </Button>

                  <Text color="#AAAAAA" textAlign="center">
                    Already have an account?{' '}
                    <Link href="/auth/login">
                      <ChakraLink color="#00FF00" _hover={{ textDecoration: 'underline' }}>
                        Sign in here
                      </ChakraLink>
                    </Link>
                  </Text>
                </Stack>
              </form>
            </CardBody>
          </Card>
        </Grid>
      </Container>
    </Box>
  );
}
