---
item_id: 'gw_crate_rev'
mod: 'deep_space_armory'
usage:
  - type: 'use'
    text: '双击开箱，池子 14 把革命军枪：tac-9 权重 25、AK74 22、UZI 20 是常见档，9A-91 15、AK105 12、AK103 10 也在里面，最稀有的 RPK16 只有 0.2；配件 2 到 3 件，弹匣 1 到 2 个，每个弹匣基础 25% 穿甲（幸运会再往上加）。'
    source: '据 CrateItems.cs:179-253、CratesContent.cs:72-99'
  - type: 'sell'
    text: '货架价 550；开过一次后价值改成 50，之后整箱出手只剩残值。'
    source: '据 CrateShelfPricePatch.cs:9-19、CrateOpenLuckPatch.cs:9-14'
  - type: 'limit'
    text: '黑市军火贩子手里的革命军盲盒带赃物标记（进货时按赃物上桌），革命军军需官自己的库存不带；没买下的箱子双击打不开。'
    source: '据 Suppliers.cs:252-282、CrateOwnershipGatePatch.cs:8-19'
sources:
  - source: '革命军军需官'
    detail: '原版革命军军需官上门时，对白结束固定补 1 个盲盒，另加 1 到 2 个革命军零件、1 到 3 个弹匣，还有一半概率补一把 tac-9（据 RevQuartermasterPatch.cs:5-13、Suppliers.cs:214-223）。'
  - source: '黑市军火贩子'
    detail: '黑市声望 20 以上、开店天数除以 7 余 2 时上门；对白结束从弹匣与四种盲盒里随机摆 2 到 4 件，革命军箱在这一档按赃物处理（据 Suppliers.cs:252-282、Suppliers.cs:2737-2742）。'
  - source: '计量官电话订货'
    detail: '电话订购的随机盲盒四款等概率，革命军箱是其中之一（据 MetrologyPhone.cs:361-364、MetrologyPhone.cs:616-637）。'
    probability: '十二分之一'
related:
  - 'gw_crate_sec'
  - 'gw_crate_black_small'
  - 'gw_crate_black_large'
  - 'gw_gun_9a91'
notes: '价格 550、外形 6×3、箱内格子 4×5；9×39 一线三把枪（9A-91、AS Val、OTs-14）都在池内，是微声枪的主要来源。首次开箱时若当前幸运高于装箱时的记录，箱子会清空重抽一次，之后靠 GW_CRATE_LUCK_REROLLED 挡住（据 CratesContent.cs:82-98、CrateItems.cs:133-177）。'
---
