---
item_id: 'visual_probe_20261031_three.kang_tao_mapo_tofu'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 600, 3×2 的整盒豆腐; 品类只有 FOOD / TREAT, 没有 PROCESSED_FOOD, 描述里的合成肉末也没有让 Meat 变真(Meat=false)'
    source: '据 ProbableFoodPack/ItemCatalog.cs:41-61、ProbableFoodPack/ItemCatalog.cs:2070'
  - type: 'sell'
    text: '柜台标价取 d.Value = 47, 在普通食物里属偏高价, 仍低于 98 的军用口粮与 55-68 的几件甜品; 3×2 的盒子摆柜台比较占位'
    source: '据 ProbableFoodPack/ItemCatalog.cs:47-58、ProbableFoodPack/ItemCatalog.cs:2058-2063'
  - type: 'mod'
    text: '名字挂着康陶, 却不在康陶食品(cheng)的成品货单里: 那份名单的 25 种成品是咖啡咖喱餐、昆虫香肠、甜品与饮品, 没有这一盒; 想买只能等普通商贩换货或调试刷出'
    source: '据 ProbableFoodPack/NpcStock.cs:11-16、ProbableFoodPack/NpcRuntime.cs:767-800'
sources:
  - source: '食物商贩换货'
    detail: '普通商贩带原版单件 FOOD/BREVAGE 报价上门时, 按件数配平决定是否换成本包物品, 换哪件按 SpawnWeight 抽; 这件权重 10, 与菌丝培根一样, 低于 12 的一档(据 ProbableFoodPack/VendorSpawning.cs:401-499、ProbableFoodPack/BalancePolicy.cs:11-21、ProbableFoodPack/NpcOrdinaryPool.cs:10-19、ProbableFoodPack/ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(mod 与原版件数持平时)'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Kang Tao Mapo Tofu」刷一件; 只有未退役的物品注册这个入口(据 ProbableFoodPack/ItemModule.cs:38-50、ProbableFoodPack/ItemModule.cs:78-122)'
related:
  - 'visual_probe_20261031_three.06_curry_tofu_bar'
  - 'visual_probe_20261031_three.04_kangtao_curry'
  - 'visual_probe_20261031_three.15_kangtao_synth_sausage'
  - 'visual_probe_20261031_three.ingredient_mala_seasoning'
notes: '价格 47, 占 3×2 格(宽 3 × 高 2), 热量 600, 非罐头非肉类(Canned=false, Meat=false), 商贩池权重 10; Chill=false. 康陶系列在本包里只有咖喱蛋白餐(04)与昆虫香肠(new_09)进了康陶食品的货单, 这件和康陶合成香肠(15)都只靠普通商贩换货; 描述里的麻辣红油与合成肉末都只是文本, 源码没有辣度、配料或肉类标记(据 ProbableFoodPack/ItemCatalog.cs:41-61、ProbableFoodPack/NpcStock.cs:11-16、ProbableFoodPack/ItemDef.cs:43-53).'
---
