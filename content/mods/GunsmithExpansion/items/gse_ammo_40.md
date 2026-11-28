---
item_id: 'gse_ammo_40'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'caliber'
    text: '口径是 40 毫米榴弹：本 mod 里吃这种弹的枪只有 gse_w069“圆筒”与 gse_w086“单兵”两把榴弹发射器。每把枪只用一种口径的弹药；每份弹药占 1 格。'
    source: '据 Catalog.cs:68、Catalog.cs:83、gse_manual_zh.json 第 9 章 p041'
  - type: 'sale'
    text: '批量买弹药的顾客会点名一族弹药买 6 至 12 份，预算 = 弹药价值 × 份数 × 120% 再加系统加成，违禁品也收；店里有 II 级或更高的武器许可证才会招来这类顾客。榴弹归雇佣兵，而且要 III 级许可证的店才可能被点；单份 91 信用点，是六族里最贵的。'
    source: '据 Ammo.cs:238-264、Ammo.cs:278-283、Ammo.cs:223-236、Catalog.cs:234、gse_manual_zh.json 第 9 章 p044'
  - type: 'contraband'
    text: '违禁等级 3：合法持有与交易都要 III 级武器许可证。它是黑市族，林肯军火行与下层区枪匠都不卖，也没有复装模具，来路只有小偷的赃物和治安部物证柜。'
    source: '据 Catalog.cs:234、Ammo.cs:186、Ammo.cs:207、Ammo.cs:117、Reloader.cs:73-107'
sources:
  - source: '小偷'
    detail: '每次来有 20% 的概率（再乘帮派系数）从重型弹与 40 毫米榴弹里挑一种，带 1 至 3 份，全部算赃物；「下层区帮派战争」期间概率加倍，「全站严打」或「戒严」期间不带（据 Ammo.cs:184-203；gse_manual_zh.json 第 9 章 p041）。'
    probability: '20%（乘帮派系数；1 至 3 份）'
  - source: '治安部物证柜'
    detail: '每个物证柜有 15% 的概率装 2 份同一种弹药，物证柜只取违禁 3 级的族，40 毫米榴弹与重型弹都在内（据 Ammo.cs:205-221、EvidenceCratePatch.cs:9-12）。'
    probability: '15%（装 2 份）'
related:
  - 'gse_w069'
  - 'gse_w086'
  - 'gse_ammo_50'
notes: '适配面是全 mod 最窄的一族：只有两把榴弹发射器吃它，且两把枪价值都在 1400 以上，属高投入的小众商品；与重型弹同走小偷与物证柜，没有复装模具（据 Catalog.cs:68、Catalog.cs:83、Catalog.cs:234、Reloader.cs:73-107）。'
---
