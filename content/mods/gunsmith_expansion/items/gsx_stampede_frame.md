---
item_id: 'gsx_stampede_frame'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '打印出来后往框架上装一个枪械零件（gun_part）就完成一把奔牛；走原版框架机制，不用翻新台，除那一个枪械零件外不再吃别的材料。'
    source: '据 GunsmithExpansion/Printing.cs:197-205、Localization/zh.csv:195'
  - type: 'use'
    text: '框架价值 300、违禁 3 级，是九张金属框架里第三贵的一张；成色按打印时投入的金属锭纯度结算，金属越纯成品属性越高（最多 +100%）。'
    source: '据 GunsmithExpansion/Printing.cs:110-122、GunsmithExpansion/Printing.cs:203-204、GunsmithExpansion/NozzlePatch.cs:28-31、Localization/zh.csv:248'
  - type: 'limit'
    text: '框架本身不是枪：只带框架标记，没有六项属性、不能装配件，也不是 ADV_GUN 拆解对象，拆不出枪械零件。'
    source: '据 GunsmithExpansion/Printing.cs:197-205、GunsmithExpansion/Workshop.cs:10-129'
sources:
  - source: '自行打印'
    detail: '用奔牛框架芯片（gsx_chip_stampede）在打印机里打：进度 135，一次吃 1 块金属锭加 7 块废金属，要求金属打印模组、数控模组，且投入格里的金属锭必须全部是完美纯度；默认出 1 个，每装一枚批量数控模组再多出 1 个，输出槽放不下的会先落进店铺，店里也放不下就留在机器里等下一晚。（据 GunsmithExpansion/Printing.cs:110-122、GunsmithExpansion/Printing.cs:208-231、GunsmithExpansion/FinishPrintingPatch.cs:35-50、GunsmithExpansion/FinishPrintingPatch.cs:103-132、Localization/zh.csv:630）'
related:
  - 'gsx_chip_stampede'
  - 'gsx_stampede'
  - 'gsx_module_cnc_series'
  - 'gsx_chip_pouch'
notes: '价格 300、占 7×3，违禁 3 级；名字由 frame_name 模板拼出，厂商登记为 spacer（据 GunsmithExpansion/Printing.cs:110-122、GunsmithExpansion/Printing.cs:197-205）。同批的堡垒打印框架价值 335，比它贵 35（据 GunsmithExpansion/Printing.cs:123-131）。'
---
