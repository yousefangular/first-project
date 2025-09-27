import Navbar from "./Components/Navbar";
import { Route, Routes } from "react-router";
import Home from "./Pages/Home";
import AddProduct from "./Pages/AddProduct";
import { Box, useColorModeValue } from "@chakra-ui/react";

function App() {
  return (
    <Box minH={"100vh"} bg={useColorModeValue("gray.100" , "gray.900")}>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/addproduct" element={<AddProduct />} />
      </Routes>
    </Box>
  );
}

export default App;
