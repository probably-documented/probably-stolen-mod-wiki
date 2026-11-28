---
item_id: 'dw_yogurt_1_4'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'assembly-state'
    text: '已经倒过碳酸代乳的成品:红底高跟鞋配黑色过膝丝袜的匹配度只有 2.0,低于 2.5,所以是「普通酸奶」,没有喷雾效果'
    source: '据 Catalog.cs:57-92、148、203-205;据 Items.cs:527'
  - type: 'trade'
    text: '当日用品出售,报价 363,和未倒代乳的 [[dw_pair_1_4]] 同价;价格含代乳那份,但不挂奢侈品'
    source: '据 Catalog.cs:167;据 Items.cs:557-560、468-481;据数据'
  - type: 'recipe-paper'
    text: '和卷纸(toilet_paper)或纸巾(paper_towel)配对,可以拿它当引子搓出碳酸代乳,消耗的是纸;卷纸出 2 份、纸巾出 4 份'
    source: '据 Crafting.cs:200-220、327-354'
  - type: 'recipe-firstsnow'
    text: '和冰火两仪眼(dwk_icefire)配对可以制成 [[dwk_firstsnow]];只消耗冰火两仪眼,这件酸奶留下'
    source: '据 NewRecipes.cs:22-33、78-83、119-123'
  - type: 'scent'
    text: '沾过代乳后原味标签被移除;代乳槽满了,不能再补,也不会有喷雾次数'
    source: '据 ScentLabels.cs:95-113;据 Items.cs:748-756'
sources:
  - source: '玩家组装(据 Items.cs:527; 据 Catalog.cs:148)'
    detail: '红底高跟鞋(dw_shoe_1)配黑色过膝丝袜(dw_sock_4)先合成 [[dw_pair_1_4]],再倒碳酸代乳;匹配度 2.0,结果只能是普通酸奶'
  - source: '素件供给(据 MerchantSupply.cs:10-14、210; 据 Plugin.cs:540-575、613-631; 据 README)'
    detail: '高跟鞋和丝袜由日用品商人按名额概率上架、垃圾堆拾荒低概率掉落,丝袜大盗周末也供货;成品不会被直接售卖'
related:
  - 'dw_shoe_1'
  - 'dw_sock_4'
  - 'dw_pair_1_4'
  - 'dw_yogurt_1_7'
  - 'dwk_icefire'
notes: '高跟鞋只认肉色短袜、肉色/黑色长袜、肉色裤袜、黑色裤袜和黑色短袜;黑色过膝能装进去但不搭,数值只到普通酸奶档。'
---
