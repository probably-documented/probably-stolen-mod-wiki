---
item_id: 'vce_card_rev_radical'
mod: 'vanilla_chem_ext'
usage:
  - type: 'use'
    text: '在物品栏或货架上激活(双击)后打开一张纸本书界面: 卡片背景图 vce_card_rev_radical, 设计尺寸 139×87、像素 556×348, 页签里只有一行卡片名和一页空白页, 没有正文文字页; 物品带 IMPORTANT_TAG, 激活槽位的 can/may 判定恒为真。'
    source: '据 RevRadicalCard.cs:21-33,41-59;zh.csv:715-716'
  - type: 'story'
    text: '卡上印着的号码是 51904: 革命军成员初次登门收下这张卡后, 存档联络状态置为 1, 手机通讯录里出现该联系人; 拨 51904 会在次日召来首次供货(免费送枪式装置装配规程和装着分离机/装配台的 machine_bay, 并摆出 6 块铀矿石), 之后再拨则预约次日供货(摆出 6 块铀矿石), 每次拨号有 3 天冷却。'
    source: '据 RevRadical.cs:325-450,580-623,626-679,1121-1142;RevRadicalCard.cs:12,90-93;zh.csv:717-730'
  - type: 'limit'
    text: '冷却期间打电话会提示「您拨打的电话为空号。」; 如果向治安部报案或被逮捕, 联络状态变为 2, 电话不再走预约对话而是改走举报对话(BugDialog), 供货与里程碑来访也随之停掉; 卡片本身基础价 0, 是带 IMPORTANT_TAG 的重要文件。'
    source: '据 RevRadical.cs:399-411,453-541,573-578,882-969;RevRadicalCard.cs:41-67;zh.csv:771'
sources:
  - source: '革命军初次登门'
    detail: '与革命军尚无接触且未报案时, 革命军声望≥80 或店铺总估值≥50000 就会触发初次登门; 对话结尾说「收下这个，Compañero。」, 用 GiveFreeItem 把联络卡免费放到柜台/物品栏, 并把联络状态置为 1、启用手机联系人 51904。(据 RevRadical.cs:210-221,335-386,580-623;RevRadicalCard.cs:69-93;zh.csv:714,717-722)'
  - source: '调试菜单'
    detail: '调试菜单「Rev Radical: spawn phone card + enable line」直接把联络卡放进主物品栏并把联络状态置为 1; 完整链测试套件也会附带一张。(据 RevRadical.cs:114-124,1158-1178,1297-1314)'
related:
  - 'vce_uranium_ore'
  - 'vce_assembly_bench'
  - 'vce_isotope_separator'
  - 'vce.gun_device_notes'
  - 'vce.implosion_device_notes'
  - 'vce.thermo_device_notes'
notes: '价格 0, 占 2×1; DOCUMENT 品类; 带 IMPORTANT_TAG; 纸本书只有一页空白页, 背景图 vce_card_rev_radical(556×348 像素, 设计尺寸 139×87); 激活槽位时调用 OpenPaper 打开。(据 RevRadicalCard.cs:21-33,48-59)'
---
