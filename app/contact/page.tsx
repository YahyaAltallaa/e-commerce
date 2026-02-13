'use client';

import {
  Box,
  Button,
  Card,
  CardBody,
  Container,
  FormControl,
  FormLabel,
  Heading,
  Input,
  Stack,
  Textarea,
  useToast,
  VStack,
} from '@chakra-ui/react';
import { useState } from 'react';

export default function ContactPage() {
  const toast = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      toast({
        title: 'Message sent successfully!',
        description: 'We will get back to you soon.',
        status: 'success',
        duration: 3,
        isClosable: true,
      });

      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      toast({
        title: 'Error sending message',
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
      <Container maxW="container.md">
        <VStack spacing={12}>
          <VStack spacing={4} textAlign="center">
            <Heading size="3xl" className="cyber-text">
              CONTACT US
            </Heading>
            <p style={{ color: '#AAAAAA' }}>
              Get in touch with our support team
            </p>
          </VStack>

          <Card className="glow-effect card" width="100%">
            <CardBody>
              <form onSubmit={handleSubmit}>
                <Stack spacing={6}>
                  <FormControl>
                    <FormLabel color="#FFFFFF">Name</FormLabel>
                    <Input
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      bg="#111111"
                      borderColor="#333333"
                      _focus={{
                        borderColor: '#00FF00',
                        boxShadow: '0 0 10px #00FF00',
                      }}
                      required
                    />
                  </FormControl>

                  <FormControl>
                    <FormLabel color="#FFFFFF">Email</FormLabel>
                    <Input
                      type="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      bg="#111111"
                      borderColor="#333333"
                      _focus={{
                        borderColor: '#00FF00',
                        boxShadow: '0 0 10px #00FF00',
                      }}
                      required
                    />
                  </FormControl>

                  <FormControl>
                    <FormLabel color="#FFFFFF">Subject</FormLabel>
                    <Input
                      placeholder="Subject of your message"
                      value={formData.subject}
                      onChange={(e) =>
                        handleInputChange('subject', e.target.value)
                      }
                      bg="#111111"
                      borderColor="#333333"
                      _focus={{
                        borderColor: '#00FF00',
                        boxShadow: '0 0 10px #00FF00',
                      }}
                      required
                    />
                  </FormControl>

                  <FormControl>
                    <FormLabel color="#FFFFFF">Message</FormLabel>
                    <Textarea
                      placeholder="Your message..."
                      value={formData.message}
                      onChange={(e) =>
                        handleInputChange('message', e.target.value)
                      }
                      bg="#111111"
                      borderColor="#333333"
                      _focus={{
                        borderColor: '#00FF00',
                        boxShadow: '0 0 10px #00FF00',
                      }}
                      rows={6}
                      required
                    />
                  </FormControl>

                  <Button
                    type="submit"
                    variant="cyber"
                    size="lg"
                    isLoading={isLoading}
                  >
                    SEND MESSAGE
                  </Button>
                </Stack>
              </form>
            </CardBody>
          </Card>

          {/* Contact Info */}
          <Card className="glow-effect card" width="100%">
            <CardBody>
              <VStack spacing={6} align="start">
                <Heading size="md" color="#00FF00">
                  OTHER WAYS TO REACH US
                </Heading>
                <VStack spacing={4} align="start" color="#AAAAAA">
                  <p>📧 Email: support@cybermart.com</p>
                  <p>📞 Phone: 1-800-CYBER-MART</p>
                  <p>📍 Location: San Francisco, CA, USA</p>
                  <p>⏰ Hours: Mon - Fri, 9 AM - 5 PM PST</p>
                </VStack>
              </VStack>
            </CardBody>
          </Card>
        </VStack>
      </Container>
    </Box>
  );
}
