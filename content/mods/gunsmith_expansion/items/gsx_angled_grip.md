---
item_id: 'gsx_angled_grip'
mod: 'gunsmith_expansion'
usage:
  - type: 'drag-target'
    text: '装进长枪的下挂槽：后坐力 +15、人机 +30，其它四项不加不减；只收冲锋枪、霰弹枪与远瞻，别的枪装不上。'
    source: '据 GunMods.cs:52、GunMods.cs:65-104；Guns.cs:42'
  - type: 'craft'
    text: '3D 打印路线：用斜握把的附件芯片（gsx_modchip_angled_grip），每轮吃 2 卷 3D 打印耗材、花 20 点进度出 1 件。'
    source: '据 Production.cs:52-59、Production.cs:127-160'
  - type: 'sell'
    text: '军械库标价 85；未安装时也能用螺丝刀拆掉，按价值的 40% 返还 2 块废金属。'
    source: '据 NightShop.cs:66、Salvage.cs:31-65'
sources:
  - source: '维克丝军械库'
    detail: '库存等级 0 的货，标价 85（据 NightShop.cs:66、NightShop.cs:580-586）。'
  - source: '零件箱'
    detail: 'gsx_crate_parts 每次开箱抽 2 件常见配件、15% 再抽 1 件稀有配件；斜握把在常见表里权重 10（该表总权重 117），不在稀有表里（据 Crates.cs:30-53、Crates.cs:318-330）。'
    probability: '每次配件抽取 10/117'
  - source: '地下枪匠开局'
    detail: '选这个开局时后柜台直接给 1 件，和全息瞄准镜、枪口制退器、抛光套筒一起（据 Perks.cs:69-73）。'
related:
  - 'gsx_modchip_angled_grip'
  - 'gsx_tactical_light'
  - 'gsx_bayonet'
  - 'gsx_carbine'
  - 'gsx_crate_parts'
notes: '单价 60、占 1×2；GUN_MOD，下挂槽。装上后按枪型画在护木上（据 Overlays.cs:43-47），六项加成另登记一份 30% 的基础值（据 GunMods.cs:96、GunMods.cs:113-116）。'
---
