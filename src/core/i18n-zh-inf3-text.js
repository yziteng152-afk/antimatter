/* eslint-disable max-len */
// 无限模块数据原文对照（tr 用）。目前只涉及无限挑战的 description / reward 原文。
//
// 数据来源：src/core/secret-formula/challenges/infinity-challenges.js（不改动数据文件）。
// 收录规则：
//   - 纯静态字符串若已由 src/core/i18n-zh-challenges.js 收录，此处不再重复。
//   - 含 ${...} 的模板字符串，只要插值内容是固定数字/倍率（formatInt(400)、formatX(0.25) 等），
//     就按运行时实际渲染结果收录，因此下面少数 key 保留了原文的换行（\n）与缩进。
//   - 真正随存档变化的文本不收录（见文件末尾说明），tr() 找不到时自动回退英文。
//   - 描述原文首字母多为小写，界面显示时由 DescriptionDisplay 自动大写，故 key 保持原样。
export const zhInf3Text = {
  // ---------------------------------------------------------------- 无限挑战：描述
  "Dimensional Sacrifice happens automatically every 400 milliseconds once you have\n      an 8th Antimatter Dimension.":
    "拥有第 8 反物质维度后，维度献祭每 400 毫秒自动发生一次。",
  "Tickspeed upgrades are always ×1. For every Tickspeed upgrade purchase, you instead get a static\n      multiplier on all Antimatter Dimensions which increases based on Antimatter Galaxies.":
    "加速升级始终为 ×1。你每购买一次加速升级，改为获得一个作用于所有反物质维度的固定倍率，该倍率随反物质星系数量提高。",
  "only the latest bought Antimatter Dimension's production is normal. All other Antimatter Dimensions\n      produce less (^0.25).":
    "只有最近购买的反物质维度产量正常，其余反物质维度的产量降低（^0.25）。",
  "exponentially rising matter divides the multiplier on all of your Antimatter Dimensions\n      once you have at least 1 2nd Antimatter Dimension.":
    "拥有至少 1 个第 2 反物质维度后，按指数上涨的物质会削减你所有反物质维度的倍率。",
  "AD production rapidly and continually drops over time. Purchasing Antimatter Dimension or Tickspeed\n        upgrades sets production back to 100% before it starts dropping again.":
    "反物质维度产量会随时间快速持续下降。购买反物质维度或加速升级会把产量重置回 100%，随后再次开始下降。",

  // ---------------------------------------------------------------- 无限挑战：奖励
  "×1.3 on all Infinity Dimensions for each Infinity Challenge completed":
    "每完成一个无限挑战，所有无限维度获得 ×1.3 倍率",
  "All Antimatter Dimension multipliers become multiplier^1.05":
    "所有反物质维度倍率提升为原来的 ^1.05 次方",
  "All Galaxies are 10% stronger and reduce the requirements for them\n        and Dimension Boosts by 1":
    "所有星系强度提高 10%，并使星系与维度提升的需求降低 1",
  "Dimension Boost multiplier is increased to a minimum of ×4":
    "维度提升倍率的最低值提高到 ×4",

  // ---------------------------------------------------------------- 未收录（运行时内容随存档变化，无法用精确匹配）
  // IC2 奖励：拼入 Sacrifice.getSacrificeDescription() 的指数，随成就/时间研究变化。
  // IC7 描述：拼入当前基础维度提升倍率 "(Current base multiplier: ...)"。
};
