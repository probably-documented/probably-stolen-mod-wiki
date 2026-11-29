---
item_id: 'visual_probe_20261031_three.13_locust_pepperoni_pizza'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 600, 蝗虫蛋白辣肠铺面的披萨, 占 2×3; 品类只有 FOOD / TREAT, Canned=false 且 Meat=false, 蝗虫蛋白没有走肉类标记, 直接吃即可'
    source: '据 ItemCatalog.cs:284-290、ItemCatalog.cs:2070'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 28, 占 2×3 格; 售价由 unitValue 决定, mod 的换货钩子只作用于商贩进货报价, 不影响上柜后的交易流程'
    source: '据 ItemCatalog.cs:284、ItemCatalog.cs:2058-2063、ItemCatalog.cs:2082'
  - type: 'mod'
    text: '货源只有换货与调试: 它不在康陶食品的 25 种成品名单里, 食物商贩上门报价时才会被抽到; 测试版还能用 F9 的 Spawn 菜单直接刷一件'
    source: '据 NpcStock.cs:11-16、VendorSpawning.cs:401-475、ItemModule.cs:38-50'
sources:
  - source: '食物商贩换货'
    detail: '顾客带单件原版 FOOD/BREVAGE 报价时, 补丁按 mod 与原版件数配平决定是否替换: mod 件数少于原版就继续换, 相等时掷硬币, 多于原版就停手. 抽中的物品再按 Weight 加权; 这件 Weight 10, 属于披萨与合成香肠所在的中档(据 VendorSpawning.cs:76-99,401-475、BalancePolicy.cs:11-21、NpcOrdinaryPool.cs:10-22、ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(件数持平时)'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Locust Pepperoni Pizza」刷一件到背包; 背包放不下时余量会被销毁, 退役物品不注册这个入口(据 ItemModule.cs:38-50、ItemModule.cs:78-120)'
related:
  - 'visual_probe_20261031_three.14_artichoke_avocado_pizza'
  - 'visual_probe_20261031_three.buck_a_slice'
  - 'visual_probe_20261031_three.15_kangtao_synth_sausage'
  - 'visual_probe_20261031_three.04_kangtao_curry'
notes: '价格 28, 占 2×3 格(宽 2 × 高 3), 热量 600, 非罐头非肉类(Canned=false, Meat=false), 商贩池权重 10; Chill=false, IsDrink=false. 两张披萨里它便宜 2 元、热量高 50, 也是唯一在描述里点名肉食盛宴的那张; 对比 19 元 450 卡的 buck_a_slice, 它属于披萨线的中档(据 ItemCatalog.cs:276-296、ItemCatalog.cs:18-36、ItemDef.cs:43-53).'
---
