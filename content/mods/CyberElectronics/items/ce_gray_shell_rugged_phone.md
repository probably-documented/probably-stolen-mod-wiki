---
item_id: 'ce_gray_shell_rugged_phone'
mod: 'CyberElectronics'
title: ''
usage:
  - type: 'process'
    text: '灰壳三防是 2×3 的旧工业手机，属于可上台拆修的 11 款机型之一；进工作台后先用吸盘取外壳，电池与排线用撬片拆，充电小板和摄像头用螺丝刀，芯片用焊接工具，整机共 8 类部件。'
    source: '据 CyberElectronics.decompiled.cs:69029-69043、72294-72323、72306-72340'
  - type: 'sell'
    text: '标价 220；回收报价取当前价值、50×数量、拆件估值减故障三者中的最高值，二手扣 50、锁定扣 50、贴膜或屏幕破损合计扣 30、报废扣 100，最低仍按 50 收；四项全中时正好落到下限 50。'
    source: '据 CyberElectronics.decompiled.cs:61542-61635；FeatureRules.cs:7-79'
sources:
  - source: '下层区电子产品商人'
    detail: '分区供货商随机来访，普通间隔 2 到 5 天、摆广告牌时 1 到 3 天；它带来的手机九成是二手、三成是报废，性能取两次 35 到 85 中较低的一次，220 的灰壳三防在其货单内。(据 CyberElectronics.decompiled.cs:7903-7909、89197-89262)'
    probability: '每 2 到 5 天一次'
  - source: '上层区电子产品商人'
    detail: '与下层区电子产品商人同一套随机来访规则，但手机只有一成是二手、不生成报废机，性能取两次 35 到 85 中较高的一次；它属于上层区客户池，货单也覆盖全部手机机型。(据 CyberElectronics.decompiled.cs:89197-89262、89277-89288)'
    probability: '每 2 到 5 天一次'
  - source: '拾荒客与小偷'
    detail: '原版供货对白结束后追加电子产品：拾荒客 35%、小偷 45%，每次 1 到 2 件；拾荒客的非赃物手机价值不得超过 300，这台 220 的机器可以出，小偷的赃物则不受这个上限限制。(据 CyberElectronics.decompiled.cs:7899-7913、28850-28856)'
    probability: '拾荒客 35% / 小偷 45%'
related:
  - 'ce_inkpage_phone'
  - 'ce_nightline_encrypted_phone'
  - 'ce_huawei_mate_70_pro'
  - 'ce_suction_cup'
notes: '价格 220，占 2×3，普通品质；工厂生成时电量 100，作为旧机从供货商生成时电量掷 10 到 100、每天掉 5（据 Items.cs:185-188；CyberElectronics.decompiled.cs:7922-7938；CyberElectronics.Content.catalog.json:16-27）。外壳不是全身屏，维修时用普通手机外壳（据 Catalog.cs:78-108）。二手状态看外壳完好度，修到 90 以上会自动去掉二手标记和 50 点扣款（据 CyberElectronics.decompiled.cs:25920-25937）。'
---
