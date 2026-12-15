---
item_id: 'gsx_vframe_shotgun'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '往框架上装 1 个枪械零件就完成一把“壁垒”双动式霰弹枪；走原版框架机制，除了那一个枪械零件不再吃别的材料。'
    source: '据 Localization/zh.csv:195、Localization/zh.csv:247、GunsmithExpansion/VanillaChips.cs:363-371'
  - type: 'use'
    text: '打印质量由打印机调校与投入金属锭纯度决定，金属越纯成品属性越高（最多 +100%）；框架绑定原版枪 id shotgun，装成时枪为全新并按质量乘基础属性。'
    source: '据 GunsmithExpansion/VanillaChips.cs:367-369、GunsmithExpansion/Production.cs:507-532、Localization/zh.csv:248、Localization/zh.csv:998'
  - type: 'limit'
    text: '框架只带 GUN_FRAME_TAG，不是成品枪：没有六项属性、不能装配件；mod 拆解表只处理自家成品枪，拆不出枪械零件。'
    source: '据 GunsmithExpansion/VanillaChips.cs:369、GunsmithExpansion/Workshop.cs:9-129、GunsmithExpansion/Workshop.cs:236-280'
sources:
  - source: '自行打印'
    detail: '用“壁垒”双动式霰弹枪框架芯片（gsx_vchip_shotgun）打印：进度 110，一次投金属锭 3 块，要求金属打印模组与数控模组；默认 1 个，每装一枚批量数控模组再多 1 个，输出槽放不下先落店里，店里也放不下就留在机器里等下一晚。（据 GunsmithExpansion/VanillaChips.cs:282-290、GunsmithExpansion/VanillaChips.cs:363-371、GunsmithExpansion/VanillaChips.cs:388-390、GunsmithExpansion/FinishPrintingPatch.cs:35-50、GunsmithExpansion/FinishPrintingPatch.cs:75-133、GunsmithExpansion/Production.cs:507-578）'
related:
  - 'gsx_vchip_shotgun'
  - 'gsx_vframe_smg'
  - 'gsx_vframe_glock_receiver'
  - 'gsx_module_cnc_series'
  - 'gsx_chip_pouch'
notes: '价格 190、占 7×3，违禁 3 级，无品类；图标是 mod 同名 sprite gsx_vframe_shotgun，名字由 frame_name 模板配原版枪名拼出（据 GunsmithExpansion/VanillaChips.cs:287-289、GunsmithExpansion/VanillaChips.cs:363-371、Recipes/sprites.txt:2159、Localization/zh.csv:192）。开打用的芯片 gsx_vchip_shotgun 在军械库 3 级标价 1020、本体价值 850，另见该芯片词条；金属锭一次吃 3 块，是三种原版框架里投入最重的一种（据 GunsmithExpansion/NightShop.cs:185、GunsmithExpansion/VanillaChips.cs:282-290）。'
---
