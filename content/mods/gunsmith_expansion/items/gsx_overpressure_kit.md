---
item_id: 'gsx_overpressure_kit'
mod: 'gunsmith_expansion'
usage:
  - type: 'drag-target'
    text: '装进枪的特殊槽：火力 +45、可靠性 −30、后坐力控制 −20，风格、人机工效、精度三项不变；没有枪型限制，所有带特殊槽的枪都能装。'
    source: '据 GunMods.cs:60、GunMods.cs:65-104'
  - type: 'limit'
    text: '附件芯片表（7 枚）里没有它的打印芯片，只能从她店里买或开零件箱；每把枪的 3 个特殊槽各放一件，没法靠它叠两次火力。'
    source: '据 Production.cs:42-107、Guns.cs:145-147'
  - type: 'sell'
    text: '未安装时可用螺丝刀拆解回收：按价值 150 的 40% 结算，返 2 个枪械零件加 1 块废金属。'
    source: '据 Salvage.cs:31-65'
sources:
  - source: '维克丝军械库'
    detail: '库存等级 3，要合同 III 与三级资格，标价 210；折后价 157.5 低于「价值 1.2 倍」的 180，所以订单簿与黑市人脉都压不动它。（据 NightShop.cs:77、NightShop.cs:303-330、NightShop.cs:550-609、Progression.cs:65-76）'
  - source: '零件箱'
    detail: '常见表权重 2/117，稀有表权重 8/72；开箱必出 2 件常见，另有 15% 再出 1 件稀有。（据 Crates.cs:30-66、Crates.cs:318-330）'
    probability: '常见 2/117；稀有 8/72'
  - source: '枪械调校师'
    detail: '这位客人只收枪械配件，会把它登记成 3 级溢价货，收购估价按基础值上浮 20% 算。（据 Workshop.cs:136-146、Workshop.cs:488-513）'
related:
  - 'gsx_reinforced_frame'
  - 'gsx_match_trigger'
  - 'gsx_gold_inlay'
  - 'gsx_crate_parts'
notes: '价格 150、占 2×1；GUN_MOD 特殊槽件（据 GunMods.cs:60、GunMods.cs:91-95）。装上后就是拿可靠性换火力，描述里的「加速枪械磨损」正是那 −30 可靠性；同槽还有强化框架，走稳妥路线时两件只能二选一（据 GunMods.cs:59-60）。'
---
