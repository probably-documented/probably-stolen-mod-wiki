---
item_id: 'vce_reloading_press'
mod: 'vanilla_chem_ext'
usage:
  - type: 'craft'
    text: '硝酸纤维素放进左侧 6x6 格(每秒自动倒进药斗, 最多 3000 份), 液体容器放中间槽, 右边 8x6 输出格; 选口径(.22 或重型手枪)、弹种(非致命 / 普通 / 穿甲)和数量(1 / 5 / 10), 按「压制」。每颗耗发射药: .22 为 14 / 20 / 26, 重型手枪为 24 / 30 / 36; 穿甲弹另外从液体容器取三硝基甲苯, .22 每颗 3 毫升、重型 4 毫升。'
    source: '据 ReloadingPress.cs:52-88,271-292,316-391'
  - type: 'use'
    text: '「口径」「弹种」「数量」三个按钮循环切换; 面板会显示当前要压的子弹、每颗的发射药和三硝基甲苯消耗, 以及药斗余量; 材料只够一部分时压出能做的那几颗并提示差多少。'
    source: '据 ReloadingPress.cs:348-352,393-410'
  - type: 'limit'
    text: '药斗空、三硝基甲苯不够或输出格塞满时停下; 发射药只收三种硝酸纤维素, 液体槽只收液体容器。'
    source: '据 ReloadingPress.cs:187-191,271-309'
sources:
  - source: '卡特尔小贩'
    detail: '售价 300; 玩家还没有时每次来访 70% 概率有货, 有了之后 25%。(据 CartelVendor.cs:18-22,130-133)'
related:
  - 'vce_nitrocellulose'
  - 'vce_nitrocellulose_s'
  - 'vce_nitrocellulose_l'
  - 'vce_dynamite'
  - 'vce.explosives_notes'
notes: '价格 300, MACHINE 品类, 占地 2x3; 药斗容量 3000 份, 发射药格 6x6, 输出格 8x6; 只能压 .22 和重型手枪两种口径的三种弹。(据 ReloadingPress.cs:52-60,72-88,179-183)'
---
