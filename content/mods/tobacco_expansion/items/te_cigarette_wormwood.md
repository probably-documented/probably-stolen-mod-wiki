---
item_id: 'te_cigarette_wormwood'
mod: 'tobacco_expansion'
usage:
  - type: 'craft'
    text: '1 份烟丝、2 张卷烟纸、1 份苦艾草提取液, 4 电; 机器过夜也会自己做一包, 料和电够、成品区有空位才动手'
    source: '据 Machines.cs:288-386;zh.csv:118'
  - type: 'limit'
    text: '凡间档不做真伪判定, 只有烟况一项: 双击或右键「检查烟况」看受潮与瑕疵, 瑕疵扣 30% 且无法修复'
    source: '据 Items.cs:352-417;Rules.cs:368-371;zh.csv:39'
  - type: 'sell'
    text: '瑕疵品卖价打七折; 想卖回原价先用烘干机把原料烘干再卷, 湿烟丝卷出来的瑕疵洗不掉'
    source: '据 Machines.cs:379,495-545;Rules.cs:368-371'
  - type: 'order'
    text: '凡间档普通委托收它; 每日固定单也可用 2 包任意凡间风味烟顶替 4 包基础烟'
    source: '据 OrderGeneration.cs:134-158,186-190'
sources:
  - source: '制烟机'
    detail: '苦艾草口味来自提取液; 提取液区空着、梦尘区空着都能正常制烟, 只是变成基础烟（据 Machines.cs:355-386）'
  - source: '烟贩'
    detail: '凡间档每款约占 8%; 烟贩货里瑕疵概率 20%, 下层烟贩 40%, 且不会提前告诉你（据 Visitors.cs:488-494）'
related:
  - 'te_cigarette_sichuan_pepper'
  - 'te_cigarette_yellow_grape'
  - 'be_wormwood_fruit'
  - 'be_wormwood_seed'
  - 'te_tobacco_dryer'
notes: '底价 180, 占 2×2 格, 品类 SUBSTANCE、LUXURY_ITEM; 出厂「手工自制」-20%（180 → 144）, 一次性贴牌可换公司价; 瑕疵 -30%, 与贴牌互不影响。(据 GameplaySettings.cs:27,29,31;ProducerLabels.cs:51-65,133;Items.cs:148,190-200;Rules.cs:368-371)'
---
