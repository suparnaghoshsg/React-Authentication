import React, { useState } from 'react';
import Card from '../../../components/Card';
import {
  Center,
  Icon,
  VStack,
  Text,
  Button,
  Stack,
  FormControl,
  FormLabel,
  Input,
  FormErrorMessage,
  Container,
  useToast,
} from "@chakra-ui/react";
import { Formik, Form, Field } from "formik";
import { object, string } from "yup";
import { FaArrowLeftLong } from 'react-icons/fa6';
import { Link, useNavigate } from "react-router-dom";
import { useMutation } from 'react-query';
import { sendForgotMail } from '../../../api/query/userQuery';

const ForgotPassword = () => {
  const toast = useToast();
  const navigate = useNavigate();

  const forgotValidationSchema = object({
    email: string().email("Email is invalid").required("Email is required"),
  });

  const { mutate, isLoading } = useMutation({
    mutationKey: ["forgot-email"],
    mutationFn: sendForgotMail,
    onSuccess: (data, variables) => {
      console.log("Success:", data);
      // ✅ Navigate with the same email used in the mutation
      navigate(`/forgotsuccess/${variables.email}`);
    },
    onError: (error) => {
      toast({
        title: "Forgot Error",
        description: error.message,
        status: "error",
      });
    },
  });

  return (
    <Container>
      <Center minH="100vh">
        <Card>
          <Link to="/signin">
            <Icon as={FaArrowLeftLong} boxSize="6" />
          </Link>

          <Text mt="4" fontWeight="medium" textStyle="h1">
            Forgot Password
          </Text>
          <Text textStyle="p2" color="black.60" mt="4">
            Enter your email address below and we will send you a link to reset your password.
          </Text>

          <Formik
            initialValues={{ email: "" }}
            validationSchema={forgotValidationSchema}
            onSubmit={(values) => {
              mutate({ email: values.email });
            }}
          >
            {() => (
              <Form>
                <Stack mt="8" spacing="6">
                  <Field name="email">
                    {({ field, meta }) => (
                      <FormControl isInvalid={meta.touched && !!meta.error}>
                        <FormLabel htmlFor="email">Email</FormLabel>
                        <Input
                          {...field}
                          id="email"
                          type="email"
                          placeholder="Enter your email"
                        />
                        <FormErrorMessage>{meta.error}</FormErrorMessage>
                      </FormControl>
                    )}
                  </Field>
                  <Button w="full" type="submit" isLoading={isLoading}>
                    Reset Password
                  </Button>
                </Stack>
              </Form>
            )}
          </Formik>
        </Card>
      </Center>
    </Container>
  );
};

export default ForgotPassword;
