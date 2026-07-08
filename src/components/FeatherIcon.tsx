import type { ReactNode } from "react";
import Svg, { Circle, Line, Path, Polygon, Polyline } from "react-native-svg";

import { colors } from "@/theme/colors";

export type FeatherIconName = "x" | "map" | "check-circle" | "map-pin";

type FeatherIconProps = {
  name: FeatherIconName;
  size?: number;
  color?: string;
  strokeWidth?: number;
};

const iconElements: Record<
  FeatherIconName,
  (color: string, strokeWidth: number) => ReactNode
> = {
  x: (color, strokeWidth) => (
    <>
      <Line
        x1="18"
        y1="6"
        x2="6"
        y2="18"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Line
        x1="6"
        y1="6"
        x2="18"
        y2="18"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  map: (color, strokeWidth) => (
    <>
      <Polygon
        points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <Line
        x1="8"
        y1="2"
        x2="8"
        y2="18"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <Line
        x1="16"
        y1="6"
        x2="16"
        y2="22"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
  "check-circle": (color, strokeWidth) => (
    <>
      <Path
        d="M22 11.08V12a10 10 0 1 1-5.93-9.14"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <Polyline
        points="22 4 12 14.01 9 11.01"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </>
  ),
  "map-pin": (color, strokeWidth) => (
    <>
      <Path
        d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <Circle
        cx="12"
        cy="10"
        r="3"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </>
  ),
};

export function FeatherIcon({
  name,
  size = 24,
  color = colors.textDark,
  strokeWidth = 2,
}: FeatherIconProps) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
      {iconElements[name](color, strokeWidth)}
    </Svg>
  );
}
