---
item_id: 'gse_a065'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的特殊槽：给风格 +12%、后坐力控制 +4%、人机工效 +10%，固定加成 +4、+1、+3。允许清单只有 8 把带特殊槽的枪：gse_w001、w007、w025、w040、w070、w105、w110、w131。成色良好时把 gse_w001 的风格从 90 提到 104、人机工效从 1 提到 4。'
    source: '据 Catalog.cs:184、Fittings.cs:357-358、Items.cs:223-225、Items.cs:235-238'
  - type: 'order'
    text: '改枪单只认目标枪槽位表里有 special 的枪：在 gse_w001 上单件把风格加 14 点，够三档枪 12 点的要求；后坐力只加 4 点、人机工效只加 3 点，都够不上。'
    source: '据 ModOrders.cs:105-147、Fittings.cs:357-358'
  - type: 'limit'
    text: '占特殊槽，不占导轨、枪管、枪托，所以能和瞄准镜、消音器、枪托同时装；但特殊槽配件不画在枪上，装上后枪的贴图不变。'
    source: '据 Mounting.cs:26-33、Mounts.cs（全表检索无 gse_a065 挂点条目）'
sources:
  - source: '林肯军火行 T2 配件'
    detail: '好感度到 Lv.1 上架，属第二档（T2）；每种每天 3 件，到店与电话 3955 共用当日库存；轻松 45、普通 52、困难 59、赤字连连 66 信用点（据 LincolnGoods.cs:72-77、LincolnGoods.cs:176-184、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:479、Books/gse_manual_zh.json:487）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，取自《枪械目录》第 3 章的 72 件配件，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:19-52、BlindBoxes.cs:226-276）。'
related:
  - 'gse_w001'
  - 'gse_w040'
  - 'gse_w105'
  - 'gse_w131'
  - 'gse_a073'
  - 'gse_a033'
notes: '六项属性依次为火力、风格、可靠性、后坐力控制、人机工效、精准度；本件占特殊槽，是握把类里人机工效加得最多的一件（+10%），代价是风格与后坐力都只加了一点。同槽的 a018 手枪握把是 +8%/+4%/+9%、a033 人体工学握把是 +7%/+2%/+7%，本件贵得多但三项都更高。长枪有 3 个特殊槽，一件握把不会挤掉导轨、枪管、枪托、弹匣、下挂这几个标准槽（据 Catalog.cs:152、162、184、Items.cs:64-81、Items.cs:164-175）。'
---
