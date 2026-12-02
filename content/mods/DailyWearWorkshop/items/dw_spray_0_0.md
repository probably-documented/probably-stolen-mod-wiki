---
item_id: 'dw_spray_0_0'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'spray'
    text: '对当前顾客激活使用(和香水共用一个入口):本次交易售出价 +35%、购入价 -35%,界面显示「贤者模式」。要求店里有正在交易的顾客、交易尚未完成,且顾客没被原版香水影响过;喷过一次后该顾客的香水影响位就被占住,同一顾客不能连喷'
    source: '据 Items.cs:641-671、673-720、722-733;据 Plugin.cs:160-162、433-456'
  - type: 'charges'
    text: '出厂最多 5 次,每次消耗一份价值;剩余次数与单次价值记在物品的使用次数里,用尽时整件连同里面的袜子、碳酸代乳一起消失,不能补代乳续次数'
    source: '据 Items.cs:873-891、893-957、959-993;据 Catalog.cs:207'
  - type: 'trade'
    text: '报价 150,匹配度 2.5,挂奢侈品标签;五次摊下来每次约 30,卖之前先想清楚是自用还是当奢侈品出'
    source: '据 Items.cs:557、887-891;据 Catalog.cs:167-171;据数据'
  - type: 'recipe-paper'
    text: '和卷纸(toilet_paper)或纸巾(paper_towel)配对,可以拿它当引子搓出碳酸代乳,消耗的是纸;卷纸出 2 份、纸巾出 4 份'
    source: '据 Crafting.cs:200-220、327-354'
  - type: 'recipe-firstsnow'
    text: '和冰火两仪眼(dwk_icefire)配对可以制成 [[dwk_firstsnow]];只消耗冰火两仪眼,这双喷雾鞋作为引子留下'
    source: '据 NewRecipes.cs:22-33、78-83、119-123'
sources:
  - source: '玩家组装(据 Items.cs:527; 据 Catalog.cs:148、207)'
    detail: '女式凉鞋(dw_shoe_0)配白色短丝袜(dw_sock_0)先做成 [[dw_pair_0_0]],再倒入碳酸代乳;匹配度 2.5 达到门槛,成品变成五次用量的喷雾'
  - source: '素件供给(据 MerchantSupply.cs:10-14、210; 据 Plugin.cs:540-575、613-631; 据 README)'
    detail: '素鞋素袜靠日用品商人按名额概率上架、垃圾堆拾荒低概率掉落,丝袜大盗周末也供货;喷雾成品只能自己倒出来'
related:
  - 'dw_shoe_0'
  - 'dw_sock_0'
  - 'dw_pair_0_0'
  - 'dw_spray_0_2'
  - 'dwk_icefire'
  - 'dwk_original_perfume'
notes: '售出 +35%、购入 -35% 只作用于当前这一位顾客;不能和原版香水叠加,也不接受原味香水那套标签玩法(代乳已经把原味盖掉了)。次数用尽会连鞋带袜一起销毁,别把收藏款当消耗品喷光。'
---
