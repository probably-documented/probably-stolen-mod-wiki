---
item_id: 'gse_w052'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'sell'
    text: '高危级违禁品：第 4 级没有对应的武器许可证，出手时按 +150% 加价。它不在林肯军火行的常规货里，也不能被顾客预订，只能靠到店时偶尔摆出、赃物或物资箱拿到。'
    source: '据 Books/gse_manual_zh.json:87、Books/gse_manual_zh.json:481'
  - type: 'order'
    text: '革命军联络人的高危级合同要反器材步枪、榴弹发射器或重机枪，火力至少 95，单价 2020 信用点；它火力 100，是三种高危枪里唯一的重机枪，能交这一份。治安部和特警的单都不收重机枪。'
    source: '据 Books/gse_manual_zh.json:611、Books/gse_manual_zh.json:665'
  - type: 'combat'
    text: '12.7 毫米重机枪，用重型弹供弹；重型弹是第 3 级违禁弹药，林肯军火行不卖，只能从小偷或治安部物证柜拿到。枪身笨重，人机工效只有 1。'
    source: '据 Catalog.cs:52、Books/gse_manual_zh.json:764'
  - type: 'repair'
    text: '可修复度 25%，是全部型号里最低的：枪械零件翻新第一次只有 25%，失败一次加 25%，最多试四次就到 100%。带故障的枪同样要查表面与内部故障再修。'
    source: '据 Catalog.cs:52、Books/gse_catalog_zh.json 第 2 章、Books/gse_manual_zh.json:235'
sources:
  - source: '林肯军火行到店'
    detail: '第 4 级的枪只在到店时额外摆一把：Lv.3 有 5%、Lv.4 有 8% 的概率，要 III 级武器许可证；电话订货不卖这一档。成色按所在等级，Lv.4 时按 Lv.3 算（据 Books/gse_manual_zh.json:481、Books/gse_manual_zh.json:485）。'
    probability: '到店时 Lv.3 5%、Lv.4 8%'
  - source: '小偷与扒手'
    detail: '小偷、扒手有 15% 的概率带一把完好的枪，等级在高于店里最高许可证的各级与高危级里等概率选；另有 25% 带一把有故障的枪，其中 10% 是高危级。赃枪装在枪械盒里卖，买前可用放大镜与 X 射线检查但不能取出（据 Books/gse_manual_zh.json:718-719、Books/gse_manual_zh.json:729、Books/gse_manual_zh.json:737）。'
    probability: '完好枪 15%，带故障枪 25%，其中 10% 为高危级'
  - source: '治安部物资箱与物证柜'
    detail: '治安部物资箱有 20%、物证柜有 10% 的概率装有一把枪，等级选法同小偷，只装箱子放得下的枪（据 Books/gse_manual_zh.json:723）。'
    probability: '物资箱 20%、物证柜 10%'
related:
  - 'gse_w053'
  - 'gse_w064'
  - 'gse_w097'
  - 'gse_ammo_50'
notes: '六项属性依次为火力 100、风格 66、可靠性 76、后坐力控制 20、人机工效 1、精准度 48（据 ModOrders.cs:19、Catalog.cs:52）。枪身没有配件槽，不能加装任何配件；属于「特殊」档，没有 3D 打印机芯片，不能测绘或打印，也不在枪械箱与预订的型号里（据 Production.cs:84-91、Books/gse_catalog_zh.json 第 1 章）。用螺丝刀拆解可得 11 个枪械零件（据 Repair.cs:112-139）。'
---
