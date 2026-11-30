---
item_id: 'lou_romance_orders_copy'
mod: 'loyce_lou_romance'
usage:
  - type: 'story'
    text: 'R02「一张发黄的军令」里她把折得整整齐齐的抄件放在柜台上, 请你替她保管: 纸上是伊卡洛斯号行动命令, 共和国印章已经褪色. 她交代如果哪天她没回来就烧掉, 别卖给治安部.'
    source: '据 LouRomance/RomanceItems.cs:173-176,391; LouRomance/RomanceDialogue.cs:228-254; Localization/zh.csv:55-72'
  - type: 'use'
    text: '当前台或背包里的收藏, 打开物品读长描述; 长描述不是新写的文本, 而是把原版旧军令「卢」的描述与风味两段直接拼在一起.'
    source: '据 LouRomance/RomanceItems.cs:74'
  - type: 'limit'
    text: '存档里已经有原版旧军令原件时, R02 的叙事行改成指一指原件, 不再另发抄件; 抄件类型是 DOCUMENT, 不进纪念品补领名单.'
    source: '据 LouRomance/RomanceItems.cs:45,70-75,230-236,399-414'
sources:
  - source: 'R02 结算'
    detail: '第 2 章叙事行 lr_r02_narr_paper 触发发放, 实物落到前台; 前台放不下就留在待发列表里, 腾出位置后再从卢的互动入口收下.(据 LouRomance/RomanceItems.cs:237-254,416-478)'
related:
  - 'lou_romance_flowers'
  - 'lou_romance_rings'
  - 'lou_romance_home_key'
notes: '价格 0; 图标借用原版 Items/items_misc 的 aug_id_guide, 数据里没有格子尺寸, 形状沿用原版 DOCUMENT 物品. 抄件不在补领名单里, 但重置支线并勾选收走物品时仍会被 RemoveDeliveredMementos 一并清掉.(据 LouRomance/RomanceItems.cs:33,72,238-277)'
---
