---
item_id: 'dsc_test_bench_v1'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'use'
    text: '双击打开 12×8 的「诊所准备区」；只有接诊后、术前准备阶段能开（intake.CanPrepare 且店铺就绪），开台后按钮失效。'
    source: '据 TestMod.cs:19639-19660'
  - type: 'limit'
    text: '源码里没有把它放进原库存、摆到店内或作为奖励发放的路径，维克托货架也没有它；只能靠调试或控制台生成，正常流程里见不到。'
    source: '据 TestMod.cs:19539、19639-19660、ViktorShopCatalog.cs:19-101'
  - type: 'story'
    text: '与诊疗备料状态同为准备区容器：后者 10×10 是当前准备页实际使用的托盘，测试台 12×8 是仍注册但没有接进流程的旧容器。'
    source: '据 TestMod.cs:10863-10874、19647-19660'
sources:
  - source: '物品目录注册'
    detail: '只在 Register 里注册工厂，没有发放、出售或放置流程；要见到它只能靠调试生成。(据 TestMod.cs:19539、19639-19660)'
related:
  - 'dsc_clinic_preparation_state_v1'
  - 'dsc_clinic_scanner_station'
  - 'dsc_clinic_physician_license'
  - 'dsc_clinic_instrument_case'
  - 'dsc_clinic_manual_torso'
notes: '标价 0、占 2×2、容器 12×8、类型 STORAGE；ConfigureMedicalGoods 跳过它，不能作为医疗用品出售（据 TestMod.cs:19647-19660、8777）。'
---
