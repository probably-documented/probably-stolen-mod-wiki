---
item_id: 'vce_chili_seed'
mod: 'vanilla_chem_ext'
usage:
  - type: 'use'
    text: '种进种植槽即可,生长进度 24,每株一次收获 8 个空心灯;生长中消耗养分 320(施用范围 50、每次施用 60)和水 100。'
    source: '据 Lantern.cs:28-42,225-229'
  - type: 'process'
    text: '收获时按植株健康度返还种子:健康度 50 以下只返 1 颗,51-80 有 50% 概率返 2 颗,80 以上固定返 2 颗。'
    source: '据 Lantern.cs:237,242-257'
  - type: 'limit'
    text: '自带「产量」3 级与「污染」1 级:果实按产量等级注入辣椒素,同时把所在种植水的污染系数拉到 1.15,需要比普通作物更勤地换水。'
    source: '据 Lantern.cs:32,38,225-229'
sources:
  - source: '卡特尔小贩'
    detail: '小贩来店摆货时对空心灯种子抽两次,每次 70% 上架一颗,售价 20;小贩第 5 天首次出现,之后每 7 天(解锁退休化学家)或每 28 天来一次。(据 CartelVendor.cs:5-7,45-70,160-166;Lantern.cs:287)'
    probability: '每次摆货两颗各 70%'
  - source: '收获返还'
    detail: '种下的空心灯收获时会返还种子,健康度越高返得越多,最多 2 颗,可以留种继续扩种。(据 Lantern.cs:237,242-257)'
related:
  - 'vce_chili'
  - 'vce_incapacitant_vial'
  - 'vce.lantern_notes'
  - 'vce.advanced_chem_guide'
notes: '价格 20,占 1×1;SEED;生长进度 24、一次 8 个,养分 320(范围 50、每次 60),水 100,污染系数 1.15;自带产量 3 级、污染 1 级。(据 Lantern.cs:28-42,225-229,286-288)'
---
