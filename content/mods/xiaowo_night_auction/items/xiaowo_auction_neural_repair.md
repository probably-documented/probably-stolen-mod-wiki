---
item_id: 'xiaowo_auction_neural_repair'
mod: 'xiaowo_night_auction'
usage:
  - type: 'use'
    text: '双击使用,按原版 Synaprest 药剂随机解除一种成瘾;效果、可用性与使用后消耗全部复制自原版 black_injector 模板(本件把 native:SynaprestInjector 映射到它)'
    source: '据 AuctionItemLinkRules.cs:30-31,111-112;AuctionItemLinks.cs:67-76,95-104'
  - type: 'limit'
    text: '用之前必须先有瘾:没有成瘾时原版可用性回调直接判否,双击无效也不消耗;它只随机解一种,不是一次清空,多种成瘾要备多支'
    source: '据 AuctionItemLinkRules.cs:111;AuctionItemLinks.cs:92-104'
  - type: 'sell'
    text: '卖给夜拍医疗采购员:本件带 MEDICAL,5800 的货值按累计赠礼上浮 0/3/6/10%;自己用不上时是医疗类里好出手的中档货'
    source: '据 AuctionMerchants.cs:127-138,196-205;AuctionMerchantRules.cs:31-51'
  - type: 'story'
    text: '持有即记入藏品收集册的医疗栏;该栏 17 件,集齐领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,83-117'
sources:
  - source: '夜拍集装箱'
    detail: '医疗箱的候选货物(tier 1),三档会场都进池;5800 在新手场(阈值 1000/6000)落在抽货权重 5 的档,在中级场与高级场都是权重 20 的中段价位,三档都能见到(据 AuctionCatalog.cs:240-280,300-311;AuctionLootRules.cs:13-26,37-137)'
related:
  - 'xiaowo_auction_nano_suture'
  - 'xiaowo_auction_rescue_salts'
  - 'xiaowo_auction_field_dressing'
  - 'xiaowo_auction_hemostatic_foam'
  - 'xiaowo_auction_container'
notes: '价格 5800,占 2×2 格;类型 MEDICAL,tier 1;原生模板是原版 black_injector(据 AuctionItemLinkRules.cs:30-31;AuctionItemLinks.cs:69);不可堆叠、单位数量为 1(据 AuctionExclusiveFactory.cs:147-148);当赠礼送出按 5800 计入医疗累计额,过熟客线(+3%),离 10000 还差 4200。'
---
