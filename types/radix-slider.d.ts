declare module "@radix-ui/react-slider" {
  import * as React from "react";
  export interface SliderRootProps extends React.ComponentPropsWithoutRef<"span"> {
    min?: number;
    max?: number;
    step?: number;
    value?: number[];
    defaultValue?: number[];
    disabled?: boolean;
    onValueChange?: (value: number[]) => void;
  }
  export const Root: React.FC<SliderRootProps>;
  export const Track: React.FC<React.ComponentPropsWithoutRef<"span">>;
  export const Range: React.FC<React.ComponentPropsWithoutRef<"span">>;
  export const Thumb: React.FC<React.ComponentPropsWithoutRef<"span">>;
}


