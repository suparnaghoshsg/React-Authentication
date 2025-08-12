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
import { Link, useParams } from "react-router-dom";

const ForgotPasswordSent = () => {
  const { email } = useParams(); 

  return (
    <Container>
      <Center minH="100vh">
        <Card>
          <VStack spacing="6">
            <Icon as={BsPatchCheckFill} boxSize="48px" color="green" />
            <Text textStyle="h4" fontWeight="medium" color="p.black">
              Successfully Sent
            </Text>
            <Text textAlign="center" textStyle="p2" color="black.60">
              We have sent instructions on how to reset your password to <strong>{email}</strong>. Please check your inbox.
            </Text>
          </VStack>
        </Card>
      </Center>
    </Container>
  );
};

export default ForgotPasswordSent;
