---
item_id: 'te_cigarette_regular'
mod: 'tobacco_expansion'
usage:
  - type: 'craft'
    text: '制烟机不放提取液就出这一包: 1 份烟丝加 2 张卷烟纸, 耗 4 电; 提取液区空着时机器固定做基础烟'
    source: '据 Machines.cs:331-382'
  - type: 'order'
    text: '委托机每天第一张固定单是二选一: 4 包基础烟, 或 2 包任意凡间风味烟（不含基础烟）'
    source: '据 OrderGeneration.cs:134-158'
  - type: 'limit'
    text: '凡间档不可鉴定, 放大镜对它没有意义, 系统一律判为正品, 也不会有包装印刷瑕疵'
    source: '据 Items.cs:260-264;Packaging.cs:12-19;Flavor.cs:14'
  - type: 'use'
    text: '尼古丁成瘾时右键「摄入」, 一包 3 次用量; 没成瘾只能开烟况菜单, 看是否受潮、是否瑕疵'
    source: '据 CigaretteActions.cs:16-45;Items.cs:412-417'
sources:
  - source: '制烟机'
    detail: '1 份烟丝 + 2 张卷烟纸 + 4 电, 不放提取液; 烟丝受潮会做出不可修复的瑕疵品（据 Machines.cs:331-386;GameplaySettings.cs:15,17）'
  - source: '烟贩'
    detail: '凡间档库存里约五分之一是不带口味的空位, 落到基础烟上; 其余八款凡间风味平分剩余部分（据 Visitors.cs:488-492）'
related:
  - 'te_cigarette_rice'
  - 'te_cigarette_machine'
  - 'te_rolling_paper'
  - 'te_tobacco_shred'
  - 'te_cigarette_inspection_guide'
notes: '底价 100, 占 2×2 格, 品类 SUBSTANCE、LUXURY_ITEM; 出厂是「手工自制」-20%（100 → 80）, 印章或贴牌可换成公司价; 瑕疵 -30%。凡间档没有真伪可言。(据 GameplaySettings.cs:29;ProducerLabels.cs:51-65,133;Items.cs:122,148,190-200;Rules.cs:368-371)'
---
