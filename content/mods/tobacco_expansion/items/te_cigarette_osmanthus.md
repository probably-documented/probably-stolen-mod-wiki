---
item_id: 'te_cigarette_osmanthus'
mod: 'tobacco_expansion'
usage:
  - type: 'craft'
    text: '制烟机里 1 份烟丝、2 张卷烟纸、1 份桂花提取液, 耗 4 电出一包; 提取液由空针管扎一颗桂花果实取得, 走果实路线一支针管只够一包, 制烟成功后针管消失'
    source: '据 Machines.cs:331-386,404-421;ToolActions.cs:136-154'
  - type: 'order'
    text: '第 3 枚生产商印章对应的特殊委托按 ExactTier 收 5 件情思档烟或酒, 桂花烟正好同档; 珍稀级的普通委托只要求不低于 2 档, 也能交'
    source: '据 SpecialCommissions.cs:74-91;OrderLine.cs:45-52;OrderGeneration.cs:186-190'
  - type: 'sell'
    text: '情思档起可用放大镜验真, 赝品成交价打五折; 烟况瑕疵另打七折, 两项可以叠'
    source: '据 Rules.cs:368-371;Flavor.cs:14;Packaging.cs:12-19'
  - type: 'use'
    text: '有尼古丁成瘾时右键「摄入」, 一包 3 次用量; 没成瘾只能打开烟况菜单'
    source: '据 CigaretteActions.cs:16-45'
sources:
  - source: '制烟机'
    detail: '烟丝区 1 份、烟纸区 2 张, 提取液区放桂花提取液, 电池耗 4 电; 烟丝受潮仍能卷, 但成品瑕疵不可修复; 不放提取液只出基础烟（据 Machines.cs:301-386;GameplaySettings.cs:15,17）'
  - source: '烟贩'
    detail: '情思档烟贩库存起始约占 3%（300/10000）, 每抽到低于情思档一包就累加, 抽中情思档后清零; 情思档只有桂花、杨梅两款, 抽中后各占一半（据 VendorOddsRules.cs:9-12;VendorQuality.cs:36-52;Visitors.cs:488-492）'
related:
  - 'te_cigarette_bayberry'
  - 'be_osmanthus_fruit'
  - 'be_osmanthus_seed'
  - 'te_extract_syringe'
  - 'te_cigarette_machine'
notes: '底价 450, 占 2×2 格, 品类 SUBSTANCE、LUXURY_ITEM; 出厂挂「手工自制」按 -20% 计（450 → 360）, 用印章机或一次性贴牌可换成公司价; 瑕疵再 -30%, 赝品成交打五折。(据 GameplaySettings.cs:27,29;ProducerLabels.cs:51-65,133;Items.cs:148,190-200;Rules.cs:368-371)'
---
