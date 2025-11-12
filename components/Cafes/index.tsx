"use client";

import React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Cafe, dbCafes } from "@/statics_db/dbLocations";
import { filter, find } from "lodash";
import {
  Badge,
  Box,
  Button,
  Center,
  Group,
  HStack,
  Icon,
  Stack,
  Text,
} from "@chakra-ui/react";
import { nanoid } from "nanoid";
import Image from "next/image";
import {
  BiHeartCircle,
  BiSolidCommentDots,
  BiSolidDoorOpen,
  BiSolidLike,
  BiSolidMap,
} from "react-icons/bi";
import Link from "next/link";

const Cafes = () => {
  const neighborhood = useSearchParams().get("neighborhoods");

  const cafes = filter(dbCafes, { neighborhoods: neighborhood });

  const router = useRouter();

  return (
    <Stack h={"full"} gapY={10} my={5}>
      <Button onClick={() => router.back()}>back</Button>

      {cafes?.map((cafe: Cafe) => {
        return (
          <Stack justify={"center"} key={nanoid()} h={"full"} w={"full"}>
            <>
              <HStack position={"relative"} key={cafe.id} w={"full"}>
                <Stack w={"full"} h={"full"} p={2} justify={"space-between"}>
                  <Stack>
                    <Text fontSize={"sm"}>{cafe?.name.fa}</Text>

                    {/*<Separator borderColor={"fg.subtle"} />*/}

                    <Group alignItems={"flex-start"}>
                      <Badge
                        size={"xs"}
                        gapX={1}
                        p={1}
                        variant={"solid"}
                        rounded={"sm"}
                        colorPalette={"pink"}
                      >
                        open now
                        <BiSolidDoorOpen />
                      </Badge>
                      <Badge
                        size={"xs"}
                        gapX={1}
                        p={1}
                        variant={"surface"}
                        rounded={"sm"}
                      >
                        near of you
                        <BiSolidMap />
                      </Badge>
                    </Group>
                  </Stack>

                  <HStack justify={"space-between"}>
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

                    <Link href={`/cafes/${cafe.id}`}>
                      <Button
                        onClick={() =>
                          window.location.assign(`/cafes/${cafe.id}`)
                        }
                        variant={"solid"}
                        fontSize={"2xs"}
                        size={"2xs"}
                      >
                        مشــاهده
                      </Button>
                    </Link>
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
                  <Center
                    top={1}
                    left={1}
                    position={"absolute"}
                    bg={"purple.fg"}
                    rounded={"lg"}
                    boxSize={26}
                  >
                    <Icon as={BiHeartCircle} size={"md"} />
                  </Center>
                </Stack>
              </HStack>
            </>

            <Box
              display={!cafe?.advertising ? "none" : "auto"}
              w={"full"}
              height={"auto"}
              p={1}
              minH={"8rem"}
              my={"3rem"}
              rounded={"lg"}
              border={"3px dotted"}
              borderColor={"border.inverted"}
            >
              <Box w={"full"} rounded={"sm"} bg={"bg.inverted"}>
                <Box
                  key={nanoid()}
                  id={cafe?.advertising}
                  fontSize={"xs"}
                  as={"b"}
                  w={"full"}
                ></Box>
              </Box>
            </Box>
          </Stack>
        );
      })}
    </Stack>
  );
};

export default Cafes;
