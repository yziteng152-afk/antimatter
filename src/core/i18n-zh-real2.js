/* eslint-disable max-len */
// 现实模块补充（想象升级 / 特权树）界面 keyed 文案。
// key 与组件里 t("real2.*", "English") 以及数据文件里 t() 调用一一对应；
// 英文 fallback 逐字保留英文原文。
export const zhReal2 = {
  // ---------------------------------------------------------------- 想象升级页：页头说明
  "real2.imaginary.capPrefix": "你的机器上限为",
  "real2.imaginary.capSuffix": "。",
  "real2.imaginary.limit": "你已触及现实的极限，最多只能持有 {0} 现实机器。",
  "real2.imaginary.excess": "超过 {0} 的机器获取量会提高你可拥有的幻想机器上限。",
  "real2.imaginary.passive": "幻想机器会随时间被动获得，直至上限；但越接近上限，获取速度就越呈指数级减慢。",
  "real2.imaginary.halving": "每 {0} 秒，你当前 iM 与上限之间的差值都会减半。",
  "real2.imaginary.rows": "前两排升级可以无限购买，其余升级则是有解锁条件的一次性升级。",
  "real2.imaginary.behavior": "这里的升级在玩法和视觉表现上与现实升级相同，但消耗的是幻想机器。",
  "real2.imaginary.lockTooltip": "要求锁定仅会阻止手动和自动操作。相关升级不会被禁用，仍可能使要求失败。",

  // ---------------------------------------------------------------- 想象升级按钮
  "real2.imaginary.requirementLabel": "需求：",
  "real2.imaginary.autoLabel": "自动：",
  "real2.imaginary.neverAffordable": "永远无法负担",

  // ---------------------------------------------------------------- 想象升级：动态描述
  "real2.imaginary.1.desc": "使时间放大器倍率提高 +{0}",
  "real2.imaginary.2.desc": "使复制放大器倍率提高 +{0}",
  "real2.imaginary.3.desc": "使永恒放大器倍率提高 +{0}",
  "real2.imaginary.4.desc": "使超光速放大器倍率提高 +{0}",
  "real2.imaginary.5.desc": "使无垠放大器倍率提高 +{0}",
  "real2.imaginary.6.desc": "使现实机器上限提高 {0}",
  "real2.imaginary.7.desc": "使符文失稳的起始等级延后 {0}",
  "real2.imaginary.7.effect": "+{0} 级",
  "real2.imaginary.8.desc": "使无限维度乘以 {0}",
  "real2.imaginary.14.desc": "将所有维度的单次购买倍率提升至 {0}",
  "real2.imaginary.15.desc": "将反物质维度转换为连续体并解锁莱特拉，维度天界",
  "real2.imaginary.15.descDoomed": "解锁莱特拉，维度天界",
  "real2.imaginary.20.desc": "解锁可重复购买的想象升级的自动购买器，并使幻想机器的产生速度提高至原来的 {0} 倍",
  "real2.imaginary.22.desc": "将所有符文献祭总量提高至 {0}",

  // ---------------------------------------------------------------- 想象升级：动态需求
  "real2.imaginary.11.req": "{0} 遗物碎片总量（你当前有 {1}）",
  "real2.imaginary.12.req": "制造一个等级为 {0} 的符文，且其某一符文等级因子权重达到 {1}",
  "real2.imaginary.13.req": "在无名者的现实中达到 {0} 预计现实机器",
  "real2.imaginary.14.req": "在永恒挑战 5 中使加速达到 {0}/秒",
  "real2.imaginary.15.req": "在从未拥有任何第 1 无限维度的情况下达到 {0} 反物质",
  "real2.imaginary.16.req": "在 {0} 秒内两次使莱特拉的现实失稳",
  "real2.imaginary.17.req": "一次自动凝结至少 {0} 个奇点",
  "real2.imaginary.18.req": "拥有总共 {0} 个星系",
  "real2.imaginary.19.req": "在本次现实中拥有的时间研究从未超过 {0} 个的情况下，达到 {1} 加速连续体",
  "real2.imaginary.20.req": "拥有至少 {0} 的连续体增幅",
  "real2.imaginary.21.req": "在整次现实中禁用连续体的情况下达到 {0} 反物质",
  "real2.imaginary.22.req": "在埃法里格的现实中，装备至少 {0} 个诅咒符文并达到 {1} 反物质",
  "real2.imaginary.23.req": "在拉的现实中，装备至多 {0} 个符文并达到符文等级 {1}",
  "real2.imaginary.24.req": "在拉的现实中，拥有 {0} 个反物质星系且黑洞完全反转",
  "real2.imaginary.25.req": "在莱特拉的现实中禁用所有维度，并拥有至少 {0} 个空符文槽位的情况下完成现实",

  // ---------------------------------------------------------------- 想象升级：锁定事件
  "real2.imaginary.19.lockEvent": "购买超过 {0} 个时间研究",

  // ---------------------------------------------------------------- 特权页：页头说明
  "real2.perk.havePrefix": "你有",
  "real2.perk.haveSuffix": "。",
  "real2.perk.respec": "特权选择是永久的，无法洗点。",
  "real2.perk.diamondAP": "菱形特权还会提供自动机点数。",
  "real2.perk.layout": "特权布局：{0}",
  "real2.perk.physics": "物理：{0}",
  "real2.perk.physicsEnabled": "已启用",
  "real2.perk.physicsDisabled": "已禁用",
  "real2.perk.physicsFixed": "（固定）",
  "real2.perk.centerTree": "以 START 为中心",
  "real2.perk.straightenEdges": "拉直连线",

  // ---------------------------------------------------------------- 特权：tooltip
  "real2.perk.apSuffix": "（+{0} AP）",

  // ---------------------------------------------------------------- 特权：动态描述
  "real2.perk.firstPerk.desc": "移除现实研究的成就要求，并允许你在现实时从 {0} 个不同符文中选择。",
  "real2.perk.startAM.desc": "每次重置开始时拥有 {0} 反物质。",
  "real2.perk.startIP1.desc": "每次永恒和现实开始时拥有 {0} 无限点数。",
  "real2.perk.startIP2.desc": "每次永恒和现实开始时拥有 {0} 无限点数。",
  "real2.perk.startEP1.desc": "每次现实开始时拥有 {0} 永恒点数。",
  "real2.perk.startEP2.desc": "每次现实开始时拥有 {0} 永恒点数。",
  "real2.perk.startEP3.desc": "每次现实开始时拥有 {0} 永恒点数。",
  "real2.perk.startTP.desc": "解锁时间膨胀后，获得 {0} 超光速粒子。",
  "real2.perk.studyPassive.desc": "将时间研究 122 的永恒点数提升至 {0}，将时间研究 142 的无限点数提升至 {1}。{2}",
  "real2.perk.studyPassive.extra": "此外，时间研究 132 还会使复制器速度变为 {0} 倍。",
  "real2.perk.autounlockEU2.desc": "第二排永恒升级会自动购买，费用为原价的 1/{1}。",
  "real2.perk.autounlockReality.desc": "在拥有 {0} 永恒点数并解锁第 8 时间维度后，自动解锁现实。",
  "real2.perk.autocompleteEC1.desc": "每 {0} 分钟（现实时间）自动完成一个永恒挑战。永恒挑战会按顺序完成，必须完整完成先前所有永恒挑战后才能推进到下一个。",
  "real2.perk.autocompleteEC2.desc": "每 {0} 分钟（现实时间）自动完成一个永恒挑战。（减少 {1} 分钟）",
  "real2.perk.autocompleteEC3.desc": "每 {0} 分钟（现实时间）自动完成一个永恒挑战。（减少 {1} 分钟）",
  "real2.perk.studyIdleEP.desc": "闲置路径倍率在开始时会视作你已在本次无限/永恒中度过 {0} 分钟。",
  "real2.perk.retroactiveTP1.desc": "购买第 3 个可重复购买的膨胀升级时，将你当前超光速粒子数量乘以 {0}。",
  "real2.perk.retroactiveTP2.desc": "购买第 3 个可重复购买的膨胀升级时，将你当前超光速粒子数量乘以 {0}。",
  "real2.perk.retroactiveTP3.desc": "购买第 3 个可重复购买的膨胀升级时，将你当前超光速粒子数量乘以 {0}。",
  "real2.perk.retroactiveTP4.desc": "购买第 3 个可重复购买的膨胀升级时，将你当前超光速粒子数量乘以 {0}。",
  "real2.perk.autobuyerFasterID.desc": "无限维度自动购买器的速度变为 {0} 倍。",
  "real2.perk.autobuyerFasterReplicanti.desc": "复制器自动购买器的速度变为 {0} 倍。",
  "real2.perk.autobuyerFasterDilation.desc": "膨胀升级自动购买器的速度变为 {0} 倍。",
  "real2.perk.achievementGroup1.desc": "将每个成就的计时器缩短至 {0} 分钟（减少 {1} 分钟）。",
  "real2.perk.achievementGroup2.desc": "将每个成就的计时器缩短至 {0} 分钟（减少 {1} 分钟）。",
  "real2.perk.achievementGroup3.desc": "将每个成就的计时器缩短至 {0} 分钟（减少 {1} 分钟）。",
  "real2.perk.achievementGroup4.desc": "将每个成就的计时器缩短至 {0} 分钟（减少 {1} 分钟）。",
  "real2.perk.achievementGroup5.desc": "立即解锁前 {0} 排成就，且现实不再重置它们。",

  // ---------------------------------------------------------------- 特权：自动机点数列表摘要
  "real2.perk.startEP1.short": "开始时拥有 {0} EP",
  "real2.perk.startEP3.short": "开始时拥有 {0} EP",
  "real2.perk.startTP.short": "开始时拥有 {0} TP",
  "real2.perk.autocompleteEC1.short": "每 {0} 分钟自动完成永恒挑战",
  "real2.perk.autocompleteEC3.short": "每 {0} 分钟自动完成永恒挑战",
  "real2.perk.retroactiveTP4.short": "{0} 超光速粒子升级可追溯生效",
  "real2.perk.achievementGroup1.short": "更快的成就：每 {0} 分钟",
};
