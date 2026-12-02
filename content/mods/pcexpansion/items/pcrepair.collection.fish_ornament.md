---
item_id: 'pcrepair.collection.fish_ornament'
mod: 'pcexpansion'
title: ''
usage:
  - type: 'showcase'
    text: '放进收藏室展柜后生效：食物买家生成时的最终预算 +50%，结果向下取整；已经生成或正在排队的顾客不重算，所以要在他们来之前摆好。'
    source: '据 CollectionBenefits.cs:186-196、CollectionFoodBuyer.cs:25-33、Localization/zh.csv:47'
  - type: 'use'
    text: '取出不收费：近景点「取出」后鱼跃回到工作间储物箱，之后生成的买家预算回到原值，已经生成或排队的不重算；要再吃加成得先存进工作间，再放回同一个展位。展柜只认完好的藏品，破损状态不生效。'
    source: '据 CollectionRoomAdapter.cs:87、CollectionRoom.cs:30-40、Localization/zh.csv:132-134、Localization/zh.csv:154'
sources:
  - source: '阿夜赠送'
    detail: '取得店铺产权后的次日开店时，收藏商人阿夜上门把鱼跃送给玩家；错过首访，之后开店仍可领。柜台交易区放不下时，他会在下一次带货来访时补送，来源记录不会丢。（据 CollectionBusinessRuntime.cs:1056、CollectionBusinessRuntime.cs:2636-2653、Localization/zh.csv:45）'
    probability: '唯一来源'
related:
  - 'pcrepair.collection.blue_fish'
  - 'pcrepair.collection.jiang_bai_hat'
  - 'pcrepair.collection.limited_coin'
notes: '价格固定为 0，是收藏品而不是可卖商品；占收藏柜 3×2 格。加成只认「已取得、完好、正在陈列」三个条件，取出或破损都不生效。（据 CollectionItemDefinitions.cs:204、CollectionCatalog.cs:49、CollectionBenefits.cs:245-249）'
---
