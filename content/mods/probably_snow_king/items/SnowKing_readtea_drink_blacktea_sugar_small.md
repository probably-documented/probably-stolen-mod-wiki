---
item_id: 'SnowKing_readtea_drink_blacktea_sugar_small'
mod: 'probably_snow_king'
title: ''
usage:
  - type: 'drag-target'
    text: '把珍珠、芋圆、啵啵、烧仙草、红豆里的任意一种拖到小杯上加料，每种 +2¢、耗小料 1 次（大桶是 +8¢、4 次）；每杯至多 3 种小料，同种只能加一次'
    source: '据 Topping.cs:465-513、515-600；据 README:133-136'
  - type: 'drag-target'
    text: '把罐装糖拖到小杯上加糖，每次 +10¢、甜度提升一档，每次耗糖 1 次（大桶是 4 次），到全糖后不能再加；本款本身用代糖果汁调甜，与罐装糖的甜度是两条独立记录'
    source: '据 CannedSugar.cs:13-21、318-368；据 FruitIntoWaterDrink.cs:763-772'
  - type: 'sell'
    text: '可作为冰城 / 瑞雪爱好者订单的交付物：本款是红茶基底、也不是热饮，天然满足冰城订单「只能是红茶」与瑞雪订单「只能是非热饮」的专属需求；每杯须同时满足订单全部需求，结算按零售价乘 1.35～1.45'
    source: '据 DeliveryOrder.cs:276-307、338-346、935-1018；据 README:199-201、195-209'
  - type: 'showcase'
    text: '摆进店铺展示柜会计入本 mod 饮品总值：当天多来一位奶茶 / 咖啡爱好者（二选一，50%），总值超过 100¢ 时来的是预算更厚的上层区顾客'
    source: '据 IceCityFan.cs:30-38、90-130、372-382；据 README:161-167'
sources:
  - source: '大桶拆分'
    detail: '只能由同款大桶双击拆出：一桶拆 4 个小杯，每杯价值 = 大桶 ÷ 4，四杯合计不亏钱；柜台放不下时整次回滚（据 FruitIntoWaterDrink.cs:2627-2735；据 README:54）'
related:
  - 'SnowKing_readtea_drink_blacktea_sugar'
  - 'SnowKing_readtea_drink_blacktea_milk_small'
  - 'SnowKing_readtea_drink_blacktea_berry_small'
  - 'SnowKing_canned_black_tea'
  - 'SnowKing_canned_sugar'
notes: '小杯由大桶拆出，不能直接用水罐调配或饮品机产出。数据里没有固定标价：售价是大桶 ÷ 4，并随加料、加糖与品质变化（据 FruitIntoWaterDrink.cs:2501-2548、2627-2735）。红茶基底奶茶在代码里额外标记为奢侈品，上层区爱好者偏爱红茶（据 FruitIntoWaterDrink.cs:1999-2009；据 IceCityFan.cs:18-20）。'
---
