---
item_id: 'dw_pair_0_0'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'process'
    text: '把本体物品 processed_milk（碳酸代乳）拖进代乳槽，整件变成 [[dw_spray_0_0]]，共 5 次使用次数；每件只有一次机会，装入后不可取出，次数用尽也不能补'
    source: '据 DailyWear/Items.cs:253、527、893-993'
  - type: 'use'
    text: '以喷雾形态使用一次，让当前顾客的售出价 +35%、购入价 -35%，次数减 1；5 次用尽后连鞋带袜整件消失，不与原版香水叠加'
    source: '据 DailyWear/Items.cs:673-720、959-993；DailyWear/Catalog.cs:203-207'
  - type: 'process'
    text: '可以当任意鞋袜用：与卷纸对拖挤出碳酸代乳（卫生纸 2 份、厨房卷纸 4 份，本件保留），或与冰火两仪眼合成初雪（本件保留，另结算一次重伤）'
    source: '据 DailyWearKitchen/Crafting.cs:200-220、362-410；DailyWearKitchen/NewRecipes.cs:22-33、104-133'
  - type: 'risk'
    text: '摆上柜台成交时会被剥离配件，袜子与代乳一并销毁；想留住配件就别把整件卖掉'
    source: '据 DailyWear/Items.cs:374-438'
sources:
  - source: '组装产出'
    detail: '凉鞋装进白色短丝袜后组装而成，匹配度 2.5，组合价 150，带奢侈品标签；不能拆回鞋和袜'
    probability: '无随机，配方确定（据 DailyWear/Catalog.cs:57-92、136-173；DailyWear/Items.cs:527-561）'
  - source: '不直接出售'
    detail: '日用品商人的货单只有 3 双鞋与 9 双袜共 12 个基础 id，垃圾堆也只掉这 12 件；组合、酸奶、喷雾都只能自己组装'
    probability: '商人货单与垃圾堆均不含本件（据 DailyWear/MerchantSupply.cs:10-14；DailyWear/Plugin.cs:542-568）'
related:
  - 'dw_shoe_0'
  - 'dw_sock_0'
  - 'dw_spray_0_0'
  - 'dwk_icefire'
  - 'dwk_firstsnow'
notes: '匹配度 2.5、组合价 150，是白色短袜配凉鞋的唯一一种组合；倒上碳酸代乳后固定变成带 5 次效果的喷雾（据 DailyWear/Catalog.cs:89-92；DailyWear/Items.cs:527、908）。袜子若带原味标签，组装时会被继承过来；倒过碳酸代乳后标签会被洗掉（据 DailyWearKitchen/ScentLabels.cs:95-138）。'
---
