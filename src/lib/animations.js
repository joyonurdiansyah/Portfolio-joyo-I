import {
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";

export const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

export const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

export const staggerItem = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export const viewportOnce = { once: true, amount: 0.3 };
export const gridViewportOnce = {
  once: true,
  amount: 0.3,
  margin: "0px 0px -100px 0px",
};
export const galleryViewportOnce = {
  once: true,
  amount: 0.2,
  margin: "0px 0px -100px 0px",
};

const EASE = [0.16, 1, 0.3, 1];

export const useScrollVelocity = () => {
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  return useSpring(velocity, { damping: 50, stiffness: 400 });
};

export const useSkew = (input = [-2000, 2000], output = [-6, 6]) => {
  const smooth = useScrollVelocity();
  return useTransform(smooth, input, output, { clamp: true });
};

export const useMarqueeShift = (maxShift = 30) => {
  const smooth = useScrollVelocity();
  return useTransform(
    smooth,
    [-2500, 2500],
    [maxShift, -maxShift],
    { clamp: true }
  );
};

export const revealTransition = (delay = 0) => ({
  duration: 0.6,
  ease: EASE,
  delay,
});
