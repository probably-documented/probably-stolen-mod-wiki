---
item_id: 'xiaowo_auction_plasma_cooler'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍医疗采购员:按 MEDICAL 类型进收购清单,3900 的货值单件就过 3000 熟客线(+3%),累计到 10000 / 25000 再升到 +6% / +10%'
    source: '据 AuctionMerchants.cs:132-138,196-205;AuctionMerchantRules.cs:7-40;AuctionMerchantRelations.cs:109-138'
  - type: 'trade'
    text: '当赠礼送出按 3900 计入医疗累计额:一件进熟客档,再配一件器官保存匣(4200)累计 8100,还差 1900 才到 10000 的合作伙伴线'
    source: '据 AuctionMerchantRelations.cs:155-170,197-272;AuctionMerchantRules.cs:7-51'
  - type: 'limit'
    text: '只是外观像冷藏箱的货物:原生模板 junk,没有温控、保鲜或装血浆的逻辑,双击不会开箱,也不能像集装箱那样摆货'
    source: '据 AuctionExclusiveSpec.cs:27;AuctionExclusiveFactory.cs:108-123,138-222'
  - type: 'story'
    text: '持有即记入藏品收集册的医疗栏;医疗 17 件全齐领 2000¢,全册 68 件再领 5000¢'
    source: '据 AuctionCollection.cs:26-57,93-117'
sources:
  - source: '夜拍集装箱'
    detail: '医疗箱的候选货物(tier 1),三档会场都能出;3900 在新手场是第 4 档(权重 5),中级与高级场是第 3 档(20),属于中高级场的常见档位(据 AuctionCatalog.cs:240-280;AuctionLootRules.cs:13-26,37-115)'
related:
  - 'xiaowo_auction_organ_case'
  - 'xiaowo_auction_patient_monitor'
  - 'xiaowo_auction_blood_filter'
  - 'xiaowo_auction_organ_matrix'
  - 'xiaowo_auction_container'
notes: '价格 3900,占 2×2 格;类型 MEDICAL,tier 1;原生模板 junk,不可堆叠、单位数量固定 1(据 AuctionNewItems.cs:15;AuctionExclusiveFactory.cs:147-148)。'
---
