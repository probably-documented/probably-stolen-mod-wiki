---
item_id: 'gw_crate_sec'
mod: 'deep_space_armory'
usage:
  - type: 'use'
    text: '双击开箱，12 把治安部枪：M1911 与 M16A1 权重 25、FAMAS 22、MDR 12、沙漠之鹰 8，HK416、AUG 各 0.8，HK417 只有 0.5；配件 2 到 3 件，弹匣 1 到 2 个，每个弹匣基础 30% 穿甲（幸运会再往上加）。'
    source: '据 CrateItems.cs:179-253、CratesContent.cs:100-125'
  - type: 'sell'
    text: '货架价 620，四款盲盒里仅次于黑市大箱；开箱后价值同样掉到 50。'
    source: '据 CrateShelfPricePatch.cs:9-19、CrateOpenLuckPatch.cs:9-14'
  - type: 'limit'
    text: '箱子在没有枪证时不会出现在治安部剩余物资商的货里，所以想靠买箱子补治安部枪，先得办下枪证；买到手后双击才放行，开箱前箱子按目录价计价。'
    source: '据 Suppliers.cs:200-212、CrateOwnershipGatePatch.cs:8-19、CrateShelfPricePatch.cs:9-19'
sources:
  - source: '治安部剩余物资商'
    detail: '原版治安部剩余物资商上门时，只要玩家不是无枪证状态，对白结束固定补 1 个盲盒，再随机 1 到 3 个 5.56 或 7.62×51 弹匣、1 到 2 个治安部零件；持枪证 II 时还有一半概率补一把 M1911 或 FAMAS（据 SecSurplusPatch.cs:5-13、Suppliers.cs:200-212）。'
  - source: '黑市军火贩子'
    detail: '黑市声望 20 以上、开店天数除以 7 余 2 时上门；治安部箱在这一档按赃物处理，和对白里的弹匣、其它盲盒一起随机摆 2 到 4 件（据 Suppliers.cs:252-282、Suppliers.cs:2737-2742）。'
  - source: '计量官电话订货'
    detail: '电话订购的随机盲盒四款等概率，治安部箱是其中之一（据 MetrologyPhone.cs:361-364、MetrologyPhone.cs:616-637）。'
    probability: '十二分之一'
related:
  - 'gw_crate_rev'
  - 'gw_crate_black_small'
  - 'gw_crate_black_large'
  - 'gw_gun_m16a1'
notes: '价格 620、外形 6×3、箱内格子 4×5；治安部系 20 把枪里只有 12 把进池，KSG、DP12、M200、PSG1 等不在这档（据 CratesContent.cs:110-124、GunsContent.cs:92-96）。'
---
