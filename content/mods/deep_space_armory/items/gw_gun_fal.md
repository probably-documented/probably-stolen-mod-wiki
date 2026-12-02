---
item_id: 'gw_gun_fal'
mod: 'deep_space_armory'
usage:
  - type: 'craft'
    text: '在便携数控机床里插革命军芯片直接制造，不需要旧枪：单件工作量 125，材料是金属锭 2、革命军武器零件 1。芯片与材料校验通过才开始扣料，机床每晚只推进一个循环，没电就当晚停工。'
    source: '据 GunsContent.cs:1106-1128、MachineRecipes.cs:39-46、MachineRecipes.cs:187-199、MachineController.cs:599-636、MachineController.cs:863-894'
  - type: 'use'
    text: '弹匣槽收 7.62×51 标准匣与加长匣；原版下挂激光能装，下挂与枪口的贴图锚点按步枪档定位，但原版红点不给装——它不在导轨兼容名单里。'
    source: '据 GunItems.cs:165-173、GunItems.cs:313-357、VanillaAttachmentCompat.cs:113-121、VanillaAttachmentCompat.cs:189-215、VanillaAttachmentCompat.cs:550-580'
  - type: 'sell'
    text: '可上架销售，也是代理人的常规收购品类：代理人每 7 天余 2 到店，预算 800 + 天数×20，按 WEAPON 与 FIREARM 收。'
    source: '据 GunItems.cs:192-193、GunItems.cs:285-306、Suppliers.cs:529-554、Suppliers.cs:2704-2712'
  - type: 'limit'
    text: '革命军枪系，带免受限标签，持枪证与违禁品检查都不拦；原版枪械订单按第三档算，而它又是 G3A3 升阶的指定底枪。'
    source: '据 GunsContent.cs:1160-1164、GunItems.cs:148-151、ArmoryPermits.cs:11-17、OrderTierCompatPatch.cs:15-20、GunsContent.cs:1131-1154'
sources:
  - source: '革命军武器盲盒'
    detail: '盲盒池子 14 把枪、权重合计 122.2，FAL 权重 3，约 2.5%；革命军军需官每次到店固定带一个盲盒，箱内抽枪按权重，幸运高时多抽几次取最贵的一把（据 CratesContent.cs:82-98、Suppliers.cs:214-223、CrateItems.cs:255-303）。'
    probability: '单次权重 3/122.2，约 2.5%'
related:
  - 'gw_gun_g3a3'
  - 'gw_gun_ak12'
  - 'gw_chip_revolution'
  - 'gw_mag_762x51'
  - 'gw_part_rebel'
notes: '价格 560、占 8×3；MIDLINE 系数 1.15，源码基础值威力 72、风格 52、可靠性 56、后坐 48、人机 46、精度 54、维修 50；违禁等级 3，但革命军枪系免受限（据 GunsContent.cs:1106-1128、GunItems.cs:148-157）。'
---
