---
item_id: 'visual_probe_20261031_three.04_soy_paste'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 450, 豆粉调制的即食糊, 非罐头非肉类; 品类 FOOD / PROCESSED_FOOD / TREAT, 撕开包装直接吃, 售价在本包里属低价档'
    source: '据 ItemCatalog.cs:137-142、ItemCatalog.cs:2070'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 20, 占 2×3 的软袋; 顾客买走按原版 FOOD 流程结算, 适合当低价位货架品'
    source: '据 ItemCatalog.cs:136-140、ItemCatalog.cs:2058-2063'
  - type: 'use'
    text: '包装按纸盒/软包装处理(Canned=false, AudioKind=0), 拿起放下走 InitCartonBox 音效; Chill=false, mod 不额外加可冷藏标记'
    source: '据 ItemCatalog.cs:141,146-147、ItemCatalog.cs:2095-2098、ChillablePatch.cs:5-11'
sources:
  - source: '食物商贩换货'
    detail: '食物商贩上门报价时按配平把原版单件食物换成本包食物, 具体抽到哪件看 Weight; 这件 Weight 12, 在池里偏高, 与 23 块的 06_curry_tofu_bar 同为 12(据 VendorSpawning.cs:401-475、BalancePolicy.cs:11-21、NpcOrdinaryPool.cs:10-22、ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(mod 与原版数量持平时)'
  - source: 'F9 调试刷出'
    detail: '测试版可在 F9 菜单的 Spawn 下按「Food / Instant Soy Nutrient Paste」直接刷一件, 未退役物品才会有这个入口(据 ItemModule.cs:38-50、ItemModule.cs:78-120)'
related:
  - 'visual_probe_20261031_three.06_curry_tofu_bar'
  - 'visual_probe_20261031_three.kang_tao_mapo_tofu'
  - 'visual_probe_20261031_three.08_rammmmen'
  - 'visual_probe_20261031_three.09_militech_mre_expired'
notes: '价格 20, 占 2×3 格(宽 2 × 高 3), 热量 450, 非罐头非肉类(Canned=false, Meat=false), 商贩池权重 12; Chill=false. 20 的售价在食品里属低价档, 与 08_rammmmen 的 22、06_curry_tofu_bar 的 23 接近; 更便宜的是 15-19 的几件饮品与切片(据 ItemCatalog.cs:130-147、ItemDef.cs:43-53).'
---
