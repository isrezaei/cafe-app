import React, { useState } from "react";
import {
  Center,
  Checkbox,
  Group,
  Icon,
  SimpleGrid,
  Stack,
  Text,
  VStack,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import * as GiIcons from "react-icons/gi";
import * as FaIcons from "react-icons/fa";
import * as MdIcons from "react-icons/md";
import { MdEditNote } from "react-icons/md";
import NeonBox from "@/components/ui/NeonBox";
import { TbEdit, TbFloatNone } from "react-icons/tb";
import store from "store2";
import { nanoid } from "nanoid";
import { find } from "lodash";
import { useParams } from "next/navigation";
import useFixedInformation from "@/components/Cafes/Slug/Store/zustand";
import { useShallow } from "zustand/react/shallow";
import useAxios from "@/hooks/useAxios";
import Link from "next/link";

const allIcons = { ...GiIcons, ...FaIcons, ...MdIcons };

const MotionSimpleGrid = motion(SimpleGrid);
const MotionVStack = motion(VStack);
const MotionGroup = motion(Group);
const MotionCenter = motion(Center);

const user_id = nanoid();

type props = {
  title: string;
  information: any;
  borderColor: string;
  color: string;
  value: string;
  isEditable: { [key: string]: boolean };
  handleEditability: Function;
};
const CafeInformationUi = ({
  title,
  information,
  borderColor,
  color,
  value,
  isEditable,
  handleEditability,
}: props) => {
  // const [isShaking, setIsShaking] = useState(false); // وضعیت لرزش
  //
  // console.log(information);

  const { slug } = useParams();

  const [updateProperty] = useFixedInformation(
    useShallow((state) => [state.updateProperty]),
  );

  const { httpOperation, isLoading } = useAxios();

  // انیمیشن چرخش مداوم
  const shakeVariants = {
    rotate: [0, -5, 5, -5, 5, 0], // چرخش به چپ و راست
    transition: {
      duration: 0.5, // مدت زمان هر چرخه
      ease: "linear", // نوع انیمیشن
      repeat: Infinity, // تکرار نامحدود
      repeatType: "loop", // نوع تکرار (دور زدن)
    },
  };

  const shakeOff = {
    rotate: 0, // چرخش به چپ و راست
    transition: {
      duration: 0, // مدت زمان هر چرخه
      ease: "linear", // نوع انیمیشن
      repeat: false, // تکرار نامحدود
      repeatType: "loop", // نوع تکرار (دور زدن)
    },
  };

  // برای هر آیتم
  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 25 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 180,
        damping: 16,
      },
    },
  };

  // Animation مخصوص VStack (متن)
  const textVariants = {
    hidden: { opacity: 0, scale: 0.8, x: -10 },
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 20,
        mass: 0.5,
        delay: 0.2,
      },
    },
  };

  const handleLocalData = async (enterned) => {
    updateProperty({
      propertyId: enterned.id,
      propertyKey: enterned.property,
      is_active: enterned?.is_active,
    });

    await httpOperation({
      url: "/update/cafes/property",
      method: "POST",
      body: {
        id: enterned?.id,
        cafe_id: enterned?.cafe_id,
        property: enterned.property,
        score: enterned?.is_active ? "increase" : "decrease",
      },
    });
  };

  return (
    <Stack justify="center" gapY={8}>
      {/* هدر */}
      <MotionGroup
        justify={"space-between"}
        color={color}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        style={{ gap: "0.5rem" }}
      >
        <Group>
          <MotionVStack
            border={"2px solid"}
            borderColor={borderColor}
            py={2}
            px={5}
            rounded={"full"}
            w={"8rem"}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={textVariants}
          >
            <Text fontSize={"xs"} as={"b"}>
              {title}
            </Text>
          </MotionVStack>
        </Group>

        <MotionCenter
          border={"2px solid"}
          bg={isEditable[value] ? color : "none"}
          borderColor={borderColor}
          boxSize={"2.5rem"}
          rounded={"full"}
          color={isEditable[value] ? "fg.inverted" : color}
          variants={itemVariants}
          onClick={() => handleEditability(value)} // فعال‌سازی انیمیشن لرزش
        >
          <Icon as={TbEdit} boxSize={5} />
        </MotionCenter>
      </MotionGroup>

      {/* SimpleGrid با کنترل دید */}
      <MotionSimpleGrid
        // key={isEditable} // اضافه کردن key برای رندر مجدد
        columns={4}
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: { staggerChildren: 0.12, delayChildren: 0.2 },
          },
        }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        gapX={2}
        gapY={5}
      >
        {information?.map((info, i) => {
          return (
            <MotionVStack
              key={i}
              animate={isEditable[value] ? shakeVariants : shakeOff}
              variants={itemVariants} // حالت اولیه برای سایر انیمیشن‌ها
              w="full"
              h="5rem"
              align="center"
              justify="center"
              gap={0.5}
              borderColor={borderColor}
            >
              <VStack
                w="full"
                h="full"
                rounded={"xl"}
                justify={"center"}
                bg={isEditable[value] ? `${color}/15` : "bg.subtle"}
                border={isEditable[value] ? "2px solid" : "none"}
                borderColor={borderColor}
                // opacity={info?.is_active ? 1 : 0.2}
                position={"relative"}
                transition={".3s"}
              >
                <MotionVStack
                  // key={isEditable} // اضافه کردن key برای رندر مجدد
                  variant={"solid"}
                  animate={{
                    opacity: isEditable[value] ? 1 : 0,
                    scale: isEditable[value] ? 1 : 0.5, // تغییر مقیاس هنگام خروج و ورود
                  }}
                  transition={{
                    opacity: { duration: 0.1 }, // مدت زمان تغییر opacity
                    scale: { duration: 0.1, ease: "easeIn" }, // مدت زمان تغییر مقیاس
                  }}
                  position={"absolute"}
                  top={"-1.5"}
                  left={"-1.5"}
                >
                  <Checkbox.Root
                    checked={info?.is_active}
                    size={"sm"}
                    colorPalette={color.split(".")[0]}
                    variant={"solid"}
                    onCheckedChange={(e) =>
                      handleLocalData({
                        id: info.id,
                        property: value,
                        cafe_id: info.cafe_id,
                        is_active: !!e.checked,
                      })
                    }
                  >
                    <Checkbox.HiddenInput />
                    <Checkbox.Control
                      bg={info?.is_active ? "auto" : "bg.subtle"}
                      rounded={"full"}
                    >
                      {"  "}
                    </Checkbox.Control>
                  </Checkbox.Root>
                </MotionVStack>

                <NeonBox color={"red"} enabled={info.is_active}>
                  <Icon
                    color={info?.is_active ? color : "fg.subtle/30"}
                    as={allIcons?.[info?.[value]?.icon] || TbFloatNone}
                    boxSize={6}
                  />
                </NeonBox>
              </VStack>
              <Text
                mt={1}
                textAlign={"center"}
                color={"fg/80"}
                fontSize={"2xs"}
              >
                {info?.[value]?.name}
              </Text>
            </MotionVStack>
          );
        })}
      </MotionSimpleGrid>
    </Stack>
  );
};

export default CafeInformationUi;
