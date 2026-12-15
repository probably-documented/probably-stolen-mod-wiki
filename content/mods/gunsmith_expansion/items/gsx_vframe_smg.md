---
item_id: 'gsx_vframe_smg'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '往框架上装 1 个枪械零件就完成一把“和平使者”重型冲锋枪；沿用原版框架机制，除了那一个枪械零件不再消耗其余材料。'
    source: '据 Localization/zh.csv:195、Localization/zh.csv:247、GunsmithExpansion/VanillaChips.cs:363-371'
  - type: 'use'
    text: '打印质量按打印机调校加金属锭纯度结算，金属越纯装出来的枪基础属性越高（最多 +100%）；框架绑定原版枪 id smg，装成时枪设为全新。'
    source: '据 GunsmithExpansion/VanillaChips.cs:367-369、GunsmithExpansion/Production.cs:507-532、Localization/zh.csv:248、Localization/zh.csv:998'
  - type: 'limit'
    text: '框架不是枪：只带 GUN_FRAME_TAG，没有六项属性也不吃配件；mod 拆解表只收自家成品枪，拆不出枪械零件。'
    source: '据 GunsmithExpansion/VanillaChips.cs:369、GunsmithExpansion/Workshop.cs:9-129、GunsmithExpansion/Workshop.cs:236-280'
sources:
  - source: '自行打印'
    detail: '用“和平使者”重型冲锋枪框架芯片（gsx_vchip_smg）打印：进度 100，一次投金属锭 2 块加废金属 1 块，要求金属打印模组与数控模组；默认 1 个，每装一枚批量数控模组再多 1 个，输出槽放不下先落店里，店里也放不下就留在机器里等下一晚。（据 GunsmithExpansion/VanillaChips.cs:269-281、GunsmithExpansion/VanillaChips.cs:363-371、GunsmithExpansion/VanillaChips.cs:388-390、GunsmithExpansion/FinishPrintingPatch.cs:35-50、GunsmithExpansion/FinishPrintingPatch.cs:75-133、GunsmithExpansion/Production.cs:507-578）'
related:
  - 'gsx_vchip_smg'
  - 'gsx_vframe_glock_receiver'
  - 'gsx_vframe_shotgun'
  - 'gsx_module_cnc_series'
  - 'gsx_chip_pouch'
notes: '价格 170、占 7×3，违禁 3 级，无品类；图标是 mod 同名 sprite gsx_vframe_smg，名字由 frame_name 模板配原版枪名拼出（据 GunsmithExpansion/VanillaChips.cs:278-280、GunsmithExpansion/VanillaChips.cs:363-371、Recipes/sprites.txt:2215、Localization/zh.csv:192）。芯片在军械库 3 级标价 900，芯片本体价值 750（据 GunsmithExpansion/NightShop.cs:186、GunsmithExpansion/VanillaChips.cs:278）。'
---
