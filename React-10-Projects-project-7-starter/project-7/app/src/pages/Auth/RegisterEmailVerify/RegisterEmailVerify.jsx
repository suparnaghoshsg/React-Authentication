import React, { useEffect } from 'react';
import Card from '../../../components/Card';
import {
  Center,
  Icon,
  VStack,
  Text,
  Button,
  Container,
  useToast,
  Spinner,
} from "@chakra-ui/react";
import { MdEmail } from 'react-icons/md';
import { useParams } from 'react-router-dom';
import { useMutation } from 'react-query';
import { sendVerificationMail } from '../../../api/query/userQuery';

const RegisterEmailVerify = () => {
  const toast = useToast(); 
  const { email } = useParams();
  
  
  console.log(location);
  if (email === "") {
    return <Center h="100vh">Invalid Email</Center>;
  }

  const { mutate, isSuccess, isLoading } = useMutation({
    mutationKey: ["send-verification-mail"],
    mutationFn: sendVerificationMail,
    onSettled: (data) => {
      console.log(data);
    },
    onError: (error) => {
      toast({
        title: "Signup Error",
        description: error.message,
        status: "error",
      });
    },
    enabled: !!email,
  });

  useEffect(() => {
    mutate({ email });
  }, [email]);

  return (
    <Container>
      <Center minH="100vh">
          <Card
            p={{
              base: "4",
              md: "10",
            }}
            showCard={true}
          >
            <VStack spacing="6">
              <Icon as={MdEmail} boxSize="48px" color="p.purple" />
              <Text textStyle="h4" fontWeight="medium" color="p.black">
                Email Verification
              </Text>
              <Text textAlign="center" textStyle="p2" color="black.60">
                We have sent you an email verification to <strong>{email}</strong>. Please check your inbox.
              </Text>
              <Button w="full" variant="outline"
                onClick={() => {
                  mutate({ email });
                }}
                isLoading={isLoading}
              >
                Re-send Email
              </Button>
            </VStack>
          </Card>
        
      </Center>
    </Container>
  );
};

export default RegisterEmailVerify;
