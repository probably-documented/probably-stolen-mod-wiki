---
item_id: 'ms_item_057'
mod: 'baishe.metalslug'
usage:
  - type: 'craft'
    text: '两格原料的通用档: 750 毫升以上的水里放两份吐司或蘑菇, 凡能开酿却不满足蓝、黄两档判定的都出红色——吐司配蘑菇、两份品质不够的吐司、总分被水质或酵母抬到 -2 以上的毒蘑菇组合都算'
    source: '据 MsBrewingService.cs:20-35,253-320; MsBrewingRules.cs:35-51'
  - type: 'use'
    text: '柜台前有客人时激活: 客人本轮交易的香水加成变成 10 档(购买修正 -10、出售修正 +10); 消耗 1 瓶并返还一个可疑的空瓶子'
    source: '据 MsPotionService.cs:94-108,129-156,158-193'
  - type: 'limit'
    text: '没客人时点不动; 同一位客人一次来访只能吃一瓶, 已经带香水影响的不能再喷; 一瓶只有 1 次耐久, 用掉后原地变成可疑的空瓶子'
    source: '据 MsPotionService.cs:100,129-137'
  - type: 'sell'
    text: '三色药剂里居中的一款, 相川留美点名收购, 相川圆按奢侈品收; 也可以按 100 的估值摆柜慢慢出'
    source: '据 MsItemCatalog.cs:55; MsTradePolicy.cs:202-219'
sources:
  - source: '自酿'
    detail: '空瓶 + 750 毫升水 + 两份任意合格原料, 只要没落进蓝、黄两档就在发酵结束变成红色药剂, 价值写回 100（据 MsBrewingService.cs:48-68; MsBrewingRules.cs:50）'
  - source: '酒架陈化'
    detail: '放进酒架每陈化 1 天价值 +4; 比蓝色少 1, 比黄色多 3（据 MsPotionAging.cs:49-59,61-78）'
related:
  - 'ms_item_056'
  - 'ms_item_058'
  - 'ms_item_061'
  - 'ms_empty_potion_bottle'
  - 'ms_item_065'
notes: '价格 100, 占 1×2 格; LUXURY_ITEM|MEDICAL|SUBSTANCE; 一瓶一次, 用空后变回可疑的空瓶子; 不能贴标签, 但可以直接卖给收奢侈品的客人。(据 MsItemCatalog.cs:55; MsPotionService.cs:147-152; MsTradePolicy.cs:202-219)'
---
