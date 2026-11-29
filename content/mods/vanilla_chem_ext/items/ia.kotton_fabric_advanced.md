---
item_id: 'ia.kotton_fabric_advanced'
mod: 'vanilla_chem_ext'
usage:
  - type: 'process'
    text: '当过滤介质用:和原版韧棉织物同源、同孔径(150),过滤时消耗耐久;区别是它每天自动回耐久,不需要清洗或更换。'
    source: '据 AdvancedFabric.cs:11-13,19-36;zh.csv:74'
  - type: 'sell'
    text: '基础价 450,可作为材料兼过滤器直接上架出售。'
    source: '据 AdvancedFabric.cs:15,26-28'
  - type: 'limit'
    text: '每天回耐久的上限可以在模组设置里调:AdvancedFabricRepair 默认 1000,取值被夹在 0-1000,设成 0 就不再回耐久。'
    source: '据 AdvancedFabric.cs:29-36;IaSettings.cs:57-64,138'
sources:
  - source: '高级滤水器同捆'
    detail: '凡是出售或掉落原版高级滤水器(water_filter_adv)的地方都会附带一块:把高级滤水器放上柜台时同时上架一块;战利品箱里开出高级滤水器时也往箱里塞一块(据 AdvancedFabricSalePatch.cs:16-33;AdvancedFabricLootPatch.cs:6-15;README.md:185)'
  - source: '调试菜单'
    detail: '调试菜单也能直接给一块,正常玩法里没有单独出售(据 IaDebugKit.cs:59-62)'
related:
  - 'vce_nitrocellulose'
  - 'vce_sep_funnel'
  - 'vce.advanced_chem_guide'
notes: '价格 450,占 3×1 格;耐久 1000,每天回 1000;类型是 MATERIAL + FILTER + LUXURY_ITEM,克隆原版 kotton_fabric 的基础类型。(据 AdvancedFabric.cs:11-15,26-28;zh.csv:73-75)说明写孔径 150(zh.csv:74),和原版韧棉织物同一档,但原版韧棉织物的耐久会耗尽,这件是金边的自清洁版本(README.md:185)。'
---
