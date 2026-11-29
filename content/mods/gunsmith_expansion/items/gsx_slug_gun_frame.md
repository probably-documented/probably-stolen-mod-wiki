---
item_id: 'gsx_slug_gun_frame'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '框架上装一个枪械零件就成一把喇叭管霰弹枪；底子跟着框架走，所以打印时金属锭的纯度直接决定成品有多好，装零件那一步不再加材料。'
    source: '据 GunsmithExpansion/Printing.cs:203-211、zh.csv:232、zh.csv:233'
  - type: 'limit'
    text: '它只带框架标记，不是武器：没有火力与精度这些属性，也装不了导轨件或枪管件，拆解表里同样没有它。'
    source: '据 GunsmithExpansion/Printing.cs:203-211、GunsmithExpansion/Workshop.cs:211-240'
  - type: 'sell'
    text: '框架价值 100、违禁 2 级；维克丝的板子只卖不收，所以它只能自己装成枪再出手，或者留作备件。'
    source: '据 GunsmithExpansion/Printing.cs:42-47、NightShop.cs:496-517、NightShop.cs:577-609'
sources:
  - source: '自行打印'
    detail: '用“喇叭管”框架芯片（gsx_chip_slug_gun）在打印机里打：进度 65，一次吃 1 块金属锭，要求金属打印模组与数控模组；默认出 1 个，每装一枚批量数控模组再多出 1 个，托盘与店里都放不下就留在机器里。（据 Printing.cs:40-48、Printing.cs:214-234、FinishPrintingPatch.cs:100-170）'
related:
  - 'gsx_chip_slug_gun'
  - 'gsx_slug_gun'
  - 'gsx_module_cnc_series'
  - 'gsx_ammo_12'
notes: '价格 100、占 6×3，违禁 2 级，无品类；名字由 frame_name 拼出，厂商 spacer（据 Printing.cs:40-48、Printing.cs:203-211、zh.csv:175）。芯片在军械库 2 级标价 480，芯片本体价值 400（据 NightShop.cs:133）。'
---
