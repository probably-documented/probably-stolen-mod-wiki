---
item_id: 'gsx_snub_revolver_frame'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '往框架上装一个枪械零件就完成一把斗牛犬短管左轮；除了那一个零件不再吃别的材料，也不用过翻新台。'
    source: '据 GunsmithExpansion/Printing.cs:203-211、zh.csv:177、zh.csv:232'
  - type: 'use'
    text: '框架价值 150、违禁 3 级，六张金属框架里只有打桩机框架（170）和远瞻框架（220）比它贵；成色仍按打印时的金属锭纯度结算（最多 +100%），装好后左轮的属性就是这层底子。'
    source: '据 GunsmithExpansion/Printing.cs:76-84、Printing.cs:203-211、zh.csv:233'
  - type: 'limit'
    text: '框架只带框架标记：没有六项属性、没有导轨和特殊槽，不能装配件，也不能用螺丝刀拆回枪械零件。'
    source: '据 GunsmithExpansion/Printing.cs:203-211、GunsmithExpansion/Workshop.cs:211-240'
sources:
  - source: '自行打印'
    detail: '用“斗牛犬”框架芯片（gsx_chip_snub_revolver）在打印机里打：进度 80，一次吃 2 块金属锭，要求金属打印模组与数控模组；默认出 1 个，每装一枚批量数控模组再多出 1 个，放不下的会先落进店里、再不行就留在机器里等下一晚。（据 Printing.cs:76-84、Printing.cs:214-234、FinishPrintingPatch.cs:100-170）'
related:
  - 'gsx_chip_snub_revolver'
  - 'gsx_snub_revolver'
  - 'gsx_module_cnc_series'
  - 'gsx_chip_pouch'
notes: '价格 150、占 4×2，违禁 3 级，无品类；名字由 frame_name 拼出，厂商 spacer（据 Printing.cs:76-84、Printing.cs:203-211、zh.csv:175）。芯片在军械库 3 级标价 780，芯片本体价值 650（据 NightShop.cs:139）。'
---
