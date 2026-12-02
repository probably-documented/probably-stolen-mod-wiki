---
item_id: 'visual_probe_20261031_three.jiangnan_osmanthus_cake'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'story'
    text: '获得途径绑定剧情: 顾玉京(饮冰室)第 6 次到访时会讲起家乡的桂花糕, 听过之后康陶食品下一次到访把一盒摆在货单最前面并报价 519; 没听这段对话之前, 康陶不会带这件货'
    source: '据 ProbableFoodPack/NpcCakeStory.cs:151-186、ProbableFoodPack/NpcCakeStory.cs:188-234、ProbableFoodPack/NpcCakeTrade.cs:154-207'
  - type: 'story'
    text: '买下后留给顾玉京: 她再到访时对话里多出「赠送桂花糕」一项, 送出会销毁这一盒并推进后续对话, 之后每次到访还多一段闲聊'
    source: '据 ProbableFoodPack/NpcCakeStory.cs:299-330、ProbableFoodPack/NpcCakeStory.cs:332-404、ProbableFoodPack/NpcCakeStory.cs:461-481'
  - type: 'limit'
    text: '不能吃: 定义只给了 LUXURY_ITEM 一类, 读档时 RestoreSnackTypeAfterLoad 还会主动移除 FOOD 与 TREAT 再写回 LUXURY_ITEM; 它是礼品与收藏品, 不进进食流程'
    source: '据 ProbableFoodPack/CakeItemDefinition.cs:20、ProbableFoodPack/ItemCatalog.cs:2108-2114'
  - type: 'use'
    text: 'Chill=true: 冰箱原版判定为不可冷藏时, 补丁把定义里的 Chill 当作结果, 这盒糕因此能放进机器冰箱; 占 2×1 格'
    source: '据 ProbableFoodPack/CakeItemDefinition.cs:18-21、ProbableFoodPack/ChillablePatch.cs:5-11'
sources:
  - source: '康陶食品剧情带货'
    detail: 'PrepareStock 在四个条件同时成立时把 jiangnan_osmanthus_cake 插到货单第 0 位: 已听过桂花糕的故事、还没买过、顾玉京的对话还没被关掉(前三次到访里连续拒绝两次即关闭)、本访未报过价(OfferCount < 3); 插进去时会顶掉一件非原料成品, 所以它总在货单最前面. 实际成交价不是硬编码的 519, 取物品的 GetNegociatedValue()(据 ProbableFoodPack/NpcCakeTrade.cs:154-207、ProbableFoodPack/NpcCakeState.cs:44-60、ProbableFoodPack/NpcCakeTrade.cs:290-345)'
    probability: '听过故事后最多 3 次带货机会(每次到访最多 1 次)'
  - source: 'F9 调试刷出'
    detail: '测试版在 F9 菜单的 Spawn 下按「Food / Vacuum-Packed Jiangnan Osmanthus Cake」刷一件; 它只带 LUXURY_ITEM, 没有 FOOD 类型, 刷出来照样能摆柜台和送人(据 ProbableFoodPack/ItemModule.cs:38-50、ProbableFoodPack/ItemModule.cs:78-122)'
related:
  - 'visual_probe_20261031_three.npc_card_yin'
  - 'visual_probe_20261031_three.npc_card_cheng'
  - 'visual_probe_20261031_three.drink_ext_01'
notes: '价格 519, 是整份名册最贵的一件(500 元的波本礼盒居次), 占 2×1 格, 热量 400 但吃不掉, 只带 LUXURY_ITEM, 字面量 Weight 0 让 SpawnWeight 恒为 0, 因此不进普通商贩换货池、也不按权重出现, 但它没有退役标记, F9 里仍有入口; Chill=true. 买下后这条带货剧情即关闭(Bought), 同一存档不会再来第二盒; 把它送给顾玉京后, 她的买价修正由 -9 变 -18(康陶食品固定 -15), 再访时生效(据 ProbableFoodPack/CakeItemDefinition.cs:16-22、ProbableFoodPack/ItemDef.cs:43-53、ProbableFoodPack/NpcCakeState.cs:71-78、ProbableFoodPack/NpcRuntime.cs:559-573).'
---
