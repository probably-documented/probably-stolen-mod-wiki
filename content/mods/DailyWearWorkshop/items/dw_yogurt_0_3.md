---
item_id: 'dw_yogurt_0_3'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'assembly-state'
    text: '已经倒过碳酸代乳的成品:女式凉鞋配白色过膝丝袜的匹配度只有 2.0,低于 2.5,所以是「普通酸奶」,没有喷雾效果'
    source: '据 Catalog.cs:57-92、148、203-205;据 Items.cs:527'
  - type: 'trade'
    text: '当日用品出售,报价 165,和未倒代乳的 [[dw_pair_0_3]] 同价;价格里含代乳那一份,但没有奢侈品标签'
    source: '据 Catalog.cs:167;据 Items.cs:557-560、468-481;据数据'
  - type: 'recipe-paper'
    text: '和卷纸(toilet_paper)或纸巾(paper_towel)配对,可以以它为引子搓出碳酸代乳,被消耗的是纸;卷纸出 2 份、纸巾出 4 份'
    source: '据 Crafting.cs:200-220、327-354'
  - type: 'recipe-firstsnow'
    text: '和冰火两仪眼(dwk_icefire)配对可以制成 [[dwk_firstsnow]];只消耗冰火两仪眼,这件酸奶留下当引子'
    source: '据 NewRecipes.cs:22-33、78-83、119-123'
  - type: 'scent'
    text: '沾过代乳后不再有原味标签;代乳槽已满,无法再补代乳,也不会变成喷雾'
    source: '据 ScentLabels.cs:95-113;据 Items.cs:748-756'
sources:
  - source: '玩家组装(据 Items.cs:527; 据 Catalog.cs:148)'
    detail: '女式凉鞋(dw_shoe_0)配白色过膝丝袜(dw_sock_3)先做成 [[dw_pair_0_3]],再倒入碳酸代乳;匹配度 2.0 不够 2.5,成品就是普通酸奶'
  - source: '素件供给(据 MerchantSupply.cs:10-14、210; 据 Plugin.cs:540-575、613-631; 据 README)'
    detail: '素鞋素袜来自日用品商人上架、垃圾堆拾荒与丝袜大盗周末供货,成品酸奶只能自己倒出来'
related:
  - 'dw_shoe_0'
  - 'dw_sock_3'
  - 'dw_pair_0_3'
  - 'dw_yogurt_0_1'
  - 'dwk_icefire'
notes: '匹配度 2.0 的组合固定落在普通酸奶档,不是运气问题;想拿到有喷雾效果的同类搭配,得选匹配度 2.5 的鞋袜。'
---
