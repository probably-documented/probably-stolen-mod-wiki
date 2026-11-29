---
item_id: 'visual_probe_20261031_three.new_08'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 600, 3×1 的长条薄片; 品类 FOOD / PROCESSED_FOOD / TREAT, 非罐头, 虽然描述写「近似培根的油脂香」, 肉类标记仍是 Meat=false'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1035-1055、ProbableFoodPack/ItemCatalog.cs:2070'
  - type: 'sell'
    text: '柜台标价取 d.Value = 35, 3×1 的扁条在背包里只占一行, 适合摆在柜台边角; 按原版 FOOD 流程结算'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1041-1053、ProbableFoodPack/ItemCatalog.cs:2058-2063'
  - type: 'process'
    text: '描述说浸调味液后煎到边缘焦脆, 但源码里没有为它注册配方、灶台交互或配料标签, 补丁只挂在本地化文本、冷藏判定与商贩进货上; 想要「煎」目前只是文本, 实际入口仍是直接吃'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1035-1055、ProbableFoodPack/ItemCatalog.cs:2095-2098、ProbableFoodPack/ItemModule.cs:32-37'
sources:
  - source: '食物商贩换货'
    detail: '普通商贩带原版单件 FOOD/BREVAGE 报价上门时, 按件数配平决定是否换成本包物品, 换哪件按 SpawnWeight 抽; 这件权重 10, 属于中档, 比 12 权重的昆虫香肠难抽一点(据 ProbableFoodPack/VendorSpawning.cs:401-499、ProbableFoodPack/BalancePolicy.cs:11-21、ProbableFoodPack/NpcOrdinaryPool.cs:10-19、ProbableFoodPack/ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(mod 与原版件数持平时)'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Mycelium Bacon」刷一件; 只有未退役的物品注册这个入口(据 ProbableFoodPack/ItemModule.cs:38-50、ProbableFoodPack/ItemModule.cs:78-122)'
related:
  - 'visual_probe_20261031_three.new_09'
  - 'visual_probe_20261031_three.new_13'
  - 'visual_probe_20261031_three.new_37'
notes: '价格 35, 占 3×1 格(宽 3 × 高 1), 热量 600, 非罐头非肉类(Canned=false, Meat=false), 商贩池权重 10; Chill=false. 旧存档里若把形状存成 3×2, 读档时 RestoreThreeCellFootprint 会改回 3×1, 名单里只有它、康陶合成香肠(15)与皮埃尔可颂(10)三件; 它不在康陶食品的货单里(据 ProbableFoodPack/ItemCatalog.cs:1035-1055、ProbableFoodPack/ItemCatalog.cs:2128-2154、ProbableFoodPack/ItemDef.cs:43-53).'
---
