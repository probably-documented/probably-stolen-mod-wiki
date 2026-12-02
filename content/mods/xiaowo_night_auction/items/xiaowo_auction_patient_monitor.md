---
item_id: 'xiaowo_auction_patient_monitor'
mod: 'xiaowo_night_auction'
usage:
  - type: 'sell'
    text: '卖给夜拍医疗采购员:6200 在医疗普通货里偏高,单件成交就落进熟客档(+3%);未建立合作时对方预算只有 100000,这类高值设备一次只能走一两件'
    source: '据 AuctionMerchants.cs:132-138,196-205;AuctionMerchantRules.cs:7-51;AuctionMerchantRelations.cs:109-138'
  - type: 'trade'
    text: '当赠礼送出按 6200 计入医疗累计额:两件 12400 进合作伙伴档(+6%),五件 31000 直接到核心伙伴(+10%)'
    source: '据 AuctionMerchantRelations.cs:155-170,197-272;AuctionMerchantRules.cs:7-51'
  - type: 'limit'
    text: '开不了机也做不了诊断:junk 模板没有电源、监护或治疗回调,双击没有界面;图标只是旧医院设备的样子'
    source: '据 AuctionExclusiveSpec.cs:27;AuctionExclusiveFactory.cs:108-123,138-222'
  - type: 'story'
    text: '持有即记入藏品收集册的医疗栏,集齐医疗 17 件领 2000¢,全册领 5000¢;描述里的收藏价值只是设定,奖励按分类条数算'
    source: '据 AuctionCollection.cs:26-57,93-117'
sources:
  - source: '夜拍集装箱'
    detail: '医疗箱的候选货物(tier 1),三档会场都能出;6200 刚好越过新手场 6000 的最后一档门槛,新手场是第 5 档(权重 1,最高稀有),中级场第 4 档(5),高级场第 3 档(20)(据 AuctionLootRules.cs:13-26,37-115)'
related:
  - 'xiaowo_auction_organ_case'
  - 'xiaowo_auction_plasma_cooler'
  - 'xiaowo_auction_blood_filter'
  - 'xiaowo_auction_diagnostic_probe'
  - 'xiaowo_auction_container'
notes: '价格 6200,占 2×2 格;类型 MEDICAL,tier 1;原生模板 junk,不可堆叠、单位 1;6200 让它在新手场的稀有度反而比中高级场更高(据 AuctionNewItems.cs:16;AuctionLootRules.cs:13-26;AuctionExclusiveFactory.cs:147-148)。'
---
