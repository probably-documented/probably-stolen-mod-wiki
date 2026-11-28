---
item_id: 'redlight_clothing_frost'
mod: red_light_district
title: ''
usage:
  - type: 'drag-target'
    text: '拖到人才身上即可穿上,立绘同步换装;穿上后按套装的分配计入三围,身材权重最高,适合堆身材去够寻欢客的身材门槛'
    source: '据 TalentEquipment.cs:343-425、1004-1020 与 PatronSystem.cs:3354-3360'
  - type: 'panel-action'
    text: '双击人才打开状态面板,点「脱下」把衣服放回背包并还原加成;身上已有服装时不能直接替换;人才未购买或被指名期间不能脱'
    source: '据 TalentEquipment.cs:354-366、427-508 与 TalentPanel.cs:320-340'
  - type: 'durability'
    text: '耐久上限 10;人才每被指名一次,过夜结算时耐久 -1,归零即穿破销毁、加成消失;耐久不满时只能按比例折价'
    source: '据 PatronSystem.cs:2735-2754 与 TalentEquipment.cs:659-682、900-949'
sources:
  - source: '缝纫机产出'
    detail: '缝纫机每夜推进进度,满 3 格从 15 套服装与 4 件配件中随机产出一件'
    probability: '19 件等概率,本套约 1/19'
  - source: '人才贩子'
    detail: '贩子生成待售人才时随机穿衣,可能抽到本套'
    probability: '从 15 套中随机,本套约 1/15'
  - source: '弹珠小游戏'
    detail: '弹珠 BOSS 人才生成时随机穿衣,可能抽到本套'
    probability: '从 15 套中随机,本套约 1/15'
related:
  - 'redlight_sewing'
  - 'redlight_clothing_chain'
  - 'redlight_clothing_bunny'
  - 'redlight_clothing_angel'
notes: '本套偏身材向;与「幸运兔脚」「天使庭院」一样都带身材加成,可按寻欢客要求搭配。'
---
