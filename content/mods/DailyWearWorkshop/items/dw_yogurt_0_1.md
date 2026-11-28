---
item_id: 'dw_yogurt_0_1'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'assembly-state'
    text: '已经倒过碳酸代乳的成品:女式凉鞋配肉色短丝袜的匹配度只有 2.0,没到 2.5 的门槛,所以停在「普通酸奶」,不具有喷雾效果'
    source: '据 Catalog.cs:57-92、148、203-205;据 Items.cs:527'
  - type: 'trade'
    text: '当日用品出售,报价 143,和没倒代乳的 [[dw_pair_0_1]] 同价;价值里已经算进代乳那一份,但不挂奢侈品标签'
    source: '据 Catalog.cs:167;据 Items.cs:557-560、468-481;据数据'
  - type: 'recipe-paper'
    text: '和卷纸(toilet_paper)或纸巾(paper_towel)配对,可以拿它当引子搓出碳酸代乳,消耗的是纸;卷纸出 2 份、纸巾出 4 份'
    source: '据 Crafting.cs:200-220、327-354'
  - type: 'recipe-firstsnow'
    text: '和冰火两仪眼(dwk_icefire)配对可以制成 [[dwk_firstsnow]];代码里只消耗冰火两仪眼,这件酸奶作为引子留下'
    source: '据 NewRecipes.cs:22-33、78-83、119-123'
  - type: 'scent'
    text: '沾过代乳之后,原味标签会被移除,不再有「原味」或「原味（伪）」;代乳槽已占满,也不能再补一次代乳来改命'
    source: '据 ScentLabels.cs:95-113;据 Items.cs:748-756'
sources:
  - source: '玩家组装(据 Items.cs:527; 据 Catalog.cs:148)'
    detail: '先由女式凉鞋(dw_shoe_0)与肉色短丝袜(dw_sock_1)合成 [[dw_pair_0_1]],再倒入碳酸代乳(processed_milk);匹配度 2.0 低于门槛,因此落在普通酸奶这一档'
  - source: '素件供给(据 MerchantSupply.cs:10-14、210; 据 Plugin.cs:540-575、613-631; 据 README)'
    detail: '素件由日用品商人按名额概率上架、垃圾堆拾荒低概率掉落,丝袜大盗周末也摆素鞋素袜;这些渠道都不直接给酸奶成品'
related:
  - 'dw_shoe_0'
  - 'dw_sock_1'
  - 'dw_pair_0_1'
  - 'dw_yogurt_0_3'
  - 'dwk_icefire'
notes: '普通酸奶不是随机结果,而是匹配度不足 2.5 的组合固定落在这个档;它不能被喷、不能续次数,除了卖钱就只剩当卷纸搓代乳和冰火两仪眼的引子。'
---
