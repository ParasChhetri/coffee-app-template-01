import { FontFamilyKey, FontSizeKey, LetterSpacingKey, LineHeightKey, } from "@/types/theme.types";

// font family names
export const FontFamily = {
  // Primary Premium (Sharp 72pt)
  "Fraunces-100": "Fraunces_72pt-Thin",
  "Fraunces-200": "Fraunces_72pt-ExtraLight",
  "Fraunces-300": "Fraunces_72pt-Light",
  "Fraunces-400": "Fraunces_72pt-Regular",
  "Fraunces-500": "Fraunces_72pt-Medium",
  "Fraunces-600": "Fraunces_72pt-SemiBold",
  "Fraunces-700": "Fraunces_72pt-Bold",
  "Fraunces-800": "Fraunces_72pt-ExtraBold",
  "Fraunces-900": "Fraunces_72pt-Black",

  // Primary Premium Italics (Sharp 72pt)
  "Fraunces-100-Italic": "Fraunces_72pt-ThinItalic",
  "Fraunces-200-Italic": "Fraunces_72pt-ExtraLightItalic",
  "Fraunces-300-Italic": "Fraunces_72pt-LightItalic",
  "Fraunces-400-Italic": "Fraunces_72pt-Italic",
  "Fraunces-500-Italic": "Fraunces_72pt-MediumItalic",
  "Fraunces-600-Italic": "Fraunces_72pt-SemiBoldItalic",
  "Fraunces-700-Italic": "Fraunces_72pt-BoldItalic",
  "Fraunces-800-Italic": "Fraunces_72pt-ExtraBoldItalic",
  "Fraunces-900-Italic": "Fraunces_72pt-BlackItalic",
} as const satisfies Record<FontFamilyKey, string>;

// font sizes
export const FontSize : Record<FontSizeKey, number> = {
  xs : 10,
  xm : 12,
  sm : 14,
  md : 15,
  lg : 18,
  xl : 24,
  xxl : 28,
  xxxl : 30,
} as const satisfies Record<FontSizeKey, number>;

// line height 
export const LineHeight : Record<LineHeightKey, number> = {
  none : 1,
  tight : 1.1,
  snug : 1.2,
  normal : 1.5,
  relaxed : 1.6,
  loose : 2,
} as const satisfies Record<LineHeightKey, number>;

// letter spacing
export const LetterSpacing : Record<LetterSpacingKey, number> = {
  tighter : -0.8,
  tight : -0.4,
  normal : 0,
  wide : 0.4,
  wider : 0.8,
  widest : 1.6,
} as const satisfies Record<LetterSpacingKey, number>;
