---
item_id: 'visual_probe_20261031_three.new_13'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 700, 蟋蟀蛋白掺谷物打成的弹性肉丸, 占 3×2; 品类 FOOD / PROCESSED_FOOD / TREAT, 非罐头却带肉类标记(Meat=true), 开袋即食'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1077-1097、ProbableFoodPack/ItemCatalog.cs:2070'
  - type: 'process'
    text: '描述说适合煮汤或串烤, 但源码没有为它注册配方、灶台交互或可烤标签, 补丁只改商贩报价与名称/描述; 想煮想烤目前都只是文本, 实际入口仍是直接吃'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1077-1097、ProbableFoodPack/ItemModule.cs:32-49'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 29, 3×2 在柜台占两格宽; 顾客拿着原版 FOOD 报价上门时按原版流程结算, 换货只换物品本身, 不额外加价'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1085-1095、ProbableFoodPack/ItemCatalog.cs:2058-2063、ProbableFoodPack/VendorSpawning.cs:471-480'
sources:
  - source: '食物商贩换货'
    detail: '拾荒者食物摊、小偷食物摊与拾荒者杂货摊补货时, 顾客带来的单件原版 FOOD/BREVAGE 报价会被拦下: 先按件数配平决定换不换, 再从商贩池按 SpawnWeight 加权抽一件; 这件权重 10, 与菌丝培根、麻婆豆腐同档, 低于权重 12 的昆虫香肠(据 ProbableFoodPack/VendorSpawning.cs:401-499、ProbableFoodPack/BalancePolicy.cs:11-21、ProbableFoodPack/NpcOrdinaryPool.cs:10-20、ProbableFoodPack/ItemDef.cs:43-53)'
    probability: '换货判定约 50%(mod 与原版件数持平时), 池内再按权重分摊'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Cricket Protein Meatballs」刷一件到背包; 只有未退役定义会注册这个入口(据 ProbableFoodPack/ItemModule.cs:38-50、ProbableFoodPack/ItemModule.cs:78-122)'
related:
  - 'visual_probe_20261031_three.new_09'
  - 'visual_probe_20261031_three.new_50'
  - 'visual_probe_20261031_three.new_51'
  - 'visual_probe_20261031_three.ingredient_beta_wheat_flour'
notes: '价格 29, 占 3×2 格(宽 3 × 高 2), 热量 700, 非罐头肉类(Canned=false, Meat=true), 商贩池权重 10; Chill=false. 全名册非罐头却标 Meat=true 的只有五件: 昆虫香肠(09)、这件, 以及 101-103 三件后期条目; 它不在康陶食品的货单里, 只能靠换货和调试刷出(据 ProbableFoodPack/ItemCatalog.cs:1077-1097、ProbableFoodPack/NpcStock.cs:11-16、ProbableFoodPack/ItemDef.cs:43-53).'
---
