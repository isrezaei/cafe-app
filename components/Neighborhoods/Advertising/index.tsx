import React from "react";
import { HStack, Icon, Separator, Stack, Text } from "@chakra-ui/react";
import { GrAnnounce } from "react-icons/gr";
import { Locations } from "@/statics_db/dbLocations";
import YektanetAd from "@/components/YektanetAd";

const Advertising = ({ location }: { location: Locations }) => {
  return (
    <Stack bg={"yellow.focusRing"} h={"full"} p={3}>
      <HStack justify={"space-between"}>
        <Text fontSize={"lg"} color={"black"}>
          #تبلیغات
        </Text>

        <Icon color={"black"} as={GrAnnounce} size={"lg"} />
      </HStack>

      <Separator borderColor={"black.fg"} />

      <Stack>
        {/*<YektanetAd adId={location?.advertising} height={350} />*/}
        <div id={location?.advertising}></div>
      </Stack>
    </Stack>
  );
};

export default Advertising;
