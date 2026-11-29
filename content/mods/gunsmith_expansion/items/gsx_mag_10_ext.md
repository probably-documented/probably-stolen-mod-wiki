---
item_id: 'gsx_mag_10_ext'
mod: 'gunsmith_expansion'
usage:
  - type: 'drag-target'
    text: '装进弹匣槽：火力 +35、外形 +10、人机工效 −10；只适配原版重型手工手枪、格洛克机匣、冲锋枪，以及 mod 的远瞻与炸鸡。'
    source: '据 GunMods.cs:54、Guns.cs:43'
  - type: 'limit'
    text: '哨兵10、守卫10、Malorian、打桩机都没有弹匣槽，加长弹匣装不上；只有能装弹匣的 10 毫米枪才吃它。'
    source: '据 Guns.cs:43、Guns.cs:142、Guns.cs:184-187'
  - type: 'craft'
    text: '3D 打印路线：用加长弹匣芯片（gsx_modchip_mag_10_ext），每轮吃 2 卷 3D 打印耗材加 1 块废金属、花 60 点进度出 1 件。'
    source: '据 Production.cs:78-88、Production.cs:127-145'
  - type: 'sell'
    text: '未安装时可用螺丝刀拆解回收：按价值 85 的 40% 结算，返 1 个枪械零件，剩余不足 10 的部分折不出废金属。'
    source: '据 Salvage.cs:31-65'
sources:
  - source: '维克丝军械库'
    detail: '0 级货，标价 120；不需要合同。（据 NightShop.cs:69、NightShop.cs:550-609）'
  - source: '零件箱'
    detail: '常见配件表里权重 8，该表总权重 117；稀有表里没有它。（据 Crates.cs:30-53、Crates.cs:318-330）'
    probability: '常见 8/117'
related:
  - 'gsx_carbine'
  - 'gsx_fries'
  - 'gsx_modchip_mag_10_ext'
  - 'gsx_crate_parts'
notes: '价格 85、占 1×3；GUN_MOD，弹匣槽（据 GunMods.cs:54）。装上后按枪型画三种外形：远瞻用 mag_carbine、10 毫米手枪用 mag_10mm_ext、冲锋枪用 mag_smg（据 Overlays.cs:55-60）。'
---
