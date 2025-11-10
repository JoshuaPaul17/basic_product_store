import {useState} from "react";
import {Box, Button, Container, Heading, Input, useColorModeValue, useToast, VStack} from "@chakra-ui/react";
import {useProductStore} from "../store/product";

const CreatePage = () => {
    const [newProduct, setNewProduct] = useState({
        name: "",
        price: "",
        image: ""
    });
    const toast = useToast();
    const {createProduct} = useProductStore();
    const bg = useColorModeValue('white', 'gray.800');

    const handleInputChange = e => {
        const {name, value} = e.target;
        setNewProduct(prev => ({...prev, [name]: value}));
    };

    const showToast = (success, message) => {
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

    const handleCreateProduct = async () => {
        const {success, message} = await createProduct(newProduct);
        showToast(success, message);

        if (success) setNewProduct({name: "", price: "", image: ""});
    };

    return (
        <Container maxW="container.sm">
            <VStack spacing={8}>
                <Heading as="h1" size="2xl" textAlign="center" mb={8}>Create New Product</Heading>
                <Box w="full" bg={bg} p={6} rounded="lg" shadow="md">
                    <VStack spacing={4}>
                        <Input
                            placeholder="Product Name"
                            name="name"
                            value={newProduct.name}
                            onChange={handleInputChange}
                        />
                        <Input
                            placeholder="Price"
                            name="price"
                            type="number"
                            value={newProduct.price}
                            onChange={handleInputChange}
                        />
                        <Input
                            placeholder="Image URL"
                            name="image"
                            value={newProduct.image}
                            onChange={handleInputChange}
                        />
                        <Button colorScheme="blue" w="full" onClick={handleCreateProduct}>
                            Add Product
                        </Button>
                    </VStack>
                </Box>
            </VStack>
        </Container>
    );
};

export default CreatePage;
