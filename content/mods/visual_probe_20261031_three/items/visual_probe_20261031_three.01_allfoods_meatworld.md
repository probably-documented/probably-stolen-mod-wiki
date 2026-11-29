---
item_id: 'visual_probe_20261031_three.01_allfoods_meatworld'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 750, 罐头肉类食物; 带 FOOD / PROCESSED_FOOD / TREAT 三类, 开罐即食, 走原版进食流程'
    source: '据 ItemCatalog.cs:348-353、ItemCatalog.cs:2070'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 32, 占 2×2 格的标准罐头盒, 顾客买走后按原版 FOOD 流程结算'
    source: '据 ItemCatalog.cs:347-351、ItemCatalog.cs:2058-2063'
  - type: 'use'
    text: '包装按罐头初始化(Canned=true): 拿起放下的音效走 InitCannedFood 而不是纸盒; Chill=false, 机器冰箱的冷藏判定不会被这件改动'
    source: '据 ItemCatalog.cs:352、ItemCatalog.cs:2091-2093、ChillablePatch.cs:5-11'
sources:
  - source: '食物商贩换货'
    detail: '拾荒者食物摊、小偷食物摊、拾荒者杂货摊上门报价时, mod 会把部分原版单件 FOOD/BREVAGE 报价替换成本包食物: 同一次上门先轮流补 mod 货, 两边数量追平后随机二选一, 再按 Weight 加权抽具体一件; 这件 Weight 12, 属于池里较高的一档(据 VendorSpawning.cs:401-475、BalancePolicy.cs:11-21、NpcOrdinaryPool.cs:10-22、ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(mod 与原版数量持平时)'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / All Foods Meat World Canned Synthetic Meat Paste」直接刷一件到背包; 只有未退役的物品注册这个入口, 背包放不下时余量会被销毁(据 ItemModule.cs:38-50、ItemModule.cs:78-120)'
related:
  - 'visual_probe_20261031_three.01_all_foods_meat_delight'
  - 'visual_probe_20261031_three.02_eezybeef_classic'
  - 'visual_probe_20261031_three.03_eezybeef_real'
  - 'visual_probe_20261031_three.ingredient_allfoods_margarine'
notes: '价格 32, 占 2×2 格(宽 2 × 高 2), 热量 750, 罐头肉类(Canned=true, Meat=true), 商贩池权重 12; Chill=false. 与已退役的 01_all_foods_meat_delight 同属全食品品牌的肉食线, 但那件是非罐头、热量 650 的另一条定义(据 ItemCatalog.cs:341-358、ItemDef.cs:43-53).'
---
