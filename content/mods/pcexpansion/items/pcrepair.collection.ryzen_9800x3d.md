---
item_id: 'pcrepair.collection.ryzen_9800x3d'
mod: 'pcexpansion'
title: ''
usage:
  - type: 'showcase'
    text: '放进收藏柜展示后：本 Mod 的 CPU 玩家出售价值 +20%，整机出售时 CPU 占的那部分份额同样算；盒装收藏品，不能装机。'
    source: '据 CollectionBenefits.cs:124-134、MarketQuoteRuntime.cs:220、Localization/zh.csv:115'
  - type: 'limit'
    text: '每个新盲盒只判定一次：首次取得 T4 盲盒时固定额外 8% 概率出这件，第 8 次有效机会保底；没卖出去的库存盒不计数，开箱与读档都不重抽。'
    source: '据 CollectionEarningRules.cs:15-25、CollectionEarningRules.cs:30-33、CollectionProgress.cs:66-81、Localization/zh.csv:113'
  - type: 'use'
    text: '取出不收费，CPU 回到工作间储物箱，售价加成随即失效；盒装配件只是外观，装不到机器主板上。'
    source: '据 CollectionRoomAdapter.cs:87、CollectionRoom.cs:30-40、NativeItemCodec.cs:627-631'
sources:
  - source: 'T4 盲盒首开奖励'
    detail: '第 20 天起，第一次取得新的 T4 盲盒（未拆封的 T4 机箱）时固定额外 8% 出这件；第 8 次有效机会保底。（据 CollectionEarningRules.cs:30-33、CollectionProgress.cs:216-233、Localization/zh.csv:113）'
    probability: '首次判定 8%，第 8 次有效机会保底'
related:
  - 'pcrepair.collection.rtx6000_ada'
  - 'pcrepair.collection.bridal_miku'
  - 'pcrepair.collection.sponsor_4070'
notes: '价格固定为 0，是收藏品而不是可卖商品；占收藏柜 2×2 格。数据里没有配件品类，也没有 CPU 标签，整机报价里不会把它当 CPU 份额。（据 CollectionItemDefinitions.cs:204、CollectionCatalog.cs:43、CollectionHardwareProfiles.cs:14-20）'
---
