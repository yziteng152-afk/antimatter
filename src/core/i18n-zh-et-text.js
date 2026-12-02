/* eslint-disable max-len */
// 永恒升级/时间膨胀（数据原文 tr 对照）。key 与数据文件里 tr("English") 的原文逐字一致。
//
// 静态描述在数据里包成 () => tr("...")，这样切换语言后会在下一次 UI update 时重新翻译；
// 带 format* 的动态 getter 不走这里，而是在数据文件里用 t("et.upgrade.xxx", "English {0}…", ...)。
export const zhEtText = {
  // ---------------------------------------------------------------- 永恒升级：静态描述
  // 这三条在 i18n-zh-upgrades.js 中已有相同译文，这里保留同值副本，便于本模块自包含。
  "Infinity Dimension multiplier based on sum of Infinity Challenge times":
    "无限维度倍率根据无限挑战用时总和提升",
  "Your Achievement bonus affects Time Dimensions": "你的成就加成会影响时间维度",
  "Time Dimensions are multiplied by your unspent Time Theorems": "时间维度会乘以你未花费的时间定理",
  "Time Dimensions are multiplied by days played in this Armageddon":
    "时间维度会乘以本次末日中游玩的天数",
  "Time Dimensions are multiplied by days played": "时间维度会乘以游玩天数",

  // ---------------------------------------------------------------- 时间膨胀升级：静态描述
  "Double Dilated Time gain": "膨胀时间获取翻倍",
  "Reset Tachyon Galaxies, but lower their threshold": "重置超光速星系，但降低其阈值",
  "Reset Dilated Time and Tachyon Galaxies, but lower their threshold":
    "重置膨胀时间与超光速星系，但降低其阈值",
  "Triple the amount of Tachyon Particles gained": "将获得的超光速粒子数量变为三倍",
  "Antimatter Dimension multiplier based on Dilated Time, unaffected by Time Dilation":
    "反物质维度倍率基于膨胀时间，不受时间膨胀影响",
  "Gain a multiplier to Infinity Points based on Dilated Time": "根据膨胀时间获得无限点数倍率",
  "You can buy all three Time Study paths from the Dimension Split":
    "你可以从维度分裂处购买全部三条时间研究路径",
  "Generate Time Theorems based on Tachyon Particles": "根据超光速粒子产生时间定理",
  "Multiply Tachyon Galaxies gained, applies after TG doubling upgrade":
    "乘以获得的超光速星系数量，在超光速星系翻倍升级之后生效",
  "Gain a power to Tickspeed": "使加速获得幂次效果",
  "Apply a cube root to the Tachyon Galaxy threshold": "对超光速星系阈值应用立方根",
  "Gain more Dilated Time based on current EP": "根据当前永恒点数获得更多膨胀时间",

  // ---------------------------------------------------------------- 永恒里程碑：静态奖励
  // 这些条目在 i18n-zh-upgrades.js 中已有相同译文，这里保留单行同值副本，供数据里的 () => tr(...) 使用。
  "Unlock the Infinity Point multiplier autobuyer": "解锁无限点数倍率自动购买器",
  "You start Eternity with all Normal Challenges complete, all normal autobuyers, and infinity broken":
    "永恒开始时，所有普通挑战均已完成，拥有全部普通自动购买器，且无限已突破",
  "Unlock the Replicanti Galaxy Autobuyer": "解锁复制器星系自动购买器",
  "You start Eternity with all Infinity Upgrades": "永恒开始时拥有全部无限升级",
  "Unlock more Big Crunch Autobuyer options": "解锁更多大坍缩自动购买器选项",
  "You complete Infinity Challenges as soon as you unlock them, and keep the Dimensional Sacrifice Autobuyer":
    "解锁无限挑战后立即完成，并保留维度献祭自动购买器",
  "You start Eternity with all Break Infinity Upgrades": "永恒开始时拥有全部突破无限升级",
  "Unlock the buy max Antimatter Galaxies Autobuyer mode": "解锁反物质星系“购买最大”自动购买器模式",
  "You start with Replicanti unlocked": "开始时已解锁复制器",
  "Unlock the 1st Infinity Dimension Autobuyer": "解锁第 1 无限维度自动购买器",
  "Unlock the 2nd Infinity Dimension Autobuyer": "解锁第 2 无限维度自动购买器",
  "Unlock the 3rd Infinity Dimension Autobuyer": "解锁第 3 无限维度自动购买器",
  "Unlock the 4th Infinity Dimension Autobuyer": "解锁第 4 无限维度自动购买器",
  "Unlock the 5th Infinity Dimension Autobuyer": "解锁第 5 无限维度自动购买器",
  "Unlock the 6th Infinity Dimension Autobuyer": "解锁第 6 无限维度自动购买器",
  "Unlock the 7th Infinity Dimension Autobuyer": "解锁第 7 无限维度自动购买器",
  "Unlock the 8th Infinity Dimension Autobuyer": "解锁第 8 无限维度自动购买器",
  "You automatically unlock Infinity Dimensions upon reaching them": "达到对应进度时自动解锁无限维度",
  "Start with all Antimatter Dimensions available for purchase": "开始时所有反物质维度均可购买",
  "Replicanti Galaxies no longer reset Antimatter, Antimatter Dimensions, Tickspeed, Dimensional Sacrifice, or Dimension Boosts":
    "复制器星系不再重置反物质、反物质维度、加速、维度献祭或维度提升",
  "Unlock the Replicanti Chance Upgrade Autobuyer": "解锁“复制器概率”升级自动购买器",
  "Unlock the Replicanti Interval Upgrade Autobuyer": "解锁“复制器间隔”升级自动购买器",
  "Unlock the Max Replicanti Galaxy Upgrade Autobuyer": "解锁“最大复制器星系”升级自动购买器",
  "Unlock autobuyer for Eternities": "解锁永恒自动购买器",

  // ---------------------------------------------------------------- 时间估计 tooltip
  "Never affordable due to Rift drain": "因裂隙汲取而永远无法负担",
};
