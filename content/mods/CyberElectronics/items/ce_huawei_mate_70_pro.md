---
item_id: 'ce_huawei_mate_70_pro'
mod: 'CyberElectronics'
title: ''
usage:
  - type: 'process'
    text: 'Mate 70 Pro 属于四款全身屏机型之一，外壳维修必须用全身屏手机外壳；拆机流程本身不变，屏幕挂在外壳下、芯片挂在主板上，先吸盘取壳再逐件拆。'
    source: '据 Catalog.cs:78-108；CyberElectronics.decompiled.cs:72294-72323、72306-72340'
  - type: 'sell'
    text: '标价 440；二手 390、锁定 390、贴膜或屏幕破损 410、报废 340；四项全中是 210，比同批的旧工业机更抗跌，修好外壳去掉二手标记后还能回到 440 的基准。'
    source: '据 CyberElectronics.decompiled.cs:61542-61635；FeatureRules.cs:7-79'
sources:
  - source: '下层区电子产品商人'
    detail: '2 到 5 天随机来访，摆广告牌时 1 到 3 天；手机九成二手、三成报废，性能两次 35 到 85 取低，全部手机机型都在货单里，440 的华为也能出。(据 CyberElectronics.decompiled.cs:7903-7909、89197-89262)'
    probability: '每 2 到 5 天一次'
  - source: '上层区电子产品商人'
    detail: '上层区客户池的供货商，手机只有一成二手、不生成报废机，性能取两次 35 到 85 的较高值；上层区专属外设与全部手机机型都由它供货。(据 CyberElectronics.decompiled.cs:89197-89262、89277-89288)'
    probability: '每 2 到 5 天一次'
  - source: '小偷'
    detail: '小偷以 45% 概率追加 1 到 2 件电子产品；拾荒客的非赃物手机只收 300 以内，440 的华为只能作为赃物从这条线出现，赃物不受 300 上限限制。(据 CyberElectronics.decompiled.cs:7899-7913、28850-28856)'
    probability: '45%'
related:
  - 'ce_gray_shell_rugged_phone'
  - 'ce_inkpage_phone'
  - 'ce_nightline_encrypted_phone'
  - 'ce_phone_mainboard_brand'
notes: '价格 440，占 2×3，稀有品质；工厂生成时电量 100，作为旧机从供货商生成时电量掷 10 到 100、每天掉 5（据 Items.cs:185-188；CyberElectronics.decompiled.cs:7922-7938；CyberElectronics.Content.catalog.json:120-131）。全身屏机型用全身屏手机外壳，普通外壳不适用（据 Catalog.cs:78-108）。同属全身屏的还有苹果 16 Pro、三星 S25 Ultra、小米 15 Ultra；外壳修到 90 以上才去掉二手标记（据 CyberElectronics.decompiled.cs:25920-25937）。'
---
