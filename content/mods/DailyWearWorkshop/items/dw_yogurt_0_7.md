---
item_id: 'dw_yogurt_0_7'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'assembly-state'
    text: '已经倒过碳酸代乳的成品:女式凉鞋配黑色连裤丝袜的匹配度只有 1.0、加成 0%,是「普通酸奶」,不能当喷雾用'
    source: '据 Catalog.cs:57-92、148、198、203-205;据 Items.cs:527'
  - type: 'trade'
    text: '当日用品出售,报价 220,等于鞋价加袜价、没有匹配加成;和未倒代乳的 [[dw_pair_0_7]] 同价'
    source: '据 Catalog.cs:167;据 Items.cs:557-560;据数据'
  - type: 'recipe-paper'
    text: '和卷纸(toilet_paper)或纸巾(paper_towel)配对可搓出碳酸代乳,它当引子,消耗的是纸;卷纸出 2 份、纸巾出 4 份'
    source: '据 Crafting.cs:200-220、327-354'
  - type: 'recipe-firstsnow'
    text: '和冰火两仪眼(dwk_icefire)配对可以制成 [[dwk_firstsnow]];只消耗冰火两仪眼,酸奶留下'
    source: '据 NewRecipes.cs:22-33、78-83、119-123'
  - type: 'scent'
    text: '倒过代乳后没有原味标签;槽位占满,不能续代乳,也没有喷雾计数'
    source: '据 ScentLabels.cs:95-113;据 Items.cs:748-756'
sources:
  - source: '玩家组装(据 Items.cs:527; 据 Catalog.cs:57-92、148)'
    detail: '女式凉鞋(dw_shoe_0)配黑色连裤丝袜(dw_sock_7)先做成 [[dw_pair_0_7]],再倒碳酸代乳;匹配度 1.0,成品是普通酸奶'
  - source: '素件供给(据 MerchantSupply.cs:10-14、210; 据 Plugin.cs:540-575、613-631; 据 README)'
    detail: '素件由日用品商人按名额概率上架、垃圾堆拾荒低概率掉落,丝袜大盗周末也卖素鞋素袜;成品不直接出售'
related:
  - 'dw_shoe_0'
  - 'dw_sock_7'
  - 'dw_pair_0_7'
  - 'dw_yogurt_0_4'
  - 'dwk_icefire'
notes: '黑色连裤配凉鞋在文字描述里也被说成奇怪搭配,数值上同样是最低档;它的价值主要是收集齐 46 件图鉴,以及做引子。'
---
