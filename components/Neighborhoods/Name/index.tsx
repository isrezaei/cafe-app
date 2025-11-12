import React from "react";
import { Stack, Text } from "@chakra-ui/react";
import { Locations } from "@/statics_db/dbLocations";

const Name = ({ location }: { location: Locations }) => {
  return (
    <Stack position={"relative"}>
      <Text position={"absolute"} top={"-3"} fontSize="xs" color="white">
        {location?.neighborhoods?.en}
      </Text>
      <Text fontSize="5xl" color="white">
        {location?.neighborhoods?.fa}
      </Text>
    </Stack>
  );
};

export default Name;
