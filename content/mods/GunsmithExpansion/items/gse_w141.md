---
item_id: 'gse_w141'
mod: GunsmithExpansion
title: ''
usage:
  - type: 'sell'
    text: '三档枪在店里是高级违禁品：没有 III 级武器许可证时加价 +100%，有证时按 III 级管制品加价 +50%。摆进枪柜或展示柜后，由店里最高的许可证决定招来哪一层买枪的顾客，III 级许可证招来上层区公民，基础概率 35%。'
    source: '据 Books/gse_manual_zh.json:87、Books/gse_manual_zh.json:120'
  - type: 'order'
    text: '两种特殊身份单都接得住：特警要三级管制的中间威力、全威力或精确步枪，合法且可靠性至少 66，它可靠性 76；特级佣兵要三级管制的中间威力或全威力步枪，可靠性 66、后坐力控制 45，它后坐力控制 100。长期合同反而交不了：治安部采购员要可靠性 90（差 14），革命军联络人要火力 125（差 35）。'
    source: '据 Books/gse_manual_zh.json:611、Books/gse_manual_zh.json:665、ModOrders.cs:107'
  - type: 'craft'
    text: '三级管制的枪可以测绘后打印：拖一张三级空白 3D 打印机芯片（Lv.2 起有、要 III 级武器许可证）到枪上测绘，店里要有便携式 X 射线扫描仪；打印工作量 80，用 4 个高纯度以上的金属锭，要金属打印模组、计算机数控模组与一个质量模组，只装这三样时 5 晚打完。'
    source: '据 Production.cs:152-170、Production.cs:274-295、Books/gse_manual_zh.json:368、Books/gse_manual_zh.json:470'
  - type: 'mod'
    text: '槽位只有导轨与枪管两个，没有枪托、弹匣、下挂与特殊槽：导轨槽能装红点镜或瞄准镜（如 gse_a005、gse_a025），枪管槽能装消音器（如 gse_a013），两槽合计 14 件配件能装；枪口制退器 gse_a008 与远距瞄准镜 gse_a014 都不在它的允许清单里。'
    source: '据 Fittings.cs:1013-1017、Fittings.cs:10-21、Fittings.cs:153-168、Mounting.cs:47-70'
sources:
  - source: '林肯军火行'
    detail: '好感度到 Lv.2 后上架三档枪，每种每天 1 把，到店与电话 3955 共用当日库存；成色 Lv.2 时良好与极佳各半，Lv.3 起还有全新（据 LincolnGoods.cs:129-146、LincolnGoods.cs:609-642、Books/gse_manual_zh.json:470）。'
    probability: '成色：Lv.2 良好 50%、极佳 50%；Lv.3 良好 30%、极佳 40%、全新 30%'
  - source: '退休枪匠的枪械箱'
    detail: '拨 4867 订中间威力步枪的枪械箱，箱里的枪等级等于店里最高的武器许可证；普通难度 790 信用点（轻松 687、困难 893、赤字连连 996），枪没有故障（据 Books/gse_manual_zh.json:425-428、Books/gse_manual_zh.json:439）。'
    probability: '成色：较差 10%、一般 50%、良好 35%、极佳 5%'
  - source: 'CorpPresence 制式目录'
    detail: 'meridian 厂牌的枪被列进 Meridian Co 公司窗口的「制式」页，最低档位等于这把枪的档位；没装 CorpPresence 时没有这条来路（据 CorpLink.cs:96-119）。'
related:
  - 'gse_a005'
  - 'gse_a013'
  - 'gse_a025'
  - 'gse_w051'
notes: '六项属性依次为火力 90、风格 94、可靠性 76、后坐力控制 100、人机工效 20、精准度 73；后坐力控制是满值，人机工效只有 20，是一把很重的长枪（heavy）。价格 950，在三档枪里价位偏高（据 Catalog.cs:135、Text.cs:155-160）。'
---
