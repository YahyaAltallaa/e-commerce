'use client';

import { Box, Container, Heading, HStack, Stack, Text, VStack } from '@chakra-ui/react';
import NextLink from 'next/link';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <Box
      bg="#000000"
      borderTopWidth="2px"
      borderTopColor="#00FF00"
      boxShadow="0 0 10px #00FF00"
      mt={20}
      py={12}
    >
      <Container maxW="container.xl">
        <Stack
          direction={{ base: 'column', md: 'row' }}
          spacing={12}
          mb={12}
        >
          {/* About */}
          <VStack align="start" spacing={4}>
            <Heading size="md" className="cyber-text">
              CYBERMART
            </Heading>
            <Text fontSize="sm" color="#AAAAAA" maxW="250px">
              Premium tech products with cyber aesthetic. Experience the future of shopping.
            </Text>
          </VStack>

          {/* Quick Links */}
          <VStack align="start" spacing={4}>
            <Heading size="md" className="cyber-text">
              Quick Links
            </Heading>
            <Stack spacing={2}>
              <NextLink href="/products">
                <Text color="#FFFFFF" _hover={{ color: '#00FF00' }} fontSize="sm" cursor="pointer">
                  Shop
                </Text>
              </NextLink>
              <NextLink href="/about">
                <Text color="#FFFFFF" _hover={{ color: '#00FF00' }} fontSize="sm" cursor="pointer">
                  About Us
                </Text>
              </NextLink>
              <NextLink href="/contact">
                <Text color="#FFFFFF" _hover={{ color: '#00FF00' }} fontSize="sm" cursor="pointer">
                  Contact
                </Text>
              </NextLink>
              <NextLink href="/blog">
                <Text color="#FFFFFF" _hover={{ color: '#00FF00' }} fontSize="sm" cursor="pointer">
                  Blog
                </Text>
              </NextLink>
            </Stack>
          </VStack>

          {/* Support */}
          <VStack align="start" spacing={4}>
            <Heading size="md" className="cyber-text">
              Support
            </Heading>
            <Stack spacing={2} fontSize="sm">
              <HStack spacing={2}>
                <FiMail color="#00FF00" />
                <Text color="#AAAAAA" _hover={{ color: '#00FF00' }}>
                  support@cybermart.com
                </Text>
              </HStack>
              <HStack spacing={2}>
                <FiPhone color="#00FF00" />
                <Text color="#AAAAAA">1-800-CYBER-MART</Text>
              </HStack>
              <HStack spacing={2}>
                <FiMapPin color="#00FF00" />
                <Text color="#AAAAAA">San Francisco, CA</Text>
              </HStack>
            </Stack>
          </VStack>

          {/* Newsletter */}
          <VStack align="start" spacing={4} flex={1}>
            <Heading size="md" className="cyber-text">
              Newsletter
            </Heading>
            <Text fontSize="sm" color="#AAAAAA">
              Subscribe for exclusive deals and updates.
            </Text>
            <HStack width="100%">
              <input
                type="email"
                placeholder="your@email.com"
                style={{
                  padding: '8px 12px',
                  backgroundColor: '#111111',
                  border: '2px solid #333333',
                  borderRadius: '4px',
                  color: '#FFFFFF',
                  flex: 1,
                }}
              />
              <button
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#000000',
                  border: '2px solid #00FF00',
                  borderRadius: '4px',
                  color: '#00FF00',
                  cursor: 'pointer',
                  boxShadow: '0 0 10px #00FF00',
                  fontWeight: 'bold',
                }}
              >
                Subscribe
              </button>
            </HStack>
          </VStack>
        </Stack>

        {/* Bottom Bar */}
        <Box
          borderTopWidth="1px"
          borderTopColor="#333333"
          pt={8}
          mt={8}
        >
          <HStack justify="space-between" flexWrap="wrap">
            <Text fontSize="sm" color="#666666">
              © {currentYear} CyberMart. All rights reserved.
            </Text>
            <HStack spacing={6} fontSize="sm">
              <Text color="#AAAAAA" _hover={{ color: '#00FF00' }} cursor="pointer">
                Privacy Policy
              </Text>
              <Text color="#AAAAAA" _hover={{ color: '#00FF00' }} cursor="pointer">
                Terms of Service
              </Text>
              <Text color="#AAAAAA" _hover={{ color: '#00FF00' }} cursor="pointer">
                Cookie Policy
              </Text>
            </HStack>
          </HStack>
        </Box>
      </Container>
    </Box>
  );
}
