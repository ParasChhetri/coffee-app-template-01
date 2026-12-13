import { ColorPalette, GradientPallete } from "@/types/theme.types";

export const lightModeColors: ColorPalette = {
  primary: "hsla(23, 43%, 10%, 1)",
  onPrimary: "hsla(43, 30%, 95%, 1)",
  secondary: "hsla(36, 29%, 77%, 1)",
  onSecondary: "hsla(23, 43%, 10%, 1)",
  accent: "hsla(28, 38%, 47%, 1)",
  background: "hsla(43, 26%, 95%, 1)",
  surface: "hsla(45, 29%, 97%, 1)",
  surfaceMuted: "hsla(39, 25%, 89%, 1)",
  textPrimary: "hsla(23, 43%, 10%, 1)",
  textSecondary: "hsla(29, 12%, 39%, 1)",
  textOnDarkMuted: "hsla(30, 13%, 55%, 1)",
  border: "hsla(37, 25%, 86%, 1)",
};

export const darkModeColors: ColorPalette = {
  primary: "hsla(36, 32%, 88%, 1)",
  onPrimary: "hsla(24, 41%, 7%, 1)",
  secondary: "hsla(23, 26%, 16%, 1)",
  onSecondary: "hsla(36, 32%, 88%, 1)",
  accent: "hsla(28, 46%, 57%, 1)",
  background: "hsla(22, 29%, 5%, 1)",
  surface: "hsla(20, 26%, 9%, 1)",
  surfaceMuted: "hsla(22, 27%, 12%, 1)",
  textPrimary: "hsla(36, 33%, 94%, 1)",
  textSecondary: "hsla(30, 13%, 61%, 1)",
  textOnDarkMuted: "hsla(30, 11%, 49%, 1)",
  border: "hsla(23, 24%, 15%, 1)",
};

export const lightModeGradients : GradientPallete = {
  cream : [
    'hsla(36, 50%, 96%, 1)', // Top
  'hsla(35, 49%, 93%, 1)', // Middle
  'hsla(38, 40%, 88%, 1)', // Bottom
  ],
};

export const darkModeGradients : GradientPallete = {
  cream : [
    "hsla(22, 27%, 12%, 1)",
    "hsla(20, 26%, 9%, 1)",
    "hsla(22, 29%, 5%, 1)",
  ],
};
