
import {
  LayoutDashboard,
  User,
  Users,
  Sprout,
  Brain,
  ShoppingCart,
  CloudSun,
  Video,
  MapPin,
  MessageCircle,
  Package,
  Heart,
} from "lucide-react";

export const farmerNavigation = [
  {
    label: "Dashboard",
    path: "dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Profile",
    path: "profile",
    icon: User,
    phase: 4,
  },
  {
    label: "Social Feed",
    path: "social-feed",
    icon: Users,
    phase: 7,
  },
  {
    label: "My Crops",
    path: "crops",
    icon: Sprout,
    phase: 5,
  },
  {
    label: "Smart Farming",
    path: "smart-farming",
    icon: Brain,
    phase: 10,
  },
  {
    label: "Markets",
    path: "markets",
    icon: ShoppingCart,
    phase: 6,
  },
  {
    label: "Weather",
    path: "weather",
    icon: CloudSun,
    phase: 8,
  },
  {
    label: "AI Video Creator",
    path: "ai-video",
    icon: Video,
    phase: 10,
  },
  {
    label: "Nearby Markets",
    path: "nearby-markets",
    icon: MapPin,
    phase: 8,
  },
  {
    label: "Messages",
    path: "messages",
    icon: MessageCircle,
    phase: 9,
  },
];

export const buyerNavigation = [
  {
    label: "Dashboard",
    path: "dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Profile",
    path: "profile",
    icon: User,
    phase: 4,
  },
  {
    label: "Social Feed",
    path: "social-feed",
    icon: Users,
    phase: 7,
  },
  {
    label: "Markets",
    path: "markets",
    icon: ShoppingCart,
    phase: 6,
  },
  {
    label: "My Orders",
    path: "orders",
    icon: Package,
    phase: 6,
  },
  {
    label: "Saved Products",
    path: "saved-products",
    icon: Heart,
    phase: 6,
  },
  {
    label: "Nearby Markets",
    path: "nearby-markets",
    icon: MapPin,
    phase: 8,
  },
  {
    label: "Messages",
    path: "messages",
    icon: MessageCircle,
    phase: 9,
  },
];

export function getNavigation(role) {
  if (role === "farmer") {
    return farmerNavigation;
  }

  if (role === "buyer") {
    return buyerNavigation;
  }

  return [];
}
