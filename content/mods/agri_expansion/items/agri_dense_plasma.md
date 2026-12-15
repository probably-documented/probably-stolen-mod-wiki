---
item_id: 'agri_dense_plasma'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'craft'
    text: '在手动食品打包台点击「制作致密电浆体」，原料区需凑齐 6 份带充电量的电浆草叶（小/普通/大/巨大可混用）与 1 份 3D 打印耗材；6 片叶子的电量逐份相加，作为成品的容量、带宽与初始满电量，输出栏要留出 1×2 格，成功后才扣料'
    source: '据 AgriFoodMachine.cs:104-121,305,326-327;AgriDensePlasma.cs:12,23-34,107-160'
  - type: 'drag-target'
    text: '把任意规格且带充电量的电浆草叶拖到尚有电但未充满的致密电浆体上补电，电量增加不超过容量上限；满电或已耗尽的电浆体不接受补电，补完电量没有增加时不消耗叶片，成功一次消耗 1 份叶片'
    source: '据 AgriPlasmaCharge.cs:7-57;AgriDensePlasma.cs:66-74'
  - type: 'process'
    text: '背包内的致密电浆体每秒检查一次电量，耗尽（电量不大于 0）时自动返还 1 份 3D 打印耗材并销毁本体；优先塞回所在背包，放不下则尝试走服务奖励投递，两处都收不下时既不销毁也不返还'
    source: '据 AgriDensePlasma.cs:45-62,76-105'
  - type: 'use'
    text: '作为一次性电源使用，占 1×2 格；创建时先初始化 60/60，实际制作时容量、带宽与当前电量都被改写成 6 片叶子的总电量'
    source: '据 AgriDensePlasma.cs:39-42,138-149'
sources:
  - source: '手动食品打包台制作'
    detail: '在手动食品打包台的原料区放入 6 份带充电量的电浆草叶和 1 份 3D 打印耗材，点击「制作致密电浆体」压成；原料区只接受带充电量的电浆草叶或打印耗材类原料（据 AgriFoodMachine.cs:104-121,305,326-327;AgriDensePlasma.cs:12,23-34,107-160）'
related:
  - 'plasma_leaf'
  - 'plasma_leaf_s'
  - 'plasma_leaf_l'
  - 'plasma_leaf_xl'
  - 'plasma_grass_seed'
  - 'agri_food_packer'
notes: '占格 1×2，价格待补充。属一次性电源，电量上限由投入的 6 片叶子总电量决定，补电溢出部分不保留；耗尽回收只在物品位于背包中时触发，且要求返还的 3D 打印耗材有处可放。'
---
