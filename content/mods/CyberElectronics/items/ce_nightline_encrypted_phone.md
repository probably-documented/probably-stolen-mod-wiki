---
item_id: 'ce_nightline_encrypted_phone'
mod: 'CyberElectronics'
title: ''
usage:
  - type: 'process'
    text: '夜线是加密机，但加密和独立静音键只写在机型设定里，拆修时仍按普通 2×3 手机处理：吸盘取壳、撬片拆电池和排线、螺丝刀拆充电小板和摄像头、焊接工具拆芯片；锁定的机器要先解锁才能按真实故障议价。'
    source: '据 CyberElectronics.decompiled.cs:69029-69043、72294-72323、49973-50010'
  - type: 'sell'
    text: '标价 420；单项故障价分别是二手 370、锁定 370、贴膜或屏幕破损 390、报废 320；四项全中剩 190，不会掉到 50 的下限，所以高价值旧机更值得先修再卖。'
    source: '据 CyberElectronics.decompiled.cs:61542-61635；FeatureRules.cs:7-79'
sources:
  - source: '下层区电子产品商人'
    detail: '每 2 到 5 天随机来访，广告牌把间隔压到 1 到 3 天；手机九成二手、三成报废，性能两次 35 到 85 取低，420 的夜线也在它的全部机型货单内。(据 CyberElectronics.decompiled.cs:7903-7909、89197-89262)'
    probability: '每 2 到 5 天一次'
  - source: '上层区电子产品商人'
    detail: '上层区客户池的供货商，手机一成二手、不生成报废机，性能取两次 35 到 85 的较高值；与下层区电子产品商人一样能出全部手机机型。(据 CyberElectronics.decompiled.cs:89197-89262)'
    probability: '每 2 到 5 天一次'
  - source: '小偷'
    detail: '小偷在原版供货后以 45% 概率追加 1 到 2 件电子产品；拾荒客的非赃物手机上限是 300，420 的夜线进不了拾荒客货单，但赃物不受该上限限制。(据 CyberElectronics.decompiled.cs:7899-7913、28850-28856)'
    probability: '45%'
related:
  - 'ce_gray_shell_rugged_phone'
  - 'ce_inkpage_phone'
  - 'ce_huawei_mate_70_pro'
  - 'ce_repair_kit_t1'
notes: '价格 420，占 2×3，稀有品质；工厂生成时电量 100，作为旧机从供货商生成时电量掷 10 到 100、每天掉 5（据 Items.cs:185-188；CyberElectronics.decompiled.cs:7922-7938；CyberElectronics.Content.catalog.json:55-66）。外壳是普通手机外壳，不是全身屏（据 Catalog.cs:78-108）。锁定扣款 50 在解锁后消失，报废扣款 100 要修掉报废状态才消失（据 FeatureRules.cs:36-52）。'
---
