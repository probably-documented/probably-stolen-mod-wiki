---
item_id: 'visual_probe_20261031_three.06_curry_tofu_bar'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 300, 压制豆腐裹咖喱调味, 非罐头非肉类; 品类只有 FOOD / TREAT, 没有 PROCESSED_FOOD, 即拿即吃'
    source: '据 ItemCatalog.cs:158-163、ItemCatalog.cs:2070'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 23, 3×1 的横条; 顾客买走按原版 FOOD 流程结算'
    source: '据 ItemCatalog.cs:157-161、ItemCatalog.cs:2058-2063'
  - type: 'use'
    text: '包装按纸盒/软包装处理(Canned=false, AudioKind=0), 音效走 InitCartonBox; Chill=false, mod 不额外给它加可冷藏标记'
    source: '据 ItemCatalog.cs:162,166-167、ItemCatalog.cs:2095-2098、ChillablePatch.cs:5-11'
sources:
  - source: '食物商贩换货'
    detail: '食物商贩上门报价时按配平把原版单件 FOOD/BREVAGE 换成本包食物, 再按 Weight 加权抽取; 这件 Weight 12, 与 04_soy_paste 一起属于低价高权重的一档(据 VendorSpawning.cs:401-475、BalancePolicy.cs:11-21、NpcOrdinaryPool.cs:10-22、ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(mod 与原版数量持平时)'
  - source: 'F9 调试刷出'
    detail: '测试版可在 F9 菜单的 Spawn 下按「Food / Curry Tofu Strips」刷一件; 只有未退役物品注册这个入口(据 ItemModule.cs:38-50、ItemModule.cs:78-120)'
related:
  - 'visual_probe_20261031_three.04_soy_paste'
  - 'visual_probe_20261031_three.kang_tao_mapo_tofu'
  - 'visual_probe_20261031_three.04_kangtao_curry'
  - 'visual_probe_20261031_three.08_rammmmen'
notes: '价格 23, 占 3×1 格(宽 3 × 高 1), 热量 300, 非罐头非肉类(Canned=false, Meat=false), 商贩池权重 12; Chill=false. 品类只标 FOOD / TREAT, 不像多数加工食品那样带 PROCESSED_FOOD; 咖喱味与 04_kangtao_curry 同主题但配料与品类都不同(据 ItemCatalog.cs:151-168、ItemDef.cs:43-53).'
---
