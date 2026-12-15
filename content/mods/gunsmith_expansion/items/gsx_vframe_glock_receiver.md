---
item_id: 'gsx_vframe_glock_receiver'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '往框架上装 1 个枪械零件就得到一把哨兵3型手枪；走原版框架机制，除了那一个枪械零件不再吃别的材料。'
    source: '据 Localization/zh.csv:195、Localization/zh.csv:247、GunsmithExpansion/VanillaChips.cs:363-371'
  - type: 'use'
    text: '打印质量按打印机调校与投入金属锭纯度结算，金属越纯成品属性越高（最多 +100%）；据枪匠手册，装上枪械零件后框架就成为一把全新的枪。'
    source: '据 GunsmithExpansion/VanillaChips.cs:367-369、GunsmithExpansion/Production.cs:507-532、Localization/zh.csv:248、Localization/zh.csv:998'
  - type: 'limit'
    text: '只是枪坯：带 GUN_FRAME_TAG，没有六项属性、也不能装配件；mod 的拆解表只列自家成品枪，这张框架拆不出枪械零件。'
    source: '据 GunsmithExpansion/VanillaChips.cs:369、GunsmithExpansion/Workshop.cs:9-129、GunsmithExpansion/Workshop.cs:236-280'
sources:
  - source: '自行打印'
    detail: '用哨兵3型框架芯片（gsx_vchip_glock_receiver）在打印机里打：进度 70，一次吃金属锭 1 块加 3D 打印耗材 3 卷，要求金属打印模组与数控模组；默认出 1 个，每装一枚批量数控模组再多出 1 个，输出槽放不下的会落进店里，店里也放不下就留在机器里等下一晚。（据 GunsmithExpansion/VanillaChips.cs:257-268、GunsmithExpansion/VanillaChips.cs:363-371、GunsmithExpansion/VanillaChips.cs:388-390、GunsmithExpansion/FinishPrintingPatch.cs:35-50、GunsmithExpansion/FinishPrintingPatch.cs:75-133、GunsmithExpansion/Production.cs:507-578）'
related:
  - 'gsx_vchip_glock_receiver'
  - 'gsx_vframe_smg'
  - 'gsx_vframe_shotgun'
  - 'gsx_module_cnc_series'
  - 'gsx_chip_pouch'
notes: '价格 120、占 4×3，违禁 2 级，无品类；图标是 mod 同名 sprite gsx_vframe_glock_receiver（据 GunsmithExpansion/VanillaChips.cs:265-267、GunsmithExpansion/VanillaChips.cs:363-371、Recipes/sprites.txt:2103）。名字由 frame_name 模板（{0}打印框架）配去尾部句号的原版枪名“哨兵3型”拼出，所以叫“哨兵3型打印框架”（据 Localization/zh.csv:192、GunsmithExpansion/VanillaChips.cs:333-336、GunsmithExpansion/VanillaChips.cs:367；原版 Item 表 item_glock_receiver_name）。开打用的芯片在军械库 2 级标价 600（据 GunsmithExpansion/NightShop.cs:187）。'
---
