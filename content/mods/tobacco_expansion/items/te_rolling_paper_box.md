---
item_id: 'te_rolling_paper_box'
mod: 'tobacco_expansion'
usage:
  - type: 'use'
    text: '双击打开看还剩几张；盒内 8 格，满盒正好 8 张卷烟纸，够 4 包烟用。'
    source: '据 Items.cs:167-189,207-226'
  - type: 'craft'
    text: '整盒放进制烟机的烟纸区就行，机器每包自动从盒里扣 2 张；纸用完盒子不消失，可以拿回来重新装。'
    source: '据 Machines.cs:333-354;PaperBoxes.cs:12-28'
  - type: 'limit'
    text: '盒里只收卷烟纸，最多 8 张，装第 9 张放不进去；盒子和纸的归属绑定，柜台里的盒子装不了自己包里的纸，反过来也一样。'
    source: '据 PaperBoxes.cs:12-28;Items.cs:228-244'
  - type: 'order'
    text: '辰子香烟商店的固定货：开局 4 盒，外环区声望每 20 点加 1 盒，最多 14 盒；声望为负也不减量。'
    source: '据 OuterTobaccoReputation.cs:34,42;TobaccoShopLayout.cs:196-239'
sources:
  - source: '辰子香烟商店'
    detail: '每次到店上架的是装满 8 张纸的整盒，买下的盒子连内容物一起归买家；货量只按正面声望增加，最多 14 盒。(据 TobaccoShop.cs:299-341;OuterTobaccoReputation.cs:42;Items.cs:207-226)'
related:
  - 'te_rolling_paper'
  - 'te_cigarette_machine'
  - 'te_tobacco_shred'
  - 'te_cigarette_regular'
notes: '价格 1（盒子本身），占 1×2 格；满盒的整盒估价是盒内 8 张纸的合计再减 1。(据 ItemDefinitions.cs:18;FullPaperBoxPricePatch.cs:15-25)'
---
