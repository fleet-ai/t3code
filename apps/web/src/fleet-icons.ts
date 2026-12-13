import {
  ArrowLeftIcon as DefaultArrowLeftIcon,
  ArrowRightIcon as DefaultArrowRightIcon,
  ChartNoAxesColumnIcon as DefaultChartNoAxesColumnIcon,
  SettingsIcon as DefaultSettingsIcon,
  ChevronDownIcon as DefaultChevronDownIcon,
  ChevronUpIcon as DefaultChevronUpIcon,
  XIcon as DefaultXIcon,
  type LucideIcon,
} from "lucide-react";

type ShellIcons = Partial<
  Record<
    | "ArrowLeftIcon"
    | "ArrowRightIcon"
    | "ChartNoAxesColumnIcon"
    | "SettingsIcon"
    | "ChevronDownIcon"
    | "ChevronUpIcon"
    | "XIcon",
    LucideIcon
  >
>;

// Licensed interface artwork can be supplied by a private build without vendoring it here.
const fleet = import.meta.glob<ShellIcons>("./fleet-icons.private.tsx", { eager: true })[
  "./fleet-icons.private.tsx"
];

export const ArrowLeftIcon = fleet?.ArrowLeftIcon ?? DefaultArrowLeftIcon;
export const ArrowRightIcon = fleet?.ArrowRightIcon ?? DefaultArrowRightIcon;
export const ChartNoAxesColumnIcon = fleet?.ChartNoAxesColumnIcon ?? DefaultChartNoAxesColumnIcon;
export const SettingsIcon = fleet?.SettingsIcon ?? DefaultSettingsIcon;
export const ChevronDownIcon = fleet?.ChevronDownIcon ?? DefaultChevronDownIcon;
export const ChevronUpIcon = fleet?.ChevronUpIcon ?? DefaultChevronUpIcon;
export const XIcon = fleet?.XIcon ?? DefaultXIcon;
