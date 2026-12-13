import {
  ArrowLeftIcon as DefaultArrowLeftIcon,
  ArrowRightIcon as DefaultArrowRightIcon,
  ChartNoAxesColumnIcon as DefaultChartNoAxesColumnIcon,
  SettingsIcon as DefaultSettingsIcon,
  ChevronDownIcon as DefaultChevronDownIcon,
  ChevronUpIcon as DefaultChevronUpIcon,
  XIcon as DefaultXIcon,
  CircleDotIcon as DefaultIssueNavigationIcon,
  PanelLeftCloseIcon as DefaultPanelLeftActiveIcon,
  PanelLeftIcon as DefaultPanelLeftIcon,
  PanelRightIcon as DefaultPanelRightIcon,
  PanelBottomIcon as DefaultPanelBottomIcon,
  SquareMenuIcon as DefaultThreadDetailsIcon,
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
    | "XIcon"
    | "PanelLeftIcon"
    | "PanelLeftActiveIcon"
    | "PanelRightIcon"
    | "PanelRightActiveIcon"
    | "PanelBottomIcon"
    | "PanelBottomActiveIcon"
    | "ThreadDetailsIcon"
    | "ThreadDetailsActiveIcon"
    | "PullRequestNavigationIcon"
    | "IssueNavigationIcon",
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
export const PanelLeftIcon = fleet?.PanelLeftIcon ?? DefaultPanelLeftIcon;
export const PanelLeftActiveIcon = fleet?.PanelLeftActiveIcon ?? DefaultPanelLeftActiveIcon;
export const PanelRightIcon = fleet?.PanelRightIcon ?? DefaultPanelRightIcon;
export const PanelRightActiveIcon = fleet?.PanelRightActiveIcon ?? DefaultPanelRightIcon;
export const PanelBottomIcon = fleet?.PanelBottomIcon ?? DefaultPanelBottomIcon;
export const PanelBottomActiveIcon = fleet?.PanelBottomActiveIcon ?? DefaultPanelBottomIcon;
export const ThreadDetailsIcon = fleet?.ThreadDetailsIcon ?? DefaultThreadDetailsIcon;
export const ThreadDetailsActiveIcon = fleet?.ThreadDetailsActiveIcon ?? DefaultThreadDetailsIcon;
export const PullRequestNavigationIcon = fleet?.PullRequestNavigationIcon;
export const IssueNavigationIcon = fleet?.IssueNavigationIcon ?? DefaultIssueNavigationIcon;
