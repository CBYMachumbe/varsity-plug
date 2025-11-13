const colors = [
  "#7C132E",
  "#DAA520",
  "#800080",
  "#006400",
  "#8B0000",
  "#00AEEF",
  "#654321",
  "#FF8C00",
  "#0047AB",
  "#3CB371",
  "#483D8B",
  "#800000",
  "#A50024",
  "#4B0082",
  "#F05E23",
  "#191970",
  "#008B8B",
  "#008080",
  "#228B22",
  "#663399",
]; // university hues

export const lightGradientSafeList = colors.map((clr) => `to-[${clr}]`);
export const darkGradientSafeList = colors.map((clr) => `dark:to-[${clr}]`);
export const avatarBorderSafeList = colors.map((clr) => `border-[${clr}]`);
