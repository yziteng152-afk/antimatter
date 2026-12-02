/* eslint-disable max-len */
// 佩勒（Pelle）数据原文对照（tr 用）。来源：
//   src/core/secret-formula/celestials/{rifts,strikes}.js 与 src/core/celestials/pelle/rifts.js
// 收录规则：
//   - 只收录数据里的静态字符串，且必须与英文原文逐字符一致（含大小写与标点）。
//   - 动态模板字符串（含 ${...}）已改为数据 getter 里的 t() + 占位符，词条在 i18n-zh-cel3.js。
//   - 升级名称/描述与部分裂隙里程碑描述已由 src/core/i18n-zh-late.js 收录，此处不重复：
//     pelle-upgrades.js / galaxy-generator.js 的全部 description、9 条静态里程碑描述。
//   - "Vacuum"/"Hollow"/"Void" 与 src/core/i18n-zh-inf2-text.js 中的值相同（复制器页也要显示），
//     此处作为佩勒裂隙名称的完整集合一并收录。
//   - "Replicanti"/"Dilated Time" 等资源名已由 src/core/i18n-zh-late.js 收录，此处不重复。
export const zhCel3Text = {
  // ---------------------------------------------------------------- 裂隙名称（wordShift 轮换的三个变体）
  "Vacuum": "真空",
  "Hollow": "空洞",
  "Void": "虚空",
  "Decay": "衰变",
  "Collapse": "坍缩",
  "Disarray": "紊乱",
  "Chaos": "混沌",
  "Disorder": "失序",
  "Impurity": "杂质",
  "Recursion": "递归",
  "Dispersion": "离散",
  "Destruction": "毁灭",
  "Paradox": "悖论",
  "Contradiction": "矛盾",
  "Fallacy": "谬误",

  // ---------------------------------------------------------------- 打击要求与惩罚（静态部分）
  "Reach Infinity": "达到无限",
  "Power-up Galaxies": "强化星系",
  "Reach Eternity": "达到永恒",
  "Dilate Time": "膨胀时间",
  "Time Dilation is permanently active": "时间膨胀永久生效",

  // ---------------------------------------------------------------- 星系生成器达到上限时的说明（$value 由组件替换为裂隙名）
  "There is not enough space left for more, you must fill in the $value": "没有更多空间了，你必须填充$value",
  "There's not enough antimatter to form new Galaxies, you need to reverse the $value": "没有足够的反物质来形成新的星系，你需要逆转$value",
  "Your Galaxies are too fragmented, you must stabilize the $value": "你的星系过于破碎，你必须稳定$value",
  "Creating more Galaxies is unsustainable, you must focus the $value to allow more": "创造更多星系难以为继，你必须聚焦$value才能允许更多",
  "It should be possible to create more, but Pelle has restricted you. Disregard the $value": "本应可以创造更多，但佩勒限制了你。无视$value",
};
