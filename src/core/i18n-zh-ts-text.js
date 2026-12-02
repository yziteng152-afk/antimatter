/* eslint-disable max-len */
// 时间研究 / 永恒挑战数据原文对照（tr 用）。key 必须与英文原文逐字符一致。
//
// 数据来源：src/core/secret-formula/eternity/time-studies/ 与
//           src/core/secret-formula/challenges/eternity-challenges.js。
// 说明：
//   - 纯静态 description/reward 已由 DescriptionDisplay / 挑战弹窗里的 tr() 处理，
//     其中大部分条目已收录在 src/core/i18n-zh-upgrades.js 与 src/core/i18n-zh-challenges.js，
//     此处只补充本模块独占的路线名与永恒挑战次要需求资源名。
//   - 含插值的动态描述已在数据文件里改为 t("ts.*", "English fallback", ...)，
//     因此不进入本表。
export const zhTsText = {
  // ---------------------------------------------------------------- 时间研究路线名（NormalTimeStudy 提示文本）
  "Antimatter Dims": "反物质维度",
  "Infinity Dims": "无限维度",
  "Time Dims": "时间维度",
  "Active": "主动",
  "Passive": "被动",
  "Idle": "挂机",
  "Light": "光明",
  "Dark": "黑暗",

  // ---------------------------------------------------------------- 永恒挑战次要需求：路径 / 资源名
  "Antimatter Dimension": "反物质维度",
  "Time Dimension": "时间维度",
  "Tickspeed upgrades from Time Dimensions": "来自时间维度的加速升级",
  "8th Antimatter Dimensions": "第 8 反物质维度",
  "Replicanti Galaxies": "复制器星系",
  "antimatter": "反物质",
  "Infinity Power": "无限之力",
};
