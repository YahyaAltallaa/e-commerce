'use client';

import {
  Box,
  Button,
  Card,
  CardBody,
  Container,
  Flex,
  Heading,
  HStack,
  Image,
  Stack,
  Table,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
  VStack,
  useToast,
  Input,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  ModalCloseButton,
  useDisclosure,
} from '@chakra-ui/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCart } from '@/utils/cart-store';
import { useEffect, useState } from 'react';
import { FiTrash2, FiMinus, FiPlus } from 'react-icons/fi';

export default function CartPage() {
  const router = useRouter();
  const toast = useToast();
  const { items, removeItem, updateQuantity, clearCart, totalPrice, totalItems } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const handleQuantityChange = (productId: string, quantity: number) => {
    if (quantity > 0) {
      updateQuantity(productId, quantity);
      toast({
        title: 'Cart updated',
        status: 'success',
        duration: 2,
        isClosable: true,
      });
    }
  };

  const handleRemoveItem = (productId: string) => {
    removeItem(productId);
    toast({
      title: 'Item removed',
      status: 'info',
      duration: 2,
      isClosable: true,
    });
  };

  const handleClearCart = () => {
    clearCart();
    toast({
      title: 'Cart cleared',
      status: 'info',
      duration: 2,
      isClosable: true,
    });
    setIsOpen(false);
  };

  if (items.length === 0) {
    return (
      <Box bg="#000000" minH="100vh" py={20}>
        <Container maxW="container.xl">
          <VStack spacing={8} textAlign="center">
            <Heading className="cyber-text" size="2xl">
              YOUR CART IS EMPTY
            </Heading>
            <Text color="#AAAAAA" fontSize="lg">
              Add some products to get started
            </Text>
            <Link href="/products">
              <Button variant="cyber" size="lg">
                CONTINUE SHOPPING
              </Button>
            </Link>
          </VStack>
        </Container>
      </Box>
    );
  }

  return (
    <Box bg="#000000" minH="100vh" py={12}>
      <Container maxW="container.xl">
        <Heading mb={12} className="cyber-text">
          SHOPPING CART ({totalItems} items)
        </Heading>

        <Flex direction={{ base: 'column', lg: 'row' }} gap={8}>
          {/* Cart Items */}
          <Box flex={1}>
            <Card className="glow-effect card" overflowX="auto">
              <CardBody p={0}>
                <Table size="sm">
                  <Thead>
                    <Tr borderBottomColor="#333333" borderBottomWidth="2px">
                      <Th color="#00FF00" p={4}>
                        PRODUCT
                      </Th>
                      <Th color="#00FF00" p={4} isNumeric>
                        PRICE
                      </Th>
                      <Th color="#00FF00" p={4}>
                        QUANTITY
                      </Th>
                      <Th color="#00FF00" p={4} isNumeric>
                        TOTAL
                      </Th>
                      <Th color="#00FF00" p={4}>
                        ACTION
                      </Th>
                    </Tr>
                  </Thead>
                  <Tbody>
                    {items.map((item) => (
                      <Tr
                        key={item.productId}
                        borderBottomColor="#333333"
                        borderBottomWidth="1px"
                        _hover={{ bg: '#1a1a1a' }}
                      >
                        <Td p={4}>
                          <HStack spacing={4}>
                            {item.imageUrl && (
                              <Image
                                src={item.imageUrl}
                                alt={item.name}
                                width="80px"
                                height="80px"
                                objectFit="cover"
                                borderRadius="md"
                              />
                            )}
                            <VStack align="start" spacing={0}>
                              <Text fontWeight="bold">{item.name}</Text>
                              <Text fontSize="sm" color="#AAAAAA">
                                ID: {item.productId}
                              </Text>
                            </VStack>
                          </HStack>
                        </Td>
                        <Td p={4} isNumeric>
                          <Text>${item.price.toFixed(2)}</Text>
                        </Td>
                        <Td p={4}>
                          <HStack
                            borderWidth="1px"
                            borderColor="#333333"
                            borderRadius="md"
                            p={1}
                            width="fit-content"
                          >
                            <Button
                              size="xs"
                              bg="transparent"
                              color="#00FF00"
                              onClick={() =>
                                handleQuantityChange(
                                  item.productId,
                                  item.quantity - 1
                                )
                              }
                            >
                              <FiMinus />
                            </Button>
                            <Input
                              type="number"
                              value={item.quantity}
                              onChange={(e) =>
                                handleQuantityChange(
                                  item.productId,
                                  parseInt(e.target.value) || 1
                                )
                              }
                              width="50px"
                              textAlign="center"
                              size="xs"
                              border="none"
                              bg="transparent"
                              _focus={{ outline: 'none' }}
                            />
                            <Button
                              size="xs"
                              bg="transparent"
                              color="#00FF00"
                              onClick={() =>
                                handleQuantityChange(
                                  item.productId,
                                  item.quantity + 1
                                )
                              }
                            >
                              <FiPlus />
                            </Button>
                          </HStack>
                        </Td>
                        <Td p={4} isNumeric>
                          <Text fontWeight="bold" color="#00FF00">
                            ${(item.price * item.quantity).toFixed(2)}
                          </Text>
                        </Td>
                        <Td p={4}>
                          <Button
                            size="sm"
                            bg="transparent"
                            color="#FF4444"
                            _hover={{ boxShadow: '0 0 10px #FF4444' }}
                            onClick={() => handleRemoveItem(item.productId)}
                          >
                            <FiTrash2 />
                          </Button>
                        </Td>
                      </Tr>
                    ))}
                  </Tbody>
                </Table>
              </CardBody>
            </Card>
          </Box>

          {/* Order Summary */}
          <Box width={{ base: '100%', lg: '350px' }}>
            <Card className="glow-effect card" position="sticky" top={20}>
              <CardBody>
                <VStack spacing={6} align="stretch">
                  <Heading size="md" color="#00FF00">
                    ORDER SUMMARY
                  </Heading>

                  <Stack spacing={4} fontSize="sm">
                    <Flex justify="space-between">
                      <Text>Subtotal</Text>
                      <Text>${totalPrice.toFixed(2)}</Text>
                    </Flex>
                    <Flex justify="space-between">
                      <Text>Shipping</Text>
                      <Text color="#00FF00">FREE</Text>
                    </Flex>
                    <Flex justify="space-between">
                      <Text>Tax</Text>
                      <Text>${(totalPrice * 0.1).toFixed(2)}</Text>
                    </Flex>

                    <Flex
                      justify="space-between"
                      fontSize="lg"
                      fontWeight="bold"
                      borderTopWidth="2px"
                      borderTopColor="#333333"
                      pt={4}
                    >
                      <Text>TOTAL</Text>
                      <Text color="#00FF00" textShadow="0 0 10px #00FF00">
                        ${(totalPrice * 1.1).toFixed(2)}
                      </Text>
                    </Flex>
                  </Stack>

                  <Link href="/checkout">
                    <Button variant="cyber" width="100%" size="lg">
                      PROCEED TO CHECKOUT
                    </Button>
                  </Link>

                  <Link href="/products">
                    <Button
                      variant="outline"
                      colorScheme="whiteAlpha"
                      width="100%"
                    >
                      CONTINUE SHOPPING
                    </Button>
                  </Link>

                  <Button
                    variant="solid"
                    colorScheme="red"
                    width="100%"
                    onClick={() => setIsOpen(true)}
                  >
                    CLEAR CART
                  </Button>
                </VStack>
              </CardBody>
            </Card>
          </Box>
        </Flex>
      </Container>

      {/* Clear Cart Confirmation */}
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} isCentered>
        <ModalOverlay />
        <ModalContent bg="#111111" borderColor="#00FF00" borderWidth="2px">
          <ModalHeader color="#00FF00">Clear Cart</ModalHeader>
          <ModalCloseButton color="#00FF00" />
          <ModalBody color="#FFFFFF">
            Are you sure you want to clear your entire cart?
          </ModalBody>
          <ModalFooter gap={3}>
            <Button
              colorScheme="gray"
              onClick={() => setIsOpen(false)}
              variant="ghost"
            >
              Cancel
            </Button>
            <Button colorScheme="red" onClick={handleClearCart}>
              Clear Cart
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </Box>
  );
}
