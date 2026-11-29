---
item_id: 'pcrepair.collection.limited_coin'
mod: 'pcexpansion'
title: ''
usage:
  - type: 'showcase'
    text: '放进收藏柜展示后：所有币种的手动买入、手动卖出与自动出售都免 1% 交易手续费；矿池收费和滑点照旧收取。'
    source: '据 CollectionBenefits.cs:184、ServerRoomTradeMath.cs:64-71、Localization/zh.csv:62'
  - type: 'limit'
    text: '领取入口只在服务器机房的交易页：条件没满足时按钮不亮，领取后按钮文字换成「纪念币已领取」，全存档只有这一枚。'
    source: '据 ServerRoomView.cs:5147-5152、Localization/zh.csv:16-17'
  - type: 'use'
    text: '取出不收费，硬币从展位回到工作间储物箱，1% 手续费随即恢复；它只影响币市交易，不减免矿池费用。'
    source: '据 CollectionRoomAdapter.cs:87、CollectionRoom.cs:30-40、Localization/zh.csv:62'
sources:
  - source: '服务器机房领取'
    detail: '第 30 天起，累计 7 个真正产币的经营夜、并且自主挖出过 3 种币之后，服务器机房交易页的「早期矿工纪念领取」按钮才点亮；领取后不会再给第二枚。（据 CollectionAcquisition.cs:37-47、CollectionBusinessRuntime.cs:2196-2210、ServerRoomView.cs:5147-5152、Localization/zh.csv:60）'
    probability: '唯一来源'
related:
  - 'pcrepair.collection.rtx6000_ada'
  - 'pcrepair.collection.sponsor_4070'
  - 'pcrepair.collection.bridal_miku'
notes: '价格固定为 0，是收藏品而不是可卖商品；占收藏柜 1×1 格。只统计实际有产出币的经营夜，空转的夜晚不计入 7 天。（据 CollectionItemDefinitions.cs:204、CollectionCatalog.cs:47、CollectionBusinessRuntime.cs:2196-2210）'
---
