// type

// spacing
export type SpacingKey = "xs" | "sm" | "md" | "lg" | "xl" | "xxl" | "xxxl";

// border radius 
export type BorderRadiusKey = "none" | "xs" | "sm" | "md" | "lg" | "xl" | "full";

// fontweight
type FontWeight = 100 | 200 | 300 | 400 | 500 | 600 | 700 | 800 | 900;

// font family
export type FontFamilyKey = `Fraunces-${FontWeight}` | `Fraunces-${FontWeight}-Italic`;

// font size
export type FontSizeKey = "xs" | "xm" | "sm" | "md" | "lg" | "xl" | "xxl" | "xxxl";

// line height 
export type LineHeightKey = "none" | "tight" | "snug" | "normal" | "relaxed" | "loose"; 

// letter spacing
export type LetterSpacingKey = "tighter" | "tight" | "normal" | "wide" | "wider" | "widest";

// color
export type ColorMode = "light" | "dark";

// color pallete
export interface ColorPalette {
    primary : string,
    onPrimary : string,
    secondary : string,
    onSecondary : string,
    accent : string,
    background : string,
    surface : string,
    surfaceMuted : string,
    textPrimary : string,
    textSecondary : string,
    textOnDarkMuted : string,
    border : string,
};

// for gradient colors 
export type GradientStops = readonly [string, string, ...string[]];

// gradient color pallete
export interface GradientPallete {
    cream : GradientStops;
};

// colors keys
export type ColorKey = keyof ColorPalette;

// gradient color keys
export type GradientKey = keyof GradientPallete;

export interface Theme {
    colorMode : ColorMode;
    colors : ColorPalette;
    gradients : GradientPallete;
    spacing : Record<SpacingKey, number>;
    borderRadius : Record<BorderRadiusKey, number>;
    fontFamily : Record<FontFamilyKey, string>;
    fontSize : Record<FontSizeKey, number>;
    lineHeight : Record<LineHeightKey, number>;
    letterSpacing : Record<LetterSpacingKey, number>;
}
