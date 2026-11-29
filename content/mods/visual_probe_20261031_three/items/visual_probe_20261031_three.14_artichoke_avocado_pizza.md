---
item_id: 'visual_probe_20261031_three.14_artichoke_avocado_pizza'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 550, 朝鲜蓟与牛油果风味的蔬食披萨, 占 2×3; 品类只有 FOOD / TREAT, 非罐头非肉类, 直接吃, mod 没给它留加工步骤'
    source: '据 ItemCatalog.cs:305-311、ItemCatalog.cs:2070'
  - type: 'story'
    text: '描述里的「由一名叫 V 的公司高管创作」只是文案, 定义里没有对应的 NPC、品牌字段或时段限定; 用它上柜不会触发任何剧情'
    source: '据 ItemCatalog.cs:304、Localization/zh.csv:28'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 30, 是两张披萨里较贵的一张; 占 2×3 格, 音效按纸盒处理'
    source: '据 ItemCatalog.cs:305、ItemCatalog.cs:2058-2063、ItemCatalog.cs:2082、ItemCatalog.cs:2095-2098'
sources:
  - source: '食物商贩换货'
    detail: '这件不在康陶食品的成品名单里, 只能等食物商贩上门报价时被抽中: 顾客带的单件原版 FOOD/BREVAGE 先按件数配平决定是否替换, 再按 Weight 加权; 它 Weight 10, 与蝗虫辣肠披萨、康陶合成香肠同档(据 NpcStock.cs:11-16、VendorSpawning.cs:401-475、BalancePolicy.cs:11-21、ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(件数持平时)'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Artichoke and Avocado Pizza」刷一件到背包, 用于试摆位与试售价(据 ItemModule.cs:38-50、ItemModule.cs:78-120)'
related:
  - 'visual_probe_20261031_three.13_locust_pepperoni_pizza'
  - 'visual_probe_20261031_three.buck_a_slice'
  - 'visual_probe_20261031_three.04_soy_paste'
  - 'visual_probe_20261031_three.15_kangtao_synth_sausage'
notes: '价格 30, 占 2×3 格(宽 2 × 高 3), 热量 550, 非罐头非肉类(Canned=false, Meat=false), 商贩池权重 10; Chill=false. 两张披萨里它贵 2 元、热量低 50, 也是唯一标榜蔬食的一张; 与 20 元的 04_soy_paste 同属非肉类软包装食物(据 ItemCatalog.cs:297-317、ItemCatalog.cs:130-147、ItemDef.cs:43-53).'
---
