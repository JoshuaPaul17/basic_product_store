import {Route, Routes} from "react-router-dom";
import {Box, useColorModeValue} from "@chakra-ui/react";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import CreatePage from "./pages/CreatePage";

const App = () => {
    const bg = useColorModeValue('gray.100', 'gray.900');

    return (
        <Box minH="100vh" bg={bg}>
            <Navbar />
            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/create" element={<CreatePage />} />
            </Routes>
        </Box>
    );
};

export default App;
