"use client";

import React from "react";
import { Box, HStack, Separator, Stack } from "@chakra-ui/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Mousewheel } from "swiper/modules";
import { dbLocations } from "@/statics_db/dbLocations";
import Name from "@/components/Neighborhoods/Name";
import Information from "@/components/Neighborhoods/Information";
import Footer from "@/components/Neighborhoods/Footer";
import Advertising from "@/components/Neighborhoods/Advertising";
import Cafes from "@/components/Neighborhoods/Cafes";

const Neighborhoods = () => {
  return (
    <Box w={"full"} h={"full"}>
      <Swiper
        direction={"vertical"}
        slidesPerView={1}
        spaceBetween={30}
        mousewheel={true}
        pagination={{
          clickable: true,
        }}
        modules={[Mousewheel]}
        className="h-full"
      >
        <Stack h={"100vh"} gapY={"5"}>
          {dbLocations.map((location) => {
            return (
              <SwiperSlide className={"w-full h-full"} key={location.id}>
                <Stack
                  h={"full"}
                  justify={"center"}
                  key={location.id}
                  position="relative"
                >
                  <Stack
                    w="full"
                    justify={"center"}
                    p={3}
                    border={"1px solid"}
                    borderColor={
                      location?.isAd ? "yellow.fg" : "whiteAlpha.200"
                    }
                    rounded={"lg"}
                  >
                    <Box
                      w={"full"}
                      rounded={"md"}
                      overflow={"hidden"}
                      width={"full"}
                      height={550}
                      position={"relative"}
                      zIndex={1}
                    >
                      <Stack
                        zIndex={2}
                        position={"absolute"}
                        className={
                          "shadow-[inset_0px_-185px_80px_-40px_rgba(0,0,0,0.80)]"
                        }
                        h={"full"}
                        w="full"
                        justifyContent={"flex-end"}
                        p={4}
                        hidden={location.isAd}
                      >
                        <HStack justify={"space-between"}>
                          <Name location={location} />

                          <Information location={location} />
                        </HStack>

                        <Separator borderColor={"fg.muted"} />

                        <Footer location={location} />
                      </Stack>

                      <>
                        {location?.isAd ? (
                          <Advertising location={location} />
                        ) : (
                          <Cafes location={location} />
                        )}
                      </>
                    </Box>
                  </Stack>
                </Stack>
              </SwiperSlide>
            );
          })}
        </Stack>
      </Swiper>
    </Box>
  );
};

export default Neighborhoods;
