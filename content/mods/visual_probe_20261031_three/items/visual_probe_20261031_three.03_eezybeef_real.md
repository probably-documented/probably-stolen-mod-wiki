---
item_id: 'visual_probe_20261031_three.03_eezybeef_real'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 800, 罐头蛋白块, 带肉类标记; FOOD / PROCESSED_FOOD / TREAT 三类齐全, 开罐即食, 无需加热'
    source: '据 ItemCatalog.cs:391-396、ItemCatalog.cs:2070'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 34, 2×2 罐头; 顾客买走后按原版 FOOD 流程结算'
    source: '据 ItemCatalog.cs:390-394、ItemCatalog.cs:2058-2063'
  - type: 'use'
    text: '包装按罐头处理(Canned=true), 音效走 InitCannedFood; Chill=false, 机器冰箱的可冷藏判定保持原版结果, mod 不额外放宽'
    source: '据 ItemCatalog.cs:395、ItemCatalog.cs:2091-2093、ChillablePatch.cs:5-11'
sources:
  - source: '食物商贩换货'
    detail: '食物商贩上门报价时, 原版的单件 FOOD/BREVAGE 有约一半机会被换成本包食物, 具体抽到哪件按 Weight 加权; 这件 Weight 10, 与同池多数食物持平(据 VendorSpawning.cs:401-475、BalancePolicy.cs:11-21、NpcOrdinaryPool.cs:10-22、ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(mod 与原版数量持平时)'
  - source: 'F9 调试刷出'
    detail: '测试版可在 F9 菜单的 Spawn 下按「Food / EezyBeef “Real Beef Flavor” Canned Protein Chunks」刷一件; 未退役物品才有这个入口(据 ItemModule.cs:38-50、ItemModule.cs:78-120)'
related:
  - 'visual_probe_20261031_three.02_eezybeef_classic'
  - 'visual_probe_20261031_three.03_eezybeef'
  - 'visual_probe_20261031_three.04_kangtao_curry'
  - 'visual_probe_20261031_three.15_kangtao_synth_sausage'
notes: '价格 34, 占 2×2 格(宽 2 × 高 2), 热量 800, 罐头肉类(Canned=true, Meat=true), 商贩池权重 10; Chill=false. 轻松牛肉里现役的只剩这件, 已退役的是肉糜罐头 02_eezybeef_classic 与整块合成牛肉 03_eezybeef(据 ItemCatalog.cs:384-401、ItemDef.cs:43-53).'
---
