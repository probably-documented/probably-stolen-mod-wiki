---
item_id: 'dsc_clinic_manual_hands'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'learn'
    text: '双击翻页：材料页是碘伏、洞巾、柳叶刀、镊子、接线钳、针线组合、纱布共 7 件，加弹道协处理器和麻醉品；步骤为掌部中线切开、镊子拖过切口显露接口、准星校准、缝合、盖纱布。'
    source: '据 TestMod.cs:15625-15655、15892-15919、16174-16178'
  - type: 'process'
    text: '准星校准：镊子按住拖过掌部切口露出接口后进入校准，用 WASD 或方向键移动准星，让准星持续留在移动的目标环内；手册没给这一步单独的时限，只要求对准到采样结束，全部采样完自动转缝合。'
    source: '据 TestMod.cs:16175-16177'
  - type: 'limit'
    text: '这本手册不检查是否持有：开台只看病人已扫描、成品义体是否对得上、器械和麻醉，手册只负责把材料和操作顺序摆出来，所以不带也能开台，只是术中不能翻。'
    source: '据 TestMod.cs:18323-18335、11117-11125、5868-5869'
sources:
  - source: '维克托夜间诊所'
    detail: '收徒后以 200 C 上架「手术手册」档；在此之前除了入门器械，只有清创手册、医疗箱和资格证。(据 TestMod.cs:15398-15410、ViktorShopCatalog.cs:95)'
  - source: '测试台领取'
    detail: '测试用「领取测试手册与收纳盒」会把十本义体手册和胸腹手册一起塞进原库存，不消耗材料也不收费。(据 TestMod.cs:5907-5925、20115-20118)'
related:
  - 'dsc_test_implant_hands'
  - 'dsc_clinic_mold_hands'
  - 'dsc_test_supply_interface_crimper'
  - 'dsc_clinic_manual_eyes'
  - 'dsc_clinic_instrument_case'
notes: '200 C、占 2×2；弹道协处理器原胚 300 C、成型标准价 400 C；成色 3 级仍不算违禁，4 级起算；手术难度按成色走，0–1 级简单、2–3 级困难、4 级专家（据 ViktorShopCatalog.cs:67、78、BasicForge.cs:43-59、227-246、ClinicPricing.cs:39、47-54）。'
---
