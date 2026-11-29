---
item_id: 'pcrepair.collection.seven_dreams'
mod: 'pcexpansion'
title: ''
usage:
  - type: 'use'
    text: '取得后在电话簿里永久解锁 0512（黄油工作室），可以无限次重拨；不要求陈列。拨通后播放对白，点「确定」只是关掉对话，藏品本身不会消失。'
    source: '据 CollectionPhoneSession.cs:83、CollectionPhoneSession.cs:103-120、Localization/zh.csv:76-79、Localization/zh.csv:119'
  - type: 'showcase'
    text: '放进收藏柜只作陈列，没有任何数值效果；展不展示都不影响 0512 的解锁。'
    source: '据 CollectionBenefits.cs:245-249、Localization/zh.csv:119'
  - type: 'limit'
    text: '线索要求「曾取得至少 10 种完整藏品」，是 EverIntact 计数，不看当前是否陈列；条件满足后由下层装机佬一次性转交，不会重复给。'
    source: '据 CollectionQuestRules.cs:72、CollectionBusinessRuntime.cs:1477、CollectionBusinessRuntime.cs:1494'
sources:
  - source: '下层装机佬转交'
    detail: '第 55 天起、曾取得至少 10 种完整藏品后，下层装机佬会在对话里转交一只未署名封盒，确认后藏品送到柜台；这是唯一来源。（据 CollectionQuestRules.cs:67-76、CollectionBusinessRuntime.cs:1460-1484、Localization/zh.csv:117）'
    probability: '唯一来源'
related:
  - 'pcrepair.collection.golden_xiya'
  - 'pcrepair.collection.sponsor_4070'
  - 'pcrepair.collection.blue_fish'
notes: '价格固定为 0，是收藏品而不是可卖商品；占收藏柜 2×3 格。计数用的是「曾经完好」的藏品种类，之后取出或不陈列也仍然算。（据 CollectionItemDefinitions.cs:204、CollectionCatalog.cs:50、CollectionBusinessRuntime.cs:1494）'
---
