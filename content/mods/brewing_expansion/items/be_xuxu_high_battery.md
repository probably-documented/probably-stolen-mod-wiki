---
item_id: 'be_xuxu_high_battery'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '三档电池里最大的一款: 容量 500kJ, 装进任意机器的电池槽供电; 流年每晚 24kJ 基础耗电、打印水瓶 20 到 60kJ 都从它里面出'
    source: '据 RemainingItems.cs:47,156-164;Localization/zh.csv:411,21'
  - type: 'process'
    text: '每晚自动回复 12kJ, 是初级的两倍; 只要在持有物品里就会回充, 不需要装进机器'
    source: '据 RemainingItems.cs:160-162,392-407;Localization/zh.csv:275'
  - type: 'use'
    text: '电量决定贴图档位, 满电到 20% 之间依次降到 _4／_3／_2／_1, 见底用 _0; 买满电的一到手就是本体图'
    source: '据 RemainingItems.cs:357-369;FormalShop.cs:301-309'
  - type: 'sell'
    text: '商店基础价 1500; 定义价 2000 减容量 500 得到标价, 电量按剩余部分另算'
    source: '据 RemainingItems.cs:47,163-165;FormalShopLayout.cs:45'
sources:
  - source: '四十七的酿酒商店'
    detail: '货架坐标(3,7)有售, 基础价 1500; 每次进店重新上货, 同排左侧是零电版初级、再往左是中级（据 FormalShopLayout.cs:43-45;FormalShop.cs:266-320）'
related:
  - 'be_xuxu_basic_battery'
  - 'be_xuxu_mid_battery'
  - 'be_liunian_ager'
  - 'be_xuxu_water_bottle_printer'
  - 'be_incubator'
notes: '价格 1500(定义价 2000 减容量 500), 占 1×2 格; 供电带宽 20; 作者标注为第三代作品, 三档里容量与回充都最高。(据 RemainingItems.cs:47,159-164;Localization/zh.csv:275)'
---
