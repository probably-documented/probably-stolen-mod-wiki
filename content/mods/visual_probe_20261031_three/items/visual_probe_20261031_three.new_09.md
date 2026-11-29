---
item_id: 'visual_probe_20261031_three.new_09'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 700, 是本批热量最高的一件; 3×1 长条, 品类 FOOD / PROCESSED_FOOD / TREAT, 带肉类标记(Meat=true), 非罐头'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1056-1076、ProbableFoodPack/ItemCatalog.cs:2070'
  - type: 'order'
    text: '固定货源: 它是康陶食品(cheng)货单的 25 种成品之一, 到访时会在原料之外从成品里不重复抽 2-5 件, 抽到就摆在柜台上'
    source: '据 ProbableFoodPack/NpcStock.cs:11-16、ProbableFoodPack/NpcStock.cs:82-96、ProbableFoodPack/NpcRuntime.cs:767-800'
  - type: 'sell'
    text: '柜台标价取 d.Value = 29, 比同批的菌丝培根(35)便宜、比蚯蚓干贵; 3×1 只占一行, 与康陶合成香肠(15)同为长条包装'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1062-1073、ProbableFoodPack/ItemCatalog.cs:2058-2063'
sources:
  - source: '康陶食品带货'
    detail: '康陶食品每次到访摆 4-6 件(默认档): 先抽 1-2 件原料, 再从 25 种成品里不重复抽 2-5 件, 剩余名额用重复件补满; 25 种等权, 只有 new_51 被降到 0.25, 这件不受影响(据 ProbableFoodPack/NpcStock.cs:11-16,82-96,98-128、ProbableFoodPack/NpcOptions.cs:28-30)'
    probability: '每次到访约 14%(25 种成品平均不重复抽 3.5 种)'
  - source: '食物商贩换货'
    detail: '普通商贩带原版单件 FOOD/BREVAGE 报价上门时按配平与 SpawnWeight 抽取; 这件权重 12, 是名册里较高的一档, 比 10 权重的菌丝培根与麻婆豆腐更容易出现(据 ProbableFoodPack/VendorSpawning.cs:401-499、ProbableFoodPack/BalancePolicy.cs:11-21、ProbableFoodPack/NpcOrdinaryPool.cs:10-19、ProbableFoodPack/ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(mod 与原版件数持平时)'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Insect Protein Sausage」刷一件; 只有未退役的物品注册这个入口(据 ProbableFoodPack/ItemModule.cs:38-50、ProbableFoodPack/ItemModule.cs:78-122)'
related:
  - 'visual_probe_20261031_three.new_08'
  - 'visual_probe_20261031_three.new_13'
  - 'visual_probe_20261031_three.15_kangtao_synth_sausage'
  - 'visual_probe_20261031_three.new_50'
notes: '价格 29, 占 3×1 格(宽 3 × 高 1), 热量 700, 非罐头肉类(Canned=false, Meat=true), 商贩池权重 12; Chill=false. 它是康陶食品货单里唯一的虫蛋白成品, 蟋蟀肉丸(new_13)与昆虫蛋白棒(new_50)都只能靠换货; 形状虽与菌丝培根一样是 3×1, 它不在旧存档 3×2 修正名单里(据 ProbableFoodPack/ItemCatalog.cs:1056-1076、ProbableFoodPack/NpcStock.cs:11-16、ProbableFoodPack/ItemCatalog.cs:2128-2154).'
---
