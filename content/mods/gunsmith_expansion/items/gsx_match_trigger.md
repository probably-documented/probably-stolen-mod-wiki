---
item_id: 'gsx_match_trigger'
mod: 'gunsmith_expansion'
usage:
  - type: 'drag-target'
    text: '装进特殊槽：人机工效 +20、精度 +20，其它四项不变；所有带特殊槽的枪都能装，mod 枪都有 3 个特殊槽。'
    source: '据 GunMods.cs:57、GunMods.cs:65-104、Guns.cs:145-147'
  - type: 'craft'
    text: '3D 打印路线：用竞赛扳机芯片（gsx_modchip_match_trigger），每轮吃 4 块废金属、花 20 点进度出 1 件。'
    source: '据 Production.cs:44-51、Production.cs:127-145'
  - type: 'sell'
    text: '未安装时可用螺丝刀拆解回收：按价值 110 的 40% 结算，返 1 个枪械零件加 1 块废金属。'
    source: '据 Salvage.cs:31-65'
sources:
  - source: '维克丝军械库'
    detail: '1 级货，标价 155；到货等级够了就挂板，不需要合同。（据 NightShop.cs:73、NightShop.cs:550-609）'
  - source: '零件箱'
    detail: '常见表权重 5/117，稀有表权重 10/72；开箱必出 2 件常见，15% 再出 1 件稀有。（据 Crates.cs:30-66、Crates.cs:318-330）'
    probability: '常见 5/117；稀有 10/72'
  - source: '自行打印'
    detail: '用对应的附件芯片在打印机里打；芯片本身在维克丝处标 300、属于 1 级货。（据 Production.cs:44-51、NightShop.cs:143）'
related:
  - 'gsx_modchip_match_trigger'
  - 'gsx_polished_slide'
  - 'gsx_gold_inlay'
  - 'gsx_crate_parts'
notes: '价格 110、占 2×1；GUN_MOD 特殊槽件（据 GunMods.cs:57）。枪械调校师会把它登记成一档溢价货（1 级，基础价值的 10%）（据 Workshop.cs:136-146、Workshop.cs:488-513）。'
---
