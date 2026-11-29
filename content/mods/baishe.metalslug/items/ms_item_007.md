---
item_id: 'ms_item_007'
mod: 'baishe.metalslug'
usage:
  - type: 'sell'
    text: '按日用品处理的底价货, 估值 10; 本 mod 的收购客户里没有收 HOUSEHOLD 标签的, 马可、上班族和阿马迪斯只收 HOUSEHOLD_GOOD'
    source: '据 MsItemCatalog.cs:16; MsTradePolicy.cs:9-19,101-122'
  - type: 'limit'
    text: '没有任何配方、加工或交互; 名字写着毕业论文, 数据里没有描述和风味文本, 只是一件占地的杂物'
    source: '据 MsItemCatalog.cs:16; MsTextCatalog.cs:259'
sources:
  - source: '原版日用品掉落表'
    detail: '登记进 householdTable, 权重 0.8（据 MsSupply.cs:62-71,173,181,185-192,194-211）'
related:
  - 'ms_item_016'
  - 'ms_item_018'
  - 'ms_striped_underwear'
notes: '价格 10, 占 2×2 格; HOUSEHOLD|MS。(据 MsItemCatalog.cs:16)'
---
