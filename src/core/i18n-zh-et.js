/* eslint-disable max-len */
// 永恒升级/时间膨胀（界面 keyed 文案）。key 与组件/数据里 t("key", "English") 对应。
// 术语：Eternity 永恒、Eternity Point 永恒点数、Time Theorem 时间定理、Time Dimension 时间维度、
//       Dilation 时间膨胀、Dilated Time 膨胀时间、Tachyon Particle 超光速粒子、Tachyon Galaxy 超光速星系。
export const zhEt = {
  // 共享单位：quantify() 用 "unit.<英文名>" 查表（此键无 et. 前缀，属于全局单位命名空间）
  "unit.Dilated Time": "膨胀时间",

  // ---------------------------------------------------------------- 永恒升级页：EP 倍率按钮
  "et.epMult.multiply": "将所有来源的永恒点数乘以 {0}",
  "et.epMult.currently": "当前：{0}",
  "et.epMult.cost": "费用：{0}",
  "et.epMult.buyMax": "最大化永恒点数倍率",
  "et.epMult.autobuy": "自动购买 EP 倍率",

  // ---------------------------------------------------------------- 永恒升级页：费用说明
  "et.costJumps": "{0} 倍率的费用在 {1}、{2} 和 {3} 永恒点数处跳涨。",
  "et.costSuperExponential": "费用在超过 {0} 永恒点数后会超指数级上涨。",

  // ---------------------------------------------------------------- 永恒升级按钮
  "et.upgrade.autoCost": "自动：{0} 永恒点数",

  // ---------------------------------------------------------------- 永恒升级数据（动态 getter）
  "et.upgrade.idMultEP": "无限维度倍率基于未花费的永恒点数（x+{0}）",
  "et.upgrade.idMultEternities": "无限维度倍率基于永恒次数（(x/{0})^log4({1}x)，在 {2} 次永恒时达到软上限）",

  // ---------------------------------------------------------------- 时间膨胀页：资源与星系
  "et.dilation.youHave": "你拥有",
  "et.dilation.tachyonParticles": "超光速粒子。",
  "et.dilation.dilatedTime": "膨胀时间。",
  "et.dilation.dtIncome": "{0}/秒",
  "et.dilation.next": "下一个",
  "et.dilation.tachyonGalaxy": "超光速星系",
  "et.dilation.tachyonGalaxyTotal": "个超光速星系",
  "et.dilation.at": "需要",
  "et.dilation.dtGalaxiesTotal": "膨胀时间，累计获得",
  "et.dilation.maxDT": "本现实内你达到的最大膨胀时间为",
  "et.dilation.period": "。",
  "et.dilation.baseGalaxies": "基础星系 {0} 个",
  "et.dilation.noDTGain": "无膨胀时间获取",
  "et.dilation.currentlyIncreasing": "当前正在增加",

  // ---------------------------------------------------------------- 时间膨胀按钮
  "et.dilation.disable": "停用时间膨胀。",
  "et.dilation.disablePermanent": "时间膨胀将永久持续。",
  "et.dilation.unlock": "购买时间膨胀研究以解锁。",
  "et.dilation.dilate": "使时间膨胀。",
  "et.dilation.requiresRemnants": "需要 {0} 份残余",
  "et.dilation.gain": "获得 {0}。",
  "et.dilation.reachEternity": "达到 {0} 并进行永恒，以获得超光速粒子。",
  "et.dilation.reachAntimatter": "达到 {0} 反物质以获得更多超光速粒子。",
  "et.dilation.auto": "自动：",

  // ---------------------------------------------------------------- 时间膨胀升级数据（动态 getter / 效果说明）
  "et.upgrade.dtGainMult": "{0} 膨胀时间获取",
  "et.upgrade.tachyonGainMult": "将获得的超光速粒子数量乘以 {0}",
  "et.upgrade.doubleGalaxies": "获得的超光速星系数量翻倍，最多为基础星系 {0} 个",
  "et.upgrade.tdMultReplicanti": "时间维度受复制器倍率 {0} 影响，在超过 {1} 后效果衰减",
  "et.upgrade.dilationPenalty": "降低时间膨胀惩罚（降低后为 {0}）",
  "et.upgrade.ttGeneratorEffect": "{0}/秒",
  "et.upgrade.galaxyThresholdEffect": "{0} ➜ 下一级：{1}",

  // ---------------------------------------------------------------- 永恒里程碑页
  "et.milestone.youHave": "你拥有 {0}。",
  "et.milestone.goal": "{0}：",
  "et.milestone.offlineNote": "离线生成里程碑仅在特定条件下生效，将鼠标悬停即可查看这些条件。",
  "et.milestone.lockedPelle": "（受佩勒升级锁定）",
  "et.milestone.inactive": "未激活",
  "et.milestone.currentEPPerMinute": "当前每分钟 {0} EP",
  "et.milestone.currentPerHour": "当前每小时 {0}",
  "et.milestone.autoEP.reward": "离线时，以你此前永恒中最佳每分钟永恒点数的 {0} 获得永恒点数（{1}）",
  "et.milestone.autoEP.disabled": "该里程碑会提供离线永恒点数生成，但离线进度当前已禁用",
  "et.milestone.autoEP.condition": "只要另外两个离线里程碑（{0} 或 {1}）均未激活，此效果就会保持激活",
  "et.milestone.autoEternities.reward": "离线时，以你最快{1}永恒速率的 {0} 获得永恒次数（{2}）",
  "et.milestone.autoEternities.disabled": "该里程碑会在离线时产生永恒次数，但离线进度当前已禁用",
  "et.milestone.autoEternities.realTime": "实时",
  "et.milestone.autoEternities.condition": "必须处于所有挑战与时间膨胀之外，且永恒自动购买器必须设置为「零永恒点数时永恒」。此里程碑的效果上限为 {0} 毫秒。",
  "et.milestone.autoInfinities.reward": "离线时，获得的无限次数等于你本永恒最佳每小时无限次数的 {0}（{1}）",
  "et.milestone.autoInfinities.disabled": "该里程碑会在离线时产生无限次数，但离线进度当前已禁用",
  "et.milestone.autoInfinities.condition": "必须处于普通/无限挑战之外，且不在永恒挑战 4 和 12 中；大坍缩自动购买器必须开启并设为时间模式且时间不超过 {0} 秒；永恒自动购买器必须关闭。",
};
