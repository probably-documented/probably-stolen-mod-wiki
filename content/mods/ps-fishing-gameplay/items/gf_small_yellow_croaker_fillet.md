---
item_id: 'gf_small_yellow_croaker_fillet'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'eat'
    text: '食物，带 MEAT_FOOD_TAG；热量按切块档位：tiny 100、small 200、normal 300、large 400 千卡，具体落在哪档取决于片鱼时用的原版切块'
    source: '据 TackleShop.Mod.Items.Fish/FishCuts.cs:96-146; Fishing.Fish.fish.json:2-42'
  - type: 'sell'
    text: '鱼肉按 85 信用点/公斤结算，再乘品质倍率 1.0/1.1/1.25/1.5/2.0；整条小黄鱼只值 30/公斤，所以片成鱼片后单位重量更值钱'
    source: '据 TackleShop/NativeFishMeatPrices.cs:14; TackleShop.Mod.Items.Fish/FishPrices.cs:182-195'
  - type: 'process'
    text: '罐装：FishCanMeatReader 从鱼肉上的来源标记反推回小黄鱼，按默认油浸适性给这罐加分，成品名是「油浸小黄鱼罐头」这一类；评分 1–5 决定成品在材料价上加 10%–50%'
    source: '据 TackleShop/FishCanMeatReader.cs:5-45; TackleShop/FishCanRuntime.cs:265-290; TackleShop/FishCanBatchCore.cs:37-47'
sources:
  - source: '处理小黄鱼'
    detail: '用小刀处理小黄鱼时，large_fish_fillet、fish_fillet、small_fish_fillet、tiny_fish_fillet 四种原版切块都会改成同一件小黄鱼鱼片，并保留各自的热量、重量与品质（据 TackleShop.Mod.Items.Fish/FishCuts.cs:39-71,96-146; Fishing.Fish.fish.json:2-42）'
related:
  - 'gf_small_yellow_croaker'
  - 'gf_small_yellow_croaker_roe'
  - 'gf_small_yellow_croaker_fry'
  - 'gf_fish_can_small'
notes: '占 1×1 格，类型 FOOD，带 MEAT_FOOD_TAG；简介与风味沿用原版 tiny_fish_fillet，本仓库读不到原版物品数据，具体文案待补充；数据里的价格字段为空，实际售价按 85/公斤现算（据 TackleShop.Mod.Items.Fish/FishCuts.cs:96-146; Fishing.Fish.fish.json:20; TackleShop/NativeFishMeatPrices.cs:14）'
---
