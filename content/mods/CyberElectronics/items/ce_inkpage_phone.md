---
item_id: 'ce_inkpage_phone'
mod: 'CyberElectronics'
title: ''
usage:
  - type: 'process'
    text: '墨页是电子纸屏手机，走和其他 2×3 机型相同的工作台流程；屏幕算屏幕总成、挂在外壳下，拆装顺序不变，没有单独为电子纸增设部件类型。'
    source: '据 CyberElectronics.decompiled.cs:72294-72323、72306-72340'
  - type: 'sell'
    text: '标价 250；二手扣 50 后 200，锁定扣 50 后 200，贴膜或屏幕破损扣 30 后 220，报废扣 100 后 150；四项全中只剩 20，按 50 的下限收。'
    source: '据 CyberElectronics.decompiled.cs:61542-61635；FeatureRules.cs:7-79'
sources:
  - source: '下层区电子产品商人'
    detail: '2 到 5 天随机来访，摆广告牌时缩短到 1 到 3 天；手机九成二手、三成报废，性能两次 35 到 85 取低，250 的墨页在这档货单里。(据 CyberElectronics.decompiled.cs:7903-7909、89197-89262)'
    probability: '每 2 到 5 天一次'
  - source: '上层区电子产品商人'
    detail: '上层区客户池的供货商，手机只有一成二手、不会带报废机，性能两次 35 到 85 取高；分区供货商都能出全部手机机型，所以这台也会出现在它的货单里。(据 CyberElectronics.decompiled.cs:89197-89262、89277-89288)'
    probability: '每 2 到 5 天一次'
  - source: '拾荒客与小偷'
    detail: '拾荒客 35%、小偷 45% 的概率在原版供货后追加 1 到 2 件电子产品；拾荒客只出价值 300 以内的非赃物手机，250 的墨页符合条件，小偷的赃物则不限价值。(据 CyberElectronics.decompiled.cs:7899-7913、28850-28856)'
    probability: '拾荒客 35% / 小偷 45%'
related:
  - 'ce_gray_shell_rugged_phone'
  - 'ce_nightline_encrypted_phone'
  - 'ce_huawei_mate_70_pro'
  - 'ce_multimeter'
notes: '价格 250，占 2×3，优良品质；工厂生成时电量 100，作为旧机从供货商生成时电量掷 10 到 100、每天掉 5（据 Items.cs:185-188；CyberElectronics.decompiled.cs:7922-7938；CyberElectronics.Content.catalog.json:42-53）。外壳是普通手机外壳，不走全身屏外壳（据 Catalog.cs:78-108）。外壳完好度低于或等于 90 时算二手，修到 90 以上即去掉二手标记（据 CyberElectronics.decompiled.cs:25920-25937）。'
---
