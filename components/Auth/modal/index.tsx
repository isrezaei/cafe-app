import React from "react";
import { Dialog, Portal, Stack } from "@chakra-ui/react";
import RegisterLoginForm from "@/components/Auth/RegisterLoginForm";
import { useRouter, useSearchParams } from "next/navigation";

const AuthModal = () => {
  const router = useRouter();

  const stage = useSearchParams().get("stage");

  const status = useSearchParams().get("status");

  const handleCloseModal = () => {
    router.back();
  };

  return (
    <div>
      <Stack h={"100svh"} justify={"center"}>
        <Dialog.Root
          size={"xs"}
          placement={"center"}
          onOpenChange={handleCloseModal}
          open={status === "open"}
        >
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
    </div>
  );
};

export default AuthModal;
