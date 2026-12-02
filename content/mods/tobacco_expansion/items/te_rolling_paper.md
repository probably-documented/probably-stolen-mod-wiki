---
item_id: 'te_rolling_paper'
mod: 'tobacco_expansion'
usage:
  - type: 'craft'
    text: '制烟机的烟纸区放卷烟纸，每卷 1 包烟固定吃 2 张；烟丝、电、纸三样缺一不可，纸只剩 1 张时机器不开工。'
    source: '据 Machines.cs:245-276,331-354;GameplaySettings.cs:15,17'
  - type: 'process'
    text: '散张是从盒装卷烟纸里取出来的：双击满盒，把盒里的纸拖到背包或直接拖进烟纸区，空出来的位置还能再装回去。'
    source: '据 Items.cs:161-189,207-226;PaperBoxes.cs:12-28'
  - type: 'limit'
    text: '机器把库存里的散张和盒内纸合并扣用，散张不够就自动从盒里拿；整盒放进机器时，盒子留在机器里当容器。'
    source: '据 Machines.cs:331-354'
sources:
  - source: '盒装卷烟纸'
    detail: '满盒 8 张，拆出来就是散张卷烟纸；辰子的柜台只卖整盒，不单卖散张。(据 Items.cs:207-226;TobaccoShopLayout.cs:234-239)'
related:
  - 'te_rolling_paper_box'
  - 'te_cigarette_machine'
  - 'te_tobacco_shred'
  - 'te_cigarette_regular'
notes: '价格 5，占 1×2 格；1 包烟用 2 张，按底价算每包用纸成本 10；不能在柜台单买。(据 ItemDefinitions.cs:17;GameplaySettings.cs:17;TobaccoShopLayout.cs:234-239)'
---
