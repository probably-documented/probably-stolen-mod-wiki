---
item_id: 'rld_cassette_01'
mod: red_light_district
title: ''
usage:
  - type: 'play'
    text: '放进游戏的磁带播放设备播放；曲目在 mod 启动时从内嵌 ogg 注册，播放列表里显示为 Breakthru，厂商名为 dohna dohna'
    source: '据 TalentCassette.cs:40-48、74-155、236-243'
  - type: 'collect'
    text: '属于 ART 类收藏品，物品价值 1；可陈列或按该价值转手，本身不参与生产，也不进夜间结算'
    source: '据 TalentCassette.cs:236-243 与数据'
sources:
  - source: '落魄春宵师开局'
    detail: '选择「落魄春宵师」开局时与另外五盘磁带一起各发放 1 盘，是正常流程里唯一的获取途径'
    probability: '开局固定发放，不掷骰（据 TalentScenarioMaid.cs:39-52、291-330）'
related:
  - 'rld_cassette_02'
  - 'rld_cassette_03'
  - 'rld_cassette_04'
  - 'rld_cassette_05'
  - 'rld_cassette_06'
  - 'redlight_signboard'
notes: '代码里另有一段「人才贩子附赠全部磁带」的实现（TalentCassette.cs:359-400），但本版没有找到调用点，实际不会触发；六盘磁带共用同一套创建逻辑，差别只在内嵌曲目与图标。'
---
