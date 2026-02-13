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
  Input,
  Stack,
  Text,
  VStack,
  HStack,
  RangeSlider,
  RangeSliderTrack,
  RangeSliderFilledTrack,
  RangeSliderThumb,
  Checkbox,
} from '@chakra-ui/react';
import Link from 'next/link';
import { useState, useEffect } from 'react';

interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl?: string;
  description: string;
  category: string;
}

export default function ProductsPage({
  searchParams,
}: {
  searchParams: { search?: string };
}) {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState(searchParams.search || '');
  const [loading, setLoading] = useState(true);

  // Mock data
  useEffect(() => {
    const mockProducts = [
      {
        id: '1',
        name: 'Cyber Headphones Pro',
        price: 299.99,
        category: 'Audio',
        imageUrl: 'https://via.placeholder.com/300x200?text=Headphones+Pro',
        description: 'Premium wireless headphones',
      },
      {
        id: '2',
        name: 'Neon Mechanical Keyboard',
        price: 179.99,
        category: 'Peripherals',
        imageUrl: 'https://via.placeholder.com/300x200?text=Keyboard',
        description: 'RGB mechanical keyboard',
      },
      {
        id: '3',
        name: 'Tech Smart Gloves',
        price: 79.99,
        category: 'Accessories',
        imageUrl: 'https://via.placeholder.com/300x200?text=Gloves',
        description: 'Touchscreen compatible gloves',
      },
      {
        id: '4',
        name: 'Hologram Smart Watch',
        price: 399.99,
        category: 'Wearables',
        imageUrl: 'https://via.placeholder.com/300x200?text=Smart+Watch',
        description: 'Advanced holographic smartwatch',
      },
      {
        id: '5',
        name: 'Cyber Mouse RGB',
        price: 89.99,
        category: 'Peripherals',
        imageUrl: 'https://via.placeholder.com/300x200?text=Mouse',
        description: 'Ergonomic gaming mouse',
      },
      {
        id: '6',
        name: 'Neon USB Hub',
        price: 49.99,
        category: 'Accessories',
        imageUrl: 'https://via.placeholder.com/300x200?text=USB+Hub',
        description: 'Powered USB hub with 7 ports',
      },
      {
        id: '7',
        name: 'LED Gaming Monitor',
        price: 449.99,
        category: 'Displays',
        imageUrl: 'https://via.placeholder.com/300x200?text=Monitor',
        description: '4K curved gaming monitor',
      },
      {
        id: '8',
        name: 'Cyber Webcam Pro',
        price: 159.99,
        category: 'Audio',
        imageUrl: 'https://via.placeholder.com/300x200?text=Webcam',
        description: '4K streaming webcam',
      },
    ];

    setProducts(mockProducts);
    setLoading(false);
  }, []);

  // Filter products
  useEffect(() => {
    let filtered = products;

    // Filter by search
    if (searchQuery) {
      filtered = filtered.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by price
    filtered = filtered.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    // Filter by category
    if (selectedCategories.length > 0) {
      filtered = filtered.filter((p) =>
        selectedCategories.includes(p.category)
      );
    }

    setFilteredProducts(filtered);
  }, [products, priceRange, selectedCategories, searchQuery]);

  const categories = Array.from(new Set(products.map((p) => p.category)));

  return (
    <Box bg="#000000" minH="100vh" py={12}>
      <Container maxW="container.xl">
        <Heading mb={12} className="cyber-text" textAlign="center">
          ALL PRODUCTS
        </Heading>

        <Flex gap={8} direction={{ base: 'column', lg: 'row' }}>
          {/* Sidebar Filters */}
          <Box
            width={{ base: '100%', lg: '250px' }}
            className="glow-effect card"
            p={6}
            height="fit-content"
          >
            <VStack spacing={6} align="stretch">
              {/* Search */}
              <VStack spacing={2} align="stretch">
                <Heading size="sm" color="#00FF00">
                  SEARCH
                </Heading>
                <Input
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  bg="#111111"
                  borderColor="#333333"
                  color="#FFFFFF"
                  _focus={{ borderColor: '#00FF00' }}
                />
              </VStack>

              {/* Price Range */}
              <VStack spacing={2} align="stretch">
                <Heading size="sm" color="#00FF00">
                  PRICE RANGE
                </Heading>
                <RangeSlider
                  min={0}
                  max={500}
                  step={10}
                  value={priceRange}
                  onChange={setPriceRange}
                >
                  <RangeSliderTrack bg="#333333">
                    <RangeSliderFilledTrack bg="#00FF00" />
                  </RangeSliderTrack>
                  <RangeSliderThumb boxSize={5} index={0} />
                  <RangeSliderThumb boxSize={5} index={1} />
                </RangeSlider>
                <Text fontSize="sm" color="#AAAAAA">
                  ${priceRange[0]} - ${priceRange[1]}
                </Text>
              </VStack>

              {/* Categories */}
              <VStack spacing={2} align="stretch">
                <Heading size="sm" color="#00FF00">
                  CATEGORIES
                </Heading>
                {categories.map((cat) => (
                  <Checkbox
                    key={cat}
                    isChecked={selectedCategories.includes(cat)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setSelectedCategories([...selectedCategories, cat]);
                      } else {
                        setSelectedCategories(
                          selectedCategories.filter((c) => c !== cat)
                        );
                      }
                    }}
                    colorScheme="green"
                    color="#FFFFFF"
                  >
                    {cat}
                  </Checkbox>
                ))}
              </VStack>

              {/* Reset Button */}
              <Button
                width="100%"
                variant="cyber"
                size="sm"
                onClick={() => {
                  setSearchQuery('');
                  setPriceRange([0, 500]);
                  setSelectedCategories([]);
                }}
              >
                RESET FILTERS
              </Button>
            </VStack>
          </Box>

          {/* Products Grid */}
          <Box flex={1}>
            {loading ? (
              <Text textAlign="center">Loading products...</Text>
            ) : filteredProducts.length === 0 ? (
              <Text textAlign="center" color="#AAAAAA">
                No products found matching your criteria.
              </Text>
            ) : (
              <Grid
                templateColumns={{
                  base: '1fr',
                  md: 'repeat(2, 1fr)',
                  lg: 'repeat(3, 1fr)',
                }}
                gap={6}
              >
                {filteredProducts.map((product) => (
                  <GridItem key={product.id}>
                    <Link href={`/products/${product.id}`}>
                      <Card
                        bg="#000000"
                        borderColor="#333333"
                        borderWidth="2px"
                        className="glow-effect"
                        cursor="pointer"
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
                              <Text fontSize="xs" color="#00FF00">
                                {product.category}
                              </Text>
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
                                ${product.price.toFixed(2)}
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
          </Box>
        </Flex>
      </Container>
    </Box>
  );
}
