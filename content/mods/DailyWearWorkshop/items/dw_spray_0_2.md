---
item_id: 'dw_spray_0_2'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'spray'
    text: '对当前顾客激活使用:本次交易售出 +35%、购入 -35%,显示「贤者模式」;要求有正在交易的顾客且对方没被原版香水影响,喷过一次后这位顾客就不能再喷'
    source: '据 Items.cs:641-671、673-720、722-733;据 Plugin.cs:160-162、433-456'
  - type: 'charges'
    text: '最多 5 次,每次消耗一份价值;用尽时整件连同袜子、碳酸代乳一起消失,不能补代乳续次数'
    source: '据 Items.cs:873-891、893-957、959-993;据 Catalog.cs:207'
  - type: 'trade'
    text: '报价 173,匹配度 2.5,挂奢侈品标签;五次摊下来每次约 35,自用和出手都算得过来'
    source: '据 Items.cs:557、887-891;据 Catalog.cs:167-171;据数据'
  - type: 'recipe-paper'
    text: '和卷纸(toilet_paper)或纸巾(paper_towel)配对可搓出碳酸代乳,它只当引子,消耗的是纸;卷纸出 2 份、纸巾出 4 份'
    source: '据 Crafting.cs:200-220、327-354'
  - type: 'recipe-firstsnow'
    text: '和冰火两仪眼(dwk_icefire)配对可以制成 [[dwk_firstsnow]];只消耗冰火两仪眼,喷雾鞋留下'
    source: '据 NewRecipes.cs:22-33、78-83、119-123'
sources:
  - source: '玩家组装(据 Items.cs:527; 据 Catalog.cs:148、207)'
    detail: '女式凉鞋(dw_shoe_0)配白色过膝丝袜(dw_sock_2)先做成 [[dw_pair_0_2]],再倒碳酸代乳;匹配度 2.5,成品是五次用量的喷雾'
  - source: '素件供给(据 MerchantSupply.cs:10-14、210; 据 Plugin.cs:540-575、613-631; 据 README)'
    detail: '素件由日用品商人上架、垃圾堆拾荒低概率掉落,丝袜大盗周末也卖素鞋素袜;成品喷雾只来自组装'
related:
  - 'dw_shoe_0'
  - 'dw_sock_2'
  - 'dw_pair_0_2'
  - 'dw_spray_0_0'
  - 'dw_spray_0_5'
  - 'dwk_icefire'
notes: '白色过膝配凉鞋属于少数能出喷雾的凉鞋组合;喷完五次这双鞋和丝袜会一起消失,想留图鉴就放进展示或衣柜,别拿来喷。'
---
