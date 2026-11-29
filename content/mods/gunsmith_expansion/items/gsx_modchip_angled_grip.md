---
item_id: 'gsx_modchip_angled_grip'
mod: 'gunsmith_expansion'
usage:
  - type: 'craft'
    text: '插进打印机芯片槽：进度 20，消耗 2 卷 3D 打印耗材，产出 1 个斜握把；走塑料路线，不要求金属打印模组。'
    source: '据 Production.cs:52-59、Production.cs:127-145'
  - type: 'use'
    text: '芯片打出的斜握把装进冲锋枪、霰弹枪或远瞻的下挂槽：后坐力 +15、人机工效 +30，其它四项不变。'
    source: '据 GunMods.cs:52、Guns.cs:45'
  - type: 'limit'
    text: '占 1×1 的附件芯片，带 PRINTER_CHIP_TAG；一次只出一件，想多出只能重复打印。'
    source: '据 Production.cs:129-142'
sources:
  - source: '维克丝的军械库'
    detail: '1 级货，标价 265；到货等级够了就挂板，不需要合同。（据 NightShop.cs:144、NightShop.cs:550-609）'
  - source: '退休枪匠'
    detail: '第 20 天起，这位顾客谈完后有 40% 概率往柜台放一枚斜握把芯片，另外固定放一枚守卫10 芯片。（据 Workshop.cs:295-316）'
    probability: '40%'
related:
  - 'gsx_angled_grip'
  - 'gsx_modchip_match_trigger'
  - 'gsx_chip_pouch'
  - 'gsx_module_nozzle'
notes: '价格 220、占 1×1；贴图沿用原版 Items/items_tool 的 printer_chip2，属于塑料芯片（据 Production.cs:54、Production.cs:129）。斜握把本身价值 60、军械库卖 85（据 GunMods.cs:52、NightShop.cs:66）。'
---
