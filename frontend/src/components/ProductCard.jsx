import {useState} from "react";
import {DeleteIcon, EditIcon} from "@chakra-ui/icons";
import {Box, Button, Heading, HStack, IconButton, Image, Input, Text, useColorModeValue, useDisclosure, useToast, VStack} from "@chakra-ui/react";
import {Modal, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader, ModalOverlay} from "@chakra-ui/react";
import {useProductStore} from "../store/product";

const ProductCard = ({product}) => {
    const [updatedProduct, setUpdatedProduct] = useState(product);
    const toast = useToast();
    const {updateProduct, deleteProduct} = useProductStore();
    const {isOpen, onOpen, onClose} = useDisclosure();
    const textColor = useColorModeValue('gray.600', 'gray.200');
    const bg = useColorModeValue('white', 'gray.800');

    const handleInputChange = e => {
        const {name, value} = e.target;
        setUpdatedProduct(prev => ({...prev, [name]: value}));
    };

    const showToast = ({success, message}) => {
        const [title, status, bg] = !success
            ? ['Error', 'error', 'red.400']
            : ['Success', 'success', 'green.400'];
        toast({
            title: title,
            status: status,
            description: message,
            duration: 5000,
            isClosable: true,
            containerStyle: {bg: bg}
        });
    };

    const handleUpdateProduct = async () => {
        const jsonResult = await updateProduct(product._id, updatedProduct);
        showToast(jsonResult);
        onClose();
    };

    const handleDeleteProduct = async () => {
        const jsonResult = await deleteProduct(product._id);
        showToast(jsonResult);
    };

    return (
        <Box
            bg={bg}
            shadow="lg"
            rounded="lg"
            overflow="hidden"
            transition="all 0.3s"
            _hover={{transform: "translateY(-5px)", shadow: "xl"}}
        >
            <Image src={product.image} alt={product.name} h={48} w="full" objectFit="cover" />
            <Box p={4}>
                <Heading as="h3" size="md" mb={2}>{product.name}</Heading>
                <Text fontWeight="bold" fontSize="xl" color={textColor} mb={4}>
                    {`$${product.price}`}
                </Text>
                <HStack spacing={2}>
                    <IconButton icon={<EditIcon />} colorScheme="blue" onClick={onOpen} />
                    <IconButton icon={<DeleteIcon />} colorScheme="red" onClick={handleDeleteProduct} />
                </HStack>
            </Box>
            <Modal isOpen={isOpen} onClose={onClose}>
                <ModalOverlay />
                <ModalContent>
                    <ModalHeader>Update Product</ModalHeader>
                    <ModalCloseButton />
                    <ModalBody>
                        <VStack spacing={4}>
                            <Input
                                placeholder="Product Name"
                                name="name"
                                value={updatedProduct.name}
                                onChange={handleInputChange}
                            />
                            <Input
                                placeholder="Price"
                                name="price"
                                type="number"
                                value={updatedProduct.price}
                                onChange={handleInputChange}
                            />
                            <Input
                                placeholder="Image URL"
                                name="image"
                                value={updatedProduct.image}
                                onChange={handleInputChange}
                            />
                        </VStack>
                    </ModalBody>
                    <ModalFooter>
                        <Button colorScheme="blue" mr={3} onClick={handleUpdateProduct}>
                            Update
                        </Button>
                        <Button variant="ghost" onClick={onClose}>
                            Cancel
                        </Button>
                    </ModalFooter>
                </ModalContent>
            </Modal>
        </Box>
    );
};

export default ProductCard;
