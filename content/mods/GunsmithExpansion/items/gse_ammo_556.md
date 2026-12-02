---
item_id: 'gse_ammo_556'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'caliber'
    text: '口径是 5.56 毫米：本 mod 里吃这种弹的枪有 19 把，主要是中间威力步枪与卡宾枪，也有 gse_w054 轻机枪，例如 gse_w012、gse_w040、gse_w116、gse_w141。每把枪只用一种口径的弹药；每份弹药占 1 格。'
    source: '据 Catalog.cs:19、Catalog.cs:42、Catalog.cs:54、Catalog.cs:113、Catalog.cs:135、gse_manual_zh.json 第 9 章 p041'
  - type: 'sale'
    text: '批量买弹药的顾客会点名一族弹药买 6 至 12 份，预算 = 弹药价值 × 份数 × 120% 再加系统加成，违禁品也收；店里有 II 级或更高的武器许可证才会招来这类顾客。5.56 是六族里唯一下层区公民与雇佣兵都会点的一种。'
    source: '据 Ammo.cs:238-264、Ammo.cs:278-283、Ammo.cs:229-236、gse_manual_zh.json 第 9 章 p044'
  - type: 'follow-up'
    text: '顾客买下枪、成交之后有 50% 的概率追问这把枪口径的弹药；这件是 2 级违禁品，店里最高许可证不到 II 级时这一问会被跳过。'
    source: '据 AmmoFollowUpPatch.cs:9-37、Ammo.cs:223-227、gse_manual_zh.json 第 9 章 p044'
  - type: 'reload'
    text: '有对应的复装模具：复装机芯片槽放模具、输入栏放 1 个金属锭与 1 罐发射药，一晚做完一批，产量按金属锭与发射药纯度 1 至 6 份。'
    source: '据 Reloader.cs:97-101、Reloader.cs:177-178、gse_manual_zh.json 第 9 章 p042'
sources:
  - source: '林肯军火行'
    detail: '六族里唯一要 II 级武器许可证的一族，好感度 Lv.1 起上架，每天 6 份，到店与电话 3955 共用当日库存。价值 49，违禁等级 2（据 LincolnGoods.cs:61、LincolnGoods.cs:191、Catalog.cs:222）。'
  - source: '下层区枪匠'
    detail: '每来一位有 50% 的概率带一种常规弹药，2 至 4 份；带 5.56 要店里已有 II 级许可证，其余常规族在 I 级起就可能出现（据 Ammo.cs:165-182）。'
    probability: '50%（带时 2 至 4 份）'
  - source: '治安部物资箱'
    detail: '每个物资箱有 15% 的概率装 2 份同一种弹药，物资箱只取违禁 2 级及以下的族，5.56 在其中（据 Ammo.cs:205-221、SecurityCratePatch.cs:9-12）。'
    probability: '15%（装 2 份）'
related:
  - 'gse_w012'
  - 'gse_w040'
  - 'gse_w116'
  - 'gse_ammo_12'
  - 'gse_a109'
notes: '同口径的弹匣件里，gse_a109 50 发弹鼓与 a057、a079 都只覆盖 12 把 5.56 枪，gse_w054、gse_w063、gse_w071、gse_w103、gse_w111、gse_w123、gse_w141 这 7 把没有对应的扩容件（据 Fittings.cs:602-607、Catalog.cs:210）。'
---
