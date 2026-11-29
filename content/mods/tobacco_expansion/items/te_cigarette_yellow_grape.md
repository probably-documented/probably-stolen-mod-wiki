---
item_id: 'te_cigarette_yellow_grape'
mod: 'tobacco_expansion'
usage:
  - type: 'craft'
    text: '1 份烟丝、2 张卷烟纸、1 份黄葡萄提取液, 4 电; 烟纸区放整盒卷烟纸时机器会自己取纸, 空盒留在原处'
    source: '据 Machines.cs:331-350,373-386;zh.csv:118'
  - type: 'order'
    text: '凡间档普通委托与每日固定单都收它; 第 1 枚印章的特殊委托要 5 件同档烟酒, 黄葡萄烟算一件'
    source: '据 OrderGeneration.cs:134-158,186-190;SpecialCommissions.cs:74-91'
  - type: 'sell'
    text: '一次性公司贴牌会替换原公司的加减价、不叠加; 卖出前可在烟况菜单点「检查贴牌」撕掉, 恢复原公司与价格, 贴牌不退'
    source: '据 Overlabels.cs:102-159;zh.csv:42,203-205'
  - type: 'limit'
    text: '约一半顾客会检查贴牌; 带着一次性贴牌成交会被当场撕下, 恢复原价, 还扣 10 点外环区声望'
    source: '据 Overlabels.cs:161-201;GameplaySettings.cs:35-37'
sources:
  - source: '制烟机'
    detail: '黄葡萄与甘蔗、水稻同为凡间档 180; 提取液决定口味, 无提取液只出基础烟（据 GameplaySettings.cs:27;Flavor.cs:16-24;Machines.cs:355-373）'
  - source: '烟贩'
    detail: '凡间档每款约占库存 8%; 烟贩货有 30% 概率额外挂一张一次性贴牌, 按 55／85／97 三个切点掷出 1 至 4 级（据 Visitors.cs:488-500;Overlabels.cs:38-57;GameplaySettings.cs:33）'
related:
  - 'te_cigarette_sugarcane'
  - 'te_cigarette_rice'
  - 'be_yellow_grape_fruit'
  - 'be_yellow_grape_seed'
  - 'te_disposable_producer_label_1'
notes: '底价 180, 占 2×2 格, 品类 SUBSTANCE、LUXURY_ITEM; 出厂「手工自制」-20%（180 → 144）, 贴牌按 1 至 4 级换成 0／+20／+40／+80%; 凡间档不判真伪, 贴牌却照样会被查。(据 GameplaySettings.cs:27,29;ProducerLabels.cs:51-65,133;Items.cs:148,190-200;Overlabels.cs:93-100)'
---
