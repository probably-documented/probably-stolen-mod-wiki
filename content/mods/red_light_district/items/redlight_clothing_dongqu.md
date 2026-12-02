---
item_id: 'redlight_clothing_dongqu'
mod: red_light_district
title: ''
usage:
  - type: 'drag-target'
    text: '拖到人才身上即可穿上,立绘同步换装;穿上后按套装的分配计入三围,气质权重最高,可用于满足寻欢客的气质门槛'
    source: '据 TalentEquipment.cs:343-425、1004-1020 与 PatronSystem.cs:3354-3360'
  - type: 'panel-action'
    text: '双击人才打开状态面板,点「脱下」把衣服放回背包并撤销加成;要换另一套须先脱下;人才尚未购买或正被指名时不能脱'
    source: '据 TalentEquipment.cs:354-366、427-508 与 TalentPanel.cs:320-340'
  - type: 'durability'
    text: '耐久上限 10;人才每被指名一次,过夜结算时耐久 -1,归零即穿破销毁并撤销加成;耐久不满时估值打折'
    source: '据 PatronSystem.cs:2735-2754 与 TalentEquipment.cs:659-682、900-949'
sources:
  - source: '缝纫机产出'
    detail: '缝纫机每夜推进进度,满 3 格从 15 套服装与 4 件配件中随机产出一件;[裁缝]特质可加速'
    probability: '19 件等概率,本套约 1/19'
  - source: '人才贩子'
    detail: '贩子给待售人才随机穿衣时可能抽到本套'
    probability: '从 15 套中随机,本套约 1/15'
  - source: '弹珠小游戏'
    detail: '弹珠 BOSS 人才生成时随机穿衣,可能抽到本套'
    probability: '从 15 套中随机,本套约 1/15'
related:
  - 'redlight_sewing'
  - 'redlight_clothing_arcana'
  - 'redlight_clothing_jk'
  - 'redlight_clothing_qipao'
  - 'redlight_accessory_fluffy_tail'
notes: '本套与「奥秘天使·暗影」加成分配相同,都是颜值加气质向;穿破即消失,没有修复途径。'
---
