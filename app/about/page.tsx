'use client';

import { Box, Container, Heading, Text, VStack, Button } from '@chakra-ui/react';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <Box bg="#000000" minH="100vh" py={20}>
      <Container maxW="container.lg">
        <VStack spacing={12} align="stretch">
          <VStack spacing={4} textAlign="center">
            <Heading size="3xl" className="cyber-text">
              ABOUT CYBERMART
            </Heading>
            <Text fontSize="lg" color="#AAAAAA" maxW="600px" mx="auto">
              Welcome to the future of e-commerce. We're dedicated to bringing
              premium tech products with a cyber aesthetic to your fingertips.
            </Text>
          </VStack>

          <Box className="glow-effect card" p={10}>
            <VStack spacing={6} align="start">
              <Heading size="xl" color="#00FF00">
                OUR MISSION
              </Heading>
              <Text color="#CCCCCC" fontSize="lg" lineHeight="1.8">
                At CyberMart, our mission is to provide cutting-edge technology products
                with a unique cyber aesthetic. We believe that technology should not only
                be functional but also visually striking and inspiring. Every product in
                our catalog is carefully selected to meet our high standards of quality and
                style.
              </Text>
            </VStack>
          </Box>

          <Box className="glow-effect card" p={10}>
            <VStack spacing={6} align="start">
              <Heading size="xl" color="#00FF00">
                WHY CHOOSE US?
              </Heading>
              <VStack spacing={4} align="stretch" color="#CCCCCC">
                <Text>✓ Premium quality products from trusted brands</Text>
                <Text>✓ Fast and secure shipping worldwide</Text>
                <Text>✓ 30-day money-back guarantee</Text>
                <Text>✓ Exclusive cyber-aesthetic curated collection</Text>
                <Text>✓ 24/7 customer support</Text>
              </VStack>
            </VStack>
          </Box>

          <Box textAlign="center">
            <Link href="/products">
              <Button variant="cyber" size="lg">
                START SHOPPING
              </Button>
            </Link>
          </Box>
        </VStack>
      </Container>
    </Box>
  );
}
