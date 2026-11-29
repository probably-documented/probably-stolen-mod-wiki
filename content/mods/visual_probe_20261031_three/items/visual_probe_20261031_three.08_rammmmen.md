---
item_id: 'visual_probe_20261031_three.08_rammmmen'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 500, 卷曲面条配咸鲜汤底, 非罐头非肉类; 品类 FOOD / TREAT, 热量高于同批三件甜品糊(250)与可颂(400), 只低于两袋 550 卡的营养糊和 750 卡的军用口粮'
    source: '据 ItemCatalog.cs:178-184、ItemCatalog.cs:2070'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 22, 占 2×2 的方袋; 比起 2×3 的甜品袋更省货架位, 顾客带原版 FOOD 报价上门时按原版流程结算'
    source: '据 ItemCatalog.cs:178-184、ItemCatalog.cs:2058-2063'
  - type: 'use'
    text: 'IsDrink=false、Canned=false, 虽是汤面却按纸盒音效处理, 不会像 BREVAGE 那样走饮用流程; Chill=false, 冰箱不会额外收它'
    source: '据 ItemCatalog.cs:183-189、ItemCatalog.cs:2070、ItemCatalog.cs:2095-2098、ChillablePatch.cs:5-11'
sources:
  - source: '食物商贩换货'
    detail: '补丁只挂在顾客的进货入口, 不改全局掉落表: 原版单件 FOOD/BREVAGE 报价被替换时按 SpawnWeight 抽, 这件权重 10, 比同批的甜品袋(8)更容易被抽中; 替换物放不上桌就销毁并重放原版报价(据 VendorSpawning.cs:76-99、VendorSpawning.cs:401-475、VendorSpawning.cs:501-560、ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(mod 与原版数量持平时)'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Rammmmen」刷一件到背包; 这个入口只给未退役的定义注册(据 ItemModule.cs:38-50、ItemModule.cs:78-120)'
related:
  - 'visual_probe_20261031_three.new_27'
  - 'visual_probe_20261031_three.04_soy_paste'
  - 'visual_probe_20261031_three.06_curry_tofu_bar'
  - 'visual_probe_20261031_three.buck_a_slice'
notes: '价格 22, 占 2×2 格(宽 2 × 高 2), 热量 500, 非罐头非肉类, 商贩池权重 10; Chill=false. 名称与描述来自 zh.csv:15-16. 同 mod 还有一件 46 元的红烧合成牛肉拉面(new_27), 那件占位更大、热量更高, 这件是它的平价速食版(据 ItemCatalog.cs:170-189、ItemDef.cs:43-53).'
---
