---
item_id: 'visual_probe_20261031_three.spunky_monkey'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '饮料本体: 热量 350, 1×2 的一罐; 品类 FOOD / BREVAGE / TREAT, 非罐头非肉类, 描述里的「廉价饮料」在数据上就是 350 卡与 0 酒精, 没有别的负面字段'
    source: '据 ItemCatalog.cs:703-716、ItemCatalog.cs:2070'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 20, 比三款小可可乐贵 1 元、比气泡真水贵 2 元; 同为 350 卡, 差价全在名字与贴图上'
    source: '据 ItemCatalog.cs:705-708、ItemCatalog.cs:2058-2063'
  - type: 'use'
    text: 'Chill=true, 冰箱收得下; AudioKind=0 走纸盒音效, 与薄荷味合起来是这一线唯一权重 9 的两件(其余饮品多为 8)'
    source: '据 ItemCatalog.cs:712-716、ChillablePatch.cs:5-11、ItemCatalog.cs:2083-2098'
  - type: 'mod'
    text: '换货池成员: 权重 9, 比常见饮品的 8 高一点, 顾客带原版单件食物来报价时被换上的概率也略高; 它不在康陶的 30 条货单和饮冰室的 10 条饮品名单里, 只能靠换货与调试刷出'
    source: '据 ItemCatalog.cs:714、VendorSpawning.cs:401-480、NpcOrdinaryPool.cs:10-19、NpcStock.cs:11-18'
sources:
  - source: '食物商贩换货'
    detail: '现役普通定义 83 件、权重合计 724(按字面量累计), 这件 9 点约占 1.24%; 池子里它和薄荷味是唯一 9 点的一对, 12 点那批是罐头肉食(据 NpcOrdinaryPool.cs:10-19、ItemDef.cs:43-53、ItemCatalog.cs:697-738)'
    probability: '每件原版食物报价约 50% 触发换货(mod 与原版数量持平时), 换货时按 9/724 抽中这件'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Spunky Monkey Original」刷一件到背包; 这个入口只给未退役定义, 背包放不下时余量会被销毁(据 ItemModule.cs:38-50、ItemModule.cs:78-120)'
related:
  - 'visual_probe_20261031_three.spunky_monkey_mint'
  - 'visual_probe_20261031_three.nicola_original'
  - 'visual_probe_20261031_three.cirrus_cola_alien_bug'
  - 'visual_probe_20261031_three.real_water_still'
notes: '价格 20, 占 1×2 格(宽 1 × 高 2), 热量 350, 非罐头非肉类; 商贩池权重 9; Chill=true, IsDrink=true, AudioKind=0. 名称与描述来自 zh.csv:65-66. 与薄荷味共享全部参数, 只换名称与贴图; 两者都不在两名上门商贩的名单里, 想稳定进货得靠换货池(据 ItemCatalog.cs:697-738、ItemDef.cs:43-53).'
---
