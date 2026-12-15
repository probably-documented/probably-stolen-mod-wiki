---
item_id: 'gw_mag_9mm_hp'
mod: 'deep_space_armory'
usage:
  - type: 'drag-target'
    text: '装进 9mm 口径的五把枪（92 式、格洛克 18、tac-9、UZI、蝎式 EVO3）的弹匣槽：按空尖（hollow）算，一盒 15 发给火力 +20%、人机工效不扣、可靠性基础值 3；同口径普通满匣是 +15%，穿甲满匣是 +25%。'
    source: '据 MagItems.cs:204-244、MagItems.cs:318-329、MagContent.cs:135、GunsContent.cs:129、GunsContent.cs:154、GunsContent.cs:179、GunsContent.cs:205、GunsContent.cs:232'
  - type: 'use'
    text: '把 9mm 空尖弹 gw_bullet_9_hp 拖到 gw_mag_9mm 空匣上逐发压入，每次消耗 1 发：装第一发时记录弹药类型 hollow 并变形成本件，装满 1 盒 15 发后可上枪；已记录 hollow 的匣不能再混装普通弹或穿甲弹。'
    source: '据 AmmoFillPatch.cs:12-21、MagItems.cs:354-459、MagItems.cs:309-329'
  - type: 'limit'
    text: '违禁等级 2，只有 II 级枪证能把它洗成受限 2 类；默认实例的弹药类型标签是 NORMAL_AMMO（弹匣定义里 ArmorPiercing=false），不是 ARMOR_PIERCING_AMMO。'
    source: '据 MagContent.cs:253-269、MagItems.cs:50-60、ArmoryPermits.cs:43-51'
sources:
  - source: '手动装填空尖弹'
    detail: '把 9mm 空尖弹 gw_bullet_9_hp 拖到 gw_mag_9mm 空匣上压满，弹匣识别到 hollow 后变形成本件；空尖弹头 gw_bullethead_9_hp 只能由安全、革命军、黑市系芯片在便携数控机床打印（工作量 34，废金属 2 + 打印塑料 1），再在弹药压制机里压成 gw_bullet_9_hp（据 AmmoFillPatch.cs:12-21、MagItems.cs:381-443、BulletheadRecipes.cs:15-19、BulletheadRecipes.cs:101-109、BulletheadItems.cs:14）。'
related:
  - 'gw_mag_9mm_high_hp'
  - 'gw_mag_9mm'
  - 'gw_mag_9mm_full'
  - 'gw_mag_9mm_ap'
  - 'gw_gun_tac9'
  - 'gw_gun_g18'
notes: '价格 75（空匣底价 10 加每盒 65）、占 2×2，不能叠放；违禁等级 2，物品类型 AMMUNITION，容量 1 盒、每盒 15 发；由目录直接生成且没带 GW_MAG_AMMO_KIND=hollow 标签的同 id 物品会退回普通弹算法，只给每盒 +15%（据 MagContent.cs:135、MagContent.cs:191-269、MagItems.cs:27-60、MagItems.cs:204-244）。'
---
