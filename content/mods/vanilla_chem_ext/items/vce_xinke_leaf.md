---
item_id: 'vce_xinke_leaf'
mod: 'vanilla_chem_ext'
usage:
  - type: 'process'
    text: '把液体容器接到搅拌机上,放入若干新柯叶搅碎,叶里的生物碱会溶进容器:每片按 0.5 毫升 × 产量性状倍率 × 大小/100 计算,叶片大小取 60(小)、100(普通)或 150(大)。可先用酸碱凝聚蛋白质、再用韧棉织物滤掉大颗粒。'
    source: '据 zh.csv:191(crackine_1);Xinke.cs:131-138,150-166,264-276'
  - type: 'craft'
    text: '把含生物碱的液体加酸到约占总量 5%,加热到 100°C 以上蒸干水分;水降到 1% 以下后生物碱与酸结合成盐酸快克粉,每份生物碱消耗 0.1 份酸,之后还要用蒸发器除酸、成型机装瓶。'
    source: '据 zh.csv:192-196;Xinke.cs:10;Crackine.cs:29-38,134-176'
  - type: 'limit'
    text: '带 NARCOTIC/SUBSTANCE 品类、消费强度 1 和违禁等级 1,属于违禁品,不能当普通商品正常上架;叶片还含水分 8 毫升 × 大小/100、蛋白质 1.5 毫升 × 大小/100。'
    source: '据 Xinke.cs:48,234-262'
sources:
  - source: '新柯树'
    detail: '种下后 24 进度成熟,一次收 8 片叶,按植株健康度分成小、普通、大三种;多年生,之后每 12 进度再收一次,每次还固定返 1 颗种子。(据 Xinke.cs:22-36,168-203)'
  - source: 'shady farmer'
    detail: '这位顾客摆货时往货里塞新柯叶:一片小(7)、一片普通(11),75% 再多一片普通,50% 再多一片大(17)。(据 Xinke.cs:373-385;XinkeShadyFarmerPatch.cs:6-9)'
related:
  - 'vce_xinke_seed'
  - 'vce_crackine_vial'
  - 'vce.crackine_notes'
  - 'vce.advanced_chem_guide'
notes: '价格按大小 7/11/17,占 1×2;NARCOTIC/SUBSTANCE;违禁等级 1,消费强度 1;固有生物碱产量 3 级,大小决定价格、生物碱量与含水/蛋白质量;叶片继承种子的基因。(据 Xinke.cs:52-66,234-262,278-299)'
---
