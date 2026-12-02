---
item_id: 'te_cigarette_sugarcane'
mod: 'tobacco_expansion'
usage:
  - type: 'craft'
    text: '1 份烟丝、2 张卷烟纸、1 份甘蔗提取液, 耗 4 电; 提取液拖原浆时一支针管能取两包的量, 直接扎果实则只够一包'
    source: '据 Machines.cs:331-386,404-421;ToolActions.cs:244;State.cs:25-32'
  - type: 'order'
    text: '凡间档委托会点到它; 每日固定单的第二个方案「2 包任意凡间风味烟」也认甘蔗, 但不认基础烟'
    source: '据 OrderGeneration.cs:134-158;zh.csv:424'
  - type: 'use'
    text: '尼古丁成瘾时右键「摄入」, 一包 3 次; 没成瘾时右键开出的是烟况菜单, 不是摄入'
    source: '据 CigaretteActions.cs:7-45'
  - type: 'sell'
    text: '手卷出来默认是「手工自制」公司价 -20%; 拿印章机盖上 1 级帕斯泰尔印章可以抹掉这 20%, 盖章不消耗印章'
    source: '据 ProducerLabels.cs:51-65,133;StampMachine.cs:180-204;zh.csv:42'
sources:
  - source: '制烟机'
    detail: '甘蔗与小麦、水稻同属凡间档, 价格 180; 湿烟丝卷出的瑕疵不可修复（据 GameplaySettings.cs:27;Flavor.cs:16-24;Machines.cs:379）'
  - source: '烟贩'
    detail: '凡间档在烟贩库存里每款约占 8%, 八款平分; 库存档位由证书等级和之前的连败次数决定（据 Visitors.cs:488-492;VendorOddsRules.cs:9-12）'
related:
  - 'te_cigarette_rice'
  - 'te_cigarette_wheat'
  - 'be_sugarcane_fruit'
  - 'be_sugarcane_seed'
  - 'te_producer_stamp_machine'
notes: '底价 180, 占 2×2 格, 品类 SUBSTANCE、LUXURY_ITEM; 出厂「手工自制」（180 → 144）; 瑕疵 -30%, 不可修复; 凡间档不判真伪。(据 GameplaySettings.cs:27,29;ProducerLabels.cs:51-65,133;Items.cs:148,190-200;Rules.cs:368-371)'
---
