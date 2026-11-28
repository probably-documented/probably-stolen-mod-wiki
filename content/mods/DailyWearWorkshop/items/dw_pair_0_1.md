---
item_id: 'dw_pair_0_1'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'process'
    text: '把本体物品 processed_milk（碳酸代乳）拖进代乳槽，整件变成 [[dw_yogurt_0_1]]，只是普通酸奶，没有喷雾效果也没有交易加成；每件只有一次机会，装入后不可取出'
    source: '据 DailyWear/Items.cs:253、527；DailyWear/Catalog.cs:203-206'
  - type: 'process'
    text: '可以当任意鞋袜用：与卷纸对拖挤出碳酸代乳（卫生纸 2 份、厨房卷纸 4 份，本件保留），或与冰火两仪眼合成初雪（本件保留，另结算一次重伤）'
    source: '据 DailyWearKitchen/Crafting.cs:200-220、362-410；DailyWearKitchen/NewRecipes.cs:22-33、104-133'
  - type: 'value'
    text: '组合价 143，比单买凉鞋与白色肉短袜的合计多 10%；倒上代乳后还要再加上代乳自身的价值'
    source: '据 DailyWear/Catalog.cs:57-92；DailyWear/Items.cs:557'
  - type: 'risk'
    text: '摆上柜台成交时会被剥离配件，袜子与代乳一并销毁'
    source: '据 DailyWear/Items.cs:374-438'
sources:
  - source: '组装产出'
    detail: '凉鞋装进肉色短丝袜后组装而成，匹配度 2.0，组合价 143，不带奢侈品标签；不能拆回鞋和袜'
    probability: '无随机，配方确定（据 DailyWear/Catalog.cs:57-92、136-173；DailyWear/Items.cs:527-561）'
  - source: '不直接出售'
    detail: '日用品商人只上架 3 双鞋与 9 双袜，垃圾堆也只掉这 12 件基础物品；组合与酸奶都只能自己组装'
    probability: '商人货单与垃圾堆均不含本件（据 DailyWear/MerchantSupply.cs:10-14；DailyWear/Plugin.cs:542-568）'
related:
  - 'dw_shoe_0'
  - 'dw_sock_1'
  - 'dw_yogurt_0_1'
  - 'dwk_icefire'
  - 'dwk_firstsnow'
notes: '匹配度 2.0，倒上碳酸代乳后不会变成喷雾，交易时没有增益（据 DailyWear/Catalog.cs:57-92、203-206）。袜子若带原味标签，组装时会被继承过来；倒过碳酸代乳后标签会被洗掉（据 DailyWearKitchen/ScentLabels.cs:95-138）。'
---
