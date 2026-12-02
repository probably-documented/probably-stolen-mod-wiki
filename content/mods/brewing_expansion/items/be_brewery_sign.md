---
item_id: 'be_brewery_sign'
mod: 'brewing_expansion'
usage:
  - type: 'showcase'
    text: '开店前摆进展示柜, 卷帘门一开就会判定当天要不要把四十七排进队伍; 只要当天她还没来过、也没被赶走, 一块灯牌就够'
    source: '据 FormalVisitors.cs:608-620;FormalVisitorAfterOpening.cs:9-12'
  - type: 'limit'
    text: '召唤有门槛: 外环区声望换算成 tier 要高于 -3(声望约 -60 以上); 声望掉到 n60 时灯牌直接失效, 四十七不会来'
    source: '据 FormalVisitors.cs:613;FormalReputation.cs:105-115;Localization/zh.csv:482'
  - type: 'limit'
    text: '灯牌只管四十七; 泥泥来不来不看展示柜, 得先拿到她的名片再打电话选上门收购, 两次之间还要隔 5 天'
    source: '据 FormalVisitors.cs:170-175,224-246;Localization/zh.csv:438,441'
  - type: 'showcase'
    text: '它本身也是展示品: 载入时挂上 IMPORTANT_TAG, 并按酒类展示特殊物品登记, 不只是个召唤道具'
    source: '据 RemainingItems.cs:299-303'
sources:
  - source: '四十七的酿酒商店'
    detail: '摆在货架坐标(2,15), 基础价 100; 只要身上已经有一块就不再上架, 属于一次性购买（据 FormalShopLayout.cs:75;FormalShop.cs:287;RemainingItems.cs:66）'
  - source: '新人酿酒师开局'
    detail: '选这个开局会在补给里直接给一块灯牌, 同时给空瓶、酵母和水箱, 方便第一天就开酿（据 FormalTraits.cs:95-119;Localization/zh.csv:433）'
related:
  - 'be_nini_card'
  - 'be_brewing_manual'
  - 'be_recipe_7'
  - 'be_wine_blindbox'
  - 'be_large_brewing_barrel'
notes: '价格 100, 占 2×2 格; 代码只给它挂 BE_BREWERY_SIGN 与 IMPORTANT_TAG, 不设物品类型。(据 RemainingItems.cs:66,283-285,299-303)'
---
