---
item_id: 'gsx_lancet_frame'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '打印出来后往框架上装一个枪械零件，就得到一把能用的柳叶刀；这一步走原版框架机制，不用翻新台，除了那一个枪械零件不再吃别的材料。'
    source: '据 Printing.cs:197-205、zh.csv:195、zh.csv:247、zh.csv:262'
  - type: 'use'
    text: '框架成色按打印时的质量结算：柳叶刀属于高端框架，NozzlePatch 会把打印机调整后的质量写进框架；金属锭越纯成品属性越高（最多 +100%），装成枪时由框架带入成品属性与估值。'
    source: '据 NozzlePatch.cs:28-31、FrameFinishQualityPatch.cs:15-18、PrintQuality.cs:22-38、zh.csv:248'
  - type: 'limit'
    text: '框架自己不是枪：没有六项属性、不吃配件，也不在 ADV_GUN 拆解名单里——用螺丝刀拆解只处理带 ADV_GUN 标记的 mod 成品枪，框架拆不出枪械零件。'
    source: '据 Printing.cs:197-205、Workshop.cs:57-64、ModGunDisassemblyPatch.cs:14-52'
sources:
  - source: '自行打印'
    detail: '用柳叶刀芯片（gsx_chip_lancet）在打印机里打：进度 180，一次消耗 2 个金属锭和 3 个电子元件（普通），默认出 1 个框架；打印机必须装金属打印模组与数控模组，投入格里的金属锭还必须全是完美纯度（GSX_PERFECT_INGOTS）；每装一枚批量数控模组多出 1 个框架、材料不变，输出槽放不下会落进店里，店里也放不下就留在机器里等下一晚。（据 Printing.cs:99-110、Printing.cs:214-225、FinishPrintingPatch.cs:40-50、FinishPrintingPatch.cs:90-132）'
related:
  - 'gsx_chip_lancet'
  - 'gsx_lancet'
  - 'gsx_module_cnc_series'
  - 'gsx_chip_pouch'
  - 'gsx_tagged_parcel'
  - 'gsx_stampede_frame'
notes: '价值 460、占 7×3；无品类；违禁 3 级；厂商 spacer；名字用模板 frame_name（“{0}打印框架”），框架价值比同型号成品枪低得多，且只能靠芯片打印（据 Printing.cs:99-110、Printing.cs:197-205、zh.csv:192）。'
---
