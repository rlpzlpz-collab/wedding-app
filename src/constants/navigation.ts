export const NAVIGATION_ANIMATIONS = {
  navigation: {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: 0.2 },
  },
  button: {
    hover: { scale: 1.05 },
    tap: { scale: 0.95 },
    transition: { duration: 0.3 },
  },
  background: {
    initial: { scale: 0, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    exit: { scale: 0, opacity: 0 },
    transition: { duration: 0.3, type: "spring" as const, stiffness: 300 },
  },
  icon: {
    active: {
      rotate: [0, -10, 10, -10, 0],
      scale: [1, 1.1, 1],
    },
    hover: { scale: 1.2, rotate: 5 },
    transition: { duration: 0.5 },
  },
  pulse: {
    animate: { scale: [1, 1.5, 1] },
    transition: { duration: 2, repeat: Infinity, ease: "easeInOut" as const },
  },
};

export const NAVIGATION_SECTIONS = [
  {
    id: "hero",
    labelKey: "navigation.home",
    icon: "🏠",
    gradient: "from-[#5E7A5F] via-[#5E7A5F] to-[#8FAB8C]",
  },
  {
    id: "couple",
    labelKey: "navigation.couple",
    icon: "💕",
    gradient: "from-[#5E7A5F] via-[#5E7A5F] to-[#8FAB8C]",
  },
  {
    id: "details",
    labelKey: "navigation.details",
    icon: "📅",
    gradient: "from-[#5E7A5F] via-[#5E7A5F] to-[#8FAB8C]",
  },
  {
    id: "venue",
    labelKey: "navigation.venue",
    icon: "📍",
    gradient: "from-[#5E7A5F] via-[#5E7A5F] to-[#8FAB8C]",
  },
  {
    id: "gallery",
    labelKey: "navigation.gallery",
    icon: "📸",
    gradient: "from-[#5E7A5F] via-[#5E7A5F] to-[#8FAB8C]",
  },
  {
    id: "rsvp",
    labelKey: "navigation.rsvp",
    icon: "✉️",
    gradient: "from-[#5E7A5F] via-[#5E7A5F] to-[#8FAB8C]",
  },
];
