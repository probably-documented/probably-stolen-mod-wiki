---
item_id: 'dwk_yangsheng'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'use'
    text: '按食物处理，可以直接食用；描述说它富含各类营养素和矿物质，有一定养生作用'
    source: '据 DailyWearKitchen/Plants.cs:181-188、DailyWearKitchen/Plants.cs:111'
  - type: 'craft'
    text: '泡茶的必需材料：杯里至少要有 1 个回甘果和 1 个养生果才能开始浸泡，缺一不可'
    source: '据 DailyWearKitchen/Tea.cs:197-217、DailyWearKitchen/DrinkGuide.cs:9'
  - type: 'craft'
    text: '同一杯里放到第 2 个养生果会再加 1 分，再多放不继续加分；所以「2 个养生果」是最划算的数量'
    source: '据 DailyWearKitchen/PlantTeaRules.cs:11-15、DailyWearKitchen/DrinkGuide.cs:9'
  - type: 'limit'
    text: '它不能替代回甘果：只有养生果没有回甘果时，点开始浸泡会提示材料不足'
    source: '据 DailyWearKitchen/Tea.cs:208-217'
sources:
  - source: '养生果植株收获'
    detail: '种下养生果种子后在水培箱里成熟收获；每次收获输出至少 1 个'
    probability: '每次收获至少 1 个，数量随收获数增加（据 DailyWearKitchen/Plants.cs:219-222）'
  - source: '无直接购买渠道'
    detail: '夜间店铺只卖种子和泡茶杯；果实要自己种，不能从商人货单直接买'
    probability: '每次开店固定 5 包种子（据 DailyWearKitchen/QiluoShop.cs:173-176）'
related:
  - 'dwk_yangsheng_seed'
  - 'dwk_yangsheng_cup'
  - 'dwk_huigan_medium'
  - 'dwk_huigan_small'
notes: '养生果只占 1×1 格、价格 12；泡茶时第 2 个才加分，第三个起无效（据 DailyWearKitchen/PlantTeaRules.cs:11-15、DailyWearKitchen/DrinkGuide.cs:9）。'
---
