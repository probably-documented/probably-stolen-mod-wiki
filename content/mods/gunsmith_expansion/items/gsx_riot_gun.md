---
item_id: 'gsx_riot_gun'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '成品非致命枪：12 号口径短双管，基础六项为火力 8、风格 20、可靠性 50、后坐力控制 35、人机工效 30、精度 30，维修 90；导轨、下挂、枪管与 3 个特殊槽可用，没有弹匣槽和枪托槽。'
    source: '据 GunsmithExpansion/Guns.cs:121、Guns.cs:140-147'
  - type: 'drag-target'
    text: '把致命改装套件装进特殊槽就把它变回真枪：火力 8 → 22（+75% 再 +8），可靠性 −10% 再 −3，枪身挂上 GSX_LETHAL_CONVERTED_TAG 并按 2 级违禁结算；取下套件又恢复非致命。'
    source: '据 GunsmithExpansion/LessLethal.cs:16-22、LessLethal.cs:26-30、LessLethal.cs:145-163、LessLethal.cs:189-207'
  - type: 'order'
    text: '二级服务订单的候选枪里权重 12；客人点它时订单会转成改装单，要求枪上已装致命改装套件，火力门槛是原枪火力 +9（也就是装完要超过 17）。'
    source: '据 GunsmithExpansion/Workshop.cs:329、GunsmithExpansion/LessLethal.cs:49-61、LessLethal.cs:209-240、ConversionGunPatch.cs:13-23、LessLethalOrderPatch.cs:18-29'
  - type: 'process'
    text: '用螺丝刀拆解：返 1 个枪械零件和 2 块废金属，枪上已装的配件先卸回店里；它不在金属打印框架名单里，也就没有打印路线。'
    source: '据 GunsmithExpansion/Workshop.cs:94-101、Workshop.cs:211-240、GunsmithExpansion/Printing.cs:38-98'
sources:
  - source: '维克丝的军械库'
    detail: '0 级货，不需要合同，标价 280；源码写的是 SellUntil(…, 0, 2, 280)，但上架判定只看 tier，所以它从开局起每晚都在。（据 NightShop.cs:57、NightShop.cs:187-196、NightShop.cs:585）'
related:
  - 'gsx_conversion_kit'
  - 'gsx_ll_pistol'
  - 'gsx_ammo_12'
  - 'gsx_slug_gun'
notes: '价格 160、占 6×3；WEAPON / FIREARM / MIDLINE，原本无违禁，装上致命改装套件后按 2 级算（指南写 I 级，与源码 ConvertedLevel 不符，以源码为准）；新建时状态「良好」，厂商 blueshield（据 Guns.cs:121、Guns.cs:155-162、Guns.cs:83-85、Guns.cs:209、LessLethal.cs:26-30、zh.csv:557）。'
---
