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
  HStack,
  Image,
  Input,
  NumberInput,
  NumberInputField,
  Stack,
  Text,
  VStack,
} from '@chakra-ui/react';
import { useState, use } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/utils/cart-store';
import { FiMinus, FiPlus, FiShoppingCart, FiShare2 } from 'react-icons/fi';

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const router = useRouter();
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const { id } = use(params);

  // Mock product data
  const product = {
    id: id,
    name: 'Cyber Headphones Pro',
    price: 100,
    category: 'Audio',
    imageUrl: 'https://via.placeholder.com/500x400?text=Cyber+Headphones+Pro',
    description:
      'Premium wireless headphones with active noise cancellation and 30-hour battery life.',
    longDescription: `Experience the ultimate in audio with our Cyber Headphones Pro. Built with 
    premium materials and cutting-edge technology, these headphones deliver crystal-clear sound 
    with deep bass and precise treble. 
    
    Key Features:
    - Active Noise Cancellation (ANC)
    - 30-hour battery life
    - Bluetooth 5.3 connectivity
    - Premium comfort with memory foam ear cushions
    - Built-in microphone for calls
    - Touch controls for easy navigation`,
    stock: 45,
    rating: 4.8,
    reviews: 234,
    specifications: {
      'Driver Size': '40mm',
      'Frequency Response': '20Hz - 20kHz',
      'Impedance': '32 Ohms',
      'Weight': '250g',
      'Cable Length': '1.2m',
      'Warranty': '2 Years',
    },
  };

  const relatedProducts = [
    {
      id: '2',
      name: 'Neon Mechanical Keyboard',
      price: 179.99,
      image: 'https://via.placeholder.com/250x200?text=Keyboard',
    },
    {
      id: '5',
      name: 'Cyber Mouse RGB',
      price: 89.99,
      image: 'https://via.placeholder.com/250x200?text=Mouse',
    },
    {
      id: '8',
      name: 'Cyber Webcam Pro',
      price: 159.99,
      image: 'https://via.placeholder.com/250x200?text=Webcam',
    },
  ];

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity,
      imageUrl: product.imageUrl,
    });
    router.push('/cart');
  };

  return (
    <Box bg="#000000" minH="100vh" py={12}>
      <Container maxW="container.xl">
        {/* Product Details */}
        <Grid
          templateColumns={{ base: '1fr', lg: '1fr 1fr' }}
          gap={12}
          mb={20}
        >
          {/* Images */}
          <GridItem>
            <Card className="glow-effect card">
              <Image
                src={product.imageUrl}
                alt={product.name}
                width="100%"
                height="500px"
                objectFit="cover"
                borderRadius="md"
              />
            </Card>

            {/* Thumbnails */}
            <HStack spacing={4} mt={6}>
              {[1, 2, 3, 4].map((i) => (
                <Box
                  key={i}
                  width="80px"
                  height="80px"
                  className="glow-effect"
                  p={2}
                  cursor="pointer"
                >
                  <Image
                    src={`https://via.placeholder.com/80x80?text=Image+${i}`}
                    alt={`Thumb ${i}`}
                    width="100%"
                    height="100%"
                    objectFit="cover"
                  />
                </Box>
              ))}
            </HStack>
          </GridItem>

          {/* Product Info */}
          <GridItem>
            <VStack spacing={6} align="stretch">
              <VStack spacing={2} align="start">
                <Text fontSize="sm" color="#00FF00" fontWeight="bold">
                  {product.category}
                </Text>
                <Heading as="h1" size="2xl">
                  {product.name}
                </Heading>
                <HStack spacing={4}>
                  <Text fontSize="sm" color="#AAAAAA">
                    ⭐ {product.rating} ({product.reviews} reviews)
                  </Text>
                  <Text fontSize="sm" color="#00FF00">
                    {product.stock > 0 ? '✓ In Stock' : '✗ Out of Stock'}
                  </Text>
                </HStack>
              </VStack>

              <Box className="glow-effect card" p={6}>
                <Heading size="3xl" color="#00FF00" textShadow="0 0 10px #00FF00">
                  £{product.price.toFixed(2)}
                </Heading>
              </Box>

              <Text fontSize="base" color="#CCCCCC" lineHeight="1.8">
                {product.description}
              </Text>

              {/* Quantity Selector */}
              <HStack spacing={4}>
                <Text fontWeight="bold">Quantity:</Text>
                <HStack
                  borderWidth="2px"
                  borderColor="#333333"
                  borderRadius="md"
                  p={2}
                >
                  <Button
                    bg="transparent"
                    color="#00FF00"
                    size="sm"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    <FiMinus />
                  </Button>
                  <Input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    width="60px"
                    textAlign="center"
                    border="none"
                    bg="transparent"
                    _focus={{ outline: 'none' }}
                  />
                  <Button
                    bg="transparent"
                    color="#00FF00"
                    size="sm"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    <FiPlus />
                  </Button>
                </HStack>
              </HStack>

              {/* Action Buttons */}
              <HStack spacing={4}>
                <Button
                  flex={1}
                  variant="cyber"
                  size="lg"
                  leftIcon={<FiShoppingCart />}
                  onClick={handleAddToCart}
                  isDisabled={product.stock === 0}
                >
                  ADD TO CART
                </Button>
                <Button
                  variant="outline"
                  colorScheme="whiteAlpha"
                  size="lg"
                  leftIcon={<FiShare2 />}
                >
                  SHARE
                </Button>
              </HStack>

              {/* Specifications */}
              <Card className="glow-effect card" p={6}>
                <VStack spacing={3} align="stretch">
                  <Heading size="sm" color="#00FF00">
                    SPECIFICATIONS
                  </Heading>
                  {Object.entries(product.specifications).map(([key, value]) => (
                    <Flex key={key} justify="space-between">
                      <Text fontWeight="bold">{key}:</Text>
                      <Text color="#AAAAAA">{value}</Text>
                    </Flex>
                  ))}
                </VStack>
              </Card>
            </VStack>
          </GridItem>
        </Grid>

        {/* Description Section */}
        <Card className="glow-effect card" p={8} mb={20}>
          <VStack spacing={6} align="stretch">
            <Heading size="xl" color="#00FF00">
              PRODUCT DETAILS
            </Heading>
            <Text fontSize="base" color="#CCCCCC" whiteSpace="pre-wrap" lineHeight="1.8">
              {product.longDescription}
            </Text>
          </VStack>
        </Card>

        {/* Related Products */}
        <Box>
          <Heading size="xl" mb={12} className="cyber-text">
            RELATED PRODUCTS
          </Heading>

          <Grid
            templateColumns={{
              base: '1fr',
              md: 'repeat(2, 1fr)',
              lg: 'repeat(3, 1fr)',
            }}
            gap={6}
          >
            {relatedProducts.map((prod) => (
              <GridItem key={prod.id}>
                <Card className="glow-effect card" cursor="pointer">
                  <CardBody>
                    <VStack spacing={4} align="stretch">
                      <Image
                        src={prod.image}
                        alt={prod.name}
                        height="200px"
                        objectFit="cover"
                        borderRadius="md"
                      />
                      <VStack align="start" spacing={2}>
                        <Heading size="md" noOfLines={1}>
                          {prod.name}
                        </Heading>
                        <Heading
                          size="lg"
                          color="#00FF00"
                          textShadow="0 0 10px #00FF00"
                        >
                          ${prod.price.toFixed(2)}
                        </Heading>
                      </VStack>
                      <Button width="100%" variant="cyber" size="sm">
                        VIEW
                      </Button>
                    </VStack>
                  </CardBody>
                </Card>
              </GridItem>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}
