---
item_id: 'te_cigarette_sichuan_pepper'
mod: 'tobacco_expansion'
usage:
  - type: 'craft'
    text: '花椒提取液配 1 份烟丝、2 张卷烟纸, 4 电出一包; 制烟时还能往梦尘区塞梦尘、芬太片或其它含快感／毒性的药品, 整组数量一起吸进这一包, 化成化学值'
    source: '据 Machines.cs:267-273,331-386;zh.csv:118'
  - type: 'process'
    text: '加料后烟上带化学意图与快感、毒性数值, 右键烟况可以分开看到实际值; 数值来自药品的液体成分乘以整组数量'
    source: '据 CigaretteChemistry.cs:43-89,101-114'
  - type: 'order'
    text: '凡间档普通委托会点到它; 第 1 枚印章的特殊委托收 5 件 ExactTier 0 烟酒, 加料与否不影响档位'
    source: '据 OrderGeneration.cs:186-190;SpecialCommissions.cs:74-91;OrderCatalog.cs:25'
  - type: 'use'
    text: '尼古丁成瘾时右键「摄入」, 一包 3 次; 加过药的烟同时把这批化学成分带进摄入'
    source: '据 CigaretteActions.cs:16-45;CigaretteChemistry.cs:11-26'
sources:
  - source: '制烟机'
    detail: '花椒口味来自提取液; 梦尘区是选放, 不放也能正常制烟, 放了才带化学值; 湿烟丝会做出不可修复的瑕疵（据 Machines.cs:316-320,365-386;zh.csv:118）'
  - source: '烟贩'
    detail: '凡间档烟贩库存里每款凡间风味约占总库存 8%, 花椒是其中之一; 库存按档位抽样, 档位概率随证书与连败次数浮动（据 Visitors.cs:488-492;VendorOddsRules.cs:9-12）'
related:
  - 'te_cigarette_yellow_grape'
  - 'te_cigarette_wormwood'
  - 'be_sichuan_pepper_fruit'
  - 'be_sichuan_pepper_seed'
  - 'te_cigarette_machine'
notes: '底价 180, 占 2×2 格, 品类 SUBSTANCE、LUXURY_ITEM; 出厂「手工自制」-20%（180 → 144）; 加料不会改底价, 只加化学值; 凡间档不判真伪。(据 GameplaySettings.cs:27,29;ProducerLabels.cs:51-65,133;Items.cs:148,190-200)'
---
