---
item_id: 'visual_probe_20261031_three.new_51'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 350, 藻类蛋白与淀粉压成的深绿色螺旋饼干, 占 2×3; 品类只有 FOOD / TREAT, 非罐头非肉类, 开袋直接吃'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1267-1287、ProbableFoodPack/ItemCatalog.cs:2070'
  - type: 'order'
    text: '康陶食品带货: 它是康陶食品(cheng)固定货单的成品之一, 到访时从货单里不重复抽 2-5 件成品; 但权重被单独压到 0.25(全单唯一的降权), 出现率约为同单其它成品的四分之一'
    source: '据 ProbableFoodPack/NpcStock.cs:11-16、ProbableFoodPack/NpcStock.cs:98-128、ProbableFoodPack/NpcRuntime.cs:767-800'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 25, 比全息小吃那三袋(21)贵 4 元, 比康陶咖喱餐(33)便宜 8 元; 2×3 竖放, 软包装走纸盒音效'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1275-1285、ProbableFoodPack/ItemCatalog.cs:2058-2063、ProbableFoodPack/ItemCatalog.cs:2095-2098'
sources:
  - source: '康陶食品带货'
    detail: '康陶食品每次到访摆 4-6 件(默认货量): 先抽 1-2 件原料, 再从成品货单里按权重不重复抽 2-5 件; 货单里 24 种成品权重都是 1.0, 只有这件被 ChengWeight 降到 0.25, 所以它是最难碰上的一件(据 ProbableFoodPack/NpcStock.cs:77-128、ProbableFoodPack/NpcRuntime.cs:767-800、ProbableFoodPack/NpcOptions.cs:28-30)'
  - source: '食物商贩换货'
    detail: '通用商贩池不看康陶货单: 普通食物商贩带单件原版 FOOD/BREVAGE 报价上门时, 这件仍按自己的 SpawnWeight 10 参与抽取, 与菌丝培根同档(据 ProbableFoodPack/VendorSpawning.cs:401-499、ProbableFoodPack/BalancePolicy.cs:11-21、ProbableFoodPack/NpcOrdinaryPool.cs:10-20、ProbableFoodPack/ItemDef.cs:43-53)'
    probability: '换货判定约 50%(mod 与原版件数持平时), 池内再按权重分摊'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Algae Protein Spiral Crackers」刷一件; 只有未退役定义会注册这个入口(据 ProbableFoodPack/ItemModule.cs:38-50、ProbableFoodPack/ItemModule.cs:78-122)'
related:
  - 'visual_probe_20261031_three.npc_card_cheng'
  - 'visual_probe_20261031_three.04_kangtao_curry'
  - 'visual_probe_20261031_three.new_50'
  - 'visual_probe_20261031_three.new_13'
notes: '价格 25, 占 2×3 格(宽 2 × 高 3), 热量 350, 非罐头非肉类(Canned=false, Meat=false); Chill=false. 两套权重分开算: 通用商贩池 Weight 10, 康陶货单 ChengWeight 0.25(全单唯一被降权), 所以它既是换货池的常客, 又是康陶柜台上最难见到的一件; 藻蛋白与虫蛋白(09/13/50)不同线, 也不在旧存档 3×2 修正名单里(据 ProbableFoodPack/ItemCatalog.cs:1267-1287、ProbableFoodPack/NpcStock.cs:11-16,98-105、ProbableFoodPack/ItemDef.cs:43-53).'
---
