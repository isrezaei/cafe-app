import React from "react";
import {
  Box,
  Center,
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
import NeonBox from "@/components/ui/NeonBox";

const allIcons = { ...GiIcons, ...FaIcons, ...MdIcons };

const MotionSimpleGrid = motion(SimpleGrid);
const MotionVStack = motion(VStack);
const MotionGroup = motion(Group);
const MotionCenter = motion(Center);

const CafeInformationUi = ({
  title,
  icon,
  information,
  column = 3,
  borderColor,
  color,
}) => {
  // container کنترل کننده کل stagger
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12, // دونه‌دونه ظاهر شدن آیتم‌ها
        delayChildren: 0.2,
      },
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
    hidden: { opacity: 0, scale: 0.8, x: -10 }, // کمی کوچک و از سمت چپ
    visible: {
      opacity: 1,
      scale: 1,
      x: 0,
      transition: {
        type: "spring",
        stiffness: 200,
        damping: 20,
        mass: 0.5, // سبکی و سرعت نرم‌تر
        delay: 0.2,
      },
    },
  };

  return (
    <Stack
      justify="center"
      borderRight={"1px solid"}
      borderColor={borderColor}
      gapY={8}
    >
      {/* هدر */}

      <MotionGroup
        justify="center"
        color={color}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        style={{ gap: "0.5rem" }}
      >
        <MotionCenter
          border={"2px solid"}
          borderColor={borderColor}
          boxSize={"2.5rem"}
          rounded={"full"}
          variants={itemVariants}
        >
          <Icon as={icon} boxSize={5} />
        </MotionCenter>

        {/* Text با Animation متفاوت */}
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
      </MotionGroup>

      {/* SimpleGrid با کنترل دید */}
      <MotionSimpleGrid
        columns={3}
        gap={0}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }} // فقط وقتی کل گرید تو دید بیاد
      >
        {information?.map((vibe, i) => {
          const row = Math.floor(i / 3);
          const col = i % column;

          return (
            <MotionVStack
              key={i}
              variants={itemVariants}
              w="full"
              h="4rem"
              align="center"
              justify="center"
              gap={1}
              borderTop={row === 0 ? "0" : "1px solid"}
              borderLeft={col === 0 ? "0" : "1px solid"}
              borderColor={borderColor}
            >
              <Box opacity={vibe?.isActive ? 1 : 0.2}>
                <NeonBox color={"red"} enabled={vibe.isActive}>
                  <Icon
                    color={vibe?.isActive ? color : "fg"}
                    as={allIcons[vibe.icon]}
                    boxSize={5}
                  />
                </NeonBox>
                <Text mt={1} textAlign={"center"} fontSize={"2xs"}>
                  {vibe.name}
                </Text>
              </Box>
            </MotionVStack>
          );
        })}
      </MotionSimpleGrid>
    </Stack>
  );
};

export default CafeInformationUi;
