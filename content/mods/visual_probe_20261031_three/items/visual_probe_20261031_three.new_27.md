---
item_id: 'visual_probe_20261031_three.new_27'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 550, 卷曲面条配红烧风味汤底与合成牛肉块的成品速食, 占 2×2; 品类只有 FOOD / TREAT(没有 PROCESSED_FOOD), 非罐头非肉类, 开袋即食'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1098-1118、ProbableFoodPack/ItemCatalog.cs:2070'
  - type: 'process'
    text: '描述写加热水冲泡, 但源码没有为它注册冲泡配方或热水交互, 也没有「冲泡后变一碗」的状态切换; 与普通零食一样直接吃'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1098-1118、ProbableFoodPack/ItemCatalog.cs:2051-2100'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 46, 是本批最贵的一件, 也是名册里最贵的速食面; 2×2 只占四格, 比康陶咖喱餐(33)和合成香肠(29)都贵'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1106-1116、ProbableFoodPack/ItemCatalog.cs:2058-2063'
sources:
  - source: '食物商贩换货'
    detail: '普通食物商贩带原版单件 FOOD/BREVAGE 报价上门时按配平与权重抽取; 这件权重 10, 在商贩池里属于中档, 抽中后把原报价整个换成一件拉面并沿用原数量(据 ProbableFoodPack/VendorSpawning.cs:401-499、ProbableFoodPack/BalancePolicy.cs:11-21、ProbableFoodPack/NpcOrdinaryPool.cs:10-20、ProbableFoodPack/ItemDef.cs:43-53)'
    probability: '换货判定约 50%(mod 与原版件数持平时), 池内再按权重分摊'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Braised Synthetic Beef Ramen」刷一件; 只有未退役定义会注册这个入口(据 ProbableFoodPack/ItemModule.cs:38-50、ProbableFoodPack/ItemModule.cs:78-122)'
related:
  - 'visual_probe_20261031_three.08_rammmmen'
  - 'visual_probe_20261031_three.15_kangtao_synth_sausage'
  - 'visual_probe_20261031_three.new_48'
notes: '价格 46, 占 2×2 格(宽 2 × 高 2), 热量 550, 非罐头非肉类(Canned=false, Meat=false), 商贩池权重 10; Chill=false. 名字里的「合成牛肉」只是描述, 定义里 Meat=false; 与同为速食面的 08_rammmmen(22 元、500 卡)相比贵 24 元、多 50 卡, 但后者是 2×2 同形; 不在康陶食品货单里(据 ProbableFoodPack/ItemCatalog.cs:1098-1118、ProbableFoodPack/ItemCatalog.cs:170-190、ProbableFoodPack/NpcStock.cs:11-16).'
---
