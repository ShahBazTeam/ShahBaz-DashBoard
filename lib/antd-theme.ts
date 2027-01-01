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
  borderRadiusSM: 8,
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
      colorPrimary: dark ? "#6b7fc4" : "#233a8c",
      colorLink: dark ? "#9eabdb" : "#233a8c",
      colorBgLayout: dark ? "#0e1630" : "#f2f4f7",
      colorBgContainer: dark ? "#141e3d" : "#ffffff",
      colorBgElevated: dark ? "#1b2750" : "#ffffff",
      colorBorder: dark ? "#2a3764" : "#dfe3ec",
      colorBorderSecondary: dark ? "#1f2b52" : "#eaedf3",
      colorText: dark ? "#e6e9f2" : "#18223f",
      colorTextSecondary: dark ? "#98a1bd" : "#5b6685",
      colorTextTertiary: dark ? "#6a7597" : "#6a7597",
      colorFillAlter: dark ? "#18234a" : "#f6f7fa",
      boxShadowSecondary: "0 18px 48px -16px rgba(14, 22, 48, 0.35)",
    },
    components: {
      Table: {
        headerBg: dark ? "#18234a" : "#f6f7fa",
        headerColor: dark ? "#98a1bd" : "#5b6685",
        headerSplitColor: "transparent",
        rowHoverBg: dark ? "#1b2750" : "#f2f4f7",
        rowSelectedBg: dark ? "#1f2b52" : "#eef1fa",
        rowSelectedHoverBg: dark ? "#24305c" : "#e4e8f6",
        cellPaddingBlock: 14,
        cellPaddingInline: 18,
        headerBorderRadius: 0,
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
      Pagination: { itemActiveBg: dark ? "#233a8c" : "#233a8c" },
      Input: { activeShadow: "0 0 0 3px rgba(35, 58, 140, 0.15)" },
      Select: { optionSelectedBg: dark ? "#24305c" : "#eef1fa" },
      Switch: { colorPrimary: "#139c8f", colorPrimaryHover: "#12877f" },
    },
  };
}
