---
item_id: 'gsx_ammo_220'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '口径标签 GUN_CALIBER_TAG=220、弹种 NORMAL_AMMO；按官方描述供辛迪加无壳手枪 Cobra 使用，打完不留弹壳。维克丝二级 mod 订单里的辛迪加单（需启用 probably_nuclear）强制要求口径 220、火力高于 22，Cobra 正是能吃这型子弹的无壳枪。'
    source: '据 Ammo.cs:26、Ammo.cs:29-46、Workshop.cs:592-616、Workshop.cs:697-735、zh.csv:448-451、zh.csv:607'
  - type: 'limit'
    text: '塞进弹药盒（gsx_ammo_case / gsx_ammo_case_large）后，盒子会按盒内唯一口径记成 AMMUNITION 并写入 AMMO_BOX_CONTENT_CALIBER_TAG=220，可随盒一起卖给收弹药的顾客；混入其它口径后口径标签会被清掉。'
    source: '据 GunsmithExpansion/AmmoCase.cs:168、AmmoCase.cs:181-206'
  - type: 'craft'
    text: '用无壳.22压制机芯片（gsx_press_caseless）在打印机里做：进度 30，一次吃 1 卷 3D 打印耗材加 2 块废金属，产出 4 发；打印机必须装金属打印模组（Metal Printing Module）。'
    source: '据 GunsmithExpansion/Workshop.cs:808-814、Workshop.cs:817-838、zh.csv:450-451'
  - type: 'limit'
    text: '打印机每装一枚批量复装模组（gsx_module_ammo_batch），完成时按模组数量在输出槽额外再放一份同种子弹，材料消耗不变，模组可叠加；这型子弹本身不在军械库货板、弹药箱表或快递清单里，只靠压制机打印。'
    source: '据 FinishPrintingPatch.cs:58-72、Production.cs:243-246、NightShop.cs:82-86、Crates.cs:18-28、VexPhone.cs:322-353'
sources:
  - source: '自行打印'
    detail: '用无壳.22压制机芯片（gsx_press_caseless）在打印机里制作：进度 30，消耗 1 卷 3D 打印耗材加 2 块废金属，产出 4 发；打印机必须带金属打印模组。（据 GunsmithExpansion/Workshop.cs:814、Workshop.cs:817-838）'
  - source: '维克丝军械库（芯片）'
    detail: '压制机芯片是库存等级 2 的货，签下合同 II 并具备二级资格才挂板，基准价 510；她只在启用 probably_nuclear 时才会把这张芯片挂上货板（不启用时连芯片都看不到）。（据 NightShop.cs:144、NightShop.cs:588、NightShop.cs:550-615）'
related:
  - 'gsx_press_caseless'
  - 'gsx_module_ammo_batch'
  - 'gsx_ammo_case'
  - 'gsx_ammo_22_reload'
  - 'gsx_gunsmith_guide'
notes: '价值 20、占 1×1；AMMUNITION，违禁 2 级，口径 220、弹种 NORMAL_AMMO，厂商 spacer；数据里没有图标（icon 为空），贴图由 SpriteRecipes 运行时按 Recipes/sprites.txt:164 重建（据 Ammo.cs:26、Ammo.cs:29-46、zh.csv:448-449）。'
---
