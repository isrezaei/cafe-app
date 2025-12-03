"use client";

import React, { useEffect } from "react";
import { Button, CloseButton, Dialog, Portal, Stack } from "@chakra-ui/react";
import HelpUs from "@/components/HelpUs";
import RegisterLoginForm from "@/components/Auth/RegisterLoginForm";

const Page = () => {
  return (
    <Stack h={"100svh"} justify={"center"}>
      <Dialog.Root size={"xs"} placement={"center"} open={true}>
        <Portal>
          <Dialog.Backdrop />
          <Dialog.Positioner>
            <Dialog.Content>
              <RegisterLoginForm />
            </Dialog.Content>
          </Dialog.Positioner>
        </Portal>
      </Dialog.Root>
    </Stack>
  );
};

export default Page;
