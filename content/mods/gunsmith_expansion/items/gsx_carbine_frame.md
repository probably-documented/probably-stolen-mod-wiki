---
item_id: 'gsx_carbine_frame'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '打印出来后往框架上装一个枪械零件，就得到一把能用的远瞻；这一步走原版框架机制，不用翻新台，除了那一个枪械零件不再吃别的材料。'
    source: '据 zh.csv:178、zh.csv:232、Printing.cs:203-211'
  - type: 'use'
    text: '框架的成色按打印时的金属锭纯度结算，金属越纯成品属性越高（最多 +100%）；装上枪械零件后，这把底子直接变成远瞻的属性。'
    source: '据 zh.csv:232-233、Printing.cs:203-211'
  - type: 'limit'
    text: '框架自己不是枪：带 GUN_FRAME_TAG，没有六项属性、不吃配件，也不进拆解名单——拆解只处理 ADV_GUN 的成品枪，框架拆不出枪械零件。'
    source: '据 Printing.cs:203-211、NozzlePatch.cs:25-26、Workshop.cs:211-240'
sources:
  - source: '自行打印'
    detail: '用“远瞻”芯片在打印机里打：进度 110，一次消耗 3 块金属锭，要求打印机装着金属打印模组与数控模组，默认出 1 个框架；每装一枚批量数控模组再多出 1 个，输出槽放不下的会落进店里，店里也放不下就留在机器里等下一晚。（据 Printing.cs:67-75、Printing.cs:220-231、FinishPrintingPatch.cs:100-150）'
related:
  - 'gsx_chip_carbine'
  - 'gsx_carbine'
  - 'gsx_module_cnc_series'
  - 'gsx_chip_pouch'
notes: '价格 220、占 7×3，违禁 3 级，无品类；名字与图标都跟远瞻同一套，但不是同一件东西（据 Printing.cs:67-75、Printing.cs:203-211）。维克丝的板子只卖不收，框架只能自己装成枪再出手；装枪用的枪械零件可从她那里按 40 买，或拆 mod 枪得到（据 NightShop.cs:98-99、Workshop.cs:53-60）。'
---
