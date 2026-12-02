---
item_id: 'te_cigarette_rice'
mod: 'tobacco_expansion'
usage:
  - type: 'craft'
    text: '1 份烟丝、2 张卷烟纸、1 份水稻提取液进制烟机, 4 电出一包; 提取液也可以从酿酒拓展的原浆里抽, 每次四分之一、一支针管抽两次, 余液不能串味'
    source: '据 Machines.cs:331-386,404-421;ToolActions.cs:216-271'
  - type: 'order'
    text: '凡间档普通委托（最低 0 档）点名凡间风味烟时会点到它; 第 1 枚印章的特殊委托按 ExactTier 收 5 件凡间烟酒, 水稻烟也算一件'
    source: '据 OrderGeneration.cs:186-190;OrderLine.cs:45-52;SpecialCommissions.cs:74-91'
  - type: 'sell'
    text: '瑕疵品成交价打七折, 且不可修复; 凡间档不判真伪, 没有赝品扣价这一步'
    source: '据 Rules.cs:368-371;Items.cs:260-264'
  - type: 'use'
    text: '尼古丁成瘾时右键「摄入」, 一包 3 次用量; 未成瘾右键只能查烟况和贴牌'
    source: '据 CigaretteActions.cs:16-45;zh.csv:42'
sources:
  - source: '制烟机'
    detail: '水稻口味由提取液决定, 没有它就退化成基础烟; 烟丝过夜会受潮, 受潮烟丝卷出的瑕疵不可修复（据 Machines.cs:355-386,495-545;zh.csv:8）'
  - source: '烟贩'
    detail: '凡间档约占烟贩库存八成, 八款凡间风味平分, 每款约占总库存 8%; 有证书或连续未抽中情思、遗光档时比例会浮动（据 Visitors.cs:488-492;VendorOddsRules.cs:9-12）'
related:
  - 'te_cigarette_wheat'
  - 'te_cigarette_sugarcane'
  - 'be_rice_fruit'
  - 'be_rice_seed'
  - 'te_cigarette_machine'
notes: '底价 180, 占 2×2 格, 品类 SUBSTANCE、LUXURY_ITEM; 出厂「手工自制」-20%（180 → 144）, 印章或贴牌可换公司价; 凡间档没有真伪鉴定。(据 GameplaySettings.cs:27,29;ProducerLabels.cs:51-65,133;Items.cs:148,190-200;Flavor.cs:14)'
---
