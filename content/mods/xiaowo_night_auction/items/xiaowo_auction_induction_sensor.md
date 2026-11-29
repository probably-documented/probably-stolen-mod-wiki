---
item_id: 'xiaowo_auction_induction_sensor'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍工程承包商:本件带 TOOL 标签,工程商人的收购标签清单里有 TOOL,2800 的货值按累计赠礼上浮 0/3/6/10%,单件就能吃掉未建立合作时 10 万预算的 2.8%'
    source: '据 AuctionMerchants.cs:127-138,196-205;AuctionMerchantRules.cs:31-51'
  - type: 'order'
    text: '接工程类采购委托时一件算 1 件进度;第 3、6、9…周出现的「指定 1 件一级物品」单会在工程类 12 件一级货里随机点名,被点到时要卖 1 件给工程承包商(指定单只收 1 件,返点上限 2500)'
    source: '据 AuctionCommissions.cs:34-40;AuctionOrderRules.cs:34-40,52-60'
  - type: 'limit'
    text: '是 TOOL 但不是工业校准仪:解除模组卡死要校准仪,修受损模组要三件可维修材料,本件两样都不占;源码也没有把它接进自动化设备的交互,拿在手里只是个探头'
    source: '据 AuctionItemLinkRules.cs:8-20,47-58,109-122;AuctionExclusiveCatalog.cs:248-289'
  - type: 'story'
    text: '持有即记入藏品收集册的工程栏;该栏 17 件,集齐领 2000¢,全册 5000¢'
    source: '据 AuctionCollection.cs:26-36,83-117'
sources:
  - source: '夜拍集装箱'
    detail: '工程箱的候选货物(tier 1),三档会场都进池;2800 在新手场(阈值 50/250/1000/6000)已经越过 1000,落进抽货权重 5 的档,到中级场是权重 20,高级场因为 2800 还没到 3000 的阈值线,反倒是权重 60 最好出的那一档(据 AuctionCatalog.cs:240-280,300-311;AuctionLootRules.cs:13-26,37-137)'
related:
  - 'xiaowo_auction_calibrator'
  - 'xiaowo_auction_precision_gears'
  - 'xiaowo_auction_hydraulic_coupling'
  - 'xiaowo_auction_control_core'
  - 'xiaowo_auction_container'
notes: '价格 2800,占 2×1 格;类型 TOOL,tier 1,原生模板 junk;不可堆叠、单位数量为 1(据 AuctionNewItems.cs:44;AuctionExclusiveSpec.cs:21-27;AuctionExclusiveFactory.cs:147-148);当赠礼送出按 2800 计入工程累计额,离 3000 的熟客线还差 200,单件送不出第一档。'
---
