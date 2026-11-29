---
item_id: 'visual_probe_20261031_three.ingredient_orbital_seasoning'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 40, 1×2 小袋混合香草粉, 是五件原料里热量最低的一件; 品类 FOOD / HOUSEHOLD_GOOD / TREAT, 非罐头非肉类'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1973-1989、ProbableFoodPack/ItemCatalog.cs:2070'
  - type: 'order'
    text: '固定货源: 康陶食品(cheng)每次到访先抽 1-2 件原料, 它就是 5 种原料之一; 与麻辣调味粉同为 1×2 的窄袋, 一次到访摆出来也不会挤掉多少成品位'
    source: '据 ProbableFoodPack/NpcStock.cs:9、ProbableFoodPack/NpcStock.cs:82-96、ProbableFoodPack/NpcRuntime.cs:767-800'
  - type: 'sell'
    text: '柜台标价取 d.Value = 75, 五件原料里只低于 80 元的麻辣粉; 按原版 FOOD 流程结算, 常见的 10 权重也让它出现在普通商贩的换货池里'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1975-1985、ProbableFoodPack/ItemCatalog.cs:2058-2063'
sources:
  - source: '康陶食品带货'
    detail: '康陶食品到访时先从 5 种原料里抽 1-2 件, 再补成品; 原料段等概率, 单件约三成, 抽取顺序由 Shuffled 打乱, 与标价 75 的高低无关(据 ProbableFoodPack/NpcStock.cs:9,82-96,130-141、ProbableFoodPack/NpcOptions.cs:28-30)'
    probability: '每次到访约 30%(5 种原料里抽 1-2 种)'
  - source: '食物商贩换货'
    detail: '普通商贩带原版单件 FOOD/BREVAGE 报价上门时, 按件数配平决定是否换, 换哪件按 SpawnWeight 抽; 这件权重 10, 是名册的中档值, 同池里还有 6-12 的各档食物(据 ProbableFoodPack/VendorSpawning.cs:401-499、ProbableFoodPack/BalancePolicy.cs:11-21、ProbableFoodPack/NpcOrdinaryPool.cs:10-19、ProbableFoodPack/ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(mod 与原版件数持平时)'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Orbital Kitchen Seasoning Blend」刷一件; 只有未退役的物品注册这个入口(据 ProbableFoodPack/ItemModule.cs:38-50、ProbableFoodPack/ItemModule.cs:78-122)'
related:
  - 'visual_probe_20261031_three.ingredient_mala_seasoning'
  - 'visual_probe_20261031_three.ingredient_nutrifruit_flour'
  - 'visual_probe_20261031_three.ingredient_beta_wheat_flour'
  - 'visual_probe_20261031_three.08_rammmmen'
notes: '价格 75, 占 1×2 格(宽 1 × 高 2), 热量 40, 非罐头非肉类(Canned=false, Meat=false), 商贩池权重 10; Chill=false. 五件原料里它最轻(40 卡), 标价却排第二; 与 80 元的麻辣粉是一辣一草本的两条口味线, 两者共用同一段康陶原料抽取. 读档时 ingredient_ 开头会把 FOOD / HOUSEHOLD_GOOD / TREAT 重新写全(据 ProbableFoodPack/ItemCatalog.cs:1975-1989、ProbableFoodPack/ItemCatalog.cs:2118-2125、ProbableFoodPack/ItemDef.cs:43-53).'
---
