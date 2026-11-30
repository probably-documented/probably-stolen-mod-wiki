---
item_id: 'dsc_clinic_scanner_station'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'drag-target'
    text: '接诊页右侧的「检测仪安装槽」只有 2×2，唯一能放进去的是检测仪；放好后按钮文字从「拖入检测仪安装」变成「已安装」，没装时按钮是灰的。'
    source: '据 TestMod.cs:14042-14053、14166-14175'
  - type: 'use'
    text: '点「检测仪」按钮直接打开神经与义体检测仪（和双击库存里的检测仪是同一界面），读已装义体、神经与精神承受余量、污染和并发症，扫完再决定接诊。'
    source: '据 TestMod.cs:14246-14252、13723-13790'
  - type: 'limit'
    text: '槽里只认检测仪；检测仪被拖走后按钮回到未安装，槽里若出现别的物品会在检查时被送回库存；关窗时槽位隐藏并把安装记录写回存档键 DeepSpaceClinic.ScannerStation.v1。'
    source: '据 TestMod.cs:14053、14229-14240、14322-14360'
sources:
  - source: '接诊界面自动生成'
    detail: '打开诊所窗口时创建 2×2 隐藏槽并挂在接诊面板录音机旁，不占玩家库存格；安装记录按存档键保存，没有购买或掉落途径。(据 TestMod.cs:14042-14052、14057-14125、14144-14160、8011)'
related:
  - 'dsc_test_supply_scan'
  - 'dsc_clinic_preparation_state_v1'
  - 'dsc_clinic_physician_license'
  - 'dsc_clinic_immunosuppressant'
notes: '标价 0、占 2×2、容器 2×2 且只收检测仪；ConfigureMedicalGoods 跳过它，不能出售；检测仪本身可反复使用（据 TestMod.cs:14042-14053、8777、11720）。'
---
