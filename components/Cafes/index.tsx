"use client";

import React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Cafe } from "@/statics_db/dbLocations";
import {
  Badge,
  Box,
  Button,
  Group,
  HStack,
  Icon,
  IconButton,
  Separator,
  Stack,
  Text,
} from "@chakra-ui/react";
import { nanoid } from "nanoid";
import Image from "next/image";
import {
  BiSolidCommentDots,
  BiSolidDoorOpen,
  BiSolidLike,
  BiSolidMap,
} from "react-icons/bi";
import Link from "next/link";
import AdvertisingUi from "@/components/ui/advertising.ui";
import { BsArrowLeftShort } from "react-icons/bs";
import useSWR from "swr";
import useAxios from "@/hooks/useAxios";
import useHoursStatus from "@/hooks/useHoursStatus";
import Hours from "@/components/Cafes/Hours";

type Result = {
  message: string;
  result: Cafe[];
  statusCode: number;
};

const Cafes = () => {
  const neighborhood = useSearchParams().get("neighborhoods");

  // const cafes = filter(dbCafes, { neighborhoods: neighborhood });

  const router = useRouter();

  const { httpOperation, isLoading } = useAxios();

  const { data } = useSWR<Result>(
    "/get/cafes",
    (url) => httpOperation({ url, method: "GET" }),
    {
      refreshInterval: 0,
      revalidateOnFocus: false,
    },
  );

  return (
    <Stack h={"full"} gapY={10} my={5}>
      <HStack justify={"flex-end"}>
        <IconButton
          size={"xs"}
          variant={"surface"}
          onClick={() => router.back()}
        >
          <Icon as={BsArrowLeftShort} size={"md"} />
        </IconButton>
      </HStack>

      {data?.result?.map((cafe: Cafe) => {
        return (
          <Stack justify={"center"} key={nanoid()} h={"full"} w={"full"}>
            <>
              <HStack position={"relative"} key={cafe.id} w={"full"}>
                <Stack
                  w={"full"}
                  h={"full"}
                  p={2}
                  justify={"space-between"}
                  gapY={5}
                >
                  <Stack>
                    <Text as={"b"} fontSize={"md"}>
                      {cafe?.name.fa}
                    </Text>

                    <Hours dbHours={cafe?.hours} />
                  </Stack>

                  <Separator />

                  <HStack justify={"space-between"}>
                    <Link href={`/cafes/${cafe.id}`}>
                      <Button
                        onClick={() =>
                          window.location.assign(`/cafes/${cafe.id}`)
                        }
                        variant={"outline"}
                        size={"2xs"}
                        fontSize={"2xs"}
                      >
                        مشاهده
                      </Button>
                    </Link>

                    <Group>
                      <Group gapX={1}>
                        <Text fontSize={"xs"}>231</Text>
                        <Icon as={BiSolidLike} fontSize={"md"} />
                      </Group>

                      <Group gapX={1}>
                        <Text fontSize={"xs"}>15</Text>
                        <Icon as={BiSolidCommentDots} fontSize={"md"} />
                      </Group>
                    </Group>
                  </HStack>
                </Stack>

                <Stack position={"relative"}>
                  <Box
                    width={"120px"}
                    height={"120px"}
                    overflow={"hidden"}
                    position={"relative"}
                    rounded={"full"}
                  >
                    <Image
                      src={cafe.logo}
                      alt={cafe.name.en}
                      fill
                      objectFit={"cover"}
                    />
                  </Box>
                </Stack>
              </HStack>
            </>

            <AdvertisingUi
              isShow={!!cafe?.advertising}
              AdvertisingId={cafe?.advertising}
            />

            {/*<Box*/}
            {/*  display={!cafe?.advertising ? "none" : "auto"}*/}
            {/*  w={"full"}*/}
            {/*  height={"auto"}*/}
            {/*  p={1}*/}
            {/*  minH={"8rem"}*/}
            {/*  my={"3rem"}*/}
            {/*  rounded={"lg"}*/}
            {/*  border={"3px dotted"}*/}
            {/*  borderColor={"border.inverted"}*/}
            {/*>*/}
            {/*  <Box w={"full"} rounded={"sm"} bg={"bg.inverted"}>*/}
            {/*    <Box*/}
            {/*      key={nanoid()}*/}
            {/*      id={cafe?.advertising}*/}
            {/*      fontSize={"xs"}*/}
            {/*      as={"b"}*/}
            {/*      w={"full"}*/}
            {/*    ></Box>*/}
            {/*  </Box>*/}
            {/*</Box>*/}
          </Stack>
        );
      })}
    </Stack>
  );
};

export default Cafes;
