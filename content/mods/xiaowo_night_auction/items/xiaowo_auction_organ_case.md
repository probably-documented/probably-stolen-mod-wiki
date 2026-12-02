---
item_id: 'xiaowo_auction_organ_case'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍医疗采购员:本件靠 MEDICAL 类型和医疗收购 id 清单成交,收购价随赠礼累计额上浮 0/3/6/10%;4200 的货值单件就过 3000 的熟客线(+3%)'
    source: '据 AuctionMerchants.cs:132-138,196-205;AuctionMerchantRules.cs:7-40;AuctionMerchantRelations.cs:109-138'
  - type: 'trade'
    text: '当赠礼交给医疗采购员时按 4200 计入累计额:一件进熟客档,三件累计 12600 才到合作伙伴(+6%,到访预算 150000);送出的匣子会被销毁'
    source: '据 AuctionMerchantRelations.cs:155-170,197-272;AuctionMerchantRules.cs:7-51'
  - type: 'limit'
    text: '名字叫保存匣却不是容器:原生模板是 junk,生成时只写入名称、价值、标签和 2×2 外形,没有箱格也没有取物回调,双击打不开,装不了器官'
    source: '据 AuctionExclusiveSpec.cs:27;AuctionExclusiveFactory.cs:108-123,138-222'
  - type: 'story'
    text: '持有即记入藏品收集册的医疗栏;该栏共 17 件,集齐领 2000¢,全册 5000¢,记录只看是否经手过,卖掉也不会撤'
    source: '据 AuctionCollection.cs:26-57,93-117'
sources:
  - source: '夜拍集装箱'
    detail: '医疗箱的候选货物(tier 1),新手 / 中级 / 高级三档会场都能出;4200 在新手场是第 4 档(权重 5),中级与高级场升到第 3 档(20),中高级场更容易抽到(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:13-26,37-115)'
related:
  - 'xiaowo_auction_organ_matrix'
  - 'xiaowo_auction_plasma_cooler'
  - 'xiaowo_auction_patient_monitor'
  - 'xiaowo_auction_blood_filter'
  - 'xiaowo_auction_container'
notes: '价格 4200,占 2×2 格;类型 MEDICAL,tier 1;原生模板 junk,不可堆叠、单位数量固定 1;图标走专属图集而不是原版贴图(据 AuctionExclusiveCatalog.cs:196;AuctionExclusiveFactory.cs:147-148,203)。'
---
