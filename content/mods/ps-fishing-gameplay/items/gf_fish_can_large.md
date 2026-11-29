---
item_id: 'gf_fish_can_large'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '用大空罐头封装更多整鱼或鱼肉：内部 6×4，加工固定跨 2 天，消耗空罐；评分规则与小鱼罐头相同，罐身价值 10 也算进材料总值'
    source: '据 TackleShop/FishCanRuntime.cs:80-100; TackleShop/FishCanBatchCore.cs:24-78; Fishing.Items.can.json:75-90'
  - type: 'eat'
    text: '熟食，热量取封装批次的总热量；未灌装的大罐模板同样只有 1 千卡，带肉类与罐头标记，不叠加'
    source: '据 TackleShop.Mod.Items.Canning/CanProduct.cs:25,48-69; Fishing.Items.can.json:75-90'
  - type: 'sell'
    text: '售价按材料总值乘评分加成（评分 1–5 对应 +10% 到 +50%）；装得越满、鱼种越对路，材料总值越高，超过 1000 还会变成 LUXURY_ITEM'
    source: '据 TackleShop/FishCanBatchCore.cs:42-78; TackleShop.Mod.Items.Canning/CanProduct.cs:31-35'
  - type: 'use'
    text: '放上罐头架收纳或陈列；同架也放得下空罐与腌制鱼肉'
    source: '据 TackleShop/CannedRackNativeRuntime.cs:50-63'
sources:
  - source: '罐头加工（大罐封装）'
    detail: '把大空罐头放进罐头加工：6×4 内部、2 天完成、消耗罐体；整鱼与鱼肉都能投，鱼卵与鱼苗会被拒绝；小鱼罐头容量更小，装不下的大鱼要走大罐（据 TackleShop/FishCanRuntime.cs:80-100; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-133）'
related:
  - 'gf_empty_can_large'
  - 'gf_fish_can_small'
  - 'gf_canned_goods_rack'
  - 'gf_salted_fish'
notes: '基础价 10（空罐模板与商店结算用），占 3×1 格，类型 FOOD，带 GF_CANNED_STORAGE；成品价值、重量、热量按批次重写，价值超 1000 时为 LUXURY_ITEM，且不叠加（据 Fishing.Items.can.json:75-90; TackleShop.Mod.Items.Canning/CanProduct.cs:31-67）'
---
