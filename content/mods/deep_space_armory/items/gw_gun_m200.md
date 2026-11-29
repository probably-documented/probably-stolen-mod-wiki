---
item_id: 'gw_gun_m200'
mod: 'deep_space_armory'
usage:
  - type: 'craft'
    text: '治安部芯片 + PSG1 升阶：工作量 190，是全 mod 最高的一档，材料高精组件 2 加集成电路 1；PSG1 本身也能用同一台机床先造出来（工作 180，金属锭 2、治安部零件 1、高精组件 1）。'
    source: '据 GunsContent.cs:787-794、GunsContent.cs:758-765、MachineController.cs:603-636'
  - type: 'use'
    text: '定义里关掉了弹匣槽（NoMagazine），装不了任何弹匣，枪身说明里的弹匣提示同样是空的；枪托、导轨、枪口、下挂与三个特殊槽仍然开放。'
    source: '据 GunsContent.cs:789、GunItems.cs:158-177、GunItems.cs:313-318'
  - type: 'limit'
    text: '违禁等级写的是 3，但物品带 GW_NEVER_RESTRICTED_TAG，枪证被吊销时也不会被改成受限物品。'
    source: '据 GunsContent.cs:780-782、GunItems.cs:148-151、ArmoryPermits.cs:14-20'
  - type: 'limit'
    text: '不在订单兼容补丁的三档名单里，枪械订单按持有枪械判档时不会把它算进任何一档。'
    source: '据 OrderTierCompatPatch.cs:10-32'
sources:
  - source: '便携数控机床（PSG1 升阶）'
    detail: '插治安部芯片后选升阶，把 PSG1 放进旧枪格，付高精组件 2 与集成电路 1、单件工作量 190；旧枪配件要能全部卸下，成品沿用旧枪状态，失败时只改状态栏不扣料（据 GunsContent.cs:769-795、MachineController.cs:599-636）。'
related:
  - 'gw_gun_psg1'
  - 'gw_gun_m110'
  - 'gw_part_precision'
  - 'gw_part_ic'
notes: '价格 1500、占 8×3、高清贴图；HIGHEND 系数 1.25，源码基础值威力 95、风格 70、可靠性 70、后坐 60、人机 40、精度 80、维修 46，威力与精度乘后都会触到 100 上限；它没有商人库存，也不在任何盲盒的枪池里（据 GunsContent.cs:769-795、GunItems.cs:152-157、CratesContent.cs:13-125）。'
---
