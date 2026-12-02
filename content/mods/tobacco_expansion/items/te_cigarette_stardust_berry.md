---
item_id: 'te_cigarette_stardust_berry'
mod: 'tobacco_expansion'
usage:
  - type: 'craft'
    text: '遗光档只能靠提取液做出来: 1 份烟丝、2 张卷烟纸、1 份星尘莓提取液, 4 电; 机器不会自己产出这一档'
    source: '据 Machines.cs:355-386;Rules.cs:268'
  - type: 'order'
    text: '第 4 枚生产商印章的特殊委托按 ExactTier 3 收 5 件遗光烟酒, 星尘莓与虚空李是仅有的两款; 珍稀级普通委托（≥2 档）也收'
    source: '据 SpecialCommissions.cs:74-91;OrderLine.cs:45-52;OrderGeneration.cs:186-190'
  - type: 'limit'
    text: '印章攒到 4 枚后会开出多年生试验委托: 每种风味烟与基础烟各 1 件, 且全部要求 4 级印章（xuxu外环公司）标记, 星尘莓是其中一件'
    source: '据 SpecialCommissions.cs:43-57'
  - type: 'sell'
    text: '遗光档可被放大镜验真, 烟贩手上赝品比例不低; 赝品打五折, 瑕疵再打七折'
    source: '据 Rules.cs:368-371;Visitors.cs:491-494;Packaging.cs:12-19'
sources:
  - source: '制烟机'
    detail: '星尘莓提取液由空针管扎果实取得, 一颗果实一份、一支针管一次; 制烟成功后针管消失（据 ToolActions.cs:136-154;Machines.cs:404-421;zh.csv:60）'
  - source: '烟贩'
    detail: '遗光档烟贩库存起始约 1%（100/10000）, 每抽到低于遗光档的烟就累加, 抽中后清零; 星尘莓、虚空李各占其半（据 VendorOddsRules.cs:9-12;VendorQuality.cs:36-52;Visitors.cs:488-492）'
related:
  - 'te_cigarette_void_plum'
  - 'be_stardust_berry_fruit'
  - 'be_stardust_berry_seed'
  - 'te_producer_stamp_machine'
  - 'te_extract_syringe'
notes: '底价 900, 占 2×2 格, 品类 SUBSTANCE、LUXURY_ITEM; 出厂「手工自制」-20%（900 → 720）, 叠 4 级印章 +80% 后是四档里最贵的一类; 瑕疵 -30%, 赝品成交减半。(据 GameplaySettings.cs:27,29;ProducerLabels.cs:51-65,133;Items.cs:148,190-200)'
---
