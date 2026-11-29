---
item_id: 'gsx_gold_inlay'
mod: 'gunsmith_expansion'
usage:
  - type: 'drag-target'
    text: '装进特殊槽：风格 +50、可靠性 −5，其余四项不动；与抛光套筒同属 gsx_finish 独占组，两件不能同时装。'
    source: '据 GunsmithExpansion/GunMods.cs:58、GunsmithExpansion/GunMods.cs:62、GunsmithExpansion/GunMods.cs:65-104'
  - type: 'sell'
    text: '卖给枪械改装爱好者最划算：它在改装等级表里是 3 级，摊上柜台后按基础价值再加 20% 的加价，是全表最高一档。'
    source: '据 GunsmithExpansion/Workshop.cs:136-146、GunsmithExpansion/Workshop.cs:491-513'
  - type: 'process'
    text: '未装枪时能用螺丝刀拆掉：价值 250，按 40% 折出 100，正好换 4 个枪械零件（没有废金属找零）。'
    source: '据 GunsmithExpansion/Salvage.cs:31-65'
  - type: 'limit'
    text: '没有附件芯片，3D 打印机做不出来；只能靠军械库进货或开零件箱。'
    source: '据 GunsmithExpansion/Production.cs:42-107、Crates.cs:30-66'
sources:
  - source: '维克丝军械库'
    detail: '库存等级 3 的货，要合同 III 与对应资格，标价 350（据 NightShop.cs:76、NightShop.cs:550-609）。'
  - source: '零件箱'
    detail: 'gsx_crate_parts 每次抽 2 件常见配件，金色镶嵌在常见表里权重只有 1（该表总权重 117）；15% 的稀有抽取里它在 9 项表中权重 6（该表总权重 82）（据 Crates.cs:30-66、Crates.cs:318-330）。'
    probability: '常见抽取 1/117；稀有抽取 6/82'
related:
  - 'gsx_polished_slide'
  - 'gsx_match_trigger'
  - 'gsx_gilded_pistol'
  - 'gsx_crate_parts'
notes: '价值 250、占 2×1；GUN_MOD，特殊槽；六项加成另登记一份 30% 的基础值（据 GunMods.cs:95-96、GunMods.cs:113-116）。'
---
