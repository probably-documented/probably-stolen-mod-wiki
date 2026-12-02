---
item_id: 'vce_nitrocellulose_s'
mod: 'vanilla_chem_ext'
usage:
  - type: 'drag-target'
    text: '硝化最小的韧棉纤维(原版贴图 kotton_plant_s, 或基础价 40 及以下)只要 30 毫升硝酸, 比普通份省 10 毫升; 纤维原地变成一小份硝酸纤维素。'
    source: '据 Nitrocellulose.cs:31,103-179'
  - type: 'use'
    text: '放进子弹复装机后折 54 份发射药, 比普通份少 15 份; 药斗按每秒自动收取, 药斗上限 3000 份。'
    source: '据 Nitrocellulose.cs:31,39-54;ReloadingPress.cs:60,271-292'
  - type: 'limit'
    text: '只能作复装机的发射药; 硝酸不够、纤维不归自己或周围放不下产物时不会转化, 也不会扣硝酸。'
    source: '据 Nitrocellulose.cs:125-136,181-205'
sources:
  - source: '韧棉硝化'
    detail: '用装硝酸的液体容器对准小韧棉纤维拖动即可; 产物占用 1x1 格, 是三种硝酸纤维素里最省硝酸的一档。(据 Nitrocellulose.cs:31,103-179)'
related:
  - 'vce_nitrocellulose'
  - 'vce_nitrocellulose_l'
  - 'vce_reloading_press'
  - 'vce_gas_canister'
notes: '价格 54, MATERIAL 品类, 占地 1x1; 一份提供 54 份发射药。(据 Nitrocellulose.cs:31,39-54)'
---
