import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCreative } from "swiper/modules";
import { Avatar, HStack, Text } from "@chakra-ui/react";
import Image from "next/image";
import { Locations } from "@/statics_db/dbLocations";

const Cafes = ({ location }: { location: Locations }) => {
  return (
    <Swiper
      autoplay={{
        delay: 2500,
        disableOnInteraction: false,
      }}
      grabCursor={true}
      effect={"creative"}
      creativeEffect={{
        prev: {
          shadow: true,
          translate: [0, 0, -400],
        },
        next: {
          translate: ["100%", 0, 0],
        },
      }}
      modules={[Autoplay, EffectCreative]}
      className="w-full h-full  relative"
    >
      {location?.cafes?.map((store) => {
        return (
          <SwiperSlide className={"w-full h-full"} key={store?.id}>
            <HStack w={"full"} position={"absolute"} zIndex={1}>
              <HStack
                p={2}
                rounded={"full"}
                m={3}
                justify={"space-between"}
                w={"full"}
                bg={"blackAlpha.300"}
              >
                <Text as={"b"}>{store.name.fa}</Text>
                <Avatar.Root size={"xl"}>
                  <Avatar.Fallback name="Uchiha Sasuke" />
                  <Avatar.Image src={store.logo} />
                </Avatar.Root>
              </HStack>
            </HStack>

            <Image
              style={{
                boxShadow: "inset 0px 0px 181px -40px rgba(0, 0, 0, 1)", // سایه را به تصویر اعمال کنید
              }}
              alt={"/"}
              fill={true}
              objectFit="cover"
              sizes="(max-width: 100%) 100vw , (max-width: 100%) 100vw"
              src={store.images}
            />
          </SwiperSlide>
        );
      })}
    </Swiper>
  );
};

export default Cafes;
