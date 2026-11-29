---
item_id: 'aq_aquaculture_handbook'
mod: 'native_aquaculture_expansion'
usage:
  - type: 'learn'
    text: '14 页图文手册, 从解锁费用到浅水/深海捕鱼、活鱼运输、养殖取卵、疾病防治、高压养殖、海贝开壳、鱼子酱精制与肉类腌制逐页讲完'
    source: '据 AquacultureHandbook.cs:213-227'
  - type: 'use'
    text: '养殖设备的生态面板和腌制台的面板上都挂着「水产养殖手册」按钮, 点一下直接翻书, 不用先把它从架上找出来'
    source: '据 TankEcology.cs:57-62、BriningStation.cs:216-223、AquacultureHandbook.cs:137-144'
  - type: 'limit'
    text: '翻书的前提是角色能阅读(HealthData.CanRead)且 mod 处于启用状态, 否则按钮没反应'
    source: '据 AquacultureHandbook.cs:139'
sources:
  - source: '水产供货商'
    detail: '随设备一起出售, 但高级深海批次(第 7、16、25……天那次来访)不带上它; 其余每次来访都有. (据 AquacultureSupplier.cs:43-46)'
related:
  - 'aq_fishing_rod'
  - 'aq_pressure_chamber'
  - 'aq_brining_station'
  - 'aq_sea_clam'
notes: '基础价 25, 纸质读物, 数据里没有给占地; 共 14 页, 书页背景借用原版笔记本贴图, 插图用本 mod 的物品图标. (据 AquacultureHandbook.cs:183、AquacultureHandbook.cs:27-33、AquacultureHandbook.cs:146-227)'
---
