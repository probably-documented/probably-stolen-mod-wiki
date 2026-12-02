---
item_id: 'ani_dogecoin'
mod: 'ani_companion'
usage:
  - type: 'sell'
    text: '愿意收违禁品的客人都会自动获得 VIRTUAL_CURRENCY 收购标签，可以直接按当天市价卖给他们；投机客同样收'
    source: '据 AniSpeculator.cs:50-78'
  - type: 'sell'
    text: '周二后门来的黑市商人按基础价 1.15 倍收，再叠违禁等级加成与当天市价修正，狗狗币固定按高等级违禁品算'
    source: '据 AniChargingRoom.cs:189-216、AniChargingRoom.cs:128-138'
  - type: 'limit'
    text: '矿机线解锁后每天开店会掷一次行情，VIRTUAL_CURRENCY 的议价在 -60% 到 +60% 之间浮动且只持续当天，同一天卖和隔天卖价差很大；币本身不能当普通货币直接付款'
    source: '据 AniDogeMarket.cs:56-134、AniDogeMarket.cs:136-174；AniMiner.cs:386'
sources:
  - source: '矿机夜间结算'
    detail: '矿机插好显卡并供电后，每晚按「总算力 × 0.073」产出，小数折成 0 到 999 的进度，满 1000 出 1 枚，直接落进矿机的产出槽'
    probability: '每晚最多 12 枚；插满 4 张旗舰卡约 11.7 枚/天（据 AniMiner.cs:510-617、AniMiner.cs:74、AniMiner.cs:62）'
related:
  - 'ani_miner'
  - 'ani_gpu_scrap'
  - 'ani_gpu_industrial'
  - 'ani_gpu_flagship'
notes: '单价 38、占 1×1，物品类型是 VIRTUAL_CURRENCY，并按违禁品登记（据 AniMiner.cs:379-389；data 形状 1×1）。'
---
