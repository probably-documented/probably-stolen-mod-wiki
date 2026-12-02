---
item_id: 'gse_a073'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'mod'
    text: '装到枪的特殊槽：给风格 +11%、后坐力控制 +6%、人机工效 +8%，固定加成 +3、+2、+2。允许清单只有一把枪：gse_w107“铁砧”重型左轮。成色良好时把它的风格从 46 提到 54、后坐力控制从 50 提到 55、人机工效从 52 提到 58。'
    source: '据 Catalog.cs:188、Fittings.cs:390-391、Items.cs:223-225、Items.cs:235-238'
  - type: 'order'
    text: '改枪单只对槽位表里有 special 的枪生成：gse_w107 是一档枪，要求提高 8 点，本件单件把风格加 8 点，正好够；后坐力加 5 点、人机工效加 6 点都不够。'
    source: '据 ModOrders.cs:105-147、Fittings.cs:390-391'
  - type: 'limit'
    text: '本 mod 的左轮里只有 gse_w107 在槽位表里留了 special；gse_w031、w033、w094、w100、w120 的槽位是 None，不生成配件窗口，所以这件握把实际只服务一把枪。'
    source: '据 Fittings.cs:390-391、Fittings.cs:221-618、Items.cs:64-81'
sources:
  - source: '林肯军火行 T2 配件'
    detail: '好感度到 Lv.1 上架，属第二档（T2）；每种每天 3 件，到店与电话 3955 共用当日库存；轻松 40、普通 46、困难 52、赤字连连 58 信用点（据 LincolnGoods.cs:72-77、LincolnGoods.cs:176-184、Books/gse_manual_zh.json:470、Books/gse_manual_zh.json:479、Books/gse_manual_zh.json:487）。'
  - source: '退休枪匠的配件箱'
    detail: '拨 4867 订配件箱，2 天后送到；一箱 4 件，取自《枪械目录》第 3 章的 72 件配件，同种最多 2 件，箱内价值合计 150 至 250 信用点；价格轻松 174、普通 200、困难 226、赤字连连 252（据 BlindBoxes.cs:19-52、BlindBoxes.cs:226-276）。'
related:
  - 'gse_w107'
  - 'gse_w031'
  - 'gse_w033'
  - 'gse_w120'
  - 'gse_a065'
notes: '六项属性依次为火力、风格、可靠性、后坐力控制、人机工效、精准度；本件占特殊槽，三项都在 6% 到 11% 之间，没有一项超过 12%，是握把类里加成最低的一件。它不画在枪上；gse_w107 只有 1 个特殊槽，装了它就装不了别的特殊件。同价 40 信用点的 a065 底盘握把适配 8 把长枪，本件只适配 1 把（据 Catalog.cs:184、188、Fittings.cs:390-391、Mounts.cs（全表检索无 gse_a073 挂点条目））。'
---
