---
item_id: 'visual_probe_20261031_three.buck_a_slice'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 450, 2×3 的袋装披萨, 非罐头非肉类; 品类只有 FOOD / TREAT, Canned=false 所以不按罐头初始化, 拆袋即食'
    source: '据 ItemCatalog.cs:28-34、ItemCatalog.cs:2070'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 19, 占 2×3 格; 另两张披萨(蝗虫辣肠 28、朝鲜蓟牛油果 30)都比它贵, 19 元在食物里与菌菇蒸包、标准营养膏并列最低'
    source: '据 ItemCatalog.cs:28-32、ItemCatalog.cs:2058-2082'
  - type: 'use'
    text: '包装按纸盒一档处理(Chill=false, AudioKind=0): 拿起放下走 InitCartonBox; 定义没声明 Chill, 冰箱 IsChillable 先判 false, 补丁接手后仍按 false 返回, 放不进冷藏'
    source: '据 ItemCatalog.cs:35-39、ItemCatalog.cs:2083-2098、ChillablePatch.cs:5-11'
  - type: 'mod'
    text: '货源只有换货与调试: 不在康陶食品的 25 种成品名单, 也不在饮冰室的酒水单里, 只能等食物商贩上门报价时被抽到; 测试版另有 F9 的 Spawn 入口'
    source: '据 NpcStock.cs:11-20、VendorSpawning.cs:401-480、ItemModule.cs:38-50'
sources:
  - source: '食物商贩换货'
    detail: 'Weight 12 是名册里的最高档, 与即食豆面营养糊、军用科技过期口粮同权, 所以在替换池里比甜品袋(8)、披萨中档(10)更容易被抽到; 顾客带单件原版 FOOD/BREVAGE 报价时才触发, mod 件数一旦超过原版就停手(据 VendorSpawning.cs:76-99,401-480、BalancePolicy.cs:11-22、NpcOrdinaryPool.cs:10-19、ItemDef.cs:43-53)'
    probability: '每件原版食物报价约 50%(mod 与原版数量持平时)'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Buck-A-Slice (Instant Pizza Pouch)」刷一件到背包; 退役物品不注册这个入口, 背包放不下时余量会被销毁(据 ItemModule.cs:38-50、ItemModule.cs:78-120)'
related:
  - 'visual_probe_20261031_three.13_locust_pepperoni_pizza'
  - 'visual_probe_20261031_three.14_artichoke_avocado_pizza'
  - 'visual_probe_20261031_three.04_soy_paste'
  - 'visual_probe_20261031_three.08_rammmmen'
notes: '价格 19, 占 2×3 格(宽 2 × 高 3), 热量 450, 非罐头非肉类(Canned=false, Meat=false), 商贩池权重 12; Chill=false, IsDrink=false. 名称与描述来自 zh.csv:1-2. 三张披萨里它最便宜、热量也最低, 与 28 元的蝗虫辣肠(600 卡)、30 元的朝鲜蓟牛油果同属一档定位(据 ItemCatalog.cs:20-40、ItemCatalog.cs:284-296、ItemDef.cs:43-53).'
---
