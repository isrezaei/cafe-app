"use client";
import React, { ReactNode } from "react";
import { UiProvider } from "@/components/ui/uiProvider";
import { Container } from "@chakra-ui/react";
import { usePathname } from "next/navigation";

const Provider = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();

  return (
    <UiProvider>
      <Container
        key={pathname}
        overflowY={"auto"}
        overflowX={"hidden"}
        maxW={"sm"}
        h={"100svh"}
        bg={"bg.subtle"}
      >
        {children}
      </Container>
    </UiProvider>
  );
};

export default Provider;
