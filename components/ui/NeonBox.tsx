import { VStack } from "@chakra-ui/react";
import { motion, useAnimation } from "framer-motion";
import { useEffect, useRef } from "react";

const MotionVStack = motion(VStack);

const NeonBox = ({
  children,
  color = "#a855f7",
  intensity = 1,
  minGlow = 10,
  maxGlow = 35,
  minOpacity = 0.4,
  maxOpacity = 1,
  minDelay = 400,
  maxDelay = 900,
  useTransition = false,
  transitionDuration = 0.2,
  transitionEase = "easeInOut",
  enabled = true,
  ...props
}) => {
  const controls = useAnimation();
  const mounted = useRef(false);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  useEffect(() => {
    if (!enabled) {
      controls.set({
        opacity: 1,
        textShadow: `0 0 ${minGlow * intensity}px ${color}ff, 0 0 ${
          minGlow * 2 * intensity
        }px ${color}cc`,
        filter: `drop-shadow(0 0 ${minGlow * intensity}px ${color}ff)`,
      });
      return;
    }

    const flickerLoop = async () => {
      while (enabled && mounted.current) {
        const glow = minGlow + Math.random() * (maxGlow - minGlow);
        const opacity = minOpacity + Math.random() * (maxOpacity - minOpacity);

        // ✅ فقط اگر mounted باشه، start کن
        if (mounted.current) {
          await controls.start({
            opacity,
            textShadow: `0 0 ${glow * intensity}px ${color}ff, 0 0 ${
              glow * 2 * intensity
            }px ${color}cc`,
            filter: `drop-shadow(0 0 ${glow * intensity}px ${color}ff)`,
            transition: useTransition
              ? { duration: transitionDuration, ease: transitionEase }
              : { duration: 0 },
          });
        }

        await new Promise((r) =>
          setTimeout(r, minDelay + Math.random() * (maxDelay - minDelay)),
        );
      }
    };

    flickerLoop();
  }, [
    controls,
    color,
    intensity,
    minGlow,
    maxGlow,
    minOpacity,
    maxOpacity,
    minDelay,
    maxDelay,
    useTransition,
    transitionDuration,
    transitionEase,
    enabled,
  ]);

  return (
    <MotionVStack align="center" justify="center" animate={controls} {...props}>
      {children}
    </MotionVStack>
  );
};

export default NeonBox;
