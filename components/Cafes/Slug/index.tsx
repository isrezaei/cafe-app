"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Avatar,
  Box,
  Button,
  Center,
  Collapsible,
  Flex,
  Group,
  HStack,
  Icon,
  SegmentGroup,
  Separator,
  Stack,
  StackSeparator,
  Tabs,
  Text,
  VStack,
} from "@chakra-ui/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCards } from "swiper/modules";
import "swiper/css/effect-cards";
// React Icons
import {
  PiBookmarkSimpleLight,
  PiClock,
  PiHeart,
  PiMoonStars,
  PiShareFatFill,
  PiSun,
} from "react-icons/pi";
import {
  useParams,
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";
import { Cafe } from "@/statics_db/dbLocations";
import Image from "next/image";
import { TbNorthStar, TbSmartHome, TbTransform } from "react-icons/tb";
import { LuChevronDown } from "react-icons/lu";
import { FaHandsHelping } from "@react-icons/all-files/fa/FaHandsHelping";
import CafeInformationUi from "@/components/ui/cafe-information.ui";
import { FaHeart } from "react-icons/fa";
import YektanetAd from "@/components/YektanetAd";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import { nanoid } from "nanoid";
import NeonBox from "@/components/ui/NeonBox";
import Videos from "@/components/Cafes/Slug/Videos";
import Navigation from "@/components/Cafes/Slug/Navigation";
import useSWR from "swr";
import useAxios from "@/hooks/useAxios";
import store from "store2";
import useFixedInformation from "@/components/Cafes/Slug/Store/zustand";
import { useShallow } from "zustand/react/shallow";
import AdvertisingUi from "@/components/ui/advertising.ui";
import AuthModal from "@/components/Auth/modal";

type Result = {
  message: string;
  result: Cafe;
  statusCode: number;
};

const CafeSlug = () => {
  const { slug } = useParams();
  // const dbCoffee: Cafe | undefined = find(dbCafes, { id: Number(slug) });
  //
  const { httpOperation } = useAxios();

  const [setDefaults, features, bestFor, vibes] = useFixedInformation(
    useShallow((state) => [
      state.setDefaults,
      state.features,
      state.bestFor,
      state.vibes,
    ]),
  );

  console.log({ features, bestFor, vibes });

  const { data: dbCoffee } = useSWR<Result>(
    `/get/cafes/${slug}`,
    (url: string) =>
      httpOperation({
        url,
        method: "GET",
      }),
    {
      refreshInterval: 0,
      revalidateOnFocus: false,
    },
  );

  const router = useRouter();

  const render = useSearchParams().get("render");

  const [media, setMedia] = useState<string | null>("تصاویر");

  const localDbData: Partial<Cafe> = store.get(`/cafe/${slug}`);

  const [isEditable, setEditable] = useState<{ [key: string]: boolean }>({
    vibes: false,
    features: false,
    bestFor: false,
  });

  const handleEditability = (value) => {
    setEditable((prevState) => ({
      ...prevState, // برای حفظ مقادیر قبلی
      [value]: !prevState[value], // تغییر وضعیت کلید داینامیک
    }));

    setDefaults({
      id: dbCoffee?.result?.id,
      features: dbCoffee?.result?.features,
      vibes: dbCoffee?.result?.vibes,
      bestFor: dbCoffee?.result?.bestFor,
    });

    // return router.push(`/cafes/${dbCoffee?.result?.id}?status=open`, {
    //   scroll: false,
    // });
  };

  return (
    <Stack my={5}>
      <Flex justify={"center"} w={"full"}>
        <SegmentGroup.Root
          size={"xs"}
          value={media}
          onValueChange={(e) => setMedia(e.value)}
        >
          <SegmentGroup.Indicator />
          <SegmentGroup.Items items={["تصاویر", "ویدیو"]} />
        </SegmentGroup.Root>
      </Flex>

      {media === "تصاویر" ? (
        <Box w={"full"} h={480} p={5}>
          <Swiper
            effect="cards"
            grabCursor
            modules={[EffectCards]}
            cardsEffect={{
              perSlideRotate: 3,
              perSlideOffset: 5,
            }}
            style={{ width: "100%", height: "100%" }}
          >
            {dbCoffee?.result?.mediaImages.map((image) => (
              <SwiperSlide
                key={image?.id}
                className="w-full h-full relative rounded-xl  bg-yellow-300"
              >
                <Image
                  alt={""}
                  src={image?.url || "/"}
                  fill
                  objectFit={"cover"}
                  sizes="(max-width: 100%) 100vw , (max-width: 100%) 100vw"
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </Box>
      ) : (
        <>
          <Videos videos={dbCoffee?.result?.mediaVideos} />
        </>
      )}

      {/* Header */}

      <HStack w={"full"} justify={"space-between"}>
        <HStack flex={2} justify="flex-start" py={5}>
          <Avatar.Root size={"2xl"}>
            <Avatar.Image src={dbCoffee?.result?.logo} />
          </Avatar.Root>
          <HStack>
            <Box>
              <Text fontSize="xl">{dbCoffee?.result?.name?.fa}</Text>
              <Text fontSize="2xs">#{dbCoffee?.result?.neighborhoods}</Text>
            </Box>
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
              // window.location.replace(
              //   `/cafes/${dbCoffee?.id}?render=${e.value}`,
              // )

              router.push(`/cafes/${dbCoffee?.result?.id}?render=${e.value}`, {
                scroll: false,
              })
            }
          >
            <Tabs.List dir={"rtl"}>
              <Tabs.Trigger value="information">
                <Text lineClamp={1} fontSize={"xs"}>
                  {dbCoffee?.result?.name?.fa || ""}
                </Text>
              </Tabs.Trigger>

              <Tabs.Trigger value="comments">
                <Text fontSize={"xs"}> نظرات </Text>
              </Tabs.Trigger>

              <Tabs.Trigger value="2">
                <Text fontSize={"xs"}>منو</Text>
              </Tabs.Trigger>

              <Tabs.Trigger value="hours">
                <Text fontSize={"xs"}>ساعات </Text>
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
              value={"vibes"}
              icon={TbSmartHome}
              information={isEditable.vibes ? vibes : dbCoffee?.result?.vibes}
              color={"orange.fg"}
              isEditable={isEditable}
              handleEditability={handleEditability}
            />

            <Separator />

            {/* Features Section */}
            <CafeInformationUi
              column={4}
              borderColor={"pink.fg/30"}
              title={" ویــــژگی ها"}
              value={"features"}
              icon={TbNorthStar}
              information={
                isEditable.features ? features : dbCoffee?.result?.features
              }
              color={"pink.fg"}
              isEditable={isEditable}
              handleEditability={handleEditability}
            />

            <Separator />

            {/* Best Time Section */}
            <CafeInformationUi
              column={4}
              borderColor={"purple.fg/30"}
              title={"مناسبــ برای"}
              value={"bestFor"}
              icon={TbTransform}
              information={
                isEditable.bestFor ? bestFor : dbCoffee?.result?.bestFor
              }
              color={"purple.fg"}
              isEditable={isEditable}
              handleEditability={handleEditability}
            />

            <Separator />

            <AdvertisingUi
              isShow
              AdvertisingId={"pos-article-display-112303"}
            />

            <Separator />

            <Navigation dbCoffee={dbCoffee} />

            {/*<Separator />*/}

            {/*<Stack*/}
            {/*  gapY={5}*/}
            {/*  p={4}*/}
            {/*  rounded={"lg"}*/}
            {/*  border={"3px dotted"}*/}
            {/*  borderColor={"yellow.focusRing/50"}*/}
            {/*>*/}
            {/*  <Box color={"yellow.fg"}>*/}
            {/*    <Text as={"b"} fontSize={"small"}>*/}
            {/*      اطلاعات ما ممکنه دقیق نباشه؟*/}
            {/*    </Text>*/}
            {/*    <Text fontSize={"xs"}>*/}
            {/*      به ما کمک کن که اطلاعات*/}
            {/*      {"   "}*/}
            {/*      <b>" {dbCoffee?.result?.name?.fa} "</b>*/}
            {/*      {"  "}*/}
            {/*      رو دقیق تر به بقیه نشون بدیم.*/}
            {/*    </Text>*/}
            {/*  </Box>*/}

            {/*  <Button*/}
            {/*    bg={"yellow.fg"}*/}
            {/*    placeSelf={"self-end"}*/}
            {/*    size={"xs"}*/}
            {/*    rounded={"lg"}*/}
            {/*    onClick={() => router.push("/help-us", { scroll: false })}*/}
            {/*  >*/}
            {/*    <Icon as={FaHandsHelping} boxSize={5} />*/}
            {/*    به کمکت نیاز داریم*/}
            {/*  </Button>*/}
            {/*</Stack>*/}

            <Separator />

            {/*<AdvertisingUi*/}
            {/*  isShow*/}
            {/*  AdvertisingId={"pos-article-display-112303"}*/}
            {/*/>*/}

            <AdvertisingUi
              isShow
              AdvertisingId={"pos-article-display-112303"}
            />
          </>
        )}

        {render === "hours" && (
          <>
            <Stack
              w={"full"}
              gapY={5}
              borderRight={"1px solid"}
              borderColor={"border.emphasized"}
            >
              <Group w={"full"} color={"fg/70"} justify="center">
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
                      {dbCoffee?.result?.hours?.map((hour) => (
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

      <AuthModal />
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
