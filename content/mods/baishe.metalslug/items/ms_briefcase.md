---
item_id: 'ms_briefcase'
mod: 'baishe.metalslug'
usage:
  - type: 'sell'
    text: '当日用品上柜: 1×1, 基础价 80, 按 HOUSEHOLD 收; 描述只承诺日用品交易'
    source: '据 MsItemCatalog.cs:120 与 MsCatalogAdditions.cs:104-107'
  - type: 'sell'
    text: '同时带 CONTRABAND 分类, 创建时按违禁品初始化, 等级 1; 走违禁品那套标签与判定, 和普通日用品不是一条线'
    source: '据 MsContraband.cs:5-10, 22-25, 171-173'
  - type: 'mod'
    text: 'household 类进原版日用品掉落表, 权重 0.8; 获救俘虏到访时也会从他 10 件货单里随机带上最多 4 件'
    source: '据 MsSupply.cs:63-72, 208 与 MsTradePolicy.cs:96, 349-356; MsCustomers.cs:524-552'
sources:
  - source: '原版日用品掉落表'
    detail: 'household 类统一挂到 householdTable, 权重 0.8 (据 MsSupply.cs:63-72, 165-211)'
    probability: '权重 0.8'
  - source: '获救俘虏'
    detail: '他的出售清单 10 件里有公文包, 每次到访按清单随机上架最多 4 件 (据 MsTradePolicy.cs:96, 280-356; MsCustomers.cs:524-552)'
    probability: '10 件里最多上 4 件'
related:
  - 'ms_item_101'
  - 'ms_item_102'
  - 'ms_gold_coin'
  - 'ms_item_014'
notes: '1×1 格, 价格 80; 同时带 HOUSEHOLD, MS, CONTRABAND 三类, 违禁品等级 1 (据 MsItemCatalog.cs:120; MsContraband.cs:22-25, 171-173)。'
---
