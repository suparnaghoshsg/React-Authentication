import React from 'react';
import Card from '../../../components/Card';
import {
  Center,
  Icon,
  VStack,
  Text,
  Button,
  Box,
  Container,
} from "@chakra-ui/react";
import { BsPatchCheckFill } from 'react-icons/bs';
import { Link } from "react-router-dom";

const ResetPasswordSuccess = () => {
  return (
    <Container>
      <Center minH="100vh">
        <Card>
          <VStack spacing="6">
            <Icon as={BsPatchCheckFill} boxSize="48px" color="green" />
            <Text textStyle="h4" fontWeight="medium" color="p.black">
              Password Reset Done
          </Text>
          <Text textAlign="center" textStyle="p2" color="black.60">
            Your password has been successfully reset. You can now log in with your new password.
          </Text>
            <Box w="full">
                <Link to="/signin">
                <Button w="full">Go to Sign In</Button>
                </Link>
            </Box>
        </VStack>
      </Card>
    </Center>
        </Container>
  );
};

export default ResetPasswordSuccess;
