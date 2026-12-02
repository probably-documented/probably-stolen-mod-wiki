---
item_id: 'gsx_patron_slip'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '激活打开纸张界面：显示当前第几圈第几件（共 9 件）、他要的枪、下次来访日、开放这一圈所需的预估总资产，末尾是画廊里已交的藏品和上层买家频率。'
    source: '据 Patron.cs:663-683、PatronAuction.cs:69-94'
  - type: 'story'
    text: '买下店铺后第 2 天赞助人第一次上门，见面结束把清单留在柜台；之后每晚刷新内容，柜台里没有就再放一张。'
    source: '据 Patron.cs:207-243、Patron.cs:294-306、Patron.cs:685-722'
  - type: 'order'
    text: '按清单交枪：共 4 圈 9 件，每圈要的枪不同（同厂、指定口径、带金色镶嵌且风格高于 89、压轴的 Malorian 或极光等），每次来访间隔 5 天。'
    source: '据 Patron.cs:18-32、Patron.cs:308-352、Patron.cs:467-512、Patron.cs:543-567'
  - type: 'limit'
    text: '资产门槛依次是 15000、40000、100000、175000；完成一圈给上层区声望（10、15、20、25 点）并送一件收藏级珍品，前 3 圈是收藏家箱子，第 4 圈是 Crucible。'
    source: '据 Patron.cs:18-20、Patron.cs:591-601；zh.csv:807-812'
sources:
  - source: '赞助人初次见面'
    detail: '买下店铺（IsPropertyPaid）后第 2 天他上门；走完 5 句介绍即算认识，清单放上柜台。（据 Patron.cs:207-243、Patron.cs:261-306）'
related:
  - 'gsx_gilded_pistol'
  - 'gsx_malorian'
  - 'gsx_crate_collector'
  - 'gsx_crucible'
notes: '价值 0、DOCUMENT；图标借用原版 Items/items_misc/slip。清单到期不交只把下次来访推后 5 天，不会没收已交的藏品（据 Patron.cs:647-661、Patron.cs:569-589）。'
---
