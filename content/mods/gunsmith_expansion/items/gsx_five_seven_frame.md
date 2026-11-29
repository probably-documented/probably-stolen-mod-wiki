---
item_id: 'gsx_five_seven_frame'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '往框架上装一个枪械零件（gun_part）就完成一把五七，这一步走原版框架机制，不用翻新台，也不再吃别的材料。'
    source: '据 GunsmithExpansion/Printing.cs:203-211；zh.csv:177'
  - type: 'use'
    text: '成色在打印时按金属锭纯度结算，金属越纯成品属性越高（最多 +100%）；框架价值 115、违禁 2 级，是六张金属框架里唯一同时要 1 块金属锭和 2 卷塑料的。'
    source: '据 GunsmithExpansion/Printing.cs:85-97、Printing.cs:203-211；zh.csv:232-233'
  - type: 'limit'
    text: '框架自己不是枪：只带框架标记，没有六项属性、不吃配件；它也不是 ADV_GUN，拆解表里没有它，拆不出枪械零件。'
    source: '据 GunsmithExpansion/Printing.cs:203-211、GunsmithExpansion/Workshop.cs:10-102'
sources:
  - source: '自行打印'
    detail: '用“五七”框架芯片在打印机里打：进度 70，一次吃 1 块金属锭加 2 卷 3D 打印耗材，要求金属打印模组与数控模组同时在场；默认出 1 个框架，每装一枚批量数控模组再多出 1 个，输出槽放不下的会落进店里，店里也放不下就留在机器里等下一晚。（据 Printing.cs:85-97、Printing.cs:214-234、FinishPrintingPatch.cs:100-150）'
related:
  - 'gsx_chip_five_seven'
  - 'gsx_five_seven'
  - 'gsx_module_cnc_series'
  - 'gsx_chip_pouch'
notes: '价格 115、占 5×3，违禁 2 级，无品类；名字由 frame_name 模板拼出，厂商登记为 spacer（据 Printing.cs:86-90、Printing.cs:203-211）。'
---
