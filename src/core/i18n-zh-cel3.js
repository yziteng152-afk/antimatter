/* eslint-disable max-len */
// 佩勒（Pelle）天界页与相关数据展示文案。key 与组件里 t("key", "English") / 数据 getter 对应。
// 术语：Pelle 佩勒、Doomed Reality 毁灭现实、Remnant 残余、Reality Shard 现实碎片、
//       Rift 裂隙、Strike 打击、Galaxy Generator 星系生成器、Armageddon 末日。
// 带 {0}/{1} 的条目由调用处传参；纯数值、百分比与单位（如 "1.00e10 IP"）保持原样，不进词典。
export const zhCel3 = {
  // ---------------------------------------------------------------- 佩勒页：入口与解锁条件
  "cel3.tab.showEffects": "查看毁灭现实中的效果",
  "cel3.tab.doom": "毁灭",
  "cel3.tab.your": "你的",
  "cel3.tab.reality": "现实",
  "cel3.tab.unlockRequirement": "你必须拥有 {0} 行成就，且所有符文炼金资源均达到上限，才能解锁佩勒，反物质天界。",
  "cel3.tab.rowsCompleted": "已完成成就行数：{0} / {1}",
  "cel3.tab.resourcesCapped": "已封顶的炼金资源：{0} / {1}",

  // ---------------------------------------------------------------- 打击与裂隙面板
  "cel3.bar.title": "佩勒打击与裂隙",
  "cel3.bar.riftsHint": "点击裂隙的进度条即可激活裂隙。",
  "cel3.bar.riftLimit": "你同时最多只能激活两个裂隙。",
  "cel3.bar.drainHint": "激活后，裂隙每秒消耗另一种资源的 {0}。",
  "cel3.bar.passiveHint": "裂隙效果在未激活时也会生效，其强度取决于累计消耗的资源总量。",
  "cel3.bar.strikeWarning": "佩勒打击的惩罚是永久的，即使进行末日重置也依然生效！",

  // ---------------------------------------------------------------- 单个裂隙
  "cel3.rift.secondRiftRequirement": "第 2 个裂隙的复制器需求取决于你历史累计填充的总量，其中包含为填充此裂隙而消耗的部分。",
  "cel3.rift.drains": "消耗 {0} 进行填充。",
  "cel3.rift.currentAmount": "当前数量：{0}",
  "cel3.rift.totalFilled": "累计填充：{0}",

  // ---------------------------------------------------------------- 裂隙进度条
  "cel3.riftBar.filling": "填充中",
  "cel3.riftBar.idle": "未激活",

  // ---------------------------------------------------------------- 打击下拉框
  "cel3.strike.penalty": "惩罚：{0}",
  "cel3.strike.reward": "奖励：{0}",

  // ---------------------------------------------------------------- 佩勒升级按钮
  "cel3.upgrade.capped": "已封顶：",
  "cel3.upgrade.currently": "当前：",
  "cel3.upgrade.neverAffordable": "由于生成星系的上限，永远无法负担",

  // ---------------------------------------------------------------- 佩勒升级面板
  "cel3.upgrades.title": "佩勒升级",
  "cel3.upgrades.youHave": "你拥有",
  "cel3.upgrades.remnantsSuffix": "份残余。",
  "cel3.upgrades.shardsSuffix": "个现实碎片。",
  "cel3.upgrades.showingBought": "正在显示已购买的升级",
  "cel3.upgrades.boughtHidden": "已隐藏已购买的升级",
  "cel3.upgrades.none": "没有可显示的升级！",

  // ---------------------------------------------------------------- 星系生成器
  "cel3.gg.title": "星系生成器",
  "cel3.gg.totalPrefix": "你总共拥有",
  "cel3.gg.totalSuffix": "个星系。",
  "cel3.gg.sacrifice": "献祭你的{0}",
  "cel3.gg.sacrificing": "正在清除所有{0}……",
  "cel3.gg.generated": "已生成 {0} / {1} 个星系",
  "cel3.gg.sentenceLine": "{0}。",
  "cel3.gg.unlock": "解锁星系生成器",

  // ---------------------------------------------------------------- 残余获取因子
  "cel3.remnant.title": "残余获取因子",
  "cel3.remnant.bestAM": "最高 AM：{0}",
  "cel3.remnant.bestIP": "最高 IP：{0}",
  "cel3.remnant.bestEP": "最高 EP：{0}",
  "cel3.remnant.staticDivisor": "固定除数",
  "cel3.remnant.staticPower": "固定指数",
  "cel3.remnant.existing": "现有残余",
  "cel3.remnant.final": "最终数量",

  // ---------------------------------------------------------------- 末日按钮
  "cel3.armageddon.escape": "你无法逃离毁灭现实！",
  "cel3.armageddon.forPrefix": "末日可获得",
  "cel3.armageddon.remnantsSuffix": "份残余",
  "cel3.armageddon.shardsPrefix": "现实碎片",

  // ---------------------------------------------------------------- 通关后的新游戏界面
  "cel3.newgame.resetWarning": "重置整个游戏，但保留自动机脚本、研究预设、秘密主题、秘密成就、选项与同伴符文。",
  "cel3.newgame.viewCurrent": "你可以使用右上角的按钮查看游戏当前的状态。",
  "cel3.newgame.startOver": "重新开始？",
  "cel3.newgame.cosmeticReward": "通关游戏后，你还可以解锁一套自选的符文外观。重新到达现实后可以自由修改，它们纯属外观，不提供任何游戏加成。",
  "cel3.newgame.chooseCosmetic": "选择外观套装",
  "cel3.newgame.selectedSet": "已选套装：{0}",
  "cel3.newgame.allCosmetics": "你已解锁所有符文外观套装！",
  "cel3.newgame.speedrun": "你也可以导入「speedrun」以重新开始游戏，并获得额外的速通记录功能。",
  "cel3.newgame.noneSelected": "无（将随机选择）",

  // ---------------------------------------------------------------- 裂隙基础效果（数据 getter，动态数值走占位符）
  "cel3.riftEffect.ipGain": "IP 获取 {0}",
  "cel3.riftEffect.replicantiSpeed": "复制器速度 {0}",
  "cel3.riftEffect.timeDimensions": "时间维度 {0}",
  "cel3.riftEffect.epFormula": "EP 公式：log(x)/{0} ➜ log(x)/{1}",
  "cel3.riftEffect.allDimensions": "所有维度 {0}",
  "cel3.riftEffect.epGain": "EP 获取 {0}",
  "cel3.riftEffect.firstID": "第 1 无限维度 {0}",
  "cel3.riftEffect.maxRG": "最大复制器星系数量 +{0}",
  "cel3.riftEffect.dimBoostPower": "维度提升强度 {0}",
  "cel3.riftEffect.infinityDimensions": "无限维度 {0}",
  "cel3.riftEffect.ipConversion": "无限之力转化 {0}",

  // ---------------------------------------------------------------- 裂隙里程碑描述（数据 getter，动态数值走占位符）
  "cel3.riftMilestone.vacuumUncapReplicanti": "解除复制器上限，并使其解锁与升级费用除以 {0}",
  "cel3.riftMilestone.vacuumAlsoEP": "{0}也会影响 EP 获取",
  "cel3.riftMilestone.decayReplicantiGalaxies": "当复制器超过 {0} 时，所有星系的效率提高 {1}",
  "cel3.riftMilestone.chaosDecayMaxed": "{0}的效果始终最大化，且其里程碑始终激活",
  "cel3.riftMilestone.chaosEPPercent": "你每秒获得永恒时所得 EP 的 {0}",
  "cel3.riftMilestone.paradoxDTPToTP": "膨胀时间获取变为超光速粒子 {0}",

  // ---------------------------------------------------------------- 打击要求/惩罚/奖励（数据 getter，动态数值走占位符）
  "cel3.strikeRequirement.ecTT": "达到 {0} TT",
  "cel3.strikePenalty.adPow": "反物质维度的幂变为 {0}",
  "cel3.strikePenalty.idPow": "无限维度的幂变为 {0}",
  "cel3.strikePenalty.replicantiSlow": "复制器在超过 {0} 后减速得更加剧烈",
  "cel3.strikePenalty.ecVacuum": "在永恒挑战中，{0}的 IP 倍率强度只有 {1}，且上限为目标值的 {2}",
  "cel3.strikeReward.infinity": "解锁{0}，并获得永久的无限自动购买器",
  "cel3.strikeReward.unlock": "解锁{0}",
  "cel3.strikeReward.dilation": "在末日之后保留时间膨胀研究、提高残余获取，并解锁{0}",

  // ---------------------------------------------------------------- 佩勒状态提示与毁灭符文效果
  "cel3.pelle.doomUnequipFailed": "毁灭你的现实会卸下你的符文。由于物品栏空间不足，部分符文无法被卸下。",
  "cel3.pelle.doomNotEnoughSlots": "为了毁灭你的现实，你必须拥有足够的空余未保护符文槽位，以容纳额外 {0} 个符文。",
  "cel3.pelle.glyphInfinity": "无限点数获取 {0}（基于当前 IP）",
  "cel3.pelle.glyphTime": "永恒点数获取 {0}（基于当前 EP）",
  "cel3.pelle.glyphReplication": "复制速度 {0}（基于{1}）",
  "cel3.pelle.glyphDilation": "膨胀时间获取 {0}（基于超光速星系）",
  "cel3.pelle.glyphPower": "星系的效率提高 {0}",
  "cel3.pelle.glyphCompanion": "你的感觉改善了 {0}",
  "cel3.pelle.glyphNone": "未装备符文！",
  "cel3.pelle.glyphDoomed": "在毁灭状态下你无法装备此符文！",
};
