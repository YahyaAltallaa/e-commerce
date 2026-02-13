'use client';

import {
  Box,
  Button,
  Container,
  Flex,
  HStack,
  Input,
  Badge,
  Link as ChakraLink,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  useDisclosure,
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  VStack,
  Text,
} from '@chakra-ui/react';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { GiHamburgerMenu } from 'react-icons/gi';
import { FiShoppingCart, FiSearch, FiUser } from 'react-icons/fi';
import { useCart } from '@/utils/cart-store';

export function Navbar() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { totalItems } = useCart();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const navItems = [
    { label: 'Products', href: '/products' },
    { label: 'Categories', href: '/categories' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ];

  return (
    <Box
      bg="#000000"
      borderBottomWidth="2px"
      borderBottomColor="#00FF00"
      boxShadow="0 0 10px #00FF00"
      position="sticky"
      top={0}
      zIndex={100}
    >
      <Container maxW="container.xl">
        <Flex
          py={4}
          justify="space-between"
          align="center"
          gap={4}
        >
          {/* Logo */}
          <Link href="/">
            <Box
              fontSize="2xl"
              fontWeight="bold"
              className="cyber-text"
              cursor="pointer"
              letterSpacing="2px"
            >
              CYBERMART
            </Box>
          </Link>

          {/* Desktop Navigation */}
          <HStack spacing={8} display={{ base: 'none', md: 'flex' }}>
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <Text
                  color="#FFFFFF"
                  fontSize="sm"
                  fontWeight="500"
                  cursor="pointer"
                  _hover={{
                    color: '#00FF00',
                    textShadow: '0 0 10px #00FF00',
                  }}
                >
                  {item.label}
                </Text>
              </Link>
            ))}
          </HStack>

          {/* Search Bar */}
          <Box
            as="form"
            onSubmit={handleSearch}
            flex={1}
            maxW="300px"
            display={{ base: 'none', md: 'block' }}
          >
            <Flex
              bg="#111111"
              border="2px solid #333333"
              borderRadius="md"
              p={2}
              align="center"
            >
              <Input
                placeholder="Search products..."
                border="none"
                bg="transparent"
                color="#FFFFFF"
                _placeholder={{ color: '#666666' }}
                _focus={{ outline: 'none' }}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Button
                type="submit"
                bg="transparent"
                color="#00FF00"
                _hover={{ bg: 'transparent' }}
                size="sm"
              >
                <FiSearch />
              </Button>
            </Flex>
          </Box>

          {/* Right Actions */}
          <HStack spacing={4}>
            <Link href="/cart">
              <Box position="relative" cursor="pointer">
                <Button
                  bg="transparent"
                  color="#00FF00"
                  _hover={{
                    boxShadow: '0 0 10px #00FF00',
                  }}
                  leftIcon={<FiShoppingCart size={20} />}
                />
                {totalItems > 0 && (
                  <Badge
                    position="absolute"
                    top="-10px"
                    right="-10px"
                    bg="#00FF00"
                    color="#000000"
                    borderRadius="full"
                    fontSize="xs"
                    fontWeight="bold"
                  >
                    {totalItems}
                  </Badge>
                )}
              </Box>
            </Link>

            <Menu>
              <MenuButton
                as={Button}
                bg="transparent"
                color="#00FF00"
                _hover={{
                  boxShadow: '0 0 10px #00FF00',
                }}
                leftIcon={<FiUser size={20} />}
                display={{ base: 'none', md: 'flex' }}
              />
              <MenuList bg="#111111" borderColor="#00FF00">
                <MenuItem bg="#111111" _hover={{ bg: '#222222' }} color="#FFFFFF">
                  <Link href="/auth/login">Login</Link>
                </MenuItem>
                <MenuItem bg="#111111" _hover={{ bg: '#222222' }} color="#FFFFFF">
                  <Link href="/auth/register">Register</Link>
                </MenuItem>
                <MenuItem bg="#111111" _hover={{ bg: '#222222' }} color="#FFFFFF">
                  <Link href="/dashboard">Dashboard</Link>
                </MenuItem>
              </MenuList>
            </Menu>

            {/* Mobile Menu Button */}
            <Button
              display={{ base: 'flex', md: 'none' }}
              bg="transparent"
              color="#00FF00"
              onClick={onOpen}
              leftIcon={<GiHamburgerMenu size={20} />}
            />
          </HStack>
        </Flex>
      </Container>

      {/* Mobile Drawer */}
      <Drawer isOpen={isOpen} placement="right" onClose={onClose} size="full">
        <DrawerOverlay />
        <DrawerContent bg="#000000" borderLeftColor="#00FF00" borderLeftWidth="2px">
          <DrawerCloseButton color="#00FF00" />
          <DrawerHeader
            borderBottomColor="#00FF00"
            borderBottomWidth="2px"
            color="#00FF00"
          >
            Menu
          </DrawerHeader>
          <DrawerBody>
            <VStack spacing={4} align="stretch">
              {navItems.map((item) => (
                <Link key={item.href} href={item.href}>
                  <Button
                    width="100%"
                    variant="cyber"
                    onClick={onClose}
                  >
                    {item.label}
                  </Button>
                </Link>
              ))}
              <Box
                as="form"
                onSubmit={handleSearch}
                width="100%"
              >
                <Flex
                  bg="#111111"
                  border="2px solid #333333"
                  borderRadius="md"
                  p={2}
                  align="center"
                >
                  <Input
                    placeholder="Search..."
                    border="none"
                    bg="transparent"
                    color="#FFFFFF"
                    _placeholder={{ color: '#666666' }}
                    _focus={{ outline: 'none' }}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <Button
                    type="submit"
                    bg="transparent"
                    color="#00FF00"
                    _hover={{ bg: 'transparent' }}
                  >
                    <FiSearch />
                  </Button>
                </Flex>
              </Box>
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Box>
  );
}
