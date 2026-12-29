"use client";

import NumberFlow, {
  NumberFlowGroup,
  type Format,
} from "@number-flow/react";
import { NUMBER_FLOW_TIMING } from "@/lib/motion";

export { NumberFlowGroup };

interface RollingNumberProps {
  value: number;
  format?: Format;
  prefix?: string;
  suffix?: string;
  className?: string;
  locales?: string;
}

export function RollingNumber({
  value,
  format,
  prefix,
  suffix,
  className,
  locales = "en-US",
}: RollingNumberProps) {
  const safeValue = Number.isFinite(value) ? value : 0;

  return (
    <NumberFlow
      value={safeValue}
      locales={locales}
      format={format}
      prefix={prefix}
      suffix={suffix}
      className={className}
      respectMotionPreference
      willChange
      transformTiming={NUMBER_FLOW_TIMING.transformTiming}
      spinTiming={NUMBER_FLOW_TIMING.spinTiming}
      opacityTiming={NUMBER_FLOW_TIMING.opacityTiming}
    />
  );
}
