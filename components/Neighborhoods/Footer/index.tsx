import React from "react";
import { Avatar, AvatarGroup, Button, HStack } from "@chakra-ui/react";
import { dbCafes, Locations } from "@/statics_db/dbLocations";
import { nanoid } from "nanoid";
import { useRouter } from "next/navigation";

import { filter, find } from "lodash";
import Link from "next/link";

const Footer = ({ location }: { location: Locations }) => {
  const router = useRouter();

  return (
    <HStack my={2} justify={"space-between"} bottom={0}>
      <Link
        href={{
          pathname: "/cafes",
          query: {
            neighborhoods: location.neighborhoods?.en,
          },
        }}
      >
        <Button
          onClick={() =>
            window.location.assign(
              `/cafes?neighborhoods=${location.neighborhoods?.en}`,
            )
          }
          size={"2xs"}
        >
          مشاهده همه
        </Button>
      </Link>

      <AvatarGroup
        placeSelf={"self-start"}
        dir={"ltr"}
        gap="0"
        spaceX="-3"
        size="xs"
        hidden={location.isAd}
      >
        {filter(dbCafes, {
          neighborhoods: location?.neighborhoods?.en,
        }).map((store) => (
          <Avatar.Root key={nanoid()}>
            <Avatar.Fallback name="Uchiha Sasuke" />
            <Avatar.Image src={store.logo} />
          </Avatar.Root>
        ))}
        <Avatar.Root key={nanoid()}>
          <Avatar.Fallback>...</Avatar.Fallback>
        </Avatar.Root>
      </AvatarGroup>
    </HStack>
  );
};

export default Footer;
