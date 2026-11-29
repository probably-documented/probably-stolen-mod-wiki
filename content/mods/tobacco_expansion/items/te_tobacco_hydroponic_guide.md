---
item_id: 'te_tobacco_hydroponic_guide'
mod: 'tobacco_expansion'
usage:
  - type: 'use'
    text: '双击翻阅, 共 4 页: 开始水培、烟叶收成、返种与基因、多年生委托；用页底箭头翻页, 右上角按钮关闭, 翻阅前角色要能阅读。'
    source: '据 TobaccoHydroponicGuide.cs:22、56-96、110-172'
  - type: 'learn'
    text: '第 1 页写水培条件: 烟草种子、有电的电池、装水的容器放进原版水培机的对应槽位, 过夜推进生长；生长进度 16, 每次结算用水 120 mL, 适宜矿物质浓度 0.75–2.25%。'
    source: '据 Localization/zh.csv:442、455-457;TobaccoHydroponics.cs:34'
  - type: 'learn'
    text: '第 2 页是收成分档: 健康 ≤15% 时收成全为迷你烟叶, 16–30% 有七成、31–50% 有三成, ≥51% 不出迷你；健康 96–99% 有 20%、100% 有 40% 额外出一片大烟叶。'
    source: '据 TobaccoHydroponics.cs:134-142;Localization/zh.csv:460-462'
  - type: 'learn'
    text: '第 4 页写多年生委托: 四个公司印章收齐后委托机才开放不限时的烟草多年生试验, 交齐基础烟与 16 种风味烟各一包（真品、烟况完好、盖 xuxu 外环公司永久印章）即解锁多年生基因。'
    source: '据 Localization/zh.csv:449-452、469'
sources:
  - source: '每日补发'
    detail: '醒来或开店时, 身上与所选背包里都没有这本手册, 就免费补一份到前柜台, 价格 0；三本手册（香烟手册、水培手册、鉴定手册）各查各的。(据 TobaccoManualDelivery.cs:105-174;TobaccoMod.cs:136-137)'
related:
  - 'te_tobacco_manual'
  - 'te_tobacco_seed'
  - 'te_tobacco_leaf'
  - 'te_tobacco_leaf_large'
  - 'be_brewing_hydroponic_guide'
  - 'be_mid_cert'
notes: '价格 0, 占 2×3 格, 品类 DOCUMENT；4 页图文按当前语言刷新；书里提到的中级酿酒证书解除初始不育, 非多年生植株每轮返 1 颗种子。(据 TobaccoHydroponicGuide.cs:29-31、80-83;Localization/zh.csv:468)'
---
