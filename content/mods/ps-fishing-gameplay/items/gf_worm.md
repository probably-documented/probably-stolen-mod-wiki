---
item_id: 'gf_worm'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '放进蚯蚓培育盒自动饲养：鱼肉、鱼杂都能投，盒内按千卡攒余粮；每晚每条蚯蚓扣 10 千卡，足食两个夜晚从幼体长成成体。成体配对后每晚产 2–4 条幼虫，每条耗 125 千卡；12 天后老死'
    source: '据 TackleShop/WormCultureRuntime.cs:21-27,280-300; TackleShop/WormHousingRuntime.cs:56-58,780-885'
  - type: 'process'
    text: '把成年蚯蚓从培育盒里取出刀切，1 条换 3 条幼蚯蚓；幼体重新从年龄 0、生长 0 养起'
    source: '据 TackleShop.Mod.Items.Worms/WormCutOperation.cs:38-63,74-112'
  - type: 'eat'
    text: '食物：幼蚯蚓 100 千卡，成年蚯蚓 500 千卡；带 FOOD 类型并允许进罐装，口味与正经鱼肉不同'
    source: '据 Fishing.Items.worm.json:1-27; TackleShop/WormCultureRuntime.cs:466-490'
  - type: 'sell'
    text: '按生长阶段定价：幼蚯蚓 10 信用点，成年蚯蚓 15 信用点；死了的老蚯蚓仍是同一件物品'
    source: '据 TackleShop/WormCultureRuntime.cs:466-490'
sources:
  - source: '威利渔具铺'
    detail: '基础货架首批摆 5 条幼蚯蚓，按天补货；货架上卖的就是幼体单价 10 信用点（据 TackleShop/Runtime.cs:44-53,98-129; Fishing.Items.worm.json:1-27）'
  - source: '渔场扩建赠品'
    detail: '花 650 信用点办下渔业扩建时，终端会陆续发放 roe1、roe2、worm1–worm5 与一个蚯蚓培育盒，其中 5 条蚯蚓直接进背包（据 TackleShop/FisheryAccessRuntime.cs:29,223-240,393-410）'
related:
  - 'gf_worm_culture_box'
  - 'gf_worm_mash'
  - 'gf_industrial_meat_feed'
  - 'gf_fishery_ecosystem'
notes: '价格 10（幼体；成体运行时改成 15），占 2×1 格，类型 FOOD；不能堆叠；放进冰柜只记录日期、不推进年龄（据 Fishing.Items.worm.json:1-27; TackleShop/WormCultureRuntime.cs:117-122,424-447,466-490）'
---
