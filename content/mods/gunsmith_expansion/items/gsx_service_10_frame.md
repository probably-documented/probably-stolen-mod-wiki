---
item_id: 'gsx_service_10_frame'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '往框架上装一个枪械零件就得到一把能用的哨兵10；这一步走原版框架机制，不用过翻新台，除了那一个枪械零件不再吃别的材料。'
    source: '据 GunsmithExpansion/Printing.cs:203-211、zh.csv:177、zh.csv:232'
  - type: 'use'
    text: '成色在打印时按金属锭纯度结算，金属越纯成品属性越高（最多 +100%）；框架自己就带 2 级违禁，装成枪后整把枪仍是 2 级。'
    source: '据 GunsmithExpansion/Printing.cs:203-211、zh.csv:233、GunsmithExpansion/FinishPrintingPatch.cs:120'
  - type: 'limit'
    text: '框架不是枪：没有六项属性、不吃配件，也不在拆解名单里——拆解只处理 ADV_GUN 的成品枪，这张框架拆不出枪械零件。'
    source: '据 GunsmithExpansion/Printing.cs:203-211、NozzlePatch.cs:25-26、GunsmithExpansion/Workshop.cs:211-240'
sources:
  - source: '自行打印'
    detail: '用“哨兵10”框架芯片（gsx_chip_service_10）在打印机里打：进度 70，一次吃 2 块金属锭，要求金属打印模组与数控模组同时在场；默认出 1 个框架，每装一枚批量数控模组再多出 1 个，输出槽放不下的会落进店里，店里也放不下就留在机器里等下一晚。（据 Printing.cs:49-57、Printing.cs:214-234、FinishPrintingPatch.cs:100-170）'
related:
  - 'gsx_chip_service_10'
  - 'gsx_service_10'
  - 'gsx_module_cnc_series'
  - 'gsx_chip_pouch'
notes: '价格 110、占 4×3，违禁 2 级，无品类；名字由 frame_name 模板拼出（“{0}打印框架”），厂商登记为 spacer（据 Printing.cs:49-57、Printing.cs:203-211、zh.csv:175）。开打用的芯片在军械库 2 级标价 600（据 NightShop.cs:134）。'
---
