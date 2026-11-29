---
item_id: 'gw_gift_ironblood'
mod: 'deep_space_armory'
usage:
  - type: 'use'
    text: '双击打开，左格 2×2 是誓约之证，右格 5×4 是兵蚁；两格都只收自己已经拥有的物品，不能当普通储物箱往里塞东西。'
    source: '据 GiftBox.cs:29-58、GiftBox.cs:62-105'
  - type: 'limit'
    text: '价值 0，而且带忽略内部物品价值的标记，整箱出售或计入资产都不会把里面两件算进去；礼包只按容器本身计价。'
    source: '据 GiftBox.cs:52-56'
  - type: 'story'
    text: '它是铁血声望 +100「铁血的窝」的一次性兑现：声望到线后先记下礼物待送日，隔天起由代理人某次到访把箱子放在柜台，一个存档只送一次。'
    source: '据 Suppliers.cs:2321-2369、IronbloodFaction.cs:55-59'
sources:
  - source: '代理人'
    detail: '声望到 100 后登记待送日；隔天起若正好是周表余 2 的代理人到访就并进那次，否则单独加一次代理人到访，把礼包放到柜台，并写下 gw_gift_delivered 挡住第二次（据 Suppliers.cs:2321-2369）。'
related:
  - 'gw_oath_token'
  - 'gw_guard_ant'
  - 'gw_oath_certificate'
notes: '占 4×4、价值 0、带 CONTAINER_TAG；生成时就把两件装好，左格 2×2、右格 5×4，格子不够时对应那件直接销毁（据 GiftBox.cs:22-105）。'
---
