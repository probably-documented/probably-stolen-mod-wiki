---
item_id: 'dw_spray_0_5'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'spray'
    text: '对当前顾客激活使用:本次交易售出 +35%、购入 -35%,显示「贤者模式」;需要店里有未完成交易的顾客、对方没被原版香水影响,同一位顾客只能吃一次'
    source: '据 Items.cs:641-671、673-720、722-733;据 Plugin.cs:160-162、433-456'
  - type: 'charges'
    text: '最多 5 次,每次消耗一份价值;用完时整件连同袜子、代乳一起消失,且不能补代乳续次数'
    source: '据 Items.cs:873-891、893-957、959-993;据 Catalog.cs:207'
  - type: 'trade'
    text: '报价 253,匹配度 2.5,挂奢侈品标签;五次摊下来每次约 51,是少数能兼顾自用和出手的喷雾'
    source: '据 Items.cs:557、887-891;据 Catalog.cs:167-171;据数据'
  - type: 'recipe-paper'
    text: '和卷纸(toilet_paper)或纸巾(paper_towel)配对可搓出碳酸代乳,它当引子,消耗的是纸;卷纸出 2 份、纸巾出 4 份'
    source: '据 Crafting.cs:200-220、327-354'
  - type: 'recipe-firstsnow'
    text: '和冰火两仪眼(dwk_icefire)配对可以制成 [[dwk_firstsnow]];只消耗冰火两仪眼,喷雾鞋作为引子留下'
    source: '据 NewRecipes.cs:22-33、78-83、119-123'
sources:
  - source: '玩家组装(据 Items.cs:527; 据 Catalog.cs:148、207)'
    detail: '女式凉鞋(dw_shoe_0)配白色连裤丝袜(dw_sock_5)先做成 [[dw_pair_0_5]],再倒碳酸代乳;匹配度 2.5,成品是五次用量的喷雾'
  - source: '素件供给(据 MerchantSupply.cs:10-14、210; 据 Plugin.cs:110、540-575; 据 README)'
    detail: '素鞋素袜来自日用品商人上架、垃圾堆拾荒与丝袜大盗周末供货;商人每个名额默认 12%,成品不直接上架'
related:
  - 'dw_shoe_0'
  - 'dw_sock_5'
  - 'dw_pair_0_5'
  - 'dw_spray_0_2'
  - 'dw_pair_2_5'
  - 'dwk_icefire'
notes: '这组和布鞋配白色连裤丝袜([[dw_pair_2_5]])是同一双袜子换鞋,喷雾价差来自鞋价;两件都能走完五次,但凉鞋这双更便宜。'
---
