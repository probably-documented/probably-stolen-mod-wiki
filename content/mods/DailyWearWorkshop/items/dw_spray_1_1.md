---
item_id: 'dw_spray_1_1'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'spray'
    text: '对当前顾客激活使用:本次交易售出 +35%、购入 -35%,显示「贤者模式」;要有正在交易、尚未完成的顾客,对方不能已被原版香水影响,同一位只能用一次'
    source: '据 Items.cs:641-671、673-720、722-733;据 Plugin.cs:160-162、433-456'
  - type: 'charges'
    text: '最多 5 次,每次消耗一份价值;用尽时整件连同袜子、碳酸代乳一起消失,不能补代乳续次数'
    source: '据 Items.cs:873-891、893-957、959-993;据 Catalog.cs:207'
  - type: 'trade'
    text: '报价 357,匹配度 2.5,挂奢侈品标签;五次摊下来每次约 71,在高跟鞋喷雾里属于中间价位'
    source: '据 Items.cs:557、887-891;据 Catalog.cs:167-171;据数据'
  - type: 'recipe-paper'
    text: '和卷纸(toilet_paper)或纸巾(paper_towel)配对可搓出碳酸代乳,它当引子,消耗的是纸;卷纸出 2 份、纸巾出 4 份'
    source: '据 Crafting.cs:200-220、327-354'
  - type: 'recipe-firstsnow'
    text: '和冰火两仪眼(dwk_icefire)配对可以制成 [[dwk_firstsnow]];只消耗冰火两仪眼,喷雾鞋留下'
    source: '据 NewRecipes.cs:22-33、78-83、119-123'
sources:
  - source: '玩家组装(据 Items.cs:527; 据 Catalog.cs:148、207)'
    detail: '红底高跟鞋(dw_shoe_1)配肉色短丝袜(dw_sock_1)先做成 [[dw_pair_1_1]],再倒碳酸代乳;匹配度 2.5,成品是五次用量的喷雾'
  - source: '素件供给(据 MerchantSupply.cs:10-14、210; 据 Plugin.cs:540-575、613-631; 据 README)'
    detail: '素鞋素袜由日用品商人按名额概率上架、垃圾堆拾荒低概率掉落,丝袜大盗周末也摆;成品喷雾不出现在这些货单上'
related:
  - 'dw_shoe_1'
  - 'dw_sock_1'
  - 'dw_pair_1_1'
  - 'dw_spray_1_3'
  - 'dwk_icefire'
notes: '肉色短袜是高跟鞋最稳的搭配之一,也是高跟鞋这边最便宜的喷雾组合;五次用完会连高跟鞋一起销毁,收藏前先决定要不要喷。'
---
