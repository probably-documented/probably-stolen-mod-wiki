---
item_id: 'gsx_caliber_kit_10'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '在翻新工作台的「零件和金属锭」格里放这枚套件，把一把口径标签为 22 的枪放进枪格，装上电池过一夜：套件被消耗，枪的口径改成 10 毫米，火力 +10、后坐力控制 −15；塑料打印的枪（打印枪、蝰蛇、大黄蜂）再额外 −10 可靠性，单项最低压到 5。'
    source: '据 Caliber.cs:44-51、Caliber.cs:62-79、Caliber.cs:81-88、Bench.cs:224-237'
  - type: 'limit'
    text: '只认带 ADV_GUN 标记且 GUN_CALIBER_TAG 正好是 22 的枪，本 mod 里就是蝰蛇、大黄蜂与五七这三种；已经改成 10 毫米的枪不再吃第二枚，名字里留「（10毫米）」后缀。'
    source: '据 Caliber.cs:44-60、Caliber.cs:90-100、Guns.cs:41'
  - type: 'sell'
    text: '改完的枪价值直接加 75（正好等于套件的价格），同时违禁等级至少提到 2 级并清掉限制类标记，之后按 2 级违禁品进店卖或交给订单。'
    source: '据 Caliber.cs:75-78、Caliber.cs:102-113'
sources:
  - source: '维克丝的军械库'
    detail: '合同 II 且二级资格到位后才挂上她的板子，基准价 105；这是固定清单里的货，条件满足的每晚都在。（据 NightShop.cs:79、NightShop.cs:550-609、Progression.cs:65-76）'
related:
  - 'gsx_pocket_pistol'
  - 'gsx_compact_smg'
  - 'gsx_five_seven'
  - 'gsx_refurb_bench'
  - 'gsx_ammo_10_reload'
notes: '价格 75、占 1×1；MATERIAL，带制造商标记 spacer（据 Caliber.cs:34-41）。她店里这件拿不到折扣：它不是打印芯片，非芯片要「折后价不低于当前价值的 1.2 倍」才给让利，这件折后仍低于门槛，按 105 卖；「被盯上」的 +25% 照算（据 NightShop.cs:303-330）。'
---
