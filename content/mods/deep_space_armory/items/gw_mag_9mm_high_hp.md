---
item_id: 'gw_mag_9mm_high_hp'
mod: 'deep_space_armory'
usage:
  - type: 'drag-target'
    text: '装进 9mm 口径五把枪（92 式、格洛克 18、tac-9、UZI、蝎式 EVO3）的弹匣槽：两盒共 30 发空尖弹，每盒 +20%，合计火力 +40%，人机工效 −4（每盒 −2），可靠性基础值 3；比普通加长满匣的 +20% 高 20 个百分点。'
    source: '据 MagItems.cs:204-244、MagItems.cs:318-329、MagContent.cs:135、GunsContent.cs:129、GunsContent.cs:232'
  - type: 'use'
    text: '把 9mm 空尖弹 gw_bullet_9_hp 拖到加长空匣 gw_mag_9mm_high 上逐发压入：装第一发即变形成本件，容量 2 盒共 30 发，两盒都装满前仍可继续压弹，已记录 hollow 后不能混入普通弹或穿甲弹。'
    source: '据 AmmoFillPatch.cs:12-21、MagItems.cs:354-443、MagItems.cs:309-329'
  - type: 'limit'
    text: '违禁等级 2，需要 II 级枪证才转成受限 2 类；弹匣定义 ArmorPiercing=false，默认实例的弹药类型标签为 NORMAL_AMMO，与穿甲加长满匣的 ARMOR_PIERCING_AMMO 不同。'
    source: '据 MagContent.cs:253-269、MagItems.cs:50-60、ArmoryPermits.cs:43-51'
sources:
  - source: '手动装填空尖弹'
    detail: '用 9mm 空尖弹 gw_bullet_9_hp 给 gw_mag_9mm_high 空匣手动压弹，装满两盒 30 发即成本件；空尖弹头 gw_bullethead_9_hp 只能由安全、革命军、黑市系芯片在便携数控机床打印（工作量 34，废金属 2 + 打印塑料 1），再由弹药压制机压成子弹（据 AmmoFillPatch.cs:12-21、MagItems.cs:381-443、BulletheadRecipes.cs:15-19、BulletheadRecipes.cs:101-109、BulletheadItems.cs:14）。'
related:
  - 'gw_mag_9mm_hp'
  - 'gw_mag_9mm_high'
  - 'gw_mag_9mm_high_full'
  - 'gw_mag_9mm_high_ap'
  - 'gw_gun_uzi'
  - 'gw_gun_evo3'
notes: '价格 170（加长空匣底价 40 加每盒 65×2）、占 2×3，不能叠放；违禁等级 2，物品类型 AMMUNITION，容量 2 盒、每盒 15 发；灌装工作量按 20 计（9mm 每盒 10×2 盒），但空尖版本实际走手动压弹（据 MagContent.cs:135、MagContent.cs:113-116、MagContent.cs:191-269、MagItems.cs:27-60）。'
---
