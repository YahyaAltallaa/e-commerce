'use client';

import {
  Box,
  Card,
  CardBody,
  Container,
  Heading,
  HStack,
  Stack,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Table,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
  VStack,
  Badge,
  Button,
  FormControl,
  FormLabel,
  Input,
  useToast,
} from '@chakra-ui/react';
import { useState } from 'react';
import Link from 'next/link';

export default function DashboardPage() {
  const toast = useToast();
  const [userInfo] = useState({
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1 (555) 123-4567',
  });

  const [orders] = useState([
    {
      id: 'ORD-2024-001',
      date: '2024-02-13',
      total: 599.98,
      status: 'Delivered',
      items: 3,
    },
    {
      id: 'ORD-2024-002',
      date: '2024-02-10',
      total: 299.99,
      status: 'Processing',
      items: 1,
    },
    {
      id: 'ORD-2024-003',
      date: '2024-02-05',
      total: 129.97,
      status: 'Shipped',
      items: 2,
    },
  ]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered':
        return 'green';
      case 'Shipped':
        return 'blue';
      case 'Processing':
        return 'yellow';
      case 'Cancelled':
        return 'red';
      default:
        return 'gray';
    }
  };

  const handleUpdate = () => {
    toast({
      title: 'Profile updated',
      status: 'success',
      duration: 3,
      isClosable: true,
    });
  };

  return (
    <Box bg="#000000" minH="100vh" py={12}>
      <Container maxW="container.lg">
        <Heading mb={12} className="cyber-text">
          DASHBOARD
        </Heading>

        <Tabs defaultIndex={0}>
          <TabList
            borderBottomColor="#333333"
            borderBottomWidth="2px"
            mb={8}
          >
            <Tab
              _selected={{ color: '#00FF00', borderBottomColor: '#00FF00' }}
              color="#FFFFFF"
            >
              Orders
            </Tab>
            <Tab
              _selected={{ color: '#00FF00', borderBottomColor: '#00FF00' }}
              color="#FFFFFF"
            >
              Profile
            </Tab>
            <Tab
              _selected={{ color: '#00FF00', borderBottomColor: '#00FF00' }}
              color="#FFFFFF"
            >
              Settings
            </Tab>
          </TabList>

          <TabPanels>
            {/* Orders */}
            <TabPanel>
              <Card className="glow-effect card" overflowX="auto">
                <CardBody p={0}>
                  {orders.length === 0 ? (
                    <VStack p={8} spacing={4} textAlign="center">
                      <Text color="#AAAAAA">No orders yet</Text>
                      <Link href="/products">
                        <Button variant="cyber">START SHOPPING</Button>
                      </Link>
                    </VStack>
                  ) : (
                    <Table size="sm">
                      <Thead>
                        <Tr borderBottomColor="#333333" borderBottomWidth="2px">
                          <Th color="#00FF00" p={4}>
                            ORDER ID
                          </Th>
                          <Th color="#00FF00" p={4}>
                            DATE
                          </Th>
                          <Th color="#00FF00" p={4} isNumeric>
                            ITEMS
                          </Th>
                          <Th color="#00FF00" p={4} isNumeric>
                            TOTAL
                          </Th>
                          <Th color="#00FF00" p={4}>
                            STATUS
                          </Th>
                        </Tr>
                      </Thead>
                      <Tbody>
                        {orders.map((order) => (
                          <Tr
                            key={order.id}
                            borderBottomColor="#333333"
                            borderBottomWidth="1px"
                            _hover={{ bg: '#1a1a1a' }}
                          >
                            <Td p={4}>
                              <Link href={`/dashboard/orders/${order.id}`}>
                                <Text
                                  color="#00FF00"
                                  cursor="pointer"
                                  _hover={{ textDecoration: 'underline' }}
                                >
                                  {order.id}
                                </Text>
                              </Link>
                            </Td>
                            <Td p={4}>{order.date}</Td>
                            <Td p={4} isNumeric>
                              {order.items}
                            </Td>
                            <Td p={4} isNumeric>
                              <Text fontWeight="bold" color="#00FF00">
                                ${order.total.toFixed(2)}
                              </Text>
                            </Td>
                            <Td p={4}>
                              <Badge
                                colorScheme={getStatusColor(order.status)}
                                bg={
                                  getStatusColor(order.status) === 'green'
                                    ? '#00FF00'
                                    : getStatusColor(order.status) === 'blue'
                                      ? '#0066FF'
                                      : getStatusColor(order.status) === 'yellow'
                                        ? '#FFFF00'
                                        : '#FF4444'
                                }
                                color={
                                  getStatusColor(order.status) === 'yellow'
                                    ? '#000000'
                                    : '#FFFFFF'
                                }
                              >
                                {order.status}
                              </Badge>
                            </Td>
                          </Tr>
                        ))}
                      </Tbody>
                    </Table>
                  )}
                </CardBody>
              </Card>
            </TabPanel>

            {/* Profile */}
            <TabPanel>
              <Card className="glow-effect card">
                <CardBody>
                  <VStack spacing={6} align="stretch">
                    <Heading size="md" color="#00FF00">
                      MY PROFILE
                    </Heading>

                    <FormControl>
                      <FormLabel color="#FFFFFF">Full Name</FormLabel>
                      <Input
                        defaultValue={userInfo.name}
                        bg="#111111"
                        borderColor="#333333"
                        _focus={{ borderColor: '#00FF00' }}
                      />
                    </FormControl>

                    <FormControl>
                      <FormLabel color="#FFFFFF">Email Address</FormLabel>
                      <Input
                        type="email"
                        defaultValue={userInfo.email}
                        bg="#111111"
                        borderColor="#333333"
                        _focus={{ borderColor: '#00FF00' }}
                      />
                    </FormControl>

                    <FormControl>
                      <FormLabel color="#FFFFFF">Phone Number</FormLabel>
                      <Input
                        defaultValue={userInfo.phone}
                        bg="#111111"
                        borderColor="#333333"
                        _focus={{ borderColor: '#00FF00' }}
                      />
                    </FormControl>

                    <Button variant="cyber" onClick={handleUpdate}>
                      SAVE CHANGES
                    </Button>
                  </VStack>
                </CardBody>
              </Card>
            </TabPanel>

            {/* Settings */}
            <TabPanel>
              <Card className="glow-effect card">
                <CardBody>
                  <VStack spacing={6} align="stretch">
                    <Heading size="md" color="#00FF00">
                      SETTINGS
                    </Heading>

                    <Stack spacing={4}>
                      <HStack justify="space-between">
                        <Text>Email Notifications</Text>
                        <input type="checkbox" defaultChecked />
                      </HStack>
                      <HStack justify="space-between">
                        <Text>Newsletter Subscription</Text>
                        <input type="checkbox" />
                      </HStack>
                      <HStack justify="space-between">
                        <Text>SMS Alerts</Text>
                        <input type="checkbox" defaultChecked />
                      </HStack>
                    </Stack>

                    <Button
                      colorScheme="red"
                      variant="solid"
                      onClick={() => {
                        toast({
                          title: 'Password changed',
                          status: 'success',
                          duration: 3,
                          isClosable: true,
                        });
                      }}
                    >
                      CHANGE PASSWORD
                    </Button>

                    <Button
                      colorScheme="red"
                      variant="solid"
                      onClick={() => {
                        toast({
                          title: 'Account deleted',
                          status: 'info',
                          duration: 3,
                          isClosable: true,
                        });
                      }}
                    >
                      DELETE ACCOUNT
                    </Button>
                  </VStack>
                </CardBody>
              </Card>
            </TabPanel>
          </TabPanels>
        </Tabs>
      </Container>
    </Box>
  );
}
