import { theme, type ThemeConfig } from "antd";

/**
 * Ant Design theme built from the DESIGN.md tokens so antd widgets read as part
 * of this product rather than the stock blue antd look.
 */
const shared: ThemeConfig["token"] = {
  colorPrimary: "#233a8c", // لاجورد
  colorInfo: "#233a8c",
  colorSuccess: "#139c8f", // فیروزه
  colorWarning: "#e9a23b", // زعفران
  colorError: "#b4233c", // انار
  colorLink: "#233a8c",
  fontFamily: 'Vazirmatn, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Tahoma, sans-serif',
  fontSize: 14,
  borderRadius: 12,
  borderRadiusLG: 20,
  borderRadiusSM: 10,
  controlHeight: 40,
  controlHeightLG: 44,
  wireframe: false,
  motionDurationMid: "0.18s",
};

export function getAntdTheme(mode: "light" | "dark"): ThemeConfig {
  const dark = mode === "dark";
  return {
    algorithm: dark ? theme.darkAlgorithm : theme.defaultAlgorithm,
    token: {
      ...shared,
      // Dark: a lighter lapis that reads on night surfaces (5.2:1) and carries night-ink text on solid fills (5.7:1).
      colorPrimary: dark ? "#7d8fd0" : "#233a8c",
      colorTextLightSolid: dark ? "#0e1630" : "#ffffff",
      colorError: dark ? "#e07a8b" : "#b4233c",
      colorSuccess: dark ? "#4cb4aa" : "#139c8f",
      colorLink: dark ? "#9eabdb" : "#233a8c",
      colorBgLayout: dark ? "#0e1630" : "#f2f4f7",
      colorBgContainer: dark ? "#141e3d" : "#ffffff",
      colorBgElevated: dark ? "#1b2750" : "#ffffff",
      colorBorder: dark ? "#2a3764" : "#dfe3ec",
      colorBorderSecondary: dark ? "#1f2b52" : "#eaedf3",
      colorText: dark ? "#e6e9f2" : "#18223f",
      colorTextSecondary: dark ? "#a9b1ca" : "#5a6587",
      colorTextTertiary: dark ? "#8891b0" : "#5a6587",
      colorFillAlter: dark ? "#18234a" : "#f6f7fa",
      boxShadowSecondary: "0 18px 48px -16px rgba(14, 22, 48, 0.32), 0 2px 6px -2px rgba(14, 22, 48, 0.12)",
      colorTextPlaceholder: dark ? "#7f88a8" : "#737e9e",
      lineWidthFocus: 2,
    },
    components: {
      Table: {
        headerBg: dark ? "#18234a" : "#f6f7fa",
        headerColor: dark ? "#a9b1ca" : "#4a5780",
        headerSplitColor: "transparent",
        rowHoverBg: dark ? "#1b2750" : "#f2f4f7",
        rowSelectedBg: dark ? "#1f2b52" : "#eef1fa",
        rowSelectedHoverBg: dark ? "#24305c" : "#e4e8f6",
        cellPaddingBlock: 14,
        cellPaddingInline: 18,
        headerBorderRadius: 0,
        // Sorted column: a whisper of tint, not a stripe
        bodySortBg: dark ? "#16214a" : "#f8f9fc",
        headerSortActiveBg: dark ? "#1b2750" : "#eef1f7",
        headerSortHoverBg: dark ? "#1b2750" : "#eef1f7",
        fontWeightStrong: 600,
      },
      Tag: { borderRadiusSM: 999, defaultBg: dark ? "#1f2b52" : "#eaedf3" },
      Segmented: {
        itemSelectedBg: dark ? "#24305c" : "#ffffff",
        trackBg: dark ? "#0e1630" : "#eaedf3",
        borderRadius: 12,
        borderRadiusSM: 9,
      },
      Button: { fontWeight: 600, primaryShadow: "none", defaultShadow: "none", dangerShadow: "none" },
      Modal: { borderRadiusLG: 20, titleFontSize: 18 },
      Drawer: { footerPaddingBlock: 14 },
      Card: { borderRadiusLG: 20 },
      Pagination: { itemActiveBg: dark ? "#7d8fd0" : "#233a8c", itemActiveColor: dark ? "#0e1630" : "#ffffff", itemActiveColorHover: dark ? "#0e1630" : "#ffffff" },
      Input: { activeShadow: "0 0 0 3px rgba(35, 58, 140, 0.15)" },
      Select: { optionSelectedBg: dark ? "#24305c" : "#eef1fa" },
      Switch: { colorPrimary: "#139c8f", colorPrimaryHover: "#12877f" },
    },
  };
}
