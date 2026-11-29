---
item_id: 'ms_item_056'
mod: 'baishe.metalslug'
usage:
  - type: 'craft'
    text: '在可疑的空瓶子里灌到 750 毫升以上, 放两份蘑菇, 最多再加一份酵母; 两份里至少一份是品质 0 的有毒蘑菇, 且按「蘑菇品质 -2 + 另一份蘑菇品质 -2 + 水质分 + 酵母 1 分」合计不超过 -2, 才定成蓝色'
    source: '据 MsBrewingService.cs:20-35,253-320; MsBrewingRules.cs:26-33,35-51; MsIngredientQuality.cs:96-103'
  - type: 'use'
    text: '营业中对着柜台前的客人使用: 这位客人本轮交易的香水加成变成 5 档(购买修正 -5、出售修正 +5), 立刻生效; 用掉 1 瓶, 当场返还一个可疑的空瓶子'
    source: '据 MsPotionService.cs:94-108,129-156,158-193'
  - type: 'limit'
    text: '必须有当前客人才用得了, 没客人时激活无效; 已经被香水影响(perfumeInfluence 为 2)的客人不能重复喷, 一位客人一次来访只能用一瓶'
    source: '据 MsPotionService.cs:129-137,158-173'
  - type: 'sell'
    text: '相川留美的收货单里点名要三色药剂, 相川圆按 LUXURY_ITEM 收; 也可以直接摆上柜台按 70 的估值谈'
    source: '据 MsTradePolicy.cs:202-219'
sources:
  - source: '自酿'
    detail: '空瓶 + 750 毫升水 + 两份蘑菇, 其中至少一份是有毒品、品质分合计压到 -2 或更低, 发酵结束原瓶替换成蓝色药剂并把价值写回 70（据 MsBrewingService.cs:48-68,253-377）'
  - source: '酒架陈化'
    detail: '成品可以放进酒架继续陈化, 每陈化 1 天价值 +5, 陈化天数记在 AGE_INT（据 MsPotionAging.cs:8-22,49-59,61-78）'
related:
  - 'ms_item_057'
  - 'ms_item_058'
  - 'ms_item_061'
  - 'ms_empty_potion_bottle'
  - 'ms_item_076'
notes: '价格 70, 占 1×2 格; LUXURY_ITEM|MEDICAL|SUBSTANCE; 一瓶只能用一次, 空瓶会退回; 瓶身不能贴自定义标签, 前柜清空时会自动收回背包而不是丢掉。(据 MsItemCatalog.cs:54; MsPotionService.cs:100; MsBrewingService.cs:111-141,143-163)'
---
