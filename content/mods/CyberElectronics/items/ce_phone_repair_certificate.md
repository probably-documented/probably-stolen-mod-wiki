---
item_id: 'ce_phone_repair_certificate'
mod: 'CyberElectronics'
usage:
  - type: 'learn'
    text: '持有证书后获得初级维修资质，可在手机任务里主动接手机维修单；接单没有每日数量上限，可同时保留多单，按订单要求修好、装齐并验收后交付。'
    source: '据 CyberElectronics.decompiled.cs:52705-52712、CyberElectronics.Content.manual-v8.json:2'
  - type: 'showcase'
    text: '放进展示柜后，会按证书档位招来手机送修客户；展示柜里既没有初级也没有高级证书时，维修客户预测为空，招不到这类客人。'
    source: '据 CyberElectronics.decompiled.cs:51488-51499、52674-52690'
sources:
  - source: '电子产品协会办事员'
    detail: '完成第一笔有收入的电子产品出售后，次日办事员到店；支付 150 信用点入会，证书直接放进柜台或仓库的空位，需要提前留出 3×2 的空间。暂不入会可以等下次来访。 (据 CyberElectronics.decompiled.cs:51786-51850、52643-52650)'
related:
  - 'ce_phone_repair_advanced_certificate'
  - 'ce_repair_kit_t1'
  - 'ce_phone_mainboard'
notes: '数据价 400、占 3×2，类型 DOCUMENT；入会工本费 150。普通货架与分区供货商都不卖证书（RepairOrders.CanSupply 把证书排除在外），只有协会这条渠道能拿到。 (据 catalog.json:371-382、CyberElectronics.decompiled.cs:22490-22498、52642-52650)'
---
