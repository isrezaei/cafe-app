"use client";

import React from "react";
import {
  Avatar,
  Box,
  Button,
  Center,
  Collapsible,
  Flex,
  GridItem,
  Group,
  HStack,
  Icon,
  IconButton,
  SegmentGroup,
  Separator,
  SimpleGrid,
  Stack,
  StackSeparator,
  Tabs,
  Text,
  VStack,
} from "@chakra-ui/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCards, EffectCoverflow, Pagination } from "swiper/modules";
import "swiper/css/effect-cards";
import { motion } from "framer-motion";
// React Icons
import {
  PiBookmarkSimpleLight,
  PiClock,
  PiClockFill,
  PiHeart,
  PiMapPin,
  PiMoonStars,
  PiShareFatFill,
  PiSun,
} from "react-icons/pi";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { find } from "lodash";
import { Cafe, dbCafes } from "@/statics_db/dbLocations";
import Image from "next/image";
import {
  TbMapPin,
  TbNorthStar,
  TbSmartHome,
  TbTransform,
} from "react-icons/tb";
import { LuChevronDown, LuFolder, LuUser } from "react-icons/lu";
import { FaHandsHelping } from "@react-icons/all-files/fa/FaHandsHelping";
import CafeInformationUi from "@/components/ui/cafe-information.ui";
import { FaClock, FaHeart, FaRegClock } from "react-icons/fa";
import YektanetAd from "@/components/YektanetAd";

import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import { nanoid } from "nanoid";
import NeonBox from "@/components/ui/NeonBox";

const CafeSlug = () => {
  const { slug } = useParams();
  const dbCoffee: Cafe | undefined = find(dbCafes, { id: Number(slug) });

  const router = useRouter();

  const render = useSearchParams().get("render");

  return (
    <Stack my={5}>
      <Flex justify={"center"} w={"full"}>
        <SegmentGroup.Root size={"xs"}>
          <SegmentGroup.Indicator />
          <SegmentGroup.Items items={["کاربران", "تصاویر", "ویدیو"]} />
        </SegmentGroup.Root>
      </Flex>

      <Box w={"full"} h={430} p={5}>
        <Swiper
          effect="cards"
          grabCursor
          modules={[EffectCards]}
          className="mySwiper"
          style={{ width: "100%", height: "100%" }}
        >
          {dbCoffee?.media?.images.map((image) => (
            <SwiperSlide
              key={image?.id}
              className="w-full h-full relative rounded-xl  bg-yellow-300"
            >
              <Image alt={""} src={image?.url} fill objectFit={"cover"} />
            </SwiperSlide>
          ))}
        </Swiper>
      </Box>

      {/* Header */}

      <HStack w={"full"} justify={"space-between"}>
        <HStack flex={2} justify="flex-start" py={5}>
          <Avatar.Root size={"xl"}>
            {/*<Avatar.Fallback>{dbCoffee?.name?.fa}</Avatar.Fallback>*/}
            <Avatar.Image src={dbCoffee?.logo} />
          </Avatar.Root>
          <HStack>
            <Text fontSize="xl">{dbCoffee?.name?.fa}</Text>
          </HStack>
        </HStack>

        <Stack flex={1} align={"flex-end"}>
          <Group
            orientation={"vertical"}
            bg={"bg.muted"}
            color={"fg"}
            p={3}
            rounded={"full"}
          >
            <Icon as={PiHeart} size={"md"} />
            <Icon as={PiBookmarkSimpleLight} size={"md"} />
            <Icon as={PiShareFatFill} size={"md"} />
          </Group>
        </Stack>
      </HStack>

      <Stack gapY={8} mt={5}>
        <HStack w={"full"} justify={"center"}>
          <Tabs.Root
            defaultValue="information"
            size={"sm"}
            variant="outline"
            onValueChange={(e) =>
              router.push(`/cafes/${dbCoffee?.id}?render=${e.value}`, {
                scroll: false,
              })
            }
          >
            <Tabs.List dir={"rtl"}>
              <Tabs.Trigger value="information">
                <Text lineClamp={1} fontSize={"xs"}>
                  {dbCoffee?.name?.fa || ""}
                </Text>
                <LuFolder />
              </Tabs.Trigger>

              <Tabs.Trigger value="comments">
                <Text fontSize={"xs"}> نظرات </Text>
                {/*<LuUser />*/}
              </Tabs.Trigger>

              <Tabs.Trigger value="2">
                <Text fontSize={"xs"}>منو</Text>
                {/*<LuUser />*/}
              </Tabs.Trigger>

              <Tabs.Trigger value="3">
                <Text fontSize={"xs"}>ساعات </Text>
                {/*<LuUser />*/}
              </Tabs.Trigger>

              <Tabs.Trigger value="instagram">
                <Text fontSize={"xs"}> اینستاگرام</Text>
                {/*<LuFolder />*/}
              </Tabs.Trigger>
            </Tabs.List>
          </Tabs.Root>
        </HStack>

        {(render === "information" || !render) && (
          <>
            <CafeInformationUi
              column={2}
              borderColor={"orange.fg/30"}
              title={"وایـــب"}
              icon={TbSmartHome}
              information={dbCoffee?.vibes}
              color={"orange.fg"}
            />

            <Separator />

            {/* Features Section */}
            <CafeInformationUi
              column={4}
              borderColor={"pink.fg/30"}
              title={" ویــــژگی ها"}
              icon={TbNorthStar}
              information={dbCoffee?.features}
              color={"pink.fg"}
            />

            <Separator />

            {/* Best Time Section */}
            <CafeInformationUi
              column={4}
              borderColor={"purple.fg/30"}
              title={"مناسبــ برای"}
              icon={TbTransform}
              information={dbCoffee?.bestFor}
              color={"purple.fg"}
            />

            <Separator />
            <Stack
              minH={"8rem"}
              w={"full"}
              rounded={"lg"}
              border={"3px dotted"}
              borderColor={"fg/30"}
              p={1}
              my={8}
            >
              <Stack transform={"scale(.9)"} overflow={"hidden"}>
                <YektanetAd adId={"pos-article-text-111795"} />
              </Stack>
            </Stack>

            <Separator />

            <Stack
              gapY={5}
              borderRight={"1px solid"}
              borderColor={"red.emphasized"}
            >
              <Group color={"red.fg"} justify="center">
                <Center
                  border={"2px solid"}
                  borderColor={"red.emphasized"}
                  boxSize={"2.5rem"}
                  rounded={"full"}
                >
                  <Icon as={PiMapPin} boxSize={5} />
                </Center>

                <VStack
                  border={"2px solid"}
                  borderColor={"red.emphasized"}
                  py={2}
                  px={5}
                  rounded={"full"}
                  w={"8rem"}
                >
                  <Text fontSize={"xs"} as={"b"}>
                    مســیر یابی
                  </Text>
                </VStack>
              </Group>

              <Stack>
                <Group justify={"space-between"} p={3}>
                  <Button size={"2xs"}>مسیریابی با گوگل مپ</Button>
                  <Image alt={""} src={"/GMap.png"} width={40} height={40} />
                </Group>

                <Group justify={"space-between"} p={3}>
                  <Button size={"2xs"}>مسیریابی با نشــان</Button>
                  <Image
                    alt={""}
                    src={"/neshan.jpg"}
                    width={40}
                    height={40}
                    className={"rounded-lg"}
                  />
                </Group>

                <Group justify={"space-between"} p={3}>
                  <Button size={"2xs"}>مسیریابی با بلــد</Button>
                  <Image alt={""} src={"/balad.svg"} width={40} height={40} />
                </Group>
              </Stack>
            </Stack>

            <Separator />

            <Stack
              gapY={5}
              borderRight={"1px solid"}
              borderColor={"border.emphasized"}
            >
              <Group color={"fg/70"} justify="center">
                <Center
                  border={"2px solid"}
                  borderColor={"border.emphasized"}
                  boxSize={"2.5rem"}
                  rounded={"full"}
                >
                  <Icon as={PiClock} boxSize={5} />
                </Center>

                <VStack
                  border={"2px solid"}
                  borderColor={"border.emphasized"}
                  py={2}
                  px={5}
                  rounded={"full"}
                  w={"8rem"}
                >
                  <Text fontSize={"xs"} as={"b"}>
                    ســـاعات کاری
                  </Text>
                </VStack>
              </Group>

              <Collapsible.Root collapsedHeight="180px">
                <Collapsible.Content dir={"rtl"}>
                  <Stack>
                    <Stack gap={2} separator={<StackSeparator />}>
                      {dbCoffee?.hours?.map((hour) => (
                        <HStack color={"fg/70"} key={nanoid()} p={3}>
                          <Text
                            flex={1}
                            fontSize={"smaller"}
                            textAlign={"start"}
                          >
                            {hour.day}
                          </Text>

                          <Group flex={2} justify={"flex-end"} gapX={5}>
                            <Group>
                              <Text fontSize={"smaller"} textAlign={"center"}>
                                {hour.open}
                              </Text>
                              <NeonBox>
                                <Icon as={PiSun} color={"orange.fg"} />
                              </NeonBox>
                            </Group>

                            <Text>---</Text>

                            <Group>
                              <NeonBox>
                                <Icon as={PiMoonStars} color={"purple.fg"} />
                              </NeonBox>
                              <Text fontSize={"smaller"} textAlign={"center"}>
                                {hour.close}
                              </Text>
                            </Group>
                          </Group>
                        </HStack>
                      ))}
                    </Stack>
                  </Stack>
                </Collapsible.Content>
                <Collapsible.Trigger asChild mt="4">
                  <Button variant="outline" size="xs">
                    <Collapsible.Context>
                      {(api) => (api.open ? "بستن" : "مشاهده بیشتر")}
                    </Collapsible.Context>
                    <Collapsible.Indicator
                      transition="transform 0.2s"
                      _open={{ transform: "rotate(180deg)" }}
                    >
                      <LuChevronDown />
                    </Collapsible.Indicator>
                  </Button>
                </Collapsible.Trigger>
              </Collapsible.Root>
            </Stack>

            <Separator />

            <Stack
              gapY={5}
              p={4}
              rounded={"lg"}
              border={"3px dotted"}
              borderColor={"yellow.focusRing/50"}
            >
              <Box color={"yellow.fg"}>
                <Text as={"b"} fontSize={"small"}>
                  اطلاعات ما ممکنه دقیق نباشه؟
                </Text>
                <Text fontSize={"xs"}>
                  به ما کمک کن که اطلاعات
                  {"   "}
                  <b>" {dbCoffee?.name?.fa} "</b>
                  {"  "}
                  رو دقیق تر به بقیه نشون بدیم.
                </Text>
              </Box>

              <Button
                bg={"yellow.fg"}
                placeSelf={"self-end"}
                size={"xs"}
                rounded={"lg"}
              >
                <Icon as={FaHandsHelping} boxSize={5} />
                به کمکت نیاز داریم
              </Button>
            </Stack>

            <Separator />

            <Stack
              minH={"8rem"}
              w={"full"}
              rounded={"lg"}
              border={"3px dotted"}
              borderColor={"fg/30"}
              p={1}
            >
              <Stack transform={"scale(.9)"} overflow={"hidden"}>
                <YektanetAd adId={"pos-article-display-112303"} />
              </Stack>
            </Stack>
          </>
        )}

        {render === "comments" && (
          <>
            <Stack w={"full"} minH="sm" gap={4}>
              <VStack w={"full"} gap={4}>
                {comments.map((comment, index) => (
                  <Box
                    width={"full"}
                    key={comment.id}
                    p={4}
                    rounded="lg"
                    w={"full"}
                  >
                    <HStack align="start" gap={3}>
                      <Avatar.Root size="md">
                        <Avatar.Fallback />
                      </Avatar.Root>

                      <VStack align="start" gap={2}>
                        <HStack justify="space-between" w="full">
                          <Text fontSize={"small"}>{comment.name}</Text>
                          <Text fontSize="xs">{comment.date}</Text>
                        </HStack>

                        <Text fontSize="smaller">{comment.text}</Text>

                        <HStack pt={2} placeSelf={"self-end"}>
                          <Text fontSize="sm">{comment.likes}</Text>
                          <Icon as={FaHeart} boxSize={4} />
                        </HStack>
                      </VStack>
                    </HStack>

                    {index !== comments.length - 1 && <Separator mt={4} />}
                  </Box>
                ))}
              </VStack>

              <Button colorScheme="teal" alignSelf="center" mt={2}>
                افزودن نظر جدید
              </Button>
            </Stack>
          </>
        )}
      </Stack>
    </Stack>
  );
};

const comments = [
  {
    id: 1,
    name: "علی رضایی",
    avatar: "https://bit.ly/broken-link",
    date: "۱۴ آبان ۱۴۰۴",
    text: "طراحی سایت خیلی زیباست، تجربه کاربری عالی بود 👏",
    likes: 12,
  },
  {
    id: 2,
    name: "مریم شریفی",
    avatar: "https://bit.ly/kent-c-dodds",
    date: "۱۵ آبان ۱۴۰۴",
    text: "کاش بخش تیره (Dark Mode) هم اضافه کنید 🌙",
    likes: 8,
  },
  {
    id: 3,
    name: "احمد جلالی",
    avatar: "https://bit.ly/prosper-baba",
    date: "۱۶ آبان ۱۴۰۴",
    text: "خیلی خوب بود، لطفاً سرعت لود صفحه رو هم بهتر کنید ⚡",
    likes: 5,
  },
];

export default CafeSlug;
