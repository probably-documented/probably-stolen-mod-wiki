---
item_id: 'dw_yogurt_1_7'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'assembly-state'
    text: '已经倒过碳酸代乳的成品:红底高跟鞋配黑色连裤丝袜的匹配度只有 2.0,没到 2.5,因此是「普通酸奶」,不能喷'
    source: '据 Catalog.cs:57-92、148、203-205;据 Items.cs:527'
  - type: 'trade'
    text: '当日用品出售,报价 440,和未倒代乳的 [[dw_pair_1_7]] 同价;价值含代乳那份,没有奢侈品标签'
    source: '据 Catalog.cs:167;据 Items.cs:557-560、468-481;据数据'
  - type: 'recipe-paper'
    text: '和卷纸(toilet_paper)或纸巾(paper_towel)配对,可搓出碳酸代乳,它只当引子,消耗的是纸;卷纸出 2 份、纸巾出 4 份'
    source: '据 Crafting.cs:200-220、327-354'
  - type: 'recipe-firstsnow'
    text: '和冰火两仪眼(dwk_icefire)配对可以制成 [[dwk_firstsnow]];只消耗冰火两仪眼,酸奶留下'
    source: '据 NewRecipes.cs:22-33、78-83、119-123'
  - type: 'scent'
    text: '倒过代乳后不再有原味标签;槽位占满,不能续代乳,也没有喷雾机制'
    source: '据 ScentLabels.cs:95-113;据 Items.cs:748-756'
sources:
  - source: '玩家组装(据 Items.cs:527; 据 Catalog.cs:148)'
    detail: '红底高跟鞋(dw_shoe_1)配黑色连裤丝袜(dw_sock_7)先做成 [[dw_pair_1_7]],再倒碳酸代乳;匹配度 2.0,成品是普通酸奶'
  - source: '素件供给(据 MerchantSupply.cs:10-14、210; 据 Plugin.cs:540-575、613-631; 据 README)'
    detail: '素件来自日用品商人上架、垃圾堆拾荒与丝袜大盗周末供货,这三处都不卖倒好奶的成品'
related:
  - 'dw_shoe_1'
  - 'dw_sock_7'
  - 'dw_pair_1_7'
  - 'dw_yogurt_1_4'
  - 'dwk_icefire'
notes: '黑色连裤是高跟鞋能接受的搭配里最贵的一档袜子,但匹配度仍只有 2.0;想要喷雾效果得换肉色短袜或肉色过膝。'
---
