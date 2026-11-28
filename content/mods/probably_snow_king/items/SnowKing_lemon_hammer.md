---
item_id: 'SnowKing_lemon_hammer'
mod: 'probably_snow_king'
title: ''
usage:
  - type: 'interact'
    text: '对着已经装了果实或甜食的水罐交互一次，把罐里的水萃取成萃取液；萃取只认这一把锤子，普通工具点水罐不会触发'
    source: '据 LemonHammer.cs:59；据 README:47'
  - type: 'interact'
    text: '对着营养果交互一次，就地把它做成繁星果糊；果糊还能投水罐萃取，或用带刀刃的原版刀具切成珍珠和芋圆'
    source: '据 LemonHammer.cs:59；据 Topping.cs:603-668；据 README:48-50'
  - type: 'toolbox'
    text: '带工具箱标签，放在工具箱里也能用；手里没有或不小心弄丢时，进店会自动补发一把'
    source: '据 LemonHammer.cs:59、122、156-220'
sources:
  - source: '开局发放'
    detail: '进店时若存档里还没有柠檬锤，就自动做一把放到柜台并写入存档标记；已经持有（包括放在柜台里）就不再重复发（据 LemonHammer.cs:156-220）'
  - source: '冰城分仓库'
    detail: '拨 2006 约冰城批发员上门，固定带货里含柠檬锤；玩家已经持有时这一件不上架（据 WholesaleStock.cs:35-54；据 README:152-153）'
related:
  - 'SnowKing_recipe_book'
  - 'SnowKing_phone_card'
  - 'SnowKing_recruit_note'
  - 'SnowKing_topping_pearl'
  - 'SnowKing_drink_cheese'
notes: '价格 15¢（据 LemonHammer.cs:64）；物品类型为家居用品，带工具箱标签，不是消耗品（据 LemonHammer.cs:106、122）。'
---
