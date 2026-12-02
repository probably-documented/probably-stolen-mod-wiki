---
item_id: 'dw_yogurt_0_6'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'assembly-state'
    text: '已经倒过碳酸代乳的成品:女式凉鞋配肉色连裤丝袜的匹配度只有 2.0,没到 2.5,所以是「普通酸奶」,不具喷雾效果'
    source: '据 Catalog.cs:57-92、148、203-205;据 Items.cs:527'
  - type: 'trade'
    text: '当日用品出售,报价 242,和未倒代乳的 [[dw_pair_0_6]] 同价;价值里含代乳那一份,但不挂奢侈品'
    source: '据 Catalog.cs:167;据 Items.cs:557-560、468-481;据数据'
  - type: 'recipe-paper'
    text: '和卷纸(toilet_paper)或纸巾(paper_towel)配对,可以以它为引子搓出碳酸代乳,消耗的是纸;卷纸出 2 份、纸巾出 4 份'
    source: '据 Crafting.cs:200-220、327-354'
  - type: 'recipe-firstsnow'
    text: '和冰火两仪眼(dwk_icefire)配对可以制成 [[dwk_firstsnow]];只消耗冰火两仪眼,这件酸奶留下'
    source: '据 NewRecipes.cs:22-33、78-83、119-123'
  - type: 'scent'
    text: '沾过代乳后原味标签被移除;代乳槽已占满,不能补代乳,也没有喷雾的次数'
    source: '据 ScentLabels.cs:95-113;据 Items.cs:748-756'
sources:
  - source: '玩家组装(据 Items.cs:527; 据 Catalog.cs:148)'
    detail: '女式凉鞋(dw_shoe_0)配肉色连裤丝袜(dw_sock_6)先做成 [[dw_pair_0_6]],再倒入碳酸代乳;匹配度 2.0,只能到普通酸奶'
  - source: '素件供给(据 MerchantSupply.cs:10-14、210; 据 Plugin.cs:540-575、613-631; 据 README)'
    detail: '素件靠日用品商人上架、垃圾堆拾荒和丝袜大盗周末供货;这些渠道只给素鞋素袜,不给倒好奶的成品'
related:
  - 'dw_shoe_0'
  - 'dw_sock_6'
  - 'dw_pair_0_6'
  - 'dw_yogurt_0_7'
  - 'dwk_icefire'
notes: '和白色连裤丝袜那组相比,肉色连裤只差一档匹配度,价格就落到普通酸奶;喜欢这双的可以改配白色款换喷雾。'
---
