---
item_id: 'visual_probe_20261031_three.new_37'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 350, 松软面皮包切碎培育菌菇与浓酱的蒸包, 占 2×2; 品类只有 FOOD / TREAT, 非罐头非肉类, 直接吃'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1119-1139、ProbableFoodPack/ItemCatalog.cs:2070'
  - type: 'process'
    text: '描述说是殖民地早餐摊的常见食品, 名字里也带「蒸」, 但源码没有注册蒸制配方或灶台步骤, 补丁只改名称/描述与商贩报价; 想吃只能整只拿走'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1119-1139、ProbableFoodPack/ItemModule.cs:32-49'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 19, 是本批并列最低价; 2×2 比标准营养膏的 2×3 少占两格, 适合塞在柜台角落'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1127-1137、ProbableFoodPack/ItemCatalog.cs:2058-2063、ProbableFoodPack/ItemCatalog.cs:2082'
sources:
  - source: '食物商贩换货'
    detail: '普通食物商贩的进货入口被挂上补丁, 顾客带的单件原版 FOOD/BREVAGE 有机会换成 mod 食品; 这件权重 10, 与菌丝培根同档, 抽中后数量沿用原报价(据 ProbableFoodPack/VendorSpawning.cs:401-499、ProbableFoodPack/BalancePolicy.cs:11-21、ProbableFoodPack/NpcOrdinaryPool.cs:10-20、ProbableFoodPack/ItemDef.cs:43-53)'
    probability: '换货判定约 50%(mod 与原版件数持平时), 池内再按权重分摊'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Steamed Mushroom Bun」刷一件; 只有未退役定义会注册这个入口(据 ProbableFoodPack/ItemModule.cs:38-50、ProbableFoodPack/ItemModule.cs:78-122)'
related:
  - 'visual_probe_20261031_three.new_08'
  - 'visual_probe_20261031_three.new_43'
  - 'visual_probe_20261031_three.new_41'
notes: '价格 19, 占 2×2 格(宽 2 × 高 2), 热量 350, 非罐头非肉类(Canned=false, Meat=false), 商贩池权重 10; Chill=false. 与标准营养膏(new_41)同为 19 元, 但热量少 150、少占两格; 菌菇系另两件是菌丝培根(08, 35 元 / 600 卡)与已退役的菌菇浓汤营养膏(43); 不在康陶食品货单里(据 ProbableFoodPack/ItemCatalog.cs:1119-1139、ProbableFoodPack/ItemCatalog.cs:1182-1203、ProbableFoodPack/NpcStock.cs:11-16).'
---
