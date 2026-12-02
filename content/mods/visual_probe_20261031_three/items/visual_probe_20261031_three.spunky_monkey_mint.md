---
item_id: 'visual_probe_20261031_three.spunky_monkey_mint'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '饮料本体: 热量 350, 占 1×2 格, 品类 FOOD / BREVAGE / TREAT; IsDrink=true 且 AlcoholLevel=0, 按原版饮品流程喝掉'
    source: '据 ItemCatalog.cs:726-737、ItemCatalog.cs:2064-2071'
  - type: 'use'
    text: '冷藏: Chill=true, 原版冰箱 IsChillable 返回 false 时补丁接手改成 true, 所以这件能进冰箱; 同系列的「笨笨猴原味」也是这个标记'
    source: '据 ItemCatalog.cs:733、ChillablePatch.cs:5-11'
  - type: 'sell'
    text: '食物商贩换货: 权重 9 是非酒精饮品里的最高档, 与同系列原味、基准型合成茶饮并列; 顾客拿单件原版 FOOD / BREVAGE 报价且轮到 mod 件时, 它比权重 8 的果汁和可乐更容易被抽中'
    source: '据 ItemCatalog.cs:735、ItemDef.cs:43-53、NpcOrdinaryPool.cs:10-19、VendorSpawning.cs:401-480'
  - type: 'limit'
    text: '两位商人的固定名单都收不到它: 康陶的 30 条名单和饮冰室的 10 种常用饮里都没有这个键, 正常商人到访不会摆出来, 只能走换货池或 F9 调试'
    source: '据 NpcStock.cs:11-20、NpcRuntime.cs:767-799、ItemModule.cs:38-50'
sources:
  - source: '食物商贩换货'
    detail: '未退役且 SpawnWeight=9, 所以进普通换货池; 换货只在顾客拿单件原版 FOOD/BREVAGE 报价时触发, 每件报价先按 mod 与原版件数配平, 轮到 mod 件后再按权重抽具体物品(据 VendorSpawning.cs:401-480、BalancePolicy.cs:11-22、NpcOrdinaryPool.cs:10-19)'
    probability: '每件原版食物报价约 50%(mod 与原版数量持平时), 抽中本件的比例待补充'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Spunky Monkey Mint」刷一件到背包; 背包放不下时剩余部分会被销毁, 不是掉在地上(据 ItemModule.cs:38-50、ItemModule.cs:78-120)'
related:
  - 'visual_probe_20261031_three.spunky_monkey'
  - 'visual_probe_20261031_three.cirrus_cola_corn_lemon'
  - 'visual_probe_20261031_three.nicola_blue'
  - 'visual_probe_20261031_three.npc_card_cheng'
notes: '价格 20, 占 1×2 格(宽 1 × 高 2), 热量 350, 非罐头非肉类, 换货池权重 9; Chill=true, IsDrink=true, AudioKind=0. 名称与描述来自 zh.csv:67-68. 描述称「空间站最廉价的饮料」, 但数据里 18 元的四款真果汁与气泡真水、19 元的可乐都比它便宜; 它和 20 元的「笨笨猴原味」除名称、描述与贴图外数值完全一致(据 ItemCatalog.cs:699-738、ItemCatalog.cs:763-781).'
---
