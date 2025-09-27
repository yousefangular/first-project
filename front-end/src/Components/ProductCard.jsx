import {
  Box,
  Heading,
  HStack,
  IconButton,
  Image,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
  Text,
  useColorModeValue,
  useDisclosure,
  useToast,
  Button,
  VStack,
  Input
  
} from "@chakra-ui/react";

import { CiEdit } from "react-icons/ci";
import { MdDelete } from "react-icons/md";
import { useProductsStore } from "../store/products";
import { useState } from "react";


export default function ProductCard({ product }) {
      const [updateProduct, setUpdateProduct] = useState(product);
  const textColor = useColorModeValue("gray.600", "gray.200");
  const bg = useColorModeValue("white", "gray.800");

  const { isOpen, onOpen, onClose } = useDisclosure();
  const toast = useToast();

  const { deletProduct , updateDBProduct } = useProductsStore();

  const handleUpdate = async( id , updateProduct) =>{
      await updateDBProduct(id , updateProduct);
      onClose()
  } 

  const handleDelete = async (id) => {
    const { success, message } = await deletProduct(id);

    if (success) {
      toast({
        title: "Success",
        description: message,
        status: "success",
        isClosable: true,
      });
    }
  };

  return (
    <>
      <Box
        shadow="lg"
        rounded="lg"
        overflow="hidden"
        transition="all 0.3s"
        _hover={{ transform: "translateY(-5px)", shadow: "x1" }}
        bg={bg}
      >
        <Image
          src={product.image}
          alt={product.name}
          h={48}
          w="full"
          objectFit="cover"
        />

        <Box p={4}>
          <Heading as="h3" size="md" mb={2}>
            {product.name}
          </Heading>
          <Text fontWeight="bold" fontSize="xl" color={textColor} mb={4}>
            ${product.price}
          </Text>
          <HStack spacing={2}>
            <IconButton icon={<CiEdit />} colorScheme="blue" onClick={onOpen} />

            <IconButton
              icon={<MdDelete />}
              colorScheme="red"
              onClick={() => handleDelete(product._id)}
            />
          </HStack>
        </Box>
        <Modal isOpen={isOpen} onClose={onClose}>
          <ModalOverlay />

          <ModalContent>
            <ModalHeader>Update Product </ModalHeader>
            <ModalCloseButton />
            <ModalBody>
              <VStack spacing={4}>
                <Input placeholder="Product Name" name="name" value={updateProduct.name} onChange={(e)=> setUpdateProduct({...updateProduct , name : e.target.value})}/>
                 <Input placeholder="Product PRice" name="price" value={updateProduct.price} onChange={(e)=> setUpdateProduct({...updateProduct , price : e.target.value})}/>
                  <Input placeholder="Product Image" name="image" value={updateProduct.image}onChange={(e)=> setUpdateProduct({...updateProduct , image : e.target.value})}/>
              </VStack>
            </ModalBody>

            <ModalFooter>
              <Button colorScheme="blue" mr={3} onClick={onClose}>
                Close
              </Button>
              <Button variant="ghost" onClick={() => handleUpdate (product._id , updateProduct)}>Update</Button>
            </ModalFooter>
          </ModalContent>
        </Modal>
      </Box>
    </>
  );
}
