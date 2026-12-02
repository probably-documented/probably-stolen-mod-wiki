---
item_id: 'visual_probe_20261031_three.new_48'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 600, 谷物粉与蛋白原料高压压成的硬砖, 占 3×1; 品类 FOOD / PROCESSED_FOOD / TREAT, 非罐头非肉类, 直接啃'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1225-1245、ProbableFoodPack/ItemCatalog.cs:2070'
  - type: 'process'
    text: '描述建议配水慢慢吃, 但源码没有为它注册浸泡、切割或配水食用的交互, 物品侧补丁也只改名称与描述; 「配水」目前是纯建议, 实际只有直接吃一个入口'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1225-1245、ProbableFoodPack/ItemModule.cs:32-49'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 23, 与咖喱豆腐条(06)同为 23 元; 3×1 只占一行, 比菌丝培根(35)和昆虫香肠(29)都便宜, 适合当平价主食'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1233-1243、ProbableFoodPack/ItemCatalog.cs:2058-2063'
sources:
  - source: '食物商贩换货'
    detail: '普通食物商贩带单件原版 FOOD/BREVAGE 报价上门时按配平与权重抽取; 这件权重 10, 抽中后替换整件并沿用原报价数量, 3×1 的形状不会变成别的尺寸(据 ProbableFoodPack/VendorSpawning.cs:401-499、ProbableFoodPack/BalancePolicy.cs:11-21、ProbableFoodPack/NpcOrdinaryPool.cs:10-20、ProbableFoodPack/ItemDef.cs:43-53)'
    probability: '换货判定约 50%(mod 与原版件数持平时), 池内再按权重分摊'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Grain Protein Brick」刷一件; 只有未退役定义会注册这个入口(据 ProbableFoodPack/ItemModule.cs:38-50、ProbableFoodPack/ItemModule.cs:78-122)'
related:
  - 'visual_probe_20261031_three.new_50'
  - 'visual_probe_20261031_three.new_08'
  - 'visual_probe_20261031_three.06_curry_tofu_bar'
  - 'visual_probe_20261031_three.ingredient_beta_wheat_flour'
notes: '价格 23, 占 3×1 格(宽 3 × 高 1), 热量 600, 非罐头非肉类(Canned=false, Meat=false), 商贩池权重 10; Chill=false. 3×1 长条里它和咖喱豆腐条(06)同为 23 元, 但热量多 300; 不在旧存档 3×2 修正名单(名单只有 08、10、15 三件), 也不在康陶食品货单里(据 ProbableFoodPack/ItemCatalog.cs:1225-1245、ProbableFoodPack/ItemCatalog.cs:149-169、ProbableFoodPack/ItemCatalog.cs:2128-2154、ProbableFoodPack/NpcStock.cs:11-16).'
---
