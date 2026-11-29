---
item_id: 'vce_nitrocellulose'
mod: 'vanilla_chem_ext'
usage:
  - type: 'drag-target'
    text: '把装满硝酸的液体容器拖到自己的普通韧棉纤维上(原版贴图 kotton_plant, 或基础价 41 到 54): 消耗 40 毫升硝酸, 纤维原地变成一份硝酸纤维素; 硝酸不够或产物放不下时什么都不发生。'
    source: '据 Nitrocellulose.cs:33,103-179;NitrocelluloseFiberPatch.cs:5-15'
  - type: 'use'
    text: '放进子弹复装机的硝酸纤维素格, 每秒会自动倒进药斗(上限 3000 份); 这一份折 69 份发射药, 压 .22 普通弹每颗耗 20 份、重型手枪普通弹每颗耗 30 份。'
    source: '据 ReloadingPress.cs:60,76-88,271-292,384'
  - type: 'limit'
    text: '只有子弹复装机收它, 没有别的配方; 药斗装满时留在格子里等下一轮。'
    source: '据 Nitrocellulose.cs:56-71;ReloadingPress.cs:271-292'
sources:
  - source: '韧棉硝化'
    detail: '韧棉纤维由原版水培种出, 把硝酸容器拖上去就完成硝化, 产物大小跟原纤维一致; 硝酸用量按纤维大小是 30 / 40 / 50 毫升。(据 Nitrocellulose.cs:125-173)'
related:
  - 'vce_nitrocellulose_s'
  - 'vce_nitrocellulose_l'
  - 'vce_reloading_press'
  - 'vce_gas_canister'
notes: '价格 69, MATERIAL 品类, 占地 2x1; 一份提供 69 份发射药, 数值与基础价相同。(据 Nitrocellulose.cs:33,39-54)'
---
