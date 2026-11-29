---
item_id: 'gf_fish_can_small'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '用小空罐头封装整鱼或鱼肉：内部 4×3，加工固定跨 2 天，消耗空罐；调料最多两种且必须同一腌法，整鱼与鱼肉按鱼种适性、调料数与是否混鱼计分'
    source: '据 TackleShop/FishCanRuntime.cs:80-100; TackleShop/FishCanBatchCore.cs:24-78; TackleShop.Mod.Items.Canning/CanInputReader.cs:49-133'
  - type: 'eat'
    text: '熟食，热量取封装批次的总热量；未灌装的模板只有 1 千卡，带肉类与罐头标记，不能叠加'
    source: '据 TackleShop.Mod.Items.Canning/CanProduct.cs:25,48-69; Fishing.Items.can.json:26-44'
  - type: 'sell'
    text: '售价按材料总值乘评分加成：评分 1–5 对应 +10% 到 +50%，罐身自己的 5 信用点也算进材料总值；成品价值超过 1000 还会挂 LUXURY_ITEM'
    source: '据 TackleShop/FishCanBatchCore.cs:42-78; TackleShop.Mod.Items.Canning/CanProduct.cs:31-35'
  - type: 'use'
    text: '放上罐头架收纳或陈列，架子只收带 GF_CANNED_STORAGE 的东西'
    source: '据 TackleShop/CannedRackNativeRuntime.cs:50-63'
sources:
  - source: '罐头加工（空罐封装）'
    detail: '把小空罐头放进罐头加工：4×3 内部、2 天完成、消耗罐体；整鱼与鱼肉都能投，鱼卵与鱼苗会被拒绝，空罐本身的价值 5 计入材料总值（据 TackleShop/FishCanRuntime.cs:80-100; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-133; TackleShop/FishCanBatchCore.cs:70-78）'
related:
  - 'gf_empty_can_small'
  - 'gf_fish_can_large'
  - 'gf_canned_goods_rack'
  - 'gf_oil_packed_fish'
notes: '基础价 5（空罐模板与商店结算用），占 1×1 格，类型 FOOD，带 GF_CANNED_STORAGE；成品价值、重量、热量按批次重写，价值超 1000 时为 LUXURY_ITEM，且不叠加（据 Fishing.Items.can.json:26-44; TackleShop.Mod.Items.Canning/CanProduct.cs:31-67）'
---
