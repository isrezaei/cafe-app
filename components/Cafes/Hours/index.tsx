import React, { memo } from "react";
import { Badge, Icon } from "@chakra-ui/react";
import useHoursStatus from "@/hooks/useHoursStatus";

const Hours = memo(({ dbHours }) => {
  const { getStoreStatus } = useHoursStatus();

  const { code, color, icon, message } = getStoreStatus(dbHours);

  return (
    <div>
      <Badge
        size={"xs"}
        gapX={2}
        py={1}
        px={2}
        variant={"outline"}
        rounded={"lg"}
        colorPalette={color}
      >
        <Icon as={icon} boxSize={3} />
        {message}
      </Badge>
    </div>
  );
});

export default Hours;
