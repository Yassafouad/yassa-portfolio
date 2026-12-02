/**
 * One icon family site-wide: Phosphor (SSR build, works in server components).
 * Every icon here is decorative — it always sits next to visible text — so it is
 * hidden from assistive tech. Icon-only controls must label the control itself.
 */
import type { ComponentProps } from "react";
import {
  AirplaneTiltIcon,
  ArrowSquareOutIcon,
  ArrowUpIcon,
  ArrowUpRightIcon,
  BriefcaseIcon,
  BrowserIcon,
  BuildingsIcon,
  CalendarBlankIcon,
  ChartBarIcon,
  CubeIcon,
  DesktopIcon,
  DeviceMobileIcon,
  DownloadSimpleIcon,
  EnvelopeSimpleIcon,
  GameControllerIcon,
  GithubLogoIcon,
  GlobeIcon,
  LightbulbIcon,
  LinkedinLogoIcon,
  MapPinIcon,
  RocketLaunchIcon,
  ShoppingCartSimpleIcon,
  StarIcon,
  StorefrontIcon,
  UsersIcon,
  WhatsappLogoIcon,
} from "@phosphor-icons/react/ssr";
import type { Platform } from "@/content/types";

const icons = {
  airplane: AirplaneTiltIcon,
  external: ArrowSquareOutIcon,
  "arrow-up": ArrowUpIcon,
  "arrow-up-right": ArrowUpRightIcon,
  calendar: CalendarBlankIcon,
  idea: LightbulbIcon,
  users: UsersIcon,
  briefcase: BriefcaseIcon,
  browser: BrowserIcon,
  star: StarIcon,
  buildings: BuildingsIcon,
  chart: ChartBarIcon,
  cube: CubeIcon,
  desktop: DesktopIcon,
  mobile: DeviceMobileIcon,
  download: DownloadSimpleIcon,
  email: EnvelopeSimpleIcon,
  game: GameControllerIcon,
  github: GithubLogoIcon,
  globe: GlobeIcon,
  linkedin: LinkedinLogoIcon,
  pin: MapPinIcon,
  rocket: RocketLaunchIcon,
  cart: ShoppingCartSimpleIcon,
  store: StorefrontIcon,
  whatsapp: WhatsappLogoIcon,
} as const;

export type IconName = keyof typeof icons;

type Props = Omit<ComponentProps<typeof GlobeIcon>, "ref"> & { name: IconName };

export function Icon({ name, size = 20, weight = "regular", ...rest }: Props) {
  const Component = icons[name];
  return <Component size={size} weight={weight} aria-hidden="true" focusable="false" {...rest} />;
}

export const platformIcon: Record<Platform, IconName> = {
  Web: "globe",
  Desktop: "desktop",
  Mobile: "mobile",
  "3D": "cube",
  Game: "game",
};
