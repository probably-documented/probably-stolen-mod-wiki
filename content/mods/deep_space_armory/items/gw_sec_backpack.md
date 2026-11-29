---
item_id: 'gw_sec_backpack'
mod: 'deep_space_armory'
usage:
  - type: 'use'
    text: '买到手（或旧存档里第一次被设成已拥有）时，它会当场变成 6×6 的储物容器，可以往里塞东西；每天结算还会把缺窗口的勤务背包补成 6×6。'
    source: '据 SecLoot.cs:54-78、SecLoot.cs:107-145、ExecutionerBuyPatch.cs:9-22、ExecutionerBackpackOwnedPatch.cs:9-23'
  - type: 'story'
    text: '第二章伦警官突击检查时，只要柜上有它就会被问话：交 500 信用点可以把背包留下，选「拒绝」则背包被没收、治安部声望再扣 10（只带背包不带警徽时扣 5）。'
    source: '据 ExecutionerStory.cs:1028-1035、ExecutionerStory.cs:1205-1275'
  - type: 'sell'
    text: '基准价 300，可以按这个价计入资产或卖给客人；除了 GW_SEC_GEAR 标记，它没有别的物品类型，不会被当成奢侈品或材料。'
    source: '据 SecLoot.cs:18-32'
sources:
  - source: '刽子手第一章的收获'
    detail: '刽子手第一章到访时先把「今天的收获」摆上前台：勤务背包、治安部警徽、绷带 2 个、门禁卡、电击棍；同一批只摆一次，被她之后没收就不会再补（据 ExecutionerStory.cs:778-838、ExecutionerStory.cs:1324-1356）。'
related:
  - 'gw_sec_badge'
  - 'gw_crate_sec'
  - 'gw_part_security'
notes: '价格 300、外形沿用原版 Items/items_backpack2 的背包贴图与形状（数据里没有尺寸）；源码给它开了 backpack、equippable 两个标记并加了 GW_SEC_GEAR，描述写着「中级违禁品」但没有对应的违禁等级设置（据 SecLoot.cs:18-32）。'
---
