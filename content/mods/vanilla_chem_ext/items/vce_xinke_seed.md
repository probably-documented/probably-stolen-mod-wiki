---
item_id: 'vce_xinke_seed'
mod: 'vanilla_chem_ext'
usage:
  - type: 'use'
    text: '种进种植槽或水培机即可:成熟进度 24,一次收 8 片新柯叶并固定返 1 颗种子;多年生,之后每 12 进度再收一次。生长期间消耗养分 250(施用范围 75、每次施用 30)和水 20。'
    source: '据 Xinke.cs:22-36,168-181'
  - type: 'process'
    text: '收获的叶片按植株健康度分大小,健康度越高大叶越多,价格 7/11/17;每片叶的生物碱量由固有产量性状 3 级决定,按 0.5 毫升 × 倍率 × 大小/100 计算,所以种子性状直接决定整条快克因产线的产出。'
    source: '据 Xinke.cs:150-166,183-203,264-299'
  - type: 'limit'
    text: '自带六项固有性状:生物碱产量 3 级,weak、hardy、drought_resistant、simple_genome、perennial 各 1 级;带 SEED 品类和违禁等级 1,属于违禁品。'
    source: '据 Xinke.cs:66-68,168-181,220-223'
sources:
  - source: '卡特尔小贩'
    detail: '小贩摆货时对新柯树种子抽两次,每次 70% 上架一颗,售价 30。(据 CartelVendor.cs:153-159;Xinke.cs:213-232)'
    probability: '每次摆货两颗各 70%'
  - source: '收获返还'
    detail: '种下的新柯树每次收获都固定返 1 颗种子,可以一直留种扩种。(据 Xinke.cs:183-191)'
  - source: '调试菜单'
    detail: '调试菜单的「Xinke: 2 seeds + 3 leaves」给 2 颗种子和小、普通、大三种叶片各一片。(据 IndustrialAlcohol.cs:27;Xinke.cs:387-409)'
related:
  - 'vce_xinke_leaf'
  - 'vce.crackine_notes'
  - 'vce_crackine_vial'
  - 'vce.advanced_chem_guide'
notes: '价格 30,占 1×1;SEED;违禁等级 1;生长进度 24、一次 8 片、再收间隔 12、养分 250(范围 75、每次 30)、水 20、污染系数 1.01。(据 Xinke.cs:22-42,66-68,168-181,222-223)'
---
