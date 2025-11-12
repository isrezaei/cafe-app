import React from "react";
import { Group, Icon, Stack, Text } from "@chakra-ui/react";
import { LuCoffee } from "react-icons/lu";
import { Locations } from "@/statics_db/dbLocations";

const Information = ({ location }: { location: Locations }) => {
  return (
    <Stack>
      <Group gap={1}>
        <Text>{location.count}</Text>
        <Icon as={LuCoffee} size={"lg"} />
      </Group>
      <Text fontSize={"2xs"}># تهران مرکز</Text>
    </Stack>
  );
};

export default Information;
