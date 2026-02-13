'use client';

import {
  Box,
  Button,
  Card,
  CardBody,
  Container,
  Flex,
  FormControl,
  FormLabel,
  Grid,
  GridItem,
  Heading,
  Input,
  Select,
  Stack,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Text,
  VStack,
  useToast,
} from '@chakra-ui/react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCart } from '@/utils/cart-store';
import Link from 'next/link';
import { FiArrowLeft } from 'react-icons/fi';

interface CheckoutData {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  cardName: string;
  cardNumber: string;
  cardExpiry: string;
  cardCVC: string;
}

export default function CheckoutPage() {
  const router = useRouter();
  const toast = useToast();
  const { items, totalPrice, clearCart } = useCart();
  const [step, setStep] = useState<'shipping' | 'payment' | 'review'>('shipping');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [data, setData] = useState<CheckoutData>({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'US',
    cardName: '',
    cardNumber: '',
    cardExpiry: '',
    cardCVC: '',
  });

  if (items.length === 0) {
    return (
      <Box bg="#000000" minH="100vh" py={20}>
        <Container maxW="container.lg" textAlign="center">
          <Heading mb={6} className="cyber-text">
            CHECKOUT
          </Heading>
          <Text color="#AAAAAA" mb={8} fontSize="lg">
            Your cart is empty. Add items before checking out.
          </Text>
          <Link href="/products">
            <Button variant="cyber" size="lg">
              BACK TO SHOPPING
            </Button>
          </Link>
        </Container>
      </Box>
    );
  }

  const handleInputChange = (field: keyof CheckoutData, value: string) => {
    setData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmitOrder = async () => {
    setIsSubmitting(true);
    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      toast({
        title: 'Order placed successfully!',
        description: 'Order #ORD-2024-001234',
        status: 'success',
        duration: 5,
        isClosable: true,
      });

      clearCart();
      setTimeout(() => {
        router.push('/dashboard/orders');
      }, 1500);
    } catch (error) {
      toast({
        title: 'Error placing order',
        status: 'error',
        duration: 5,
        isClosable: true,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const subtotal = totalPrice;
  const tax = subtotal * 0.1;
  const shipping = 0;
  const total = subtotal + tax + shipping;

  return (
    <Box bg="#000000" minH="100vh" py={12}>
      <Container maxW="container.lg">
        <Link href="/cart">
          <Button
            mb={8}
            variant="ghost"
            color="#00FF00"
            leftIcon={<FiArrowLeft />}
          >
            Back to Cart
          </Button>
        </Link>

        <Heading mb={12} className="cyber-text">
          CHECKOUT
        </Heading>

        <Grid templateColumns={{ base: '1fr', lg: '2fr 1fr' }} gap={8}>
          {/* Checkout Form */}
          <GridItem>
            <Tabs
              index={['shipping', 'payment', 'review'].indexOf(step)}
              onChange={(index) => {
                const steps: Array<'shipping' | 'payment' | 'review'> = [
                  'shipping',
                  'payment',
                  'review',
                ];
                setStep(steps[index]);
              }}
            >
              <TabList
                borderBottomColor="#333333"
                borderBottomWidth="2px"
                mb={8}
              >
                <Tab
                  color={step === 'shipping' ? '#00FF00' : '#FFFFFF'}
                  _selected={{ color: '#00FF00', borderBottomColor: '#00FF00' }}
                >
                  1. Shipping
                </Tab>
                <Tab
                  color={step === 'payment' ? '#00FF00' : '#FFFFFF'}
                  _selected={{ color: '#00FF00', borderBottomColor: '#00FF00' }}
                >
                  2. Payment
                </Tab>
                <Tab
                  color={step === 'review' ? '#00FF00' : '#FFFFFF'}
                  _selected={{ color: '#00FF00', borderBottomColor: '#00FF00' }}
                >
                  3. Review
                </Tab>
              </TabList>

              <TabPanels>
                {/* Shipping */}
                <TabPanel>
                  <Card className="glow-effect card">
                    <CardBody>
                      <VStack spacing={6} align="stretch">
                        <Heading size="md" color="#00FF00">
                          SHIPPING ADDRESS
                        </Heading>

                        <FormControl>
                          <FormLabel color="#FFFFFF">Email Address</FormLabel>
                          <Input
                            type="email"
                            placeholder="your@email.com"
                            value={data.email}
                            onChange={(e) =>
                              handleInputChange('email', e.target.value)
                            }
                            bg="#111111"
                            borderColor="#333333"
                            _focus={{ borderColor: '#00FF00' }}
                          />
                        </FormControl>

                        <Grid templateColumns="repeat(2, 1fr)" gap={4}>
                          <FormControl>
                            <FormLabel color="#FFFFFF">First Name</FormLabel>
                            <Input
                              placeholder="John"
                              value={data.firstName}
                              onChange={(e) =>
                                handleInputChange('firstName', e.target.value)
                              }
                              bg="#111111"
                              borderColor="#333333"
                              _focus={{ borderColor: '#00FF00' }}
                            />
                          </FormControl>
                          <FormControl>
                            <FormLabel color="#FFFFFF">Last Name</FormLabel>
                            <Input
                              placeholder="Doe"
                              value={data.lastName}
                              onChange={(e) =>
                                handleInputChange('lastName', e.target.value)
                              }
                              bg="#111111"
                              borderColor="#333333"
                              _focus={{ borderColor: '#00FF00' }}
                            />
                          </FormControl>
                        </Grid>

                        <FormControl>
                          <FormLabel color="#FFFFFF">Address</FormLabel>
                          <Input
                            placeholder="123 Main St"
                            value={data.address}
                            onChange={(e) =>
                              handleInputChange('address', e.target.value)
                            }
                            bg="#111111"
                            borderColor="#333333"
                            _focus={{ borderColor: '#00FF00' }}
                          />
                        </FormControl>

                        <Grid templateColumns="repeat(2, 1fr)" gap={4}>
                          <FormControl>
                            <FormLabel color="#FFFFFF">City</FormLabel>
                            <Input
                              placeholder="San Francisco"
                              value={data.city}
                              onChange={(e) =>
                                handleInputChange('city', e.target.value)
                              }
                              bg="#111111"
                              borderColor="#333333"
                              _focus={{ borderColor: '#00FF00' }}
                            />
                          </FormControl>
                          <FormControl>
                            <FormLabel color="#FFFFFF">State</FormLabel>
                            <Input
                              placeholder="CA"
                              value={data.state}
                              onChange={(e) =>
                                handleInputChange('state', e.target.value)
                              }
                              bg="#111111"
                              borderColor="#333333"
                              _focus={{ borderColor: '#00FF00' }}
                            />
                          </FormControl>
                        </Grid>

                        <Grid templateColumns="repeat(2, 1fr)" gap={4}>
                          <FormControl>
                            <FormLabel color="#FFFFFF">ZIP Code</FormLabel>
                            <Input
                              placeholder="94105"
                              value={data.zipCode}
                              onChange={(e) =>
                                handleInputChange('zipCode', e.target.value)
                              }
                              bg="#111111"
                              borderColor="#333333"
                              _focus={{ borderColor: '#00FF00' }}
                            />
                          </FormControl>
                          <FormControl>
                            <FormLabel color="#FFFFFF">Country</FormLabel>
                            <Select
                              value={data.country}
                              onChange={(e) =>
                                handleInputChange('country', e.target.value)
                              }
                              bg="#111111"
                              borderColor="#333333"
                              _focus={{ borderColor: '#00FF00' }}
                            >
                              <option value="US">United States</option>
                              <option value="CA">Canada</option>
                              <option value="UK">United Kingdom</option>
                              <option value="AU">Australia</option>
                            </Select>
                          </FormControl>
                        </Grid>

                        <Button
                          variant="cyber"
                          onClick={() => setStep('payment')}
                        >
                          CONTINUE TO PAYMENT
                        </Button>
                      </VStack>
                    </CardBody>
                  </Card>
                </TabPanel>

                {/* Payment */}
                <TabPanel>
                  <Card className="glow-effect card">
                    <CardBody>
                      <VStack spacing={6} align="stretch">
                        <Heading size="md" color="#00FF00">
                          PAYMENT DETAILS
                        </Heading>

                        <FormControl>
                          <FormLabel color="#FFFFFF">Card Name</FormLabel>
                          <Input
                            placeholder="John Doe"
                            value={data.cardName}
                            onChange={(e) =>
                              handleInputChange('cardName', e.target.value)
                            }
                            bg="#111111"
                            borderColor="#333333"
                            _focus={{ borderColor: '#00FF00' }}
                          />
                        </FormControl>

                        <FormControl>
                          <FormLabel color="#FFFFFF">Card Number</FormLabel>
                          <Input
                            placeholder="4111 1111 1111 1111"
                            value={data.cardNumber}
                            onChange={(e) =>
                              handleInputChange('cardNumber', e.target.value)
                            }
                            bg="#111111"
                            borderColor="#333333"
                            _focus={{ borderColor: '#00FF00' }}
                          />
                        </FormControl>

                        <Grid templateColumns="repeat(2, 1fr)" gap={4}>
                          <FormControl>
                            <FormLabel color="#FFFFFF">Expiry Date</FormLabel>
                            <Input
                              placeholder="MM/YY"
                              value={data.cardExpiry}
                              onChange={(e) =>
                                handleInputChange('cardExpiry', e.target.value)
                              }
                              bg="#111111"
                              borderColor="#333333"
                              _focus={{ borderColor: '#00FF00' }}
                            />
                          </FormControl>
                          <FormControl>
                            <FormLabel color="#FFFFFF">CVC</FormLabel>
                            <Input
                              type="password"
                              placeholder="123"
                              value={data.cardCVC}
                              onChange={(e) =>
                                handleInputChange('cardCVC', e.target.value)
                              }
                              bg="#111111"
                              borderColor="#333333"
                              _focus={{ borderColor: '#00FF00' }}
                            />
                          </FormControl>
                        </Grid>

                        <Flex gap={4}>
                          <Button
                            flex={1}
                            variant="outline"
                            colorScheme="whiteAlpha"
                            onClick={() => setStep('shipping')}
                          >
                            BACK
                          </Button>
                          <Button
                            flex={1}
                            variant="cyber"
                            onClick={() => setStep('review')}
                          >
                            CONTINUE TO REVIEW
                          </Button>
                        </Flex>
                      </VStack>
                    </CardBody>
                  </Card>
                </TabPanel>

                {/* Review */}
                <TabPanel>
                  <VStack spacing={6} align="stretch">
                    <Card className="glow-effect card">
                      <CardBody>
                        <VStack spacing={4} align="stretch">
                          <Heading size="md" color="#00FF00">
                            SHIPPING DETAILS
                          </Heading>
                          <Text color="#AAAAAA">
                            {data.firstName} {data.lastName}
                          </Text>
                          <Text color="#AAAAAA">{data.address}</Text>
                          <Text color="#AAAAAA">
                            {data.city}, {data.state} {data.zipCode}
                          </Text>
                        </VStack>
                      </CardBody>
                    </Card>

                    <Card className="glow-effect card">
                      <CardBody>
                        <VStack spacing={4} align="stretch">
                          <Heading size="md" color="#00FF00">
                            PAYMENT METHOD
                          </Heading>
                          <Text color="#AAAAAA">
                            Card ending in {data.cardNumber.slice(-4)}
                          </Text>
                        </VStack>
                      </CardBody>
                    </Card>

                    <Flex gap={4}>
                      <Button
                        flex={1}
                        variant="outline"
                        colorScheme="whiteAlpha"
                        onClick={() => setStep('payment')}
                      >
                        BACK
                      </Button>
                      <Button
                        flex={1}
                        variant="cyber"
                        onClick={handleSubmitOrder}
                        isLoading={isSubmitting}
                      >
                        PLACE ORDER
                      </Button>
                    </Flex>
                  </VStack>
                </TabPanel>
              </TabPanels>
            </Tabs>
          </GridItem>

          {/* Order Summary */}
          <GridItem>
            <Card className="glow-effect card" position="sticky" top={20}>
              <CardBody>
                <VStack spacing={6} align="stretch">
                  <Heading size="md" color="#00FF00">
                    ORDER SUMMARY
                  </Heading>

                  <VStack spacing={3} maxHeight="300px" overflowY="auto">
                    {items.map((item) => (
                      <Flex
                        key={item.productId}
                        justify="space-between"
                        fontSize="sm"
                        width="100%"
                      >
                        <Text>
                          {item.name} x {item.quantity}
                        </Text>
                        <Text>${(item.price * item.quantity).toFixed(2)}</Text>
                      </Flex>
                    ))}
                  </VStack>

                  <Stack
                    spacing={3}
                    borderTopWidth="2px"
                    borderTopColor="#333333"
                    pt={4}
                  >
                    <Flex justify="space-between" fontSize="sm">
                      <Text>Subtotal</Text>
                      <Text>${subtotal.toFixed(2)}</Text>
                    </Flex>
                    <Flex justify="space-between" fontSize="sm">
                      <Text>Shipping</Text>
                      <Text color="#00FF00">FREE</Text>
                    </Flex>
                    <Flex justify="space-between" fontSize="sm">
                      <Text>Tax (10%)</Text>
                      <Text>${tax.toFixed(2)}</Text>
                    </Flex>
                    <Flex
                      justify="space-between"
                      fontWeight="bold"
                      fontSize="lg"
                      borderTopWidth="2px"
                      borderTopColor="#333333"
                      pt={3}
                    >
                      <Text>TOTAL</Text>
                      <Text color="#00FF00" textShadow="0 0 10px #00FF00">
                        ${total.toFixed(2)}
                      </Text>
                    </Flex>
                  </Stack>
                </VStack>
              </CardBody>
            </Card>
          </GridItem>
        </Grid>
      </Container>
    </Box>
  );
}
