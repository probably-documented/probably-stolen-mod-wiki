---
item_id: 'pcrepair.collection.rtx6000_ada'
mod: 'pcexpansion'
title: ''
usage:
  - type: 'showcase'
    text: '放进收藏柜展示后：本 Mod 的 GPU 玩家出售价值 +20%，整机出售时 GPU 占的那部分份额同样算；盒装收藏品，不能装机。'
    source: '据 CollectionBenefits.cs:136-146、MarketQuoteRuntime.cs:220、Localization/zh.csv:111'
  - type: 'limit'
    text: '每个新盲盒只判定一次：首次取得 T5 盲盒时固定额外 8% 概率出这件，没出就累计有效机会，第 8 次必得；没卖出去的库存盒不计数，开箱与读档都不重抽。'
    source: '据 CollectionEarningRules.cs:15-25、CollectionEarningRules.cs:34-43、CollectionProgress.cs:66-81、Localization/zh.csv:109'
  - type: 'use'
    text: '取出不收费，显卡回到工作间储物箱，GPU 售价加成随即失效；它只能陈列，装不进任何机器，也不能拆成配件。'
    source: '据 CollectionRoomAdapter.cs:87、CollectionRoom.cs:30-40、NativeItemCodec.cs:627-631'
sources:
  - source: 'T5 盲盒首开奖励'
    detail: '第 25 天起，第一次取得新的 T5 盲盒（未拆封的 T5 机箱）时固定额外 8% 出这件；第 8 次有效机会保底。首次取得的凭据会写进存档，之后开箱或读档都不会重抽。（据 CollectionEarningRules.cs:34-43、CollectionProgress.cs:216-233、CollectionProgress.cs:148-181、Localization/zh.csv:109）'
    probability: '首次判定 8%，第 8 次有效机会保底'
related:
  - 'pcrepair.collection.ryzen_9800x3d'
  - 'pcrepair.collection.sponsor_4070'
  - 'pcrepair.collection.bridal_miku'
notes: '价格固定为 0，是收藏品而不是可卖商品；占收藏柜 3×2 格。数据里没有 PCREPAIR_COMPUTER_SUPPLIES 品类，也没有显卡标签，所以和真显卡不同，它不会出现在配件筛选里。（据 CollectionItemDefinitions.cs:204、CollectionCatalog.cs:44、CollectionHardwareProfiles.cs:14-20）'
---
