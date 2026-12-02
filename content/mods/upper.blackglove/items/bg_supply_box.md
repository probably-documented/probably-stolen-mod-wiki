---
item_id: 'bg_supply_box'
mod: 'upper.blackglove'
usage:
  - type: 'use'
    text: '补给品商人上门时摆在前柜台，按 888 买下；箱子上着 LOCK_ID_SUP 锁，要用一次性钥匙卡（补给，supply_card_u）才能打开.'
    source: '据 SupplyMerchant.cs:25-27、214-222、1068-1115'
  - type: 'use'
    text: '打开后里面是 6-8 件基础价值不低于 150 的货；每件有 5% 是黄金宾邦、约 1% 是稀有礼帽；拿空后不会再补货.'
    source: '据 SupplyMerchant.cs:239-286、996-1023'
  - type: 'sell'
    text: '空箱按 30 的价值回收.'
    source: '据 SupplyBoxBaseValuePatch.cs:12-22、SupplyMerchant.cs:29'
sources:
  - source: '补给品商人'
    detail: '打电话约商人（271 或 193896）后次日上门，每次在前柜台摆 1 个装好货的箱子，标价 888.(据 SupplyMerchant.cs:27、1068-1115)'
  - source: '数据'
    detail: '价格 888、占 6×4 格；描述写「四到六件」，源码是 6 + 随机 0..2 = 6-8 件.(据 SupplyMerchant.cs:262)'
related:
  - 'bg_rare_hat'
  - 'bg_golden_idol'
  - 'bg_sudoku_note'
notes: '价格 888、占 6×4 格；空箱价值 30。钥匙卡 supply_card_u 是本体物品；描述里的「四到六件」与源码的 6-8 件不一致，以源码为准。'
---
