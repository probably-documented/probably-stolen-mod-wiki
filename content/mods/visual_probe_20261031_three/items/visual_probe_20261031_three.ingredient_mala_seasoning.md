---
item_id: 'visual_probe_20261031_three.ingredient_mala_seasoning'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 60, 1×2 小袋装调味粉; 品类是 FOOD / HOUSEHOLD_GOOD / TREAT, 非罐头非肉类, 也可以直接吃, 只是 60 卡填不饱'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1990-2006、ProbableFoodPack/ItemCatalog.cs:2070'
  - type: 'order'
    text: '固定货源: 康陶食品(cheng)每次到访先抽 1-2 件原料, 它就是 5 种原料之一; 想补麻辣粉不必等拾荒者随机换货, 盯住康陶的到访即可'
    source: '据 ProbableFoodPack/NpcStock.cs:9、ProbableFoodPack/NpcStock.cs:82-96、ProbableFoodPack/NpcRuntime.cs:767-800'
  - type: 'sell'
    text: '柜台标价取 d.Value = 80, 是五件原料里最贵的一件; 按原版 FOOD 流程结算, 只占 1×2 格, 货架角落也塞得下'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1992-2002、ProbableFoodPack/ItemCatalog.cs:2058-2063'
sources:
  - source: '康陶食品带货'
    detail: '康陶食品的货单先用 Shuffled(Ingredients).Take(1-2) 抽原料, 再从 25 种成品里不重复抽 2-5 件补满; 5 种原料等概率, 单件因此每次到访约三成. 货量在 mod 选项里可调(默认 4-6 件)(据 ProbableFoodPack/NpcStock.cs:9,82-96,107-128、ProbableFoodPack/NpcOptions.cs:28-30,41-49)'
    probability: '每次到访约 30%(5 种原料里抽 1-2 种)'
  - source: '食物商贩换货'
    detail: '普通商贩带原版单件 FOOD/BREVAGE 报价上门时, 先按件数配平决定是否换成本包物品, 换哪件按 SpawnWeight 抽; 这件权重 10, 属于中档(据 ProbableFoodPack/VendorSpawning.cs:401-499、ProbableFoodPack/BalancePolicy.cs:11-21、ProbableFoodPack/NpcOrdinaryPool.cs:10-19、ProbableFoodPack/ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(mod 与原版件数持平时)'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Mala Seasoning Blend」刷一件; 只有未退役的物品注册这个入口(据 ProbableFoodPack/ItemModule.cs:38-50、ProbableFoodPack/ItemModule.cs:78-122)'
related:
  - 'visual_probe_20261031_three.ingredient_orbital_seasoning'
  - 'visual_probe_20261031_three.ingredient_nutrifruit_flour'
  - 'visual_probe_20261031_three.ingredient_beta_wheat_flour'
  - 'visual_probe_20261031_three.kang_tao_mapo_tofu'
notes: '价格 80, 占 1×2 格(宽 1 × 高 2), 热量 60, 非罐头非肉类(Canned=false, Meat=false), 商贩池权重 10; Chill=false. 五件原料里它的标价最高(营养果面粉 45、人造黄油 38、轨道调味粉 75、β-小麦粉 52), 热量却只高于 40 卡的轨道调味粉; 描述把它写成居民日用品, 与 HOUSEHOLD_GOOD 类型对得上, 源码里没有调味或烹饪配方. 读档时 RestoreSnackTypeAfterLoad 会把 ingredient_ 开头的键的 FOOD / HOUSEHOLD_GOOD / TREAT 三个类型重新写全(据 ProbableFoodPack/ItemCatalog.cs:1990-2006、ProbableFoodPack/ItemCatalog.cs:2118-2125、ProbableFoodPack/ItemDef.cs:43-53).'
---
