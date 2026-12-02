---
item_id: 'dw_yogurt_0_4'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'assembly-state'
    text: '已经倒过碳酸代乳的成品:女式凉鞋配黑色过膝丝袜是凉鞋这边最不搭的组合之一,匹配度只有 1.0、加成 0%,所以是「普通酸奶」,不能喷'
    source: '据 Catalog.cs:57-92、148、198、203-205;据 Items.cs:527'
  - type: 'trade'
    text: '当日用品出售,报价 150,正好等于鞋价加袜价、没有匹配加成;和未倒代乳的 [[dw_pair_0_4]] 同价'
    source: '据 Catalog.cs:167;据 Items.cs:557-560;据数据'
  - type: 'recipe-paper'
    text: '和卷纸(toilet_paper)或纸巾(paper_towel)配对可搓出碳酸代乳,它只当引子,消耗的是纸;卷纸出 2 份、纸巾出 4 份'
    source: '据 Crafting.cs:200-220、327-354'
  - type: 'recipe-firstsnow'
    text: '和冰火两仪眼(dwk_icefire)配对可以制成 [[dwk_firstsnow]];只消耗冰火两仪眼,酸奶本身留下'
    source: '据 NewRecipes.cs:22-33、78-83、119-123'
  - type: 'scent'
    text: '倒过代乳就没有原味标签了;槽位占满,既不能续代乳,也没有喷雾的次数机制'
    source: '据 ScentLabels.cs:95-113;据 Items.cs:748-756'
sources:
  - source: '玩家组装(据 Items.cs:527; 据 Catalog.cs:57-92、148)'
    detail: '女式凉鞋(dw_shoe_0)配黑色过膝丝袜(dw_sock_4)先做成 [[dw_pair_0_4]],再倒碳酸代乳;匹配度 1.0,只能得到普通酸奶'
  - source: '素件供给(据 MerchantSupply.cs:10-14、210; 据 Plugin.cs:540-575、613-631; 据 README)'
    detail: '素件由日用品商人按名额概率上架、垃圾堆拾荒低概率掉落,丝袜大盗周末也有素鞋素袜;成品不出现在这些货单里'
related:
  - 'dw_shoe_0'
  - 'dw_sock_4'
  - 'dw_pair_0_4'
  - 'dw_yogurt_0_7'
  - 'dwk_icefire'
notes: '这组在匹配表里是最低档,鞋价加袜价就是全部价值;它存在的意义更多是收集和当引子,别指望它有交易加成。'
---
