---
item_id: 'gsx_chip_five_seven'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进打印机芯片槽：进度 70，材料是 1 块金属锭加 2 卷 3D 打印耗材（双材料格），产出五七手枪打印框架；进度与材料都要求金属打印模组 + 数控模组同时在场。'
    source: '据 Printing.cs:85-97、Printing.cs:214-234'
  - type: 'use'
    text: '框架装一个枪械零件就成五七手枪；框架价值 115、违禁 2 级，和喇叭管、哨兵10 的框架同为 2 级，装成枪后按二级枪算。'
    source: '据 Printing.cs:203-211、Printing.cs:85-97、Progression.cs:522-543'
  - type: 'limit'
    text: '六张框架芯片里只有它同时吃金属和塑料，缺哪样都开不了工；一次出 1 个框架，批量数控模组每次再加 1 个。'
    source: '据 Printing.cs:220-231、FinishPrintingPatch.cs:100-107'
sources:
  - source: '维克丝的军械库'
    detail: '合同 II 与二级资格到位后上架，基准价 625；固定清单，条件满足的每晚都在。（据 NightShop.cs:135、NightShop.cs:550-609）'
related:
  - 'gsx_five_seven_frame'
  - 'gsx_five_seven'
  - 'gsx_module_cnc_series'
  - 'gsx_chip_pouch'
notes: '基础价 520、占 1×1（据 Printing.cs:90、Printing.cs:216）。五七打的是 .22 高速弹，所以这张芯片打出的枪也能吃 10 毫米口径改装套件（只要口径标签是 22）；框架本身仍是金属路线、打印时按金属锭纯度结算成色（据 Guns.cs:41、zh.csv:232-233）。'
---
