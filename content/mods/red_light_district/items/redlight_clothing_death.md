---
item_id: 'redlight_clothing_death'
mod: red_light_district
title: ''
usage:
  - type: 'drag-target'
    text: '拖到人才身上即可穿上,立绘同步换装;穿上后按套装的分配计入三围,可帮人才达到寻欢客对身材、气质的门槛要求'
    source: '据 TalentEquipment.cs:343-425、1004-1020 与 PatronSystem.cs:3354-3360'
  - type: 'panel-action'
    text: '双击人才打开状态面板,点「脱下」把衣服放回背包并撤销加成;穿着期间不能直接换第二件,要先脱下;人才尚未购买(人才贩子的待售存货)或正处于指名状态时不能脱'
    source: '据 TalentEquipment.cs:354-366、427-508 与 TalentPanel.cs:320-340'
  - type: 'durability'
    text: '耐久上限 10;人才每被指名一次,过夜结算时耐久 -1,归零即穿破销毁、加成同时消失,没有修理途径;耐久不满时物品估值按剩余耐久比例折算'
    source: '据 PatronSystem.cs:2735-2754 与 TalentEquipment.cs:659-682、900-949'
sources:
  - source: '缝纫机产出'
    detail: '把可工作的人才安置进缝纫机,每晚推进进度,满 3 格从全部 15 套服装与 4 件配件中随机产出一件;带[裁缝]特质的人才每次多推 2 格'
    probability: '15 套服装加 4 件配件共 19 件等概率,抽到本套约 1/19'
  - source: '人才贩子'
    detail: '贩子生成待售人才时会随机给人才穿上一套服装,随人才一起上架'
    probability: '从 15 套中随机,本套约 1/15'
  - source: '弹珠小游戏'
    detail: '弹珠小游戏的 BOSS 人才生成时也会被随机穿上服装'
    probability: '从 15 套中随机,本套约 1/15'
related:
  - 'redlight_sewing'
  - 'redlight_clothing_jk'
  - 'redlight_clothing_chain'
  - 'redlight_accessory_fluffy_tail'
notes: '服装会随人才离场退回柜台,但穿破后不会留下任何物品;贩子和弹珠 BOSS 的穿着只是生成时的一次性状态,不会额外掉出可拾取的衣物。'
---
