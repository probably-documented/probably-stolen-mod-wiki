---
item_id: 'SnowKing_readtea_drink_blacktea_paste_small'
mod: 'probably_snow_king'
title: ''
usage:
  - type: 'drag-target'
    text: '把珍珠、芋圆、啵啵、烧仙草、红豆里的任意一种拖到小杯上加料，每种 +2¢、耗小料 1 次（大桶是 +8¢、4 次）；每杯至多 3 种小料，同种只能加一次'
    source: '据 Topping.cs:498-600；据 README:133-136'
  - type: 'drag-target'
    text: '把罐装糖拖到小杯上加糖，每次 +10¢、甜度提升一档，每次耗糖 1 次（大桶是 4 次），到全糖后不能再加'
    source: '据 CannedSugar.cs:318-368；据 FruitIntoWaterDrink.cs:763-772'
  - type: 'sell'
    text: '可作为冰城 / 瑞雪爱好者订单的交付物：本款是红茶基底，满足冰城订单「只能用红茶」、但过不了「不能用红茶」；是冷饮，满足瑞雪「只能非热饮」、过不了「只能热饮」。每杯须同时满足订单全部需求，结算按零售价乘 1.35～1.45'
    source: '据 DeliveryOrder.cs:297-307、338-341；据 README:195-209'
  - type: 'showcase'
    text: '摆进店铺展示柜会计入本 mod 饮品总值：当天多来一位奶茶 / 咖啡爱好者（二选一，50%），总值超过 100¢ 时来的是预算更厚的上层区顾客'
    source: '据 IceCityFan.cs:13-38、66-130；据 README:161-167'
sources:
  - source: '大桶拆分'
    detail: '只能由同款大桶双击拆出：一桶拆 4 个小杯，每杯价值 = 大桶 ÷ 4，四杯合计不亏钱；柜台放不下时整次回滚（据 FruitIntoWaterDrink.cs:2627-2735；据 README:54）'
  - source: '产出限制'
    detail: '小杯不能由水罐调配或饮品机直接产出，调配与机器都只按大桶计数（据 FruitIntoWaterDrink.cs:2642-2645、2679-2690）'
related:
  - 'SnowKing_readtea_drink_blacktea_paste'
  - 'SnowKing_canned_black_tea'
  - 'SnowKing_drink_paste_berry_small'
  - 'SnowKing_readtea_drink_blacktea_milk_small'
notes: '小杯由大桶拆出，不能直接用水罐调配或饮品机产出。物品类型带 LUXURY_ITEM，中下层爱好者买到时会说「这是…上层区才见得到的红茶吗」（据 FruitIntoWaterDrink.cs:1999-2005；据 IceCityFan.cs:781-803）。数据里没有固定标价：售价是大桶 ÷ 4，并随加料、加糖与品质变化（据 FruitIntoWaterDrink.cs:2501-2548、2627-2735）。'
---
