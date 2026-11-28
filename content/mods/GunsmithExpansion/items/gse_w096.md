---
item_id: 'gse_w096'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'sell'
    text: '一档枪在店里是低级违禁品：没有 I 级武器许可证时加价 +35%，有证时按 I 级管制品加价 +17%。把枪摆进展示柜或枪柜，I 级许可证每天有 50% 的机会招来下层区买枪的顾客；店里有 II、III 级证时，来的是雇佣兵与上层区顾客，基础概率 40%、35%。'
    source: '据 Books/gse_manual_zh.json:87、Books/gse_manual_zh.json:120'
  - type: 'order'
    text: '收藏家点名要“老式与古董”类里成色极佳或全新、合法、风格至少 99 的枪，它风格 99 正好过线（另外两把古董的风格更高）；收藏家付市场价先乘“收藏家估价 ÷ 价值”再多给 50%，源码给它的估价是 710（价值 290）。'
    source: '据 Books/gse_manual_zh.json:623、Books/gse_manual_zh.json:628、Catalog.cs:242-247、Collection.cs:85-95'
  - type: 'mod'
    text: '整把枪没有配件槽：源码把它标成 Slots.None，配件表里也没有它的条目，导轨、枪口、下挂、枪托、弹匣与特殊槽全都打不开，因此不会被点名属性的改枪单选作底枪。'
    source: '据 Fittings.cs:620-920、Items.cs:64-81、ModOrders.cs:186-199'
  - type: 'craft'
    text: '不能测绘，也不能打印：老式与古董类的 4 个型号没有 3D 打印机芯片，空白芯片拖上去不会出图纸，所以只能靠买或收，店里造不出来。'
    source: '据 Production.cs:84-90、Books/gse_manual_zh.json:335'
  - type: 'repair'
    text: '带故障时可按普通枪的流程修：表面故障用放大镜查、内部故障用便携式 X 射线扫描仪查，但“老式与古董”类没有线路故障这一项。用枪械零件翻新的第一次成功率等于可修复度 50%，再加维修证书加成；用螺丝刀拆解可得 2 个枪械零件。'
    source: '据 Books/gse_manual_zh.json:153、Books/gse_manual_zh.json:235、Repair.cs:112-131'
  - type: 'cabinet'
    text: '长枪只能放进大枪柜，手枪柜只收手枪、左轮与电击枪；枪柜放进展示柜时，柜里的枪照常计入展示柜的货。'
    source: '据 Books/gse_manual_zh.json:847、Books/gse_manual_zh.json:871'
sources:
  - source: '林肯军火行的古董轮换'
    detail: '它不进林肯军火行的日常货架，只在到店时按概率临时摆出一把老式与古董：Lv.0 至 Lv.4 依次为 5%、8%、10%、12%、15%，要店里有 I 级及以上武器许可证；电话订货不卖这一类（据 Books/gse_manual_zh.json:481、LincolnGoods.cs:479-486）。'
    probability: '到店时 5% / 8% / 10% / 12% / 15%（按好感度 Lv.0 至 Lv.4）'
related:
  - 'gse_w032'
  - 'gse_w084'
  - 'gse_w092'
  - 'gse_ammo_762'
notes: '六项属性依次为火力 50、风格 99、可靠性 40、后坐力控制 84、人机工效 8、精准度 59，合计 340；风格几乎拉满，人机工效只有 8，端着很笨（据 Catalog.cs:93、Text.cs:155-160）。收藏家估价源码写 710、手册写 720，两处不一致，以源码为准（据 Catalog.cs:247、Books/gse_manual_zh.json:635）。'
---
