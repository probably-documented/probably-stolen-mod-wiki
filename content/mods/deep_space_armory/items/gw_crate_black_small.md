---
item_id: 'gw_crate_black_small'
mod: 'deep_space_armory'
usage:
  - type: 'use'
    text: '双击开箱，枪格必出一把：池子 19 把枪，92 式权重 40 最高，格洛克 18 权重 15，再往下是 tac-9、UZI 与一批古董火枪；配件格随机 2 到 3 件，弹匣 1 到 2 个，每个弹匣基础 10% 是穿甲弹（幸运会再往上加）。'
    source: '据 CrateItems.cs:179-253、CratesContent.cs:25-46'
  - type: 'sell'
    text: '摆上货架时固定按 280 计价；打开过一次后箱子价值直接改成 50，再当整箱卖只能拿到这 50。'
    source: '据 CrateShelfPricePatch.cs:9-19、CrateOpenLuckPatch.cs:9-14'
  - type: 'limit'
    text: '没买下的箱子双击会被拦下，买下之后才放行；箱子带 CONTAINER 标签并忽略内部物品价值，所以整箱计价时不会把里面的枪算进去。'
    source: '据 CrateOwnershipGatePatch.cs:8-19、CrateItems.cs:55-56、CrateBoughtPatch.cs:8-13'
sources:
  - source: '黑市军火贩子'
    detail: '黑市声望到 20、且开店天数除以 7 余 2 时上门；对白结束先补 1 枚黑市芯片，再从 5.56 弹匣、7.62×51 弹匣与四种盲盒里随机摆 2 到 4 件，盲盒优先上桌，摊位放不下就当场销毁那一件（据 Suppliers.cs:252-282、Suppliers.cs:2737-2742）。'
  - source: '计量官电话订货'
    detail: '打通电话点「订购一个随机盲盒」，第二天她送来的货有三分之一是盲盒；四款盲盒等概率，所以黑市武器箱占十二分之一（据 MetrologyPhone.cs:361-364、MetrologyPhone.cs:616-637、Localization/zh.csv:1257）。'
    probability: '三分之一乘四分之一'
  - source: '街头黄牛'
    detail: '原版黄牛的额外货里有一档固定塞一个黑市武器箱，占它的额外货 15%；另 35% 是随机古董枪（据 AntiqueTrade.cs:35、AntiqueTrade.cs:137-178）。'
    probability: '15%'
related:
  - 'gw_crate_black_large'
  - 'gw_crate_rev'
  - 'gw_crate_sec'
  - 'gw_gun_type92'
notes: '价格 280、外形 5×3、箱内格子 4×5；幸运每 50 点让抽枪次数 +1（上限 3 次，取最贵的一把）、配件上限 +2 件，穿甲率最多再加 15 个百分点，封顶 95%（据 CrateDef.cs:11-13、CrateItems.cs:202-203、CrateItems.cs:231、CrateItems.cs:255-271）。'
---
