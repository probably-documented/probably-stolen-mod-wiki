---
item_id: 'gw_gun_ump45'
mod: 'deep_space_armory'
usage:
  - type: 'mod'
    text: '6×3 高清大图；弹匣槽被限制成只收加长匣（两盒、共 14 发），标准 .45 匣塞不进去；卸匣会换成无匣贴图，装上加长匣回到本体图。导轨能装 RDS（40,10），下挂槽没有锚点，激光装得进却画不出来；枪口按 90.5,9 定位。'
    source: '据 GunsContent.cs:945-949、GunItems.cs:90-98、GunItems.cs:161-173、GunItems.cs:359-379、GunItems.cs:434-454、MagContent.cs:132、VanillaAttachmentCompat.cs:119-123、VanillaAttachmentCompat.cs:308-309'
  - type: 'limit'
    text: '定义里写了 NoRecipe，任何芯片的机床清单都不会列出它，黑市芯片也不行；想拿到只能指望黑市武器箱。'
    source: '据 GunsContent.cs:948、MachineRecipes.cs:39-46、GunsContent.cs:90'
  - type: 'sell'
    text: '可以摆柜台，也能卖给按 WEAPON/FIREARM 收购的代理人；700 的定价在 800 的起步预算之内，来的第一天就买得起一把。'
    source: '据 GunItems.cs:192-193、GunItems.cs:285-306、Suppliers.cs:543-554、Suppliers.cs:532'
sources:
  - source: '黑市武器箱'
    detail: '池内 19 条、雷电手枪被隐藏名单滤掉后 18 把可用，UMP45 权重 2.5、可用权重合计 88.3；箱子由黑市军火贩子上架，这也是它唯一的产出途径（据 CratesContent.cs:25-46、Suppliers.cs:252-282、GunsContent.cs:948）。'
    probability: '单次权重 2.5/88.3，约 2.8%'
related:
  - 'gw_mag_45_high'
  - 'gw_gun_m1911'
  - 'gw_crate_black_small'
  - 'gw_chip_blackmarket'
notes: '价格 700、占 6×3；MIDLINE 系数 1.15，源码基础值威力 60、风格 52、可靠性 66、后坐 38、人机 58、精度 44、维修 52；违禁等级 2，黑市系自动带免受限标签（据 GunsContent.cs:930-949、GunsContent.cs:1160-1164、GunItems.cs:148-157）。'
---
