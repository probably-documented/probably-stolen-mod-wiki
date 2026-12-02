---
item_id: 'dsc_clinic_implant_forge'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'process'
    text: '旧版炉子不能操作：使用和激活都被强制关掉，双击不开窗口；它出现在已拥有的物品里时，读档（onLoaded）和每 0.4 秒一次的轮询都会就地把它升级成 dsc_clinic_implant_forge_v2。'
    source: '据 TestMod.cs:6686-6692、7767-7781'
  - type: 'limit'
    text: '升级时旧 6×6 容器里的东西会逐件搬进新机器的放入口（9×6），旧窗口随后销毁；只要有一件搬不进去就整炉回滚，物品放回旧容器，炉子保持旧版等下一次重试。'
    source: '据 TestMod.cs:7677-7715、7739-7744'
  - type: 'showcase'
    text: '升级成功后标识改写成 v2、消息记为「旧炉已升级，原有物品保留在放入口」；旧的价格、长描述和类型都不再参与，它只剩迁移壳的作用。'
    source: '据 TestMod.cs:7707-7710、7731-7736'
sources:
  - source: '旧存档遗留'
    detail: '只从早前版本留下的旧炉升级而来；维克托的货架卖的是 v2，物品注册表里也没有第二个投放点。(据 TestMod.cs:6669-6694、19542-19543、ViktorShopCatalog.cs:87)'
related:
  - 'dsc_clinic_implant_forge_v2'
  - 'dsc_clinic_forge_book'
  - 'dsc_clinic_mold_skin'
  - 'dsc_clinic_instrument_case'
notes: '500 C、占 2×2、旧容器 6×6；本身没有配方也不能当储物柜继续用；升级由读档和后台轮询自动触发，不需要玩家点。旧窗口标题写的是「义体加工炉 · 旧版物品保留」（据 TestMod.cs:6680-6687、6694、7767-7781）。'
---
