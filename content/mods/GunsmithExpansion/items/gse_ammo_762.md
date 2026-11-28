---
item_id: 'gse_ammo_762'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'caliber'
    text: '口径是 7.62 毫米：本 mod 里吃这种弹的枪有 32 把，覆盖面最广，包括精确步枪、狙击步枪、机枪、全威力步枪、狩猎步枪、杠杆步枪与四把老式与古董长枪，例如 gse_w001、gse_w002、gse_w047、gse_w087。每把枪只用一种口径的弹药；每份弹药占 1 格。'
    source: '据 Catalog.cs:9、Catalog.cs:10、Catalog.cs:47、Catalog.cs:84、Catalog.cs:36、gse_manual_zh.json 第 9 章 p041'
  - type: 'sale'
    text: '批量买弹药的顾客会点名一族弹药买 6 至 12 份，预算 = 弹药价值 × 份数 × 120% 再加系统加成，违禁品也收；店里有 II 级或更高的武器许可证才会招来这类顾客。7.62 归雇佣兵那一侧，下层区公民不点这一族。'
    source: '据 Ammo.cs:238-264、Ammo.cs:278-283、Ammo.cs:229-236、gse_manual_zh.json 第 9 章 p044'
  - type: 'follow-up'
    text: '顾客买下枪、成交之后有 50% 的概率追问这把枪口径的弹药；这件是 1 级违禁品，I 级许可证的店就能被追问。'
    source: '据 AmmoFollowUpPatch.cs:9-37、Ammo.cs:223-227、gse_manual_zh.json 第 9 章 p044'
  - type: 'reload'
    text: '有对应的复装模具：复装机芯片槽放模具、输入栏放 1 个金属锭与 1 罐发射药，一晚做完一批，产量按金属锭与发射药纯度 1 至 6 份。'
    source: '据 Reloader.cs:102-106、Reloader.cs:177-178、gse_manual_zh.json 第 9 章 p042'
sources:
  - source: '林肯军火行'
    detail: '好感度 Lv.0 起就有，要 I 级武器许可证，每天 6 份，到店与电话 3955 共用当日库存。价值 46，违禁等级 1（据 LincolnGoods.cs:59、LincolnGoods.cs:186-190、Catalog.cs:226）。'
  - source: '下层区枪匠'
    detail: '每来一位有 50% 的概率带一种常规弹药，2 至 4 份；重型弹与 40 毫米榴弹不在此列，带哪一种在符合许可证的族里随机（据 Ammo.cs:165-182）。'
    probability: '50%（带时 2 至 4 份）'
  - source: '治安部物资箱'
    detail: '每个物资箱有 15% 的概率装 2 份同一种弹药，物资箱只取违禁 2 级及以下的族，7.62 在其中（据 Ammo.cs:205-221、SecurityCratePatch.cs:9-12）。'
    probability: '15%（装 2 份）'
related:
  - 'gse_w001'
  - 'gse_w002'
  - 'gse_w047'
  - 'gse_ammo_12'
  - 'gse_ammo_45'
notes: '同为 1 级违禁、同价 46 信用点的 12 号只配霰弹枪，7.62 配 32 把枪，是六族里适配面最广的一种；但买家只来自雇佣兵，价位低、走量靠批量顾客与买枪后的追问（据 Catalog.cs:226、Catalog.cs:218、Ammo.cs:238-248）。'
---
