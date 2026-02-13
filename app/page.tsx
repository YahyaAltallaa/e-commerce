'use client';

import {
  Box,
  Button,
  Card,
  CardBody,
  Container,
  Flex,
  Grid,
  GridItem,
  Heading,
  Image,
  Stack,
  Text,
  VStack,
  HStack,
} from '@chakra-ui/react';
import Link from 'next/link';
import { useState, useEffect } from 'react';

interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl?: string;
  description: string;
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data - in production, fetch from API
    const mockProducts = [
      {
        id: '1',
        name: 'Audio Cyber Headphones Pro',
        price: 100,
        imageUrl: 'https://via.placeholder.com/300x200?text=Cyber+Headphones',
        description: 'Premium wireless headphones with active noise cancellation and 30-hour battery life.',
      },
      {
        id: '2',
        name: 'Neon Keyboard',
        price: 149.99,
        imageUrl: 'https://via.placeholder.com/300x200?text=Neon+Keyboard',
        description: 'Mechanical keyboard with RGB lighting',
      },
      {
        id: '3',
        name: 'Tech Gloves',
        price: 49.99,
        imageUrl: 'https://via.placeholder.com/300x200?text=Tech+Gloves',
        description: 'Smart gloves compatible with all touchscreens',
      },
      {
        id: '4',
        name: 'Hologram Watch',
        price: 299.99,
        imageUrl: 'https://via.placeholder.com/300x200?text=Hologram+Watch',
        description: 'Advanced smartwatch with holographic display',
      },
    ];
    setProducts(mockProducts);
    setLoading(false);
  }, []);

  return (
    <Box bg="#000000" minH="100vh">
      {/* Hero Section */}
      <Box
        bg="linear-gradient(135deg, #000000 0%, #111111 100%)"
        className="glow-effect"
        py={20}
        mb={16}
        textAlign="center"
      >
        <Container maxW="container.lg">
          <Heading
            as="h1"
            size="3xl"
            mb={6}
            className="cyber-text"
            textShadow="0 0 20px #00FF00"
          >
            CYBERMART
          </Heading>
          <Text fontSize="xl" mb={8} color="#CCCCCC">
            Welcome to the future of e-commerce. Premium tech products with cyber aesthetic.
          </Text>
          <HStack spacing={4} justify="center">
            <Link href="/products">
              <Button variant="cyber" size="lg">
                Shop Now
              </Button>
            </Link>
            <Button variant="outline" colorScheme="whiteAlpha" size="lg">
              Learn More
            </Button>
          </HStack>
        </Container>
      </Box>

      {/* Featured Products */}
      <Container maxW="container.xl" mb={20}>
        <Heading
          as="h2"
          size="2xl"
          mb={12}
          textAlign="center"
          className="cyber-text"
        >
          FEATURED PRODUCTS
        </Heading>

        {loading ? (
          <Text textAlign="center">Loading products...</Text>
        ) : (
          <Grid
            templateColumns={{
              base: '1fr',
              md: 'repeat(2, 1fr)',
              lg: 'repeat(4, 1fr)',
            }}
            gap={6}
          >
            {products.map((product) => (
              <GridItem key={product.id}>
                <Link href={`/products/${product.id}`}>
                  <Card
                    bg="#000000"
                    borderColor="#333333"
                    borderWidth="2px"
                    className="glow-effect"
                    cursor="pointer"
                    transition="all 0.3s ease"
                  >
                    <CardBody>
                      <VStack spacing={4} align="stretch">
                        {product.imageUrl && (
                          <Image
                            src={product.imageUrl}
                            alt={product.name}
                            height="200px"
                            objectFit="cover"
                            borderRadius="md"
                          />
                        )}
                        <VStack align="start" spacing={2}>
                          <Heading size="md" noOfLines={1}>
                            {product.name}
                          </Heading>
                          <Text fontSize="sm" color="#AAAAAA" noOfLines={2}>
                            {product.description}
                          </Text>
                          <Heading
                            size="lg"
                            color="#00FF00"
                            textShadow="0 0 10px #00FF00"
                          >
                            £{product.price.toFixed(2)}
                          </Heading>
                        </VStack>
                        <Button width="100%" variant="cyber" size="sm">
                          View Details
                        </Button>
                      </VStack>
                    </CardBody>
                  </Card>
                </Link>
              </GridItem>
            ))}
          </Grid>
        )}
      </Container>

      {/* Categories Section */}
      <Box bg="#0a0a0a" py={20} mb={16}>
        <Container maxW="container.xl">
          <Heading
            as="h2"
            size="2xl"
            mb={12}
            textAlign="center"
            className="cyber-text"
          >
            CATEGORIES
          </Heading>

          <Grid
            templateColumns={{
              base: '1fr',
              md: 'repeat(2, 1fr)',
              lg: 'repeat(4, 1fr)',
            }}
            gap={6}
          >
            {['Electronics', 'Accessories', 'Software', 'Gaming'].map((cat) => (
              <GridItem key={cat}>
                <Card
                  bg="#000000"
                  borderColor="#00FF00"
                  borderWidth="2px"
                  className="glow-effect"
                  cursor="pointer"
                  p={8}
                  textAlign="center"
                >
                  <Heading size="md" className="cyber-text">
                    {cat}
                  </Heading>
                </Card>
              </GridItem>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}
