---
item_id: 'ms_item_058'
mod: 'baishe.metalslug'
usage:
  - type: 'craft'
    text: '两份吐司才可能出黄色: 至少一份是品质 2 的优质吐司, 且「吐司品质分 + 水质分 + 酵母 1 分」合计 ≥4; 两份优质吐司 2+2 直接达线, 一份优质配一份普通 2+1 就得靠水质或酵母补上 1 分'
    source: '据 MsBrewingService.cs:253-320; MsBrewingRules.cs:35-51; MsIngredientQuality.cs:96-103'
  - type: 'use'
    text: '营业中给柜台前的客人用: 客人本轮交易的香水加成变成 15 档(购买修正 -15、出售修正 +15), 是三瓶里最高的一档; 用掉 1 瓶并返还一个可疑的空瓶子'
    source: '据 MsPotionService.cs:94-108,129-156,158-193'
  - type: 'limit'
    text: '没有当前客人时激活无效; 一位客人一次来访只能吃一瓶, 已经带香水影响的客人不能再叠加'
    source: '据 MsPotionService.cs:129-137,158-173'
  - type: 'sell'
    text: '估值 140, 是三瓶里最贵的; 相川留美点名收, 相川圆按奢侈品收, 也可以摆柜等愿意加价的客人'
    source: '据 MsItemCatalog.cs:56; MsTradePolicy.cs:202-219'
sources:
  - source: '自酿'
    detail: '空瓶 + 750 毫升水 + 两份吐司, 其中至少一份优质且总分到 4 才定成黄色, 价值写回 140（据 MsBrewingService.cs:48-68; MsBrewingRules.cs:42-45）'
  - source: '酒架陈化'
    detail: '放进酒架每陈化 1 天只 +1, 四瓶成品里涨幅最低; 想靠陈化抬价不划算（据 MsPotionAging.cs:49-59）'
related:
  - 'ms_item_056'
  - 'ms_item_057'
  - 'ms_item_061'
  - 'ms_empty_potion_bottle'
  - 'ms_item_065'
notes: '价格 140, 占 1×2 格; LUXURY_ITEM|MEDICAL|SUBSTANCE; 一瓶一次, 用空后变回空瓶; 配方卡在吐司品质上, 长霉或普通吐司凑不出这一档。(据 MsItemCatalog.cs:56; MsPotionService.cs:100; MsBrewingRules.cs:42-50)'
---
