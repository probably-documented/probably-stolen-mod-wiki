---
item_id: 'te_dry_tobacco_large'
mod: 'tobacco_expansion'
usage:
  - type: 'drag-target'
    text: '拖刀具切丝：普通刀具出 4 份，xuxu小刀出 8 份；产量是普通干烟叶的 4 倍，切出的烟丝继承它的潮气。'
    source: '据 ToolActions.cs:285-305;Rules.cs:360-366'
  - type: 'craft'
    text: '整片当茄衣用：制烟机的烟纸区放 1 片巨大干烟叶，烟丝区备 4 份烟丝，耗 4 点电，卷成 1 支雪茄。'
    source: '据 Machines.cs:311,434-472'
  - type: 'limit'
    text: '过夜受潮后仍可切丝或卷茄，但湿的茄衣或湿烟丝都会让这支雪茄带不可修复的瑕疵，价值降低 30%。'
    source: '据 NightProcessing.cs:82-86;Machines.cs:434-469;Rules.cs:368-371'
sources:
  - source: '烘干机'
    detail: '大烟叶放进烘干机烘一晚得到巨大干烟叶，不带潮气；整批烘干同样固定耗 6 点电。(据 Machines.cs:301-307,512-551;Rules.cs:342-352)'
  - source: '自然风干'
    detail: '大烟叶在外面放 2 晚也会变成巨大干烟叶，但带潮气；想保住茄衣品质就得先烘干或收进防潮盒。(据 NaturalDrying.cs:9,17-24;NightProcessing.cs:80-89)'
related:
  - 'te_tobacco_leaf_large'
  - 'te_dry_tobacco'
  - 'te_cigar'
  - 'te_cigarette_machine'
  - 'te_xuxu_knife'
notes: '价格 35，占 3×3 格；一片能切 8 份烟丝或卷 1 支雪茄，雪茄基础价 1050，湿料做的一律打七折。(据 ItemDefinitions.cs:15;GameplaySettings.cs:23;Rules.cs:368-371)'
---
