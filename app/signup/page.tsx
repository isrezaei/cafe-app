"use client";

import React from "react";
import RegisterLoginForm from "@/components/Auth/RegisterLoginForm";
import { Stack } from "@chakra-ui/react";

const Page = () => {
  return (
    <Stack h={"100svh"} justify={"center"}>
      <RegisterLoginForm />
    </Stack>
  );
};

export default Page;
