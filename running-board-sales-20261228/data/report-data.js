window.REPORT_DATA = {
  "meta": {
    "title": "脚踏品类销售地图与 4 款新品立项依据",
    "snapshot": "内部 SKU 面板快照：2026-12-28 10:51:48（文件名时间）",
    "internalPeriod": "30天销量 / 30天销售额",
    "marketPeriod": "2026-01 至 2026-11（仪表板 (3).xlsx）",
    "profitPeriod": "历史利润页最近 13 个月，覆盖至 2026-09",
    "sources": [
      "SKU销售面板-20261228105148-汪昊-Weldon.xlsx",
      "amazon-footboard-dashboard（车型核验市场数据 + JOYTUTUS 11 个 ASIN）",
      "running-board-profit-gate（清货映射 + 历史利润门槛数据）"
    ],
    "caveats": [
      "零销售且产品状态为正常销售的 9 个 SKU 归为待上市；清货淘汰的 8 个 SKU 均有销售，所以本次没有不卖了分类。",
      "市场数据为 2026-01 至 2026-11 美国 running boards（仪表板 (3).xlsx），同一 ASIN 可兼容多车型并分别计入，因此车型 GMV 不可直接相加。",
      "内部 30 天销售面板与公开 Amazon 看板时间窗不同，金额不用于强行做一一对账；ASIN 匹配优先使用明确清货映射，其次按车型、版本和价格带推断并标注置信度。",
      "GMC Canyon 没有单独车型市场口径，Colorado / Canyon 仅引用 Chevrolet Colorado 平台市场数据。",
      "利润历史只覆盖 13 个老 SKU，且部分为 FBM 口径；新品成本与目标售价以对应 ROI 测算表复核。",
      "利润门槛页把 RAM 补位计划写作双台阶侧杠，当前 2026-12 产品文件夹为三台阶侧杠；本网页采用最新名称，并沿用车型与清货数据。",
      "Tundra 产品文件夹命名 2021+，公开市场看板把第三代统计为 2022–2026；页面保留产品名并明确市场统计口径。"
    ]
  },
  "totals": {
    "skuCount": 27,
    "units30": 1297,
    "gmv30": 284749.87,
    "activeSkus": 18,
    "normalActiveSkus": 10,
    "clearanceSkus": 8,
    "pendingSkus": 9,
    "discontinuedSkus": 0,
    "activeUnits30": 812,
    "activeGmv30": 186555.09,
    "clearanceUnits30": 485,
    "clearanceGmv30": 98194.78,
    "aov30": 219.55
  },
  "groups": [
    {
      "name": "Wrangler JL",
      "units30": 553,
      "gmv30": 118615.67,
      "skuCount": 5,
      "activeCount": 2,
      "clearanceCount": 2,
      "pendingCount": 1,
      "gmvShare": 0.41656092766609515,
      "unitShare": 0.4263685427910563,
      "skus": [
        "A1333-00015-BK",
        "A1333-00014-BK",
        "A1333-00006-BK",
        "A1333-00001-BK",
        "A3302-00306-BK"
      ],
      "marketVehicles": [
        "Jeep Wrangler"
      ]
    },
    {
      "name": "Gladiator JT",
      "units30": 209,
      "gmv30": 47536.44,
      "skuCount": 4,
      "activeCount": 1,
      "clearanceCount": 2,
      "pendingCount": 1,
      "gmvShare": 0.1669410419748392,
      "unitShare": 0.16114109483423283,
      "skus": [
        "A1333-00023-BK",
        "A1333-00005-BK",
        "A1333-00004-BK",
        "A3302-00308-BK"
      ],
      "marketVehicles": [
        "Jeep Gladiator"
      ]
    },
    {
      "name": "Silverado / Sierra",
      "units30": 163,
      "gmv30": 37136.44,
      "skuCount": 3,
      "activeCount": 2,
      "clearanceCount": 1,
      "pendingCount": 0,
      "gmvShare": 0.13041775927764251,
      "unitShare": 0.12567463377023902,
      "skus": [
        "A1333-00009-BK",
        "A1333-00008-BK",
        "A1329-00503-BK"
      ],
      "marketVehicles": [
        "Chevrolet Silverado",
        "GMC Sierra"
      ]
    },
    {
      "name": "Ram 1500",
      "units30": 117,
      "gmv30": 24654.25,
      "skuCount": 4,
      "activeCount": 2,
      "clearanceCount": 1,
      "pendingCount": 1,
      "gmvShare": 0.08658212908051548,
      "unitShare": 0.09020817270624518,
      "skus": [
        "A1333-00019-BK",
        "A1333-00010-BK",
        "A1333-00007-BK",
        "A1329-00504-BK"
      ],
      "marketVehicles": [
        "Ram 1500"
      ]
    },
    {
      "name": "Tacoma",
      "units30": 94,
      "gmv30": 23254.95,
      "skuCount": 2,
      "activeCount": 2,
      "clearanceCount": 0,
      "pendingCount": 0,
      "gmvShare": 0.08166799163068977,
      "unitShare": 0.07247494217424827,
      "skus": [
        "A1333-00013-BK",
        "A1333-00012-BK"
      ],
      "marketVehicles": [
        "Toyota Tacoma"
      ]
    },
    {
      "name": "Wrangler JK",
      "units30": 99,
      "gmv30": 18149.97,
      "skuCount": 2,
      "activeCount": 0,
      "clearanceCount": 2,
      "pendingCount": 0,
      "gmvShare": 0.06374004665919603,
      "unitShare": 0.07632999228989977,
      "skus": [
        "A1333-00003-BK",
        "A1333-00002-BK"
      ],
      "marketVehicles": [
        "Jeep Wrangler"
      ]
    },
    {
      "name": "Bronco",
      "units30": 62,
      "gmv30": 15402.15,
      "skuCount": 1,
      "activeCount": 1,
      "clearanceCount": 0,
      "pendingCount": 0,
      "gmvShare": 0.05409010371102189,
      "unitShare": 0.047802621434078645,
      "skus": [
        "A1333-00011-BK"
      ],
      "marketVehicles": [
        "Ford Bronco"
      ]
    },
    {
      "name": "Tundra",
      "units30": 0,
      "gmv30": 0,
      "skuCount": 1,
      "activeCount": 0,
      "clearanceCount": 0,
      "pendingCount": 1,
      "gmvShare": 0,
      "unitShare": 0,
      "skus": [
        "A1333-00022-BK"
      ],
      "marketVehicles": [
        "Toyota Tundra"
      ]
    },
    {
      "name": "Colorado / Canyon",
      "units30": 0,
      "gmv30": 0,
      "skuCount": 2,
      "activeCount": 0,
      "clearanceCount": 0,
      "pendingCount": 2,
      "gmvShare": 0,
      "unitShare": 0,
      "skus": [
        "A1333-00025-BK",
        "A1333-00020-BK"
      ],
      "marketVehicles": [
        "Chevrolet Colorado"
      ]
    },
    {
      "name": "F-150",
      "units30": 0,
      "gmv30": 0,
      "skuCount": 3,
      "activeCount": 0,
      "clearanceCount": 0,
      "pendingCount": 3,
      "gmvShare": 0,
      "unitShare": 0,
      "skus": [
        "A1333-00021-BK",
        "A1333-00018-BK",
        "A1333-00017-BK"
      ],
      "marketVehicles": [
        "Ford F-150"
      ]
    }
  ],
  "skus": [
    {
      "index": 1,
      "sku": "A1333-00025-BK",
      "name": "2015-2027 Chevy Colorado & GMC Canyon 双凸台脚踏（ Crew Cab）",
      "statusRaw": "正常销售",
      "effectiveStatus": "待上市",
      "vehicleGroup": "Colorado / Canyon",
      "marketVehicles": [
        "Chevrolet Colorado"
      ],
      "units": {
        "d1": 0,
        "d3": 0,
        "d7": 0,
        "d14": 0,
        "d30": 0
      },
      "gmv": {
        "d1": 0,
        "d3": 0,
        "d7": 0,
        "d14": 0,
        "d30": 0
      },
      "aov30": null,
      "initialPrice": 289.99,
      "productLink": null,
      "imageLink": "https://erp.issyzone.net:9999/system/file/load?filePath=group1/M00/F8/69/wKgG52sOXhuAeknuAA8Lkp5LTEQ497.png",
      "upcoming2027": true,
      "upcomingImage": "assets/upcoming/A1333-00025-BK.png",
      "asin": null,
      "asinConfidence": "未匹配",
      "asinBasis": "公开识别的 JOYTUTUS ASIN 中未找到唯一对应项",
      "asinTitle": null,
      "asinPrice": null,
      "asinGmv2026": null,
      "amazonLink": null,
      "productImage": null
    },
    {
      "index": 2,
      "sku": "A1333-00023-BK",
      "name": "JT 4 Door 2020-2026脚踏（六角管）",
      "statusRaw": "正常销售",
      "effectiveStatus": "待上市",
      "vehicleGroup": "Gladiator JT",
      "marketVehicles": [
        "Jeep Gladiator"
      ],
      "units": {
        "d1": 0,
        "d3": 0,
        "d7": 0,
        "d14": 0,
        "d30": 0
      },
      "gmv": {
        "d1": 0,
        "d3": 0,
        "d7": 0,
        "d14": 0,
        "d30": 0
      },
      "aov30": null,
      "initialPrice": 269.99,
      "productLink": null,
      "imageLink": "https://erp.issyzone.net:9999/system/file/load?filePath=group1/M00/B9/C4/wKgG52rO1u6AFf-vAABaLi6DdIU794.png",
      "upcoming2027": true,
      "upcomingImage": "assets/upcoming/A1333-00023-BK.png",
      "asin": null,
      "asinConfidence": "未匹配",
      "asinBasis": "公开识别的 JOYTUTUS ASIN 中未找到唯一对应项",
      "asinTitle": null,
      "asinPrice": null,
      "asinGmv2026": null,
      "amazonLink": null,
      "productImage": null
    },
    {
      "index": 3,
      "sku": "A1333-00022-BK",
      "name": "2007-2021 Toyota  Tundra （Crew Cab）脚踏",
      "statusRaw": "正常销售",
      "effectiveStatus": "待上市",
      "vehicleGroup": "Tundra",
      "marketVehicles": [
        "Toyota Tundra"
      ],
      "units": {
        "d1": 0,
        "d3": 0,
        "d7": 0,
        "d14": 0,
        "d30": 0
      },
      "gmv": {
        "d1": 0,
        "d3": 0,
        "d7": 0,
        "d14": 0,
        "d30": 0
      },
      "aov30": null,
      "initialPrice": 269.99,
      "productLink": null,
      "imageLink": "https://erp.issyzone.net:9999/system/file/load?filePath=group1/M00/4F/8C/wKgG52qCrXOARfcAAADPToh_EEU770.png",
      "upcoming2027": true,
      "upcomingImage": "assets/upcoming/A1333-00022-BK.png",
      "asin": null,
      "asinConfidence": "未匹配",
      "asinBasis": "公开识别的 JOYTUTUS ASIN 中未找到唯一对应项",
      "asinTitle": null,
      "asinPrice": null,
      "asinGmv2026": null,
      "amazonLink": null,
      "productImage": null
    },
    {
      "index": 4,
      "sku": "A1333-00021-BK",
      "name": "2015-2026 Ford F150 （Crew Cab）双台阶侧杠",
      "statusRaw": "正常销售",
      "effectiveStatus": "待上市",
      "vehicleGroup": "F-150",
      "marketVehicles": [
        "Ford F-150"
      ],
      "units": {
        "d1": 0,
        "d3": 0,
        "d7": 0,
        "d14": 0,
        "d30": 0
      },
      "gmv": {
        "d1": 0,
        "d3": 0,
        "d7": 0,
        "d14": 0,
        "d30": 0
      },
      "aov30": null,
      "initialPrice": 259.99,
      "productLink": null,
      "imageLink": "https://erp.issyzone.net:9999/system/file/load?filePath=group1/M00/4F/AF/wKgG52qCwTCAblEqAAEMWL882fs430.png",
      "upcoming2027": true,
      "upcomingImage": "assets/upcoming/A1333-00021-BK.png",
      "asin": null,
      "asinConfidence": "未匹配",
      "asinBasis": "公开识别的 JOYTUTUS ASIN 中未找到唯一对应项",
      "asinTitle": null,
      "asinPrice": null,
      "asinGmv2026": null,
      "amazonLink": null,
      "productImage": null
    },
    {
      "index": 5,
      "sku": "A1333-00020-BK",
      "name": "2015-2026 Chevy Colorado / GMC Canyon (Crew Cab) 单凸台脚踏",
      "statusRaw": "正常销售",
      "effectiveStatus": "待上市",
      "vehicleGroup": "Colorado / Canyon",
      "marketVehicles": [
        "Chevrolet Colorado"
      ],
      "units": {
        "d1": 0,
        "d3": 0,
        "d7": 0,
        "d14": 0,
        "d30": 0
      },
      "gmv": {
        "d1": 0,
        "d3": 0,
        "d7": 0,
        "d14": 0,
        "d30": 0
      },
      "aov30": null,
      "initialPrice": 249.99,
      "productLink": null,
      "imageLink": "https://erp.issyzone.net:9999/system/file/load?filePath=group1/M00/4F/93/wKgG52qCsiiAWMIUAAEuFyYhKXA720.png",
      "upcoming2027": true,
      "upcomingImage": "assets/upcoming/A1333-00020-BK.png",
      "asin": null,
      "asinConfidence": "未匹配",
      "asinBasis": "公开识别的 JOYTUTUS ASIN 中未找到唯一对应项",
      "asinTitle": null,
      "asinPrice": null,
      "asinGmv2026": null,
      "amazonLink": null,
      "productImage": null
    },
    {
      "index": 6,
      "sku": "A1333-00019-BK",
      "name": "2009-2018 RAM 1500 （Crew Cab）脚踏",
      "statusRaw": "正常销售",
      "effectiveStatus": "待上市",
      "vehicleGroup": "Ram 1500",
      "marketVehicles": [
        "Ram 1500"
      ],
      "units": {
        "d1": 0,
        "d3": 0,
        "d7": 0,
        "d14": 0,
        "d30": 0
      },
      "gmv": {
        "d1": 0,
        "d3": 0,
        "d7": 0,
        "d14": 0,
        "d30": 0
      },
      "aov30": null,
      "initialPrice": 249.99,
      "productLink": null,
      "imageLink": "https://erp.issyzone.net:9999/system/file/load?filePath=group1/M00/4F/85/wKgG52qCpnmAURtpAAD4gf7grHY080.png",
      "upcoming2027": true,
      "upcomingImage": "assets/upcoming/A1333-00019-BK.png",
      "asin": null,
      "asinConfidence": "未匹配",
      "asinBasis": "公开识别的 JOYTUTUS ASIN 中未找到唯一对应项",
      "asinTitle": null,
      "asinPrice": null,
      "asinGmv2026": null,
      "amazonLink": null,
      "productImage": null
    },
    {
      "index": 7,
      "sku": "A1333-00018-BK",
      "name": "F150 2015-2026 圆管单凸台脚踏（Crew Cab）",
      "statusRaw": "正常销售",
      "effectiveStatus": "待上市",
      "vehicleGroup": "F-150",
      "marketVehicles": [
        "Ford F-150"
      ],
      "units": {
        "d1": 0,
        "d3": 0,
        "d7": 0,
        "d14": 0,
        "d30": 0
      },
      "gmv": {
        "d1": 0,
        "d3": 0,
        "d7": 0,
        "d14": 0,
        "d30": 0
      },
      "aov30": null,
      "initialPrice": 229.99,
      "productLink": null,
      "imageLink": "https://erp.issyzone.net:9999/system/file/load?filePath=group1/M00/BC/3B/wKgG52rRhw6AdprOAAEIiYvIoiM532.jpg",
      "upcoming2027": true,
      "upcomingImage": "assets/upcoming/A1333-00018-BK.png",
      "asin": null,
      "asinConfidence": "未匹配",
      "asinBasis": "公开识别的 JOYTUTUS ASIN 中未找到唯一对应项",
      "asinTitle": null,
      "asinPrice": null,
      "asinGmv2026": null,
      "amazonLink": null,
      "productImage": null
    },
    {
      "index": 8,
      "sku": "A1333-00017-BK",
      "name": "F150 2015-2026 脚踏（Crew Cab） 三角管",
      "statusRaw": "正常销售",
      "effectiveStatus": "待上市",
      "vehicleGroup": "F-150",
      "marketVehicles": [
        "Ford F-150"
      ],
      "units": {
        "d1": 0,
        "d3": 0,
        "d7": 0,
        "d14": 0,
        "d30": 0
      },
      "gmv": {
        "d1": 0,
        "d3": 0,
        "d7": 0,
        "d14": 0,
        "d30": 0
      },
      "aov30": null,
      "initialPrice": 239.99,
      "productLink": null,
      "imageLink": "https://erp.issyzone.net:9999/system/file/load?filePath=group1/M00/36/8F/wKgG52pm8ImAOfpCAANnf0y4nbA784.png",
      "upcoming2027": true,
      "upcomingImage": "assets/upcoming/A1333-00017-BK.png",
      "asin": null,
      "asinConfidence": "未匹配",
      "asinBasis": "公开识别的 JOYTUTUS ASIN 中未找到唯一对应项",
      "asinTitle": null,
      "asinPrice": null,
      "asinGmv2026": null,
      "amazonLink": null,
      "productImage": null
    },
    {
      "index": 9,
      "sku": "A1333-00015-BK",
      "name": "JL 4 Door 2018-2027带灯脚踏",
      "statusRaw": "正常销售",
      "effectiveStatus": "待上市",
      "vehicleGroup": "Wrangler JL",
      "marketVehicles": [
        "Jeep Wrangler"
      ],
      "units": {
        "d1": 0,
        "d3": 0,
        "d7": 0,
        "d14": 0,
        "d30": 0
      },
      "gmv": {
        "d1": 0,
        "d3": 0,
        "d7": 0,
        "d14": 0,
        "d30": 0
      },
      "aov30": null,
      "initialPrice": 399.99,
      "productLink": null,
      "imageLink": "https://erp.issyzone.net:9999/system/file/load?filePath=group1/M00/ED/75/wKgG52sD4TaAbQsXAAhiBfp6re0235.png",
      "upcoming2027": true,
      "upcomingImage": "assets/upcoming/A1333-00015-BK.png",
      "asin": null,
      "asinConfidence": "未匹配",
      "asinBasis": "公开识别的 JOYTUTUS ASIN 中未找到唯一对应项",
      "asinTitle": null,
      "asinPrice": null,
      "asinGmv2026": null,
      "amazonLink": null,
      "productImage": null
    },
    {
      "index": 10,
      "sku": "A1333-00014-BK",
      "name": "JL 金属圆管侧杠 升级款(B款) 角码拆分",
      "statusRaw": "正常销售",
      "effectiveStatus": "在售",
      "vehicleGroup": "Wrangler JL",
      "marketVehicles": [
        "Jeep Wrangler"
      ],
      "units": {
        "d1": 2,
        "d3": 5,
        "d7": 20,
        "d14": 33,
        "d30": 71
      },
      "gmv": {
        "d1": 499.98,
        "d3": 1249.95,
        "d7": 5030.3,
        "d14": 8310.68,
        "d30": 17976.64
      },
      "aov30": 253.19,
      "initialPrice": null,
      "productLink": "https://www.amazon.com/clp/B0G394KV47?lv=shuf&channelId=-1",
      "imageLink": "",
      "upcoming2027": false,
      "upcomingImage": null,
      "asin": "B0G394KV47",
      "asinConfidence": "面板链接",
      "asinBasis": "销售面板补充 Amazon 产品链接",
      "asinTitle": "JL 金属圆管侧杠 升级款(B款) 角码拆分",
      "asinPrice": 253.19,
      "asinGmv2026": null,
      "amazonLink": "https://www.amazon.com/dp/B0G394KV47",
      "productImage": "assets/B0G394KV47.jpg"
    },
    {
      "index": 11,
      "sku": "A1333-00013-BK",
      "name": "2024-2026 款丰田 Tacoma 侧踏板 （Double Cab & Crew Cab）",
      "statusRaw": "正常销售",
      "effectiveStatus": "在售",
      "vehicleGroup": "Tacoma",
      "marketVehicles": [
        "Toyota Tacoma"
      ],
      "units": {
        "d1": 2,
        "d3": 4,
        "d7": 14,
        "d14": 25,
        "d30": 55
      },
      "gmv": {
        "d1": 549.99,
        "d3": 1049.97,
        "d7": 3559.91,
        "d14": 6337.1,
        "d30": 13839.22
      },
      "aov30": 251.62,
      "initialPrice": null,
      "productLink": "https://www.amazon.com/clp/B0H8PC5KYN?lv=shuf&channelId=-1",
      "imageLink": "",
      "upcoming2027": false,
      "upcomingImage": null,
      "asin": "B0H8PC5KYN",
      "asinConfidence": "面板链接",
      "asinBasis": "销售面板补充 Amazon 产品链接",
      "asinTitle": "2024-2026 款丰田 Tacoma 侧踏板 （Double Cab & Crew Cab）",
      "asinPrice": 251.62,
      "asinGmv2026": null,
      "amazonLink": "https://www.amazon.com/dp/B0H8PC5KYN",
      "productImage": "assets/B0H8PC5KYN.jpg"
    },
    {
      "index": 12,
      "sku": "A1333-00012-BK",
      "name": "2005-2023 款丰田 Tacoma 侧踏板 （Double Cab & Crew Cab）",
      "statusRaw": "正常销售",
      "effectiveStatus": "在售",
      "vehicleGroup": "Tacoma",
      "marketVehicles": [
        "Toyota Tacoma"
      ],
      "units": {
        "d1": 0,
        "d3": 0,
        "d7": 4,
        "d14": 16,
        "d30": 39
      },
      "gmv": {
        "d1": 0,
        "d3": 0,
        "d7": 1125.56,
        "d14": 4095.44,
        "d30": 9415.73
      },
      "aov30": 241.43,
      "initialPrice": null,
      "productLink": "https://www.amazon.com/clp/B0H8NZV3SF?lv=shuf&channelId=-1",
      "imageLink": "",
      "upcoming2027": false,
      "upcomingImage": null,
      "asin": "B0H8NZV3SF",
      "asinConfidence": "面板链接",
      "asinBasis": "销售面板补充 Amazon 产品链接",
      "asinTitle": "2005-2023 款丰田 Tacoma 侧踏板 （Double Cab & Crew Cab）",
      "asinPrice": 241.43,
      "asinGmv2026": null,
      "amazonLink": "https://www.amazon.com/dp/B0H8NZV3SF",
      "productImage": "assets/B0H8NZV3SF.jpg"
    },
    {
      "index": 13,
      "sku": "A1333-00011-BK",
      "name": "2021-2026 款福特 Bronco 侧踏板（四门）",
      "statusRaw": "正常销售",
      "effectiveStatus": "在售",
      "vehicleGroup": "Bronco",
      "marketVehicles": [
        "Ford Bronco"
      ],
      "units": {
        "d1": 1,
        "d3": 5,
        "d7": 10,
        "d14": 31,
        "d30": 62
      },
      "gmv": {
        "d1": 280.49,
        "d3": 1310.95,
        "d7": 2406.01,
        "d14": 7823.42,
        "d30": 15402.15
      },
      "aov30": 248.42,
      "initialPrice": null,
      "productLink": "https://www.amazon.com/clp/B0H8P7P5D7?lv=shuf&channelId=-1",
      "imageLink": "",
      "upcoming2027": false,
      "upcomingImage": null,
      "asin": "B0H8P7P5D7",
      "asinConfidence": "面板链接",
      "asinBasis": "销售面板补充 Amazon 产品链接",
      "asinTitle": "2021-2026 款福特 Bronco 侧踏板（四门）",
      "asinPrice": 248.42,
      "asinGmv2026": null,
      "amazonLink": "https://www.amazon.com/dp/B0H8P7P5D7",
      "productImage": "assets/B0H8P7P5D7.jpg"
    },
    {
      "index": 14,
      "sku": "A1333-00010-BK",
      "name": "RAM1500 09-18 （Quad Cab）金属圆管侧杠 基础款 Joytutus logo",
      "statusRaw": "清货淘汰",
      "effectiveStatus": "清货中",
      "vehicleGroup": "Ram 1500",
      "marketVehicles": [
        "Ram 1500"
      ],
      "units": {
        "d1": 1,
        "d3": 3,
        "d7": 7,
        "d14": 10,
        "d30": 18
      },
      "gmv": {
        "d1": 153.39,
        "d3": 486.77,
        "d7": 1134.08,
        "d14": 1756.11,
        "d30": 3306.6
      },
      "aov30": 183.7,
      "initialPrice": null,
      "productLink": null,
      "imageLink": "",
      "upcoming2027": false,
      "upcomingImage": null,
      "asin": "B0GXJ22CK4",
      "asinConfidence": "明确",
      "asinBasis": "利润门槛页清货 SKU 映射",
      "asinTitle": "JOYTUTUS Quad Cab Running Boards Compatible with 2009-2018 Ram 1500 (Included 2019-2024 1500 Classic), 2010-2026 Ram 2500/3500 Double/Extended Cab | 2-Stairs 550LB Capacity | OEM Fit | DIY Color Trim",
      "asinPrice": 179.99,
      "asinGmv2026": 3867.77,
      "amazonLink": "https://www.amazon.com/dp/B0GXJ22CK4",
      "productImage": "assets/B0GXJ22CK4.jpg"
    },
    {
      "index": 15,
      "sku": "A1333-00009-BK",
      "name": "Silverado 19-25 金属圆管侧杠 升级款 Joytutus logo",
      "statusRaw": "清货淘汰",
      "effectiveStatus": "清货中",
      "vehicleGroup": "Silverado / Sierra",
      "marketVehicles": [
        "Chevrolet Silverado",
        "GMC Sierra"
      ],
      "units": {
        "d1": 1,
        "d3": 1,
        "d7": 4,
        "d14": 14,
        "d30": 62
      },
      "gmv": {
        "d1": 259.99,
        "d3": 259.99,
        "d7": 1120.44,
        "d14": 4007.87,
        "d30": 15017.92
      },
      "aov30": 242.22,
      "initialPrice": null,
      "productLink": null,
      "imageLink": null,
      "upcoming2027": false,
      "upcomingImage": null,
      "asin": "B0GC2HMTVW",
      "asinConfidence": "明确",
      "asinBasis": "利润门槛页清货 SKU 映射",
      "asinTitle": "JOYTUTUS Running Boards for 2019-2026 Silverado & Sierra 1500, 2020-2026 2500HD 3500HD Crew Cab (Excl 2019 1500 LD/Limited) | 6.3\" Side Steps Nerf Bars, 550LB Capacity, 2-Tier Anti-Slip Wrinkle Finish",
      "asinPrice": 239.99,
      "asinGmv2026": 25017.39,
      "amazonLink": "https://www.amazon.com/dp/B0GC2HMTVW",
      "productImage": "assets/B0GC2HMTVW.jpg"
    },
    {
      "index": 16,
      "sku": "A1333-00008-BK",
      "name": "Silverado 19-25 金属圆管侧杠 基础款 Joytutus logo",
      "statusRaw": "正常销售",
      "effectiveStatus": "在售",
      "vehicleGroup": "Silverado / Sierra",
      "marketVehicles": [
        "Chevrolet Silverado",
        "GMC Sierra"
      ],
      "units": {
        "d1": 0,
        "d3": 0,
        "d7": 3,
        "d14": 10,
        "d30": 23
      },
      "gmv": {
        "d1": 0,
        "d3": 0,
        "d7": 749.97,
        "d14": 2349.91,
        "d30": 5497.3
      },
      "aov30": 239.01,
      "initialPrice": null,
      "productLink": null,
      "imageLink": null,
      "upcoming2027": false,
      "upcomingImage": null,
      "asin": "B0GC598496",
      "asinConfidence": "高",
      "asinBasis": "车型、基础款版本与 30 天均价 $239 一致",
      "asinTitle": "JOYTUTUS Running Boards for 2019-2026 Silverado & Sierra 1500, 2020-2026 2500HD 3500HD Crew Cab (Excl 2019 1500 LD/Limited) – Heavy Duty Side Steps Truck Nerf Bars, 550LB Capacity, Anti-Slip",
      "asinPrice": 229.99,
      "asinGmv2026": 12961.97,
      "amazonLink": "https://www.amazon.com/dp/B0GC598496",
      "productImage": "assets/B0GC598496.jpg"
    },
    {
      "index": 17,
      "sku": "A1333-00007-BK",
      "name": "RAM1500 19-25 金属圆管侧杠 双层双踏板 Joytutus logo",
      "statusRaw": "正常销售",
      "effectiveStatus": "在售",
      "vehicleGroup": "Ram 1500",
      "marketVehicles": [
        "Ram 1500"
      ],
      "units": {
        "d1": 0,
        "d3": 0,
        "d7": 0,
        "d14": 1,
        "d30": 9
      },
      "gmv": {
        "d1": 0,
        "d3": 0,
        "d7": 0,
        "d14": 249.99,
        "d30": 2279.92
      },
      "aov30": 253.32,
      "initialPrice": null,
      "productLink": null,
      "imageLink": null,
      "upcoming2027": false,
      "upcomingImage": null,
      "asin": "B0GC32SZ5X",
      "asinConfidence": "高",
      "asinBasis": "车型、双层双踏板版本与 30 天均价 $253 一致",
      "asinTitle": "JOYTUTUS Running Boards for 2019-2026 Ram 1500 Crew Cab New Body Style (Excl Ram 1500 Classic), Rust Resistant Two Stairs Raised Steps Bed Access Anti-Slip Side Steps Bars, No-Drill, 550LB Capacity",
      "asinPrice": 249.99,
      "asinGmv2026": 12508.02,
      "amazonLink": "https://www.amazon.com/dp/B0GC32SZ5X",
      "productImage": "assets/B0GC32SZ5X.jpg"
    },
    {
      "index": 18,
      "sku": "A1333-00006-BK",
      "name": "JL 金属圆管侧杠 基础款 Joytutus logo",
      "statusRaw": "清货淘汰",
      "effectiveStatus": "清货中",
      "vehicleGroup": "Wrangler JL",
      "marketVehicles": [
        "Jeep Wrangler"
      ],
      "units": {
        "d1": 4,
        "d3": 11,
        "d7": 24,
        "d14": 62,
        "d30": 166
      },
      "gmv": {
        "d1": 812.48,
        "d3": 2238.24,
        "d7": 5104.03,
        "d14": 13103.49,
        "d30": 33313.37
      },
      "aov30": 200.68,
      "initialPrice": null,
      "productLink": null,
      "imageLink": null,
      "upcoming2027": false,
      "upcomingImage": null,
      "asin": "B0G394B1PF",
      "asinConfidence": "中",
      "asinBasis": "JL 基础款与 30 天均价 $201 接近公开价 $199.99；公开状态待复核",
      "asinTitle": "JOYTUTUS Running Boards Compatible with Wrangler JL 4-Door 2018-2026 | 550LB Capacity | OEM Fit | 2-Stairs Anti-Slip Textured Step Bars",
      "asinPrice": 199.99,
      "asinGmv2026": 66357.39,
      "amazonLink": "https://www.amazon.com/dp/B0G394B1PF",
      "productImage": "assets/B0G394B1PF.jpg"
    },
    {
      "index": 19,
      "sku": "A1333-00005-BK",
      "name": "JT 金属圆管侧杠 双层双踏板款 Joytutus logo",
      "statusRaw": "清货淘汰",
      "effectiveStatus": "清货中",
      "vehicleGroup": "Gladiator JT",
      "marketVehicles": [
        "Jeep Gladiator"
      ],
      "units": {
        "d1": 1,
        "d3": 2,
        "d7": 5,
        "d14": 10,
        "d30": 27
      },
      "gmv": {
        "d1": 209.99,
        "d3": 448,
        "d7": 1105.99,
        "d14": 2267.98,
        "d30": 5926.5
      },
      "aov30": 219.5,
      "initialPrice": null,
      "productLink": null,
      "imageLink": null,
      "upcoming2027": false,
      "upcomingImage": null,
      "asin": null,
      "asinConfidence": "明确未绑定",
      "asinBasis": "利润门槛页标记公开 ASIN 待绑定（FBM）",
      "asinTitle": null,
      "asinPrice": null,
      "asinGmv2026": null,
      "amazonLink": null,
      "productImage": null
    },
    {
      "index": 20,
      "sku": "A1333-00004-BK",
      "name": "JT 金属圆管侧杠 基础款 Joytutus logo",
      "statusRaw": "清货淘汰",
      "effectiveStatus": "清货中",
      "vehicleGroup": "Gladiator JT",
      "marketVehicles": [
        "Jeep Gladiator"
      ],
      "units": {
        "d1": 0,
        "d3": 1,
        "d7": 5,
        "d14": 14,
        "d30": 101
      },
      "gmv": {
        "d1": 0,
        "d3": 249.99,
        "d7": 1249.95,
        "d14": 3219.39,
        "d30": 19070.45
      },
      "aov30": 188.82,
      "initialPrice": null,
      "productLink": null,
      "imageLink": null,
      "upcoming2027": false,
      "upcomingImage": null,
      "asin": "B0G394WQTW",
      "asinConfidence": "明确",
      "asinBasis": "利润门槛页清货 SKU 映射",
      "asinTitle": "JOYTUTUS Running Boards Side Steps for Gladiator JT 4 Door 2020-2026 | 550LB Capacity | OEM Fit | Black Wrinkle Finish Textured Anti-Slip Dual Tier Steps Nerf Bars",
      "asinPrice": 199.99,
      "asinGmv2026": 33577.75,
      "amazonLink": "https://www.amazon.com/dp/B0G394WQTW",
      "productImage": "assets/B0G394WQTW.jpg"
    },
    {
      "index": 21,
      "sku": "A1333-00003-BK",
      "name": "JK 金属圆管侧边脚踏 基础款 Joytutus logo",
      "statusRaw": "清货淘汰",
      "effectiveStatus": "清货中",
      "vehicleGroup": "Wrangler JK",
      "marketVehicles": [
        "Jeep Wrangler"
      ],
      "units": {
        "d1": 3,
        "d3": 5,
        "d7": 10,
        "d14": 19,
        "d30": 71
      },
      "gmv": {
        "d1": 507.87,
        "d3": 813.85,
        "d7": 1734.22,
        "d14": 3524.39,
        "d30": 12453.25
      },
      "aov30": 175.4,
      "initialPrice": null,
      "productLink": null,
      "imageLink": null,
      "upcoming2027": false,
      "upcomingImage": null,
      "asin": "B0G391GZW7",
      "asinConfidence": "中",
      "asinBasis": "JK 基础款与 30 天均价 $175 接近公开价 $179.99；内外状态待复核",
      "asinTitle": "JOYTUTUS Running Boards Side Steps for Wrangler JK 4 Door 2007-2018 | 550LB Capacity | OEM Fit | Black Wrinkle Finish Textured Anti-Slip Dual Tier Steps Nerf Bars",
      "asinPrice": 179.99,
      "asinGmv2026": 30128.32,
      "amazonLink": "https://www.amazon.com/dp/B0G391GZW7",
      "productImage": "assets/B0G391GZW7.jpg"
    },
    {
      "index": 22,
      "sku": "A1333-00002-BK",
      "name": "JK 金属圆管侧杠 升级款 Joytutus logo",
      "statusRaw": "清货淘汰",
      "effectiveStatus": "清货中",
      "vehicleGroup": "Wrangler JK",
      "marketVehicles": [
        "Jeep Wrangler"
      ],
      "units": {
        "d1": 2,
        "d3": 4,
        "d7": 6,
        "d14": 10,
        "d30": 28
      },
      "gmv": {
        "d1": 380.81,
        "d3": 810.8,
        "d7": 1235.8,
        "d14": 2138.29,
        "d30": 5696.72
      },
      "aov30": 203.45,
      "initialPrice": null,
      "productLink": null,
      "imageLink": null,
      "upcoming2027": false,
      "upcomingImage": null,
      "asin": "B0G393FTDS",
      "asinConfidence": "明确",
      "asinBasis": "利润门槛页清货 SKU 映射",
      "asinTitle": "JOYTUTUS Running Boards for Wrangler JK 4 Door 2007-2018 | Heavy Duty Side Steps Nerf Bars - 550LB Capacity, Easy No Drill Installation, 2-Tier Anti-Slip, Rust Resistant Matte Black Wrinkle Finish",
      "asinPrice": 229.99,
      "asinGmv2026": 6663.69,
      "amazonLink": "https://www.amazon.com/dp/B0G393FTDS",
      "productImage": "assets/B0G393FTDS.jpg"
    },
    {
      "index": 23,
      "sku": "A1333-00001-BK",
      "name": "JL 金属圆管侧杠 升级款(B款)  Joytutus logo",
      "statusRaw": "清货淘汰",
      "effectiveStatus": "清货中",
      "vehicleGroup": "Wrangler JL",
      "marketVehicles": [
        "Jeep Wrangler"
      ],
      "units": {
        "d1": 0,
        "d3": 0,
        "d7": 0,
        "d14": 3,
        "d30": 12
      },
      "gmv": {
        "d1": 0,
        "d3": 0,
        "d7": 0,
        "d14": 875,
        "d30": 3409.97
      },
      "aov30": 284.16,
      "initialPrice": null,
      "productLink": null,
      "imageLink": null,
      "upcoming2027": false,
      "upcomingImage": null,
      "asin": null,
      "asinConfidence": "未匹配",
      "asinBasis": "公开识别的 JOYTUTUS ASIN 中未找到唯一对应项",
      "asinTitle": null,
      "asinPrice": null,
      "asinGmv2026": null,
      "amazonLink": null,
      "productImage": null
    },
    {
      "index": 24,
      "sku": "A3302-00308-BK",
      "name": "JT 金属双凸台侧杠 Joytutus logo",
      "statusRaw": "正常销售",
      "effectiveStatus": "在售",
      "vehicleGroup": "Gladiator JT",
      "marketVehicles": [
        "Jeep Gladiator"
      ],
      "units": {
        "d1": 4,
        "d3": 9,
        "d7": 14,
        "d14": 38,
        "d30": 81
      },
      "gmv": {
        "d1": 1207.48,
        "d3": 2344.95,
        "d7": 3744.9,
        "d14": 10580.22,
        "d30": 22539.49
      },
      "aov30": 278.27,
      "initialPrice": null,
      "productLink": null,
      "imageLink": null,
      "upcoming2027": false,
      "upcomingImage": null,
      "asin": null,
      "asinConfidence": "未匹配",
      "asinBasis": "公开识别的 JOYTUTUS ASIN 中未找到唯一对应项",
      "asinTitle": null,
      "asinPrice": null,
      "asinGmv2026": null,
      "amazonLink": null,
      "productImage": null
    },
    {
      "index": 25,
      "sku": "A1329-00504-BK",
      "name": "19-25 ram1500 侧边踏板",
      "statusRaw": "正常销售",
      "effectiveStatus": "在售",
      "vehicleGroup": "Ram 1500",
      "marketVehicles": [
        "Ram 1500"
      ],
      "units": {
        "d1": 2,
        "d3": 7,
        "d7": 14,
        "d14": 28,
        "d30": 90
      },
      "gmv": {
        "d1": 419.98,
        "d3": 1469.93,
        "d7": 2939.86,
        "d14": 5879.72,
        "d30": 19067.73
      },
      "aov30": 211.86,
      "initialPrice": null,
      "productLink": null,
      "imageLink": null,
      "upcoming2027": false,
      "upcomingImage": null,
      "asin": null,
      "asinConfidence": "未匹配",
      "asinBasis": "公开识别的 JOYTUTUS ASIN 中未找到唯一对应项",
      "asinTitle": null,
      "asinPrice": null,
      "asinGmv2026": null,
      "amazonLink": null,
      "productImage": null
    },
    {
      "index": 26,
      "sku": "A1329-00503-BK",
      "name": "19-25GMC1500 20-21 2500-3500侧边踏板",
      "statusRaw": "正常销售",
      "effectiveStatus": "在售",
      "vehicleGroup": "Silverado / Sierra",
      "marketVehicles": [
        "Chevrolet Silverado",
        "GMC Sierra"
      ],
      "units": {
        "d1": 2,
        "d3": 2,
        "d7": 13,
        "d14": 42,
        "d30": 78
      },
      "gmv": {
        "d1": 419.98,
        "d3": 419.98,
        "d7": 2729.87,
        "d14": 8909.64,
        "d30": 16621.22
      },
      "aov30": 213.09,
      "initialPrice": null,
      "productLink": null,
      "imageLink": null,
      "upcoming2027": false,
      "upcomingImage": null,
      "asin": null,
      "asinConfidence": "未匹配",
      "asinBasis": "公开识别的 JOYTUTUS ASIN 中未找到唯一对应项",
      "asinTitle": null,
      "asinPrice": null,
      "asinGmv2026": null,
      "amazonLink": null,
      "productImage": null
    },
    {
      "index": 27,
      "sku": "A3302-00306-BK",
      "name": "牧马人JL踏板",
      "statusRaw": "正常销售",
      "effectiveStatus": "在售",
      "vehicleGroup": "Wrangler JL",
      "marketVehicles": [
        "Jeep Wrangler"
      ],
      "units": {
        "d1": 5,
        "d3": 16,
        "d7": 39,
        "d14": 140,
        "d30": 304
      },
      "gmv": {
        "d1": 1099.95,
        "d3": 3495.35,
        "d7": 8467.48,
        "d14": 30462.78,
        "d30": 63915.69
      },
      "aov30": 210.25,
      "initialPrice": null,
      "productLink": null,
      "imageLink": null,
      "upcoming2027": false,
      "upcomingImage": null,
      "asin": null,
      "asinConfidence": "未匹配",
      "asinBasis": "公开识别的 JOYTUTUS ASIN 中未找到唯一对应项",
      "asinTitle": null,
      "asinPrice": null,
      "asinGmv2026": null,
      "amazonLink": null,
      "productImage": null
    }
  ],
  "upcomingProducts": [
    {
      "sku": "A1333-00025-BK",
      "name": "2015-2027 Chevy Colorado & GMC Canyon 双凸台脚踏（ Crew Cab）",
      "price": 289.99,
      "vehicleGroup": "Colorado / Canyon",
      "marketVehicles": [
        "Chevrolet Colorado"
      ],
      "image": "assets/upcoming/A1333-00025-BK.png",
      "imageSource": "https://erp.issyzone.net:9999/system/file/load?filePath=group1/M00/F8/69/wKgG52sOXhuAeknuAA8Lkp5LTEQ497.png"
    },
    {
      "sku": "A1333-00023-BK",
      "name": "JT 4 Door 2020-2026脚踏（六角管）",
      "price": 269.99,
      "vehicleGroup": "Gladiator JT",
      "marketVehicles": [
        "Jeep Gladiator"
      ],
      "image": "assets/upcoming/A1333-00023-BK.png",
      "imageSource": "https://erp.issyzone.net:9999/system/file/load?filePath=group1/M00/B9/C4/wKgG52rO1u6AFf-vAABaLi6DdIU794.png"
    },
    {
      "sku": "A1333-00022-BK",
      "name": "2007-2021 Toyota  Tundra （Crew Cab）脚踏",
      "price": 269.99,
      "vehicleGroup": "Tundra",
      "marketVehicles": [
        "Toyota Tundra"
      ],
      "image": "assets/upcoming/A1333-00022-BK.png",
      "imageSource": "https://erp.issyzone.net:9999/system/file/load?filePath=group1/M00/4F/8C/wKgG52qCrXOARfcAAADPToh_EEU770.png"
    },
    {
      "sku": "A1333-00021-BK",
      "name": "2015-2026 Ford F150 （Crew Cab）双台阶侧杠",
      "price": 259.99,
      "vehicleGroup": "F-150",
      "marketVehicles": [
        "Ford F-150"
      ],
      "image": "assets/upcoming/A1333-00021-BK.png",
      "imageSource": "https://erp.issyzone.net:9999/system/file/load?filePath=group1/M00/4F/AF/wKgG52qCwTCAblEqAAEMWL882fs430.png"
    },
    {
      "sku": "A1333-00020-BK",
      "name": "2015-2026 Chevy Colorado / GMC Canyon (Crew Cab) 单凸台脚踏",
      "price": 249.99,
      "vehicleGroup": "Colorado / Canyon",
      "marketVehicles": [
        "Chevrolet Colorado"
      ],
      "image": "assets/upcoming/A1333-00020-BK.png",
      "imageSource": "https://erp.issyzone.net:9999/system/file/load?filePath=group1/M00/4F/93/wKgG52qCsiiAWMIUAAEuFyYhKXA720.png"
    },
    {
      "sku": "A1333-00019-BK",
      "name": "2009-2018 RAM 1500 （Crew Cab）脚踏",
      "price": 249.99,
      "vehicleGroup": "Ram 1500",
      "marketVehicles": [
        "Ram 1500"
      ],
      "image": "assets/upcoming/A1333-00019-BK.png",
      "imageSource": "https://erp.issyzone.net:9999/system/file/load?filePath=group1/M00/4F/85/wKgG52qCpnmAURtpAAD4gf7grHY080.png"
    },
    {
      "sku": "A1333-00018-BK",
      "name": "F150 2015-2026 圆管单凸台脚踏（Crew Cab）",
      "price": 229.99,
      "vehicleGroup": "F-150",
      "marketVehicles": [
        "Ford F-150"
      ],
      "image": "assets/upcoming/A1333-00018-BK.png",
      "imageSource": "https://erp.issyzone.net:9999/system/file/load?filePath=group1/M00/BC/3B/wKgG52rRhw6AdprOAAEIiYvIoiM532.jpg"
    },
    {
      "sku": "A1333-00017-BK",
      "name": "F150 2015-2026 脚踏（Crew Cab） 三角管",
      "price": 239.99,
      "vehicleGroup": "F-150",
      "marketVehicles": [
        "Ford F-150"
      ],
      "image": "assets/upcoming/A1333-00017-BK.png",
      "imageSource": "https://erp.issyzone.net:9999/system/file/load?filePath=group1/M00/36/8F/wKgG52pm8ImAOfpCAANnf0y4nbA784.png"
    },
    {
      "sku": "A1333-00015-BK",
      "name": "JL 4 Door 2018-2027带灯脚踏",
      "price": 399.99,
      "vehicleGroup": "Wrangler JL",
      "marketVehicles": [
        "Jeep Wrangler"
      ],
      "image": "assets/upcoming/A1333-00015-BK.png",
      "imageSource": "https://erp.issyzone.net:9999/system/file/load?filePath=group1/M00/ED/75/wKgG52sD4TaAbQsXAAhiBfp6re0235.png"
    }
  ],
  "marketVehicles": [
    {
      "vehicle": "GMC Sierra",
      "asinCount": 760,
      "gmvH1": 22063011,
      "monthlyGmv": 2005728.27,
      "marketShare": 0.14185036133569598,
      "priceBands": [
        {
          "label": "$0-100",
          "asinCount": 26,
          "gmv2026": 40873,
          "monthlyGmv": 3715.73
        },
        {
          "label": "$100-150",
          "asinCount": 104,
          "gmv2026": 2901991,
          "monthlyGmv": 263817.36
        },
        {
          "label": "$150-200",
          "asinCount": 249,
          "gmv2026": 8885669,
          "monthlyGmv": 807788.09
        },
        {
          "label": "$200-250",
          "asinCount": 184,
          "gmv2026": 3598214,
          "monthlyGmv": 327110.36
        },
        {
          "label": "$250-300",
          "asinCount": 98,
          "gmv2026": 2199665,
          "monthlyGmv": 199969.55
        },
        {
          "label": "$300-400",
          "asinCount": 70,
          "gmv2026": 1739965,
          "monthlyGmv": 158178.64
        },
        {
          "label": "$400-500",
          "asinCount": 12,
          "gmv2026": 217167,
          "monthlyGmv": 19742.45
        },
        {
          "label": "$500+",
          "asinCount": 17,
          "gmv2026": 2479467,
          "monthlyGmv": 225406.09
        }
      ],
      "mainPriceBand": {
        "label": "$150-200",
        "asinCount": 249,
        "gmv2026": 8885669,
        "monthlyGmv": 807788.09
      },
      "topPriceBands": [
        {
          "label": "$150-200",
          "asinCount": 249,
          "gmv2026": 8885669,
          "monthlyGmv": 807788.09
        },
        {
          "label": "$200-250",
          "asinCount": 184,
          "gmv2026": 3598214,
          "monthlyGmv": 327110.36
        },
        {
          "label": "$100-150",
          "asinCount": 104,
          "gmv2026": 2901991,
          "monthlyGmv": 263817.36
        }
      ],
      "topSegments": [
        {
          "yearRange": "2019-2026 / 2020-2026",
          "model": "1500 + 2500/3500 HD · Crew Cab",
          "gmvH1": 12545510,
          "asinCount": 158
        },
        {
          "yearRange": "2007-2018 / 2007-2019",
          "model": "1500 + 2500/3500 HD · Crew Cab",
          "gmvH1": 858711,
          "asinCount": 49
        },
        {
          "yearRange": "2007-2019",
          "model": "1500 + 2500/3500 HD · Crew Cab",
          "gmvH1": 501998,
          "asinCount": 15
        },
        {
          "yearRange": "2019-2025 / 2019-2026 / 2020-2025 / 2020-2026",
          "model": "1500 + 2500/3500 HD · Crew Cab",
          "gmvH1": 428562,
          "asinCount": 2
        }
      ],
      "planned": [],
      "action": null,
      "clearance": [],
      "publicAsins": [
        {
          "asin": "B0FPX6T3LQ",
          "link": "https://www.amazon.com/dp/B0FPX6T3LQ",
          "price": null,
          "priceBasis": null,
          "image": null,
          "title": "JOYTUTUS Silverado / Sierra 1500 + 2500/3500 HD Crew Cab running boards",
          "gmv2026": 93435,
          "months": null,
          "latestGmvUsd": null,
          "panelGmv30": null,
          "status": "已上市"
        },
        {
          "asin": "B0GC2HMTVW",
          "link": "https://www.amazon.com/dp/B0GC2HMTVW",
          "price": 239.99,
          "priceBasis": null,
          "image": "assets/B0GC2HMTVW.jpg",
          "title": "JOYTUTUS Running Boards for 2019-2026 Silverado & Sierra 1500, 2020-2026 2500HD 3500HD Crew Cab (Excl 2019 1500 LD/Limited) | 6.3\" Side Steps Nerf Bars, 550LB Capacity, 2-Tier Anti-Slip Wrinkle Finish",
          "gmv2026": 25017.39,
          "months": 4,
          "latestGmvUsd": 11493.98,
          "panelGmv30": null,
          "status": "清货淘汰"
        },
        {
          "asin": "B0GC598496",
          "link": "https://www.amazon.com/dp/B0GC598496",
          "price": 229.99,
          "priceBasis": null,
          "image": "assets/B0GC598496.jpg",
          "title": "JOYTUTUS Running Boards for 2019-2026 Silverado & Sierra 1500, 2020-2026 2500HD 3500HD Crew Cab (Excl 2019 1500 LD/Limited) – Heavy Duty Side Steps Truck Nerf Bars, 550LB Capacity, Anti-Slip",
          "gmv2026": 12961.97,
          "months": 4,
          "latestGmvUsd": 2262.4,
          "panelGmv30": null,
          "status": "已上市"
        }
      ],
      "internalGroups": [
        "Silverado / Sierra"
      ],
      "internalGmv30": 37136.44,
      "internalUnits30": 163
    },
    {
      "vehicle": "Ram 1500",
      "asinCount": 811,
      "gmvH1": 23892972,
      "monthlyGmv": 2172088.36,
      "marketShare": 0.15361578306712834,
      "priceBands": [
        {
          "label": "$0-100",
          "asinCount": 52,
          "gmv2026": 355716,
          "monthlyGmv": 32337.82
        },
        {
          "label": "$100-150",
          "asinCount": 113,
          "gmv2026": 4279153,
          "monthlyGmv": 389013.91
        },
        {
          "label": "$150-200",
          "asinCount": 263,
          "gmv2026": 7630803,
          "monthlyGmv": 693709.36
        },
        {
          "label": "$200-250",
          "asinCount": 149,
          "gmv2026": 3107515,
          "monthlyGmv": 282501.36
        },
        {
          "label": "$250-300",
          "asinCount": 110,
          "gmv2026": 4130423,
          "monthlyGmv": 375493
        },
        {
          "label": "$300-400",
          "asinCount": 65,
          "gmv2026": 1511245,
          "monthlyGmv": 137385.91
        },
        {
          "label": "$400-500",
          "asinCount": 17,
          "gmv2026": 226875,
          "monthlyGmv": 20625
        },
        {
          "label": "$500+",
          "asinCount": 42,
          "gmv2026": 2651242,
          "monthlyGmv": 241022
        }
      ],
      "mainPriceBand": {
        "label": "$150-200",
        "asinCount": 263,
        "gmv2026": 7630803,
        "monthlyGmv": 693709.36
      },
      "topPriceBands": [
        {
          "label": "$150-200",
          "asinCount": 263,
          "gmv2026": 7630803,
          "monthlyGmv": 693709.36
        },
        {
          "label": "$100-150",
          "asinCount": 113,
          "gmv2026": 4279153,
          "monthlyGmv": 389013.91
        },
        {
          "label": "$250-300",
          "asinCount": 110,
          "gmv2026": 4130423,
          "monthlyGmv": 375493
        }
      ],
      "topSegments": [
        {
          "yearRange": "2019-2026",
          "model": "1500 New Body / DT · Crew Cab",
          "gmvH1": 3784643,
          "asinCount": 96
        },
        {
          "yearRange": "2009-2018 / 2019-2024",
          "model": "1500 Classic / DS · Crew Cab",
          "gmvH1": 2038013,
          "asinCount": 55
        },
        {
          "yearRange": "2009-2018",
          "model": "1500 Classic / DS · Crew Cab",
          "gmvH1": 1691865,
          "asinCount": 31
        },
        {
          "yearRange": "2002-2008",
          "model": "1500 3rd Gen / DR-DH · Quad Cab / Extended Cab",
          "gmvH1": 572841,
          "asinCount": 38
        }
      ],
      "planned": [
        "09-18 RAM1500 双台阶侧杠",
        "2009-2018 RAM 1500 Crew Cab 基础款"
      ],
      "action": null,
      "clearance": [
        [
          "A1333-00010-BK",
          "B0GXJ22CK4",
          "RAM 09-18 脚踏升级款",
          "需要补位再开发"
        ]
      ],
      "publicAsins": [
        {
          "asin": "B0FPX2HXW3",
          "link": "https://www.amazon.com/dp/B0FPX2HXW3",
          "price": 209.99,
          "priceBasis": null,
          "image": "assets/B0FPX2HXW3.jpg",
          "title": "JOYTUTUS Running Boards for 2019-2026 Ram 1500 Crew Cab New Body Style (Excl Ram 1500 Classic), Two Stairs Anti-Slip Side Steps No-Drill Bolt-on Nerf Bar, 500LB Capacity",
          "gmv2026": 58697.21,
          "months": 8,
          "latestGmvUsd": 10193.11,
          "panelGmv30": null,
          "status": "已上市"
        },
        {
          "asin": "B0GC25K7Z7",
          "link": "https://www.amazon.com/dp/B0GC25K7Z7",
          "price": null,
          "priceBasis": null,
          "image": null,
          "title": "JOYTUTUS Ram 1500 Classic / DS Quad / Extended Cab running boards",
          "gmv2026": 21211,
          "months": null,
          "latestGmvUsd": null,
          "panelGmv30": null,
          "status": "已上市"
        },
        {
          "asin": "B0GC32SZ5X",
          "link": "https://www.amazon.com/dp/B0GC32SZ5X",
          "price": 249.99,
          "priceBasis": null,
          "image": "assets/B0GC32SZ5X.jpg",
          "title": "JOYTUTUS Running Boards for 2019-2026 Ram 1500 Crew Cab New Body Style (Excl Ram 1500 Classic), Rust Resistant Two Stairs Raised Steps Bed Access Anti-Slip Side Steps Bars, No-Drill, 550LB Capacity",
          "gmv2026": 12508.02,
          "months": 4,
          "latestGmvUsd": 6642.23,
          "panelGmv30": null,
          "status": "已上市"
        },
        {
          "asin": "B0GXJ22CK4",
          "link": "https://www.amazon.com/dp/B0GXJ22CK4",
          "price": 179.99,
          "priceBasis": null,
          "image": "assets/B0GXJ22CK4.jpg",
          "title": "JOYTUTUS Quad Cab Running Boards Compatible with 2009-2018 Ram 1500 (Included 2019-2024 1500 Classic), 2010-2026 Ram 2500/3500 Double/Extended Cab | 2-Stairs 550LB Capacity | OEM Fit | DIY Color Trim",
          "gmv2026": 3867.77,
          "months": 2,
          "latestGmvUsd": 3267.8,
          "panelGmv30": null,
          "status": "清货淘汰"
        }
      ],
      "internalGroups": [
        "Ram 1500"
      ],
      "internalGmv30": 24654.25,
      "internalUnits30": 117
    },
    {
      "vehicle": "Jeep Wrangler",
      "asinCount": 541,
      "gmvH1": 15626067,
      "monthlyGmv": 1420551.55,
      "marketShare": 0.1004651291795936,
      "priceBands": [
        {
          "label": "$0-100",
          "asinCount": 36,
          "gmv2026": 69315,
          "monthlyGmv": 6301.36
        },
        {
          "label": "$100-150",
          "asinCount": 64,
          "gmv2026": 1018503,
          "monthlyGmv": 92591.18
        },
        {
          "label": "$150-200",
          "asinCount": 167,
          "gmv2026": 4963036,
          "monthlyGmv": 451185.09
        },
        {
          "label": "$200-250",
          "asinCount": 144,
          "gmv2026": 5118438,
          "monthlyGmv": 465312.55
        },
        {
          "label": "$250-300",
          "asinCount": 77,
          "gmv2026": 1867644,
          "monthlyGmv": 169785.82
        },
        {
          "label": "$300-400",
          "asinCount": 30,
          "gmv2026": 1436947,
          "monthlyGmv": 130631.55
        },
        {
          "label": "$400-500",
          "asinCount": 3,
          "gmv2026": 22409,
          "monthlyGmv": 2037.18
        },
        {
          "label": "$500+",
          "asinCount": 20,
          "gmv2026": 1129775,
          "monthlyGmv": 102706.82
        }
      ],
      "mainPriceBand": {
        "label": "$200-250",
        "asinCount": 144,
        "gmv2026": 5118438,
        "monthlyGmv": 465312.55
      },
      "topPriceBands": [
        {
          "label": "$200-250",
          "asinCount": 144,
          "gmv2026": 5118438,
          "monthlyGmv": 465312.55
        },
        {
          "label": "$150-200",
          "asinCount": 167,
          "gmv2026": 4963036,
          "monthlyGmv": 451185.09
        },
        {
          "label": "$250-300",
          "asinCount": 77,
          "gmv2026": 1867644,
          "monthlyGmv": 169785.82
        }
      ],
      "topSegments": [
        {
          "yearRange": "2018-2026",
          "model": "JL · 4 Door",
          "gmvH1": 6134240,
          "asinCount": 104
        },
        {
          "yearRange": "2007-2018",
          "model": "JK · 4 Door",
          "gmvH1": 1018459,
          "asinCount": 89
        },
        {
          "yearRange": "2018-2025",
          "model": "JL · 4 Door",
          "gmvH1": 364123,
          "asinCount": 24
        },
        {
          "yearRange": "2007-2018",
          "model": "JK · 2 Door",
          "gmvH1": 235809,
          "asinCount": 47
        }
      ],
      "planned": [],
      "action": null,
      "clearance": [
        [
          "A1333-00002-BK",
          "B0G393FTDS",
          "JK 脚踏基础款",
          "需要补位再开发"
        ]
      ],
      "publicAsins": [
        {
          "asin": "B0FHKG2642",
          "link": "https://www.amazon.com/dp/B0FHKG2642",
          "price": 188.99,
          "priceBasis": null,
          "image": "assets/B0FHKG2642.jpg",
          "title": "JOYTUTUS Running Boards Side Steps for Wrangler JL 4-Door 2018-2026 | 500LB Capacity | OEM Fit | Anti-Slip Textured Steps",
          "gmv2026": 189005.81,
          "months": 10,
          "latestGmvUsd": 24259.97,
          "panelGmv30": null,
          "status": "已上市"
        },
        {
          "asin": "B0G394B1PF",
          "link": "https://www.amazon.com/dp/B0G394B1PF",
          "price": 199.99,
          "priceBasis": null,
          "image": "assets/B0G394B1PF.jpg",
          "title": "JOYTUTUS Running Boards Compatible with Wrangler JL 4-Door 2018-2026 | 550LB Capacity | OEM Fit | 2-Stairs Anti-Slip Textured Step Bars",
          "gmv2026": 66357.39,
          "months": 4,
          "latestGmvUsd": 22539.73,
          "panelGmv30": null,
          "status": "已上市"
        },
        {
          "asin": "B0G391GZW7",
          "link": "https://www.amazon.com/dp/B0G391GZW7",
          "price": 179.99,
          "priceBasis": null,
          "image": "assets/B0G391GZW7.jpg",
          "title": "JOYTUTUS Running Boards Side Steps for Wrangler JK 4 Door 2007-2018 | 550LB Capacity | OEM Fit | Black Wrinkle Finish Textured Anti-Slip Dual Tier Steps Nerf Bars",
          "gmv2026": 30128.32,
          "months": 4,
          "latestGmvUsd": 10439.4,
          "panelGmv30": null,
          "status": "已上市"
        },
        {
          "asin": "B0G393FTDS",
          "link": "https://www.amazon.com/dp/B0G393FTDS",
          "price": 229.99,
          "priceBasis": null,
          "image": "assets/B0G393FTDS.jpg",
          "title": "JOYTUTUS Running Boards for Wrangler JK 4 Door 2007-2018 | Heavy Duty Side Steps Nerf Bars - 550LB Capacity, Easy No Drill Installation, 2-Tier Anti-Slip, Rust Resistant Matte Black Wrinkle Finish",
          "gmv2026": 6663.69,
          "months": 4,
          "latestGmvUsd": 2523.87,
          "panelGmv30": null,
          "status": "清货淘汰"
        },
        {
          "asin": "B0G394KV47",
          "link": "https://www.amazon.com/dp/B0G394KV47",
          "price": 253.19,
          "priceBasis": "30天均价",
          "image": "assets/B0G394KV47.jpg",
          "title": "JL 金属圆管侧杠 升级款(B款) 角码拆分",
          "gmv2026": null,
          "months": null,
          "latestGmvUsd": null,
          "panelGmv30": 17976.64,
          "status": "已收录"
        }
      ],
      "internalGroups": [
        "Wrangler JL",
        "Wrangler JK"
      ],
      "internalGmv30": 136765.64,
      "internalUnits30": 652
    },
    {
      "vehicle": "Chevrolet Silverado",
      "asinCount": 485,
      "gmvH1": 16354238,
      "monthlyGmv": 1486748.91,
      "marketShare": 0.10514678026811344,
      "priceBands": [
        {
          "label": "$0-100",
          "asinCount": 31,
          "gmv2026": 72961,
          "monthlyGmv": 6632.82
        },
        {
          "label": "$100-150",
          "asinCount": 93,
          "gmv2026": 1420898,
          "monthlyGmv": 129172.55
        },
        {
          "label": "$150-200",
          "asinCount": 139,
          "gmv2026": 5685264,
          "monthlyGmv": 516842.18
        },
        {
          "label": "$200-250",
          "asinCount": 84,
          "gmv2026": 2666427,
          "monthlyGmv": 242402.45
        },
        {
          "label": "$250-300",
          "asinCount": 71,
          "gmv2026": 3487068,
          "monthlyGmv": 317006.18
        },
        {
          "label": "$300-400",
          "asinCount": 31,
          "gmv2026": 1002674,
          "monthlyGmv": 91152.18
        },
        {
          "label": "$400-500",
          "asinCount": 8,
          "gmv2026": 24995,
          "monthlyGmv": 2272.27
        },
        {
          "label": "$500+",
          "asinCount": 28,
          "gmv2026": 1993951,
          "monthlyGmv": 181268.27
        }
      ],
      "mainPriceBand": {
        "label": "$150-200",
        "asinCount": 139,
        "gmv2026": 5685264,
        "monthlyGmv": 516842.18
      },
      "topPriceBands": [
        {
          "label": "$150-200",
          "asinCount": 139,
          "gmv2026": 5685264,
          "monthlyGmv": 516842.18
        },
        {
          "label": "$250-300",
          "asinCount": 71,
          "gmv2026": 3487068,
          "monthlyGmv": 317006.18
        },
        {
          "label": "$200-250",
          "asinCount": 84,
          "gmv2026": 2666427,
          "monthlyGmv": 242402.45
        }
      ],
      "topSegments": [
        {
          "yearRange": "2019-2026 / 2020-2026",
          "model": "1500 + 2500/3500 HD · Crew Cab",
          "gmvH1": 12470205,
          "asinCount": 155
        },
        {
          "yearRange": "2007-2018 / 2007-2019",
          "model": "1500 + 2500/3500 HD · Crew Cab",
          "gmvH1": 701502,
          "asinCount": 46
        },
        {
          "yearRange": "2007-2018",
          "model": "1500 + 2500/3500 HD · Crew Cab",
          "gmvH1": 537322,
          "asinCount": 24
        },
        {
          "yearRange": "2007-2019",
          "model": "1500 + 2500/3500 HD · Crew Cab",
          "gmvH1": 490279,
          "asinCount": 14
        }
      ],
      "planned": [],
      "action": null,
      "clearance": [
        [
          "A1333-00009-BK",
          "B0GC2HMTVW",
          "Silverado / Sierra 19-25 升级款",
          "需要补位再开发"
        ]
      ],
      "publicAsins": [
        {
          "asin": "B0FPX6T3LQ",
          "link": "https://www.amazon.com/dp/B0FPX6T3LQ",
          "price": null,
          "priceBasis": null,
          "image": null,
          "title": "JOYTUTUS Silverado / Sierra 1500 + 2500/3500 HD Crew Cab running boards",
          "gmv2026": 93435,
          "months": null,
          "latestGmvUsd": null,
          "panelGmv30": null,
          "status": "已上市"
        },
        {
          "asin": "B0GC2HMTVW",
          "link": "https://www.amazon.com/dp/B0GC2HMTVW",
          "price": 239.99,
          "priceBasis": null,
          "image": "assets/B0GC2HMTVW.jpg",
          "title": "JOYTUTUS Running Boards for 2019-2026 Silverado & Sierra 1500, 2020-2026 2500HD 3500HD Crew Cab (Excl 2019 1500 LD/Limited) | 6.3\" Side Steps Nerf Bars, 550LB Capacity, 2-Tier Anti-Slip Wrinkle Finish",
          "gmv2026": 25017.39,
          "months": 4,
          "latestGmvUsd": 11493.98,
          "panelGmv30": null,
          "status": "清货淘汰"
        },
        {
          "asin": "B0GC598496",
          "link": "https://www.amazon.com/dp/B0GC598496",
          "price": 229.99,
          "priceBasis": null,
          "image": "assets/B0GC598496.jpg",
          "title": "JOYTUTUS Running Boards for 2019-2026 Silverado & Sierra 1500, 2020-2026 2500HD 3500HD Crew Cab (Excl 2019 1500 LD/Limited) – Heavy Duty Side Steps Truck Nerf Bars, 550LB Capacity, Anti-Slip",
          "gmv2026": 12961.97,
          "months": 4,
          "latestGmvUsd": 2262.4,
          "panelGmv30": null,
          "status": "已上市"
        }
      ],
      "internalGroups": [
        "Silverado / Sierra"
      ],
      "internalGmv30": 37136.44,
      "internalUnits30": 163
    },
    {
      "vehicle": "Toyota Tacoma",
      "asinCount": 439,
      "gmvH1": 12958922,
      "monthlyGmv": 1178083.82,
      "marketShare": 0.08331717589322236,
      "priceBands": [
        {
          "label": "$0-100",
          "asinCount": 22,
          "gmv2026": 40111,
          "monthlyGmv": 3646.45
        },
        {
          "label": "$100-150",
          "asinCount": 44,
          "gmv2026": 411761,
          "monthlyGmv": 37432.82
        },
        {
          "label": "$150-200",
          "asinCount": 149,
          "gmv2026": 3987101,
          "monthlyGmv": 362463.73
        },
        {
          "label": "$200-250",
          "asinCount": 112,
          "gmv2026": 4513142,
          "monthlyGmv": 410285.64
        },
        {
          "label": "$250-300",
          "asinCount": 74,
          "gmv2026": 2642339,
          "monthlyGmv": 240212.64
        },
        {
          "label": "$300-400",
          "asinCount": 23,
          "gmv2026": 988427,
          "monthlyGmv": 89857
        },
        {
          "label": "$400-500",
          "asinCount": 4,
          "gmv2026": 35243,
          "monthlyGmv": 3203.91
        },
        {
          "label": "$500+",
          "asinCount": 11,
          "gmv2026": 340798,
          "monthlyGmv": 30981.64
        }
      ],
      "mainPriceBand": {
        "label": "$200-250",
        "asinCount": 112,
        "gmv2026": 4513142,
        "monthlyGmv": 410285.64
      },
      "topPriceBands": [
        {
          "label": "$200-250",
          "asinCount": 112,
          "gmv2026": 4513142,
          "monthlyGmv": 410285.64
        },
        {
          "label": "$150-200",
          "asinCount": 149,
          "gmv2026": 3987101,
          "monthlyGmv": 362463.73
        },
        {
          "label": "$250-300",
          "asinCount": 74,
          "gmv2026": 2642339,
          "monthlyGmv": 240212.64
        }
      ],
      "topSegments": [
        {
          "yearRange": "2024-2026",
          "model": "4th Gen · Double Cab",
          "gmvH1": 4872316,
          "asinCount": 114
        },
        {
          "yearRange": "2005-2023",
          "model": "2nd Gen + 3rd Gen · Double Cab",
          "gmvH1": 2542971,
          "asinCount": 122
        },
        {
          "yearRange": "2005-2023",
          "model": "2nd Gen + 3rd Gen · Access Cab",
          "gmvH1": 355700,
          "asinCount": 29
        },
        {
          "yearRange": "2024-2025",
          "model": "4th Gen · Double Cab",
          "gmvH1": 223647,
          "asinCount": 10
        }
      ],
      "planned": [],
      "action": "开发，待上市售卖",
      "clearance": [],
      "publicAsins": [
        {
          "asin": "B0H8PC5KYN",
          "link": "https://www.amazon.com/dp/B0H8PC5KYN",
          "price": 251.62,
          "priceBasis": "30天均价",
          "image": "assets/B0H8PC5KYN.jpg",
          "title": "2024-2026 款丰田 Tacoma 侧踏板 （Double Cab & Crew Cab）",
          "gmv2026": null,
          "months": null,
          "latestGmvUsd": null,
          "panelGmv30": 13839.22,
          "status": "已收录"
        },
        {
          "asin": "B0H8NZV3SF",
          "link": "https://www.amazon.com/dp/B0H8NZV3SF",
          "price": 241.43,
          "priceBasis": "30天均价",
          "image": "assets/B0H8NZV3SF.jpg",
          "title": "2005-2023 款丰田 Tacoma 侧踏板 （Double Cab & Crew Cab）",
          "gmv2026": null,
          "months": null,
          "latestGmvUsd": null,
          "panelGmv30": 9415.73,
          "status": "已收录"
        }
      ],
      "internalGroups": [
        "Tacoma"
      ],
      "internalGmv30": 23254.95,
      "internalUnits30": 94
    },
    {
      "vehicle": "Ford F-150",
      "asinCount": 653,
      "gmvH1": 13895764,
      "monthlyGmv": 1263251.27,
      "marketShare": 0.08934044153971349,
      "priceBands": [
        {
          "label": "$0-100",
          "asinCount": 85,
          "gmv2026": 225443,
          "monthlyGmv": 20494.82
        },
        {
          "label": "$100-150",
          "asinCount": 115,
          "gmv2026": 3147359,
          "monthlyGmv": 286123.55
        },
        {
          "label": "$150-200",
          "asinCount": 210,
          "gmv2026": 4527770,
          "monthlyGmv": 411615.45
        },
        {
          "label": "$200-250",
          "asinCount": 106,
          "gmv2026": 2531767,
          "monthlyGmv": 230160.64
        },
        {
          "label": "$250-300",
          "asinCount": 69,
          "gmv2026": 1129420,
          "monthlyGmv": 102674.55
        },
        {
          "label": "$300-400",
          "asinCount": 31,
          "gmv2026": 410790,
          "monthlyGmv": 37344.55
        },
        {
          "label": "$400-500",
          "asinCount": 12,
          "gmv2026": 117542,
          "monthlyGmv": 10685.64
        },
        {
          "label": "$500+",
          "asinCount": 25,
          "gmv2026": 1805673,
          "monthlyGmv": 164152.09
        }
      ],
      "mainPriceBand": {
        "label": "$150-200",
        "asinCount": 210,
        "gmv2026": 4527770,
        "monthlyGmv": 411615.45
      },
      "topPriceBands": [
        {
          "label": "$150-200",
          "asinCount": 210,
          "gmv2026": 4527770,
          "monthlyGmv": 411615.45
        },
        {
          "label": "$100-150",
          "asinCount": 115,
          "gmv2026": 3147359,
          "monthlyGmv": 286123.55
        },
        {
          "label": "$200-250",
          "asinCount": 106,
          "gmv2026": 2531767,
          "monthlyGmv": 230160.64
        }
      ],
      "topSegments": [
        {
          "yearRange": "2015-2026",
          "model": "F-150 · 13th Gen + 14th Gen · SuperCrew / Crew Cab",
          "gmvH1": 3172319,
          "asinCount": 64
        },
        {
          "yearRange": "2022-2026",
          "model": "F-150 Lightning · 14th Gen · SuperCrew / Crew Cab",
          "gmvH1": 552578,
          "asinCount": 9
        },
        {
          "yearRange": "2021-2026 / 2022-2026",
          "model": "F-150 Lightning · 14th Gen · SuperCrew / Crew Cab",
          "gmvH1": 394317,
          "asinCount": 1
        },
        {
          "yearRange": "2015-2026",
          "model": "F-150 / Lightning / Raptor · 13th Gen + 14th Gen · SuperCrew / Crew Cab",
          "gmvH1": 373717,
          "asinCount": 2
        }
      ],
      "planned": [],
      "action": "开发，待上市售卖",
      "clearance": [],
      "publicAsins": [],
      "internalGroups": [
        "F-150"
      ],
      "internalGmv30": 0,
      "internalUnits30": 0
    },
    {
      "vehicle": "Ford Bronco",
      "asinCount": 692,
      "gmvH1": 10706937,
      "monthlyGmv": 973357.91,
      "marketShare": 0.06883842292643251,
      "priceBands": [
        {
          "label": "$0-100",
          "asinCount": 58,
          "gmv2026": 197399,
          "monthlyGmv": 17945.36
        },
        {
          "label": "$100-150",
          "asinCount": 76,
          "gmv2026": 742256,
          "monthlyGmv": 67477.82
        },
        {
          "label": "$150-200",
          "asinCount": 145,
          "gmv2026": 2056132,
          "monthlyGmv": 186921.09
        },
        {
          "label": "$200-250",
          "asinCount": 184,
          "gmv2026": 1943825,
          "monthlyGmv": 176711.36
        },
        {
          "label": "$250-300",
          "asinCount": 118,
          "gmv2026": 2810778,
          "monthlyGmv": 255525.27
        },
        {
          "label": "$300-400",
          "asinCount": 56,
          "gmv2026": 706782,
          "monthlyGmv": 64252.91
        },
        {
          "label": "$400-500",
          "asinCount": 15,
          "gmv2026": 445373,
          "monthlyGmv": 40488.45
        },
        {
          "label": "$500+",
          "asinCount": 40,
          "gmv2026": 1804392,
          "monthlyGmv": 164035.64
        }
      ],
      "mainPriceBand": {
        "label": "$250-300",
        "asinCount": 118,
        "gmv2026": 2810778,
        "monthlyGmv": 255525.27
      },
      "topPriceBands": [
        {
          "label": "$250-300",
          "asinCount": 118,
          "gmv2026": 2810778,
          "monthlyGmv": 255525.27
        },
        {
          "label": "$150-200",
          "asinCount": 145,
          "gmv2026": 2056132,
          "monthlyGmv": 186921.09
        },
        {
          "label": "$200-250",
          "asinCount": 184,
          "gmv2026": 1943825,
          "monthlyGmv": 176711.36
        }
      ],
      "topSegments": [
        {
          "yearRange": "2021-2026",
          "model": "Bronco · 6th Gen · 4 Door",
          "gmvH1": 1629470,
          "asinCount": 79
        },
        {
          "yearRange": "2021-2025",
          "model": "Bronco · 6th Gen · 4 Door",
          "gmvH1": 599581,
          "asinCount": 28
        },
        {
          "yearRange": "2021-2026",
          "model": "Bronco · 6th Gen · 2 Door",
          "gmvH1": 298673,
          "asinCount": 24
        },
        {
          "yearRange": "2021-2024",
          "model": "Bronco · 6th Gen · 4 Door",
          "gmvH1": 177375,
          "asinCount": 9
        }
      ],
      "planned": [],
      "action": "开发，待上市售卖",
      "clearance": [],
      "publicAsins": [
        {
          "asin": "B0H8P7P5D7",
          "link": "https://www.amazon.com/dp/B0H8P7P5D7",
          "price": 248.42,
          "priceBasis": "30天均价",
          "image": "assets/B0H8P7P5D7.jpg",
          "title": "2021-2026 款福特 Bronco 侧踏板（四门）",
          "gmv2026": null,
          "months": null,
          "latestGmvUsd": null,
          "panelGmv30": 15402.15,
          "status": "已收录"
        }
      ],
      "internalGroups": [
        "Bronco"
      ],
      "internalGmv30": 15402.15,
      "internalUnits30": 62
    },
    {
      "vehicle": "Chevrolet Colorado",
      "asinCount": 232,
      "gmvH1": 6873098,
      "monthlyGmv": 624827.09,
      "marketShare": 0.04418940981335908,
      "priceBands": [
        {
          "label": "$0-100",
          "asinCount": 6,
          "gmv2026": 4556,
          "monthlyGmv": 414.18
        },
        {
          "label": "$100-150",
          "asinCount": 40,
          "gmv2026": 472905,
          "monthlyGmv": 42991.36
        },
        {
          "label": "$150-200",
          "asinCount": 86,
          "gmv2026": 3033819,
          "monthlyGmv": 275801.73
        },
        {
          "label": "$200-250",
          "asinCount": 50,
          "gmv2026": 914420,
          "monthlyGmv": 83129.09
        },
        {
          "label": "$250-300",
          "asinCount": 31,
          "gmv2026": 1912202,
          "monthlyGmv": 173836.55
        },
        {
          "label": "$300-400",
          "asinCount": 11,
          "gmv2026": 351585,
          "monthlyGmv": 31962.27
        },
        {
          "label": "$400-500",
          "asinCount": 3,
          "gmv2026": 6058,
          "monthlyGmv": 550.73
        },
        {
          "label": "$500+",
          "asinCount": 5,
          "gmv2026": 177553,
          "monthlyGmv": 16141.18
        }
      ],
      "mainPriceBand": {
        "label": "$150-200",
        "asinCount": 86,
        "gmv2026": 3033819,
        "monthlyGmv": 275801.73
      },
      "topPriceBands": [
        {
          "label": "$150-200",
          "asinCount": 86,
          "gmv2026": 3033819,
          "monthlyGmv": 275801.73
        },
        {
          "label": "$250-300",
          "asinCount": 31,
          "gmv2026": 1912202,
          "monthlyGmv": 173836.55
        },
        {
          "label": "$200-250",
          "asinCount": 50,
          "gmv2026": 914420,
          "monthlyGmv": 83129.09
        }
      ],
      "topSegments": [
        {
          "yearRange": "2015-2026",
          "model": "2nd Gen + 3rd Gen · Crew Cab",
          "gmvH1": 2947991,
          "asinCount": 98
        },
        {
          "yearRange": "2015-2025",
          "model": "2nd Gen + 3rd Gen · Crew Cab",
          "gmvH1": 235504,
          "asinCount": 18
        },
        {
          "yearRange": "2025-2026",
          "model": "3rd Gen · Crew Cab",
          "gmvH1": 160180,
          "asinCount": 1
        },
        {
          "yearRange": "2015-2022",
          "model": "2nd Gen · Extended Cab",
          "gmvH1": 50739,
          "asinCount": 9
        }
      ],
      "planned": [
        "2015-2026 Chevy Colorado/GMC Canyon Crew Cab 基础款"
      ],
      "action": "跟供应商联系，待立项",
      "clearance": [],
      "publicAsins": [],
      "internalGroups": [
        "Colorado / Canyon"
      ],
      "internalGmv30": 0,
      "internalUnits30": 0
    },
    {
      "vehicle": "Toyota Tundra",
      "asinCount": 310,
      "gmvH1": 6348313,
      "monthlyGmv": 577119.36,
      "marketShare": 0.04081539427787513,
      "priceBands": [
        {
          "label": "$0-100",
          "asinCount": 10,
          "gmv2026": 5155,
          "monthlyGmv": 468.64
        },
        {
          "label": "$100-150",
          "asinCount": 29,
          "gmv2026": 234514,
          "monthlyGmv": 21319.45
        },
        {
          "label": "$150-200",
          "asinCount": 96,
          "gmv2026": 1732413,
          "monthlyGmv": 157492.09
        },
        {
          "label": "$200-250",
          "asinCount": 71,
          "gmv2026": 1444228,
          "monthlyGmv": 131293.45
        },
        {
          "label": "$250-300",
          "asinCount": 44,
          "gmv2026": 1213113,
          "monthlyGmv": 110283
        },
        {
          "label": "$300-400",
          "asinCount": 31,
          "gmv2026": 805656,
          "monthlyGmv": 73241.45
        },
        {
          "label": "$400-500",
          "asinCount": 11,
          "gmv2026": 307718,
          "monthlyGmv": 27974.36
        },
        {
          "label": "$500+",
          "asinCount": 18,
          "gmv2026": 605516,
          "monthlyGmv": 55046.91
        }
      ],
      "mainPriceBand": {
        "label": "$150-200",
        "asinCount": 96,
        "gmv2026": 1732413,
        "monthlyGmv": 157492.09
      },
      "topPriceBands": [
        {
          "label": "$150-200",
          "asinCount": 96,
          "gmv2026": 1732413,
          "monthlyGmv": 157492.09
        },
        {
          "label": "$200-250",
          "asinCount": 71,
          "gmv2026": 1444228,
          "monthlyGmv": 131293.45
        },
        {
          "label": "$250-300",
          "asinCount": 44,
          "gmv2026": 1213113,
          "monthlyGmv": 110283
        }
      ],
      "topSegments": [
        {
          "yearRange": "2022-2026",
          "model": "3rd Gen · CrewMax / Crew Cab",
          "gmvH1": 1208998,
          "asinCount": 56
        },
        {
          "yearRange": "2007-2021",
          "model": "2nd Gen · CrewMax / Crew Cab",
          "gmvH1": 1038662,
          "asinCount": 51
        },
        {
          "yearRange": "2007-2021",
          "model": "2nd Gen · Double Cab",
          "gmvH1": 341440,
          "asinCount": 41
        },
        {
          "yearRange": "2022-2026",
          "model": "3rd Gen · Double Cab",
          "gmvH1": 236102,
          "asinCount": 11
        }
      ],
      "planned": [
        "Tundra 2021+ 脚踏 基础款",
        "Tundra 2021+ 脚踏 升级款",
        "2007-2021 Toyota Tundra Crew Cab 基础款"
      ],
      "action": "跟供应商联系，待立项",
      "clearance": [],
      "publicAsins": [],
      "internalGroups": [
        "Tundra"
      ],
      "internalGmv30": 0,
      "internalUnits30": 0
    },
    {
      "vehicle": "Jeep Gladiator",
      "asinCount": 137,
      "gmvH1": 4948634,
      "monthlyGmv": 449875.82,
      "marketShare": 0.03181639718251106,
      "priceBands": [
        {
          "label": "$0-100",
          "asinCount": 3,
          "gmv2026": 1932,
          "monthlyGmv": 175.64
        },
        {
          "label": "$100-150",
          "asinCount": 4,
          "gmv2026": 9109,
          "monthlyGmv": 828.09
        },
        {
          "label": "$150-200",
          "asinCount": 26,
          "gmv2026": 1265649,
          "monthlyGmv": 115059
        },
        {
          "label": "$200-250",
          "asinCount": 35,
          "gmv2026": 853830,
          "monthlyGmv": 77620.91
        },
        {
          "label": "$250-300",
          "asinCount": 34,
          "gmv2026": 1363188,
          "monthlyGmv": 123926.18
        },
        {
          "label": "$300-400",
          "asinCount": 21,
          "gmv2026": 921081,
          "monthlyGmv": 83734.64
        },
        {
          "label": "$400-500",
          "asinCount": 2,
          "gmv2026": 9475,
          "monthlyGmv": 861.36
        },
        {
          "label": "$500+",
          "asinCount": 12,
          "gmv2026": 524370,
          "monthlyGmv": 47670
        }
      ],
      "mainPriceBand": {
        "label": "$250-300",
        "asinCount": 34,
        "gmv2026": 1363188,
        "monthlyGmv": 123926.18
      },
      "topPriceBands": [
        {
          "label": "$250-300",
          "asinCount": 34,
          "gmv2026": 1363188,
          "monthlyGmv": 123926.18
        },
        {
          "label": "$150-200",
          "asinCount": 26,
          "gmv2026": 1265649,
          "monthlyGmv": 115059
        },
        {
          "label": "$300-400",
          "asinCount": 21,
          "gmv2026": 921081,
          "monthlyGmv": 83734.64
        }
      ],
      "topSegments": [
        {
          "yearRange": "2020-2026",
          "model": "JT · 4 Door",
          "gmvH1": 2009609,
          "asinCount": 34
        },
        {
          "yearRange": "2020-2025",
          "model": "JT · 4 Door / Crew Cab",
          "gmvH1": 354940,
          "asinCount": 10
        },
        {
          "yearRange": "2020-2026",
          "model": "JT · 4 Door / Crew Cab",
          "gmvH1": 270704,
          "asinCount": 34
        },
        {
          "yearRange": "2020-2025",
          "model": "JT · 4 Door",
          "gmvH1": 106852,
          "asinCount": 10
        }
      ],
      "planned": [
        "A1333-00005-BK 降本款（暂关联，名称与对标链接车型待复核）"
      ],
      "action": null,
      "clearance": [
        [
          "A1333-00004-BK",
          "B0G394WQTW",
          "JT 脚踏升级款",
          "需要补位再开发"
        ],
        [
          "A1333-00005-BK-FBM",
          null,
          "JT 脚踏双层双踏板款（FBM）",
          "需要补位再开发；公开 ASIN 待绑定"
        ]
      ],
      "publicAsins": [
        {
          "asin": "B0FKSLCPNM",
          "link": "https://www.amazon.com/dp/B0FKSLCPNM",
          "price": 279.99,
          "priceBasis": null,
          "image": "assets/B0FKSLCPNM.jpg",
          "title": "JOYTUTUS Running Boards for Gladiator JT 2020-2026 - Heavy Duty 6.7\" Wide Nerf Bars, 550lbs Capacity, Rust-Resistant Textured Two Raised Wheel to Wheel Side Steps Bars for Bed Access & Off-Road Style",
          "gmv2026": 96554.49,
          "months": 9,
          "latestGmvUsd": 25717.06,
          "panelGmv30": null,
          "status": "已上市"
        },
        {
          "asin": "B0G394WQTW",
          "link": "https://www.amazon.com/dp/B0G394WQTW",
          "price": 199.99,
          "priceBasis": null,
          "image": "assets/B0G394WQTW.jpg",
          "title": "JOYTUTUS Running Boards Side Steps for Gladiator JT 4 Door 2020-2026 | 550LB Capacity | OEM Fit | Black Wrinkle Finish Textured Anti-Slip Dual Tier Steps Nerf Bars",
          "gmv2026": 33577.75,
          "months": 5,
          "latestGmvUsd": 13208.79,
          "panelGmv30": null,
          "status": "清货淘汰"
        }
      ],
      "internalGroups": [
        "Gladiator JT"
      ],
      "internalGmv30": 47536.44,
      "internalUnits30": 209
    }
  ],
  "asinProducts": [
    {
      "asin": "B0G393FTDS",
      "title": "JOYTUTUS Running Boards for Wrangler JK 4 Door 2007-2018 | Heavy Duty Side Steps Nerf Bars - 550LB Capacity, Easy No Drill Installation, 2-Tier Anti-Slip, Rust Resistant Matte Black Wrinkle Finish",
      "image": "assets/B0G393FTDS.jpg",
      "brand": "Visit the JOYTUTUS Store",
      "currentPrice": 229.99,
      "vehicle": "Wrangler JK 4 Door",
      "yearRange": "2007-2018",
      "model": "JK 4 Door",
      "detailGroup": "Jeep Wrangler JK",
      "marketGmv": 1665.92,
      "gmv2026": 6663.69,
      "months": 4,
      "latestMonth": "2026-06",
      "latestGmvUsd": 2523.87,
      "link": "https://www.amazon.com/dp/B0G393FTDS",
      "price": 229.99,
      "marketVehicles": [
        "Jeep Wrangler"
      ]
    },
    {
      "asin": "B0GXJ22CK4",
      "title": "JOYTUTUS Quad Cab Running Boards Compatible with 2009-2018 Ram 1500 (Included 2019-2024 1500 Classic), 2010-2026 Ram 2500/3500 Double/Extended Cab | 2-Stairs 550LB Capacity | OEM Fit | DIY Color Trim",
      "image": "assets/B0GXJ22CK4.jpg",
      "brand": "Visit the JOYTUTUS Store",
      "currentPrice": 179.99,
      "vehicle": "Ram 1500 / 2500 / 3500",
      "yearRange": "2009-2018 / 2019-2024 / 2010-2026",
      "model": "1500 / 1500 Classic / 2500 / 3500",
      "detailGroup": "Ram 1500 Classic / Heavy Duty",
      "marketGmv": 1933.89,
      "gmv2026": 3867.77,
      "months": 2,
      "latestMonth": "2026-06",
      "latestGmvUsd": 3267.8,
      "link": "https://www.amazon.com/dp/B0GXJ22CK4",
      "price": 179.99,
      "marketVehicles": [
        "Ram 1500"
      ]
    },
    {
      "asin": "B0FHKG2642",
      "title": "JOYTUTUS Running Boards Side Steps for Wrangler JL 4-Door 2018-2026 | 500LB Capacity | OEM Fit | Anti-Slip Textured Steps",
      "image": "assets/B0FHKG2642.jpg",
      "brand": "Visit the JOYTUTUS Store",
      "currentPrice": 188.99,
      "marketPrice": 192.37,
      "marketGmv": 21154.46,
      "gmv2026": 189005.81,
      "vehicle": "Jeep Wrangler",
      "yearRange": "2018-2026",
      "model": "JL 4-Door",
      "detailGroup": "Jeep Wrangler JL",
      "months": 10,
      "latestMonth": "2026-06",
      "latestPrice": 219.99,
      "latestGmvUsd": 24259.97,
      "link": "https://www.amazon.com/dp/B0FHKG2642",
      "price": 188.99,
      "marketVehicles": [
        "Jeep Wrangler"
      ]
    },
    {
      "asin": "B0G391GZW7",
      "title": "JOYTUTUS Running Boards Side Steps for Wrangler JK 4 Door 2007-2018 | 550LB Capacity | OEM Fit | Black Wrinkle Finish Textured Anti-Slip Dual Tier Steps Nerf Bars",
      "image": "assets/B0G391GZW7.jpg",
      "brand": "Visit the JOYTUTUS Store",
      "currentPrice": 179.99,
      "marketPrice": 179.99,
      "marketGmv": 7532.08,
      "gmv2026": 30128.32,
      "vehicle": "Jeep Wrangler",
      "yearRange": "2007-2018",
      "model": "JK 4 Door",
      "detailGroup": "Jeep Wrangler JK",
      "months": 4,
      "latestMonth": "2026-06",
      "latestPrice": 161.99,
      "latestGmvUsd": 10439.4,
      "link": "https://www.amazon.com/dp/B0G391GZW7",
      "price": 179.99,
      "marketVehicles": [
        "Jeep Wrangler"
      ]
    },
    {
      "asin": "B0FPX2HXW3",
      "title": "JOYTUTUS Running Boards for 2019-2026 Ram 1500 Crew Cab New Body Style (Excl Ram 1500 Classic), Two Stairs Anti-Slip Side Steps No-Drill Bolt-on Nerf Bar, 500LB Capacity",
      "image": "assets/B0FPX2HXW3.jpg",
      "brand": "Visit the JOYTUTUS Store",
      "currentPrice": 209.99,
      "marketPrice": 213.59,
      "marketGmv": 8134.62,
      "gmv2026": 58697.21,
      "vehicle": "Ram 1500",
      "yearRange": "2019-2026",
      "model": "1500 Crew Cab New Body",
      "detailGroup": "Ram 1500 New Body",
      "months": 8,
      "latestMonth": "2026-06",
      "latestPrice": 209.99,
      "latestGmvUsd": 10193.11,
      "link": "https://www.amazon.com/dp/B0FPX2HXW3",
      "price": 209.99,
      "marketVehicles": [
        "Ram 1500"
      ]
    },
    {
      "asin": "B0GC32SZ5X",
      "title": "JOYTUTUS Running Boards for 2019-2026 Ram 1500 Crew Cab New Body Style (Excl Ram 1500 Classic), Rust Resistant Two Stairs Raised Steps Bed Access Anti-Slip Side Steps Bars, No-Drill, 550LB Capacity",
      "image": "assets/B0GC32SZ5X.jpg",
      "brand": "Visit the JOYTUTUS Store",
      "currentPrice": 249.99,
      "vehicle": "Ram 1500 Crew Cab",
      "yearRange": "2019-2026",
      "model": "1500 Crew Cab New Body",
      "detailGroup": "Ram 1500 New Body",
      "marketGmv": 3127,
      "gmv2026": 12508.02,
      "months": 4,
      "latestMonth": "2026-06",
      "latestGmvUsd": 6642.23,
      "link": "https://www.amazon.com/dp/B0GC32SZ5X",
      "price": 249.99,
      "marketVehicles": [
        "Ram 1500"
      ]
    },
    {
      "asin": "B0FKSLCPNM",
      "title": "JOYTUTUS Running Boards for Gladiator JT 2020-2026 - Heavy Duty 6.7\" Wide Nerf Bars, 550lbs Capacity, Rust-Resistant Textured Two Raised Wheel to Wheel Side Steps Bars for Bed Access & Off-Road Style",
      "image": "assets/B0FKSLCPNM.jpg",
      "brand": "Visit the JOYTUTUS Store",
      "currentPrice": 279.99,
      "marketPrice": 282.85,
      "marketGmv": 12594.88,
      "gmv2026": 96554.49,
      "vehicle": "Jeep Gladiator",
      "yearRange": "2020-2026",
      "model": "Gladiator JT",
      "detailGroup": "Jeep Gladiator JT",
      "months": 9,
      "latestMonth": "2026-06",
      "latestPrice": 279.99,
      "latestGmvUsd": 25717.06,
      "link": "https://www.amazon.com/dp/B0FKSLCPNM",
      "price": 279.99,
      "marketVehicles": [
        "Jeep Gladiator"
      ]
    },
    {
      "asin": "B0GC598496",
      "title": "JOYTUTUS Running Boards for 2019-2026 Silverado & Sierra 1500, 2020-2026 2500HD 3500HD Crew Cab (Excl 2019 1500 LD/Limited) – Heavy Duty Side Steps Truck Nerf Bars, 550LB Capacity, Anti-Slip",
      "image": "assets/B0GC598496.jpg",
      "brand": "Visit the JOYTUTUS Store",
      "currentPrice": 229.99,
      "vehicle": "Chevrolet Silverado / GMC Sierra",
      "marketGmv": 3240.49,
      "gmv2026": 12961.97,
      "months": 4,
      "latestMonth": "2026-06",
      "latestGmvUsd": 2262.4,
      "yearRange": "2019-2026 / 2020-2026",
      "model": "Silverado / Sierra 1500 Crew Cab; 2500HD / 3500HD",
      "detailGroup": "Chevrolet Silverado / GMC Sierra",
      "link": "https://www.amazon.com/dp/B0GC598496",
      "price": 229.99,
      "marketVehicles": [
        "Chevrolet Silverado",
        "GMC Sierra"
      ]
    },
    {
      "asin": "B0G394WQTW",
      "title": "JOYTUTUS Running Boards Side Steps for Gladiator JT 4 Door 2020-2026 | 550LB Capacity | OEM Fit | Black Wrinkle Finish Textured Anti-Slip Dual Tier Steps Nerf Bars",
      "image": "assets/B0G394WQTW.jpg",
      "brand": "Visit the JOYTUTUS Store",
      "currentPrice": 199.99,
      "vehicle": "Gladiator JT 4 Door",
      "yearRange": "2020-2026",
      "model": "Gladiator JT 4 Door",
      "detailGroup": "Jeep Gladiator JT",
      "marketGmv": 6715.55,
      "gmv2026": 33577.75,
      "months": 5,
      "latestMonth": "2026-06",
      "latestGmvUsd": 13208.79,
      "link": "https://www.amazon.com/dp/B0G394WQTW",
      "price": 199.99,
      "marketVehicles": [
        "Jeep Gladiator"
      ]
    },
    {
      "asin": "B0GC2HMTVW",
      "title": "JOYTUTUS Running Boards for 2019-2026 Silverado & Sierra 1500, 2020-2026 2500HD 3500HD Crew Cab (Excl 2019 1500 LD/Limited) | 6.3\" Side Steps Nerf Bars, 550LB Capacity, 2-Tier Anti-Slip Wrinkle Finish",
      "image": "assets/B0GC2HMTVW.jpg",
      "brand": "Visit the JOYTUTUS Store",
      "currentPrice": 239.99,
      "vehicle": "Chevrolet Silverado / GMC Sierra",
      "marketGmv": 6254.35,
      "gmv2026": 25017.39,
      "months": 4,
      "latestMonth": "2026-06",
      "latestGmvUsd": 11493.98,
      "yearRange": "2019-2026 / 2020-2026",
      "model": "Silverado / Sierra 1500 Crew Cab; 2500HD / 3500HD",
      "detailGroup": "Chevrolet Silverado / GMC Sierra",
      "link": "https://www.amazon.com/dp/B0GC2HMTVW",
      "price": 239.99,
      "marketVehicles": [
        "Chevrolet Silverado",
        "GMC Sierra"
      ]
    },
    {
      "asin": "B0G394B1PF",
      "title": "JOYTUTUS Running Boards Compatible with Wrangler JL 4-Door 2018-2026 | 550LB Capacity | OEM Fit | 2-Stairs Anti-Slip Textured Step Bars",
      "image": "assets/B0G394B1PF.jpg",
      "brand": "Visit the JOYTUTUS Store",
      "currentPrice": 199.99,
      "marketPrice": 189.99,
      "marketGmv": 16589.35,
      "gmv2026": 66357.39,
      "vehicle": "Jeep Wrangler",
      "yearRange": "2018-2026",
      "model": "JL 4-Door",
      "detailGroup": "Jeep Wrangler JL",
      "months": 4,
      "latestMonth": "2026-06",
      "latestPrice": 159.99,
      "latestGmvUsd": 22539.73,
      "link": "https://www.amazon.com/dp/B0G394B1PF",
      "price": 199.99,
      "marketVehicles": [
        "Jeep Wrangler"
      ]
    },
    {
      "asin": "B0FPX6T3LQ",
      "title": "JOYTUTUS Silverado / Sierra 1500 + 2500/3500 HD Crew Cab running boards",
      "price": null,
      "gmv2026": 93435,
      "months": null,
      "latestGmvUsd": null,
      "source": "fitment-conclusion launched",
      "link": "https://www.amazon.com/dp/B0FPX6T3LQ",
      "marketVehicles": [
        "Chevrolet Silverado",
        "GMC Sierra"
      ],
      "image": null
    },
    {
      "asin": "B0GC25K7Z7",
      "title": "JOYTUTUS Ram 1500 Classic / DS Quad / Extended Cab running boards",
      "price": null,
      "gmv2026": 21211,
      "months": null,
      "latestGmvUsd": null,
      "source": "fitment-conclusion launched",
      "link": "https://www.amazon.com/dp/B0GC25K7Z7",
      "marketVehicles": [
        "Ram 1500"
      ],
      "image": null
    },
    {
      "asin": "B0G394KV47",
      "title": "JL 金属圆管侧杠 升级款(B款) 角码拆分",
      "price": 253.19,
      "priceBasis": "30天均价",
      "gmv2026": null,
      "months": null,
      "latestGmvUsd": null,
      "panelGmv30": 17976.64,
      "marketVehicles": [
        "Jeep Wrangler"
      ],
      "source": "sales-panel-link",
      "link": "https://www.amazon.com/dp/B0G394KV47",
      "image": "assets/B0G394KV47.jpg"
    },
    {
      "asin": "B0H8PC5KYN",
      "title": "2024-2026 款丰田 Tacoma 侧踏板 （Double Cab & Crew Cab）",
      "price": 251.62,
      "priceBasis": "30天均价",
      "gmv2026": null,
      "months": null,
      "latestGmvUsd": null,
      "panelGmv30": 13839.22,
      "marketVehicles": [
        "Toyota Tacoma"
      ],
      "source": "sales-panel-link",
      "link": "https://www.amazon.com/dp/B0H8PC5KYN",
      "image": "assets/B0H8PC5KYN.jpg"
    },
    {
      "asin": "B0H8NZV3SF",
      "title": "2005-2023 款丰田 Tacoma 侧踏板 （Double Cab & Crew Cab）",
      "price": 241.43,
      "priceBasis": "30天均价",
      "gmv2026": null,
      "months": null,
      "latestGmvUsd": null,
      "panelGmv30": 9415.73,
      "marketVehicles": [
        "Toyota Tacoma"
      ],
      "source": "sales-panel-link",
      "link": "https://www.amazon.com/dp/B0H8NZV3SF",
      "image": "assets/B0H8NZV3SF.jpg"
    },
    {
      "asin": "B0H8P7P5D7",
      "title": "2021-2026 款福特 Bronco 侧踏板（四门）",
      "price": 248.42,
      "priceBasis": "30天均价",
      "gmv2026": null,
      "months": null,
      "latestGmvUsd": null,
      "panelGmv30": 15402.15,
      "marketVehicles": [
        "Ford Bronco"
      ],
      "source": "sales-panel-link",
      "link": "https://www.amazon.com/dp/B0H8P7P5D7",
      "image": "assets/B0H8P7P5D7.jpg"
    }
  ],
  "profitProducts": [
    {
      "sku": "A3302-00306-BK",
      "name": "牧马人JL踏板",
      "months": 13,
      "startMonth": "2025-09",
      "endMonth": "2026-09",
      "sales": 368962.77,
      "profit": 77041.98,
      "units": 1826,
      "margin": 0.20880692108854232,
      "latest": {
        "month": "2026-09",
        "sales": 22028.9,
        "profit": 4556.4617,
        "margin": 0.20684018266913007,
        "asp": 200.2627272727273,
        "units": 110,
        "refundRate": 0.019972853841998466,
        "inboundRate": 0.1279892475304831,
        "platformFeeRate": 0.3459757579103926,
        "commissionRate": 0.12077885523071041,
        "promoRate": 0.006271098420710974,
        "deliveryRate": 0.204019205907837,
        "storageRate": 0.013567365534669315,
        "onsiteAdsRate": 0.06774487295204715,
        "offsiteAdsRate": 0,
        "valid": true
      }
    },
    {
      "sku": "A1329-00504-BK",
      "name": "19-25 ram1500 侧边踏板",
      "months": 11,
      "startMonth": "2025-11",
      "endMonth": "2026-09",
      "sales": 105053.29,
      "profit": 15449.52,
      "units": 505,
      "margin": 0.14706364741170888,
      "latest": {
        "month": "2026-09",
        "sales": 9386.52,
        "profit": 1120.1815,
        "margin": 0.11933938243353233,
        "asp": 191.56163265306122,
        "units": 49,
        "refundRate": 0.0872485223490708,
        "inboundRate": 0.13652923431406946,
        "platformFeeRate": 0.393375618121367,
        "commissionRate": 0.12143889069371859,
        "promoRate": 0.010768580901122033,
        "deliveryRate": 0.23658472962879912,
        "storageRate": 0.029247312386770394,
        "onsiteAdsRate": 0.043322606128957594,
        "offsiteAdsRate": 0,
        "valid": true
      }
    },
    {
      "sku": "A3302-00308-BK",
      "name": "JT 金属双凸台侧杠",
      "months": 12,
      "startMonth": "2025-10",
      "endMonth": "2026-09",
      "sales": 153042.47,
      "profit": 20090.32,
      "units": 557,
      "margin": 0.1312728421071615,
      "latest": {
        "month": "2026-09",
        "sales": 7545.73,
        "profit": 1026.9450000000002,
        "margin": 0.13609617624802375,
        "asp": 279.4714814814815,
        "units": 27,
        "refundRate": 0.04373201797572932,
        "inboundRate": 0.1026154208279254,
        "platformFeeRate": 0.34221160109273474,
        "commissionRate": 0.12076167885175325,
        "promoRate": 0.005997219619572924,
        "deliveryRate": 0.19923334073311005,
        "storageRate": 0.010897321807978833,
        "onsiteAdsRate": 0.1006709921192796,
        "offsiteAdsRate": 0,
        "valid": true
      }
    },
    {
      "sku": "A1333-00001-BK",
      "name": "JL 脚踏升级款",
      "months": 8,
      "startMonth": "2026-02",
      "endMonth": "2026-09",
      "sales": 78194.73,
      "profit": 2217.67,
      "units": 330,
      "margin": 0.0283608626821782,
      "latest": {
        "month": "2026-09",
        "sales": 11599.52,
        "profit": -71.0796,
        "margin": -0.006127805288494696,
        "asp": 241.65666666666667,
        "units": 48,
        "refundRate": 0.08362070154627087,
        "inboundRate": 0.15802492039606064,
        "platformFeeRate": 0.4637561783615985,
        "commissionRate": 0.12094978234443801,
        "promoRate": 0.007158416900009655,
        "deliveryRate": 0.33996408561386154,
        "storageRate": 0.00577562707901402,
        "onsiteAdsRate": 0.08338385708021498,
        "offsiteAdsRate": 0,
        "valid": true
      }
    },
    {
      "sku": "A1329-00503-BK",
      "name": "19-25GMC1500 20-21 2500-3500侧边踏板",
      "months": 11,
      "startMonth": "2025-11",
      "endMonth": "2026-09",
      "sales": 111834.17,
      "profit": 14211.34,
      "units": 533,
      "margin": 0.12707511487768006,
      "latest": {
        "month": "2026-09",
        "sales": 7893.7,
        "profit": 948.8547,
        "margin": 0.12020404879840886,
        "asp": 197.3425,
        "units": 40,
        "refundRate": 0.026602227092491482,
        "inboundRate": 0.100724753466245,
        "platformFeeRate": 0.37641889051585137,
        "commissionRate": 0.1208639000497701,
        "promoRate": 0.0069210889696846856,
        "deliveryRate": 0.21066768627449955,
        "storageRate": 0.026003420859430307,
        "onsiteAdsRate": 0.09374135298411593,
        "offsiteAdsRate": 0,
        "valid": true
      }
    },
    {
      "sku": "A1333-00003-BK-FBM",
      "name": "JK 脚踏升级款（FBM）",
      "months": 7,
      "startMonth": "2026-03",
      "endMonth": "2026-09",
      "sales": 39811.77,
      "profit": -6383.51,
      "units": 222,
      "margin": -0.1603422806873445,
      "latest": {
        "month": "2026-09",
        "sales": 1439.92,
        "profit": 199.8974,
        "margin": 0.13882535140841157,
        "asp": 179.99,
        "units": 8,
        "refundRate": 0,
        "inboundRate": 0.21449842633211536,
        "platformFeeRate": 0.2559188183708826,
        "commissionRate": 0.12073695658325594,
        "promoRate": 0.006048599922217901,
        "deliveryRate": 0.13375041616869077,
        "storageRate": 0,
        "onsiteAdsRate": 0.07254698033587652,
        "offsiteAdsRate": 0,
        "valid": true
      }
    },
    {
      "sku": "A1333-00004-BK-FBM",
      "name": "JT 脚踏升级款（FBM）",
      "months": 8,
      "startMonth": "2026-02",
      "endMonth": "2026-09",
      "sales": 50758.86,
      "profit": -4675.48,
      "units": 263,
      "margin": -0.09211160376730287,
      "latest": {
        "month": "2026-09",
        "sales": 2179.8900000000003,
        "profit": -335.84770000000003,
        "margin": -0.15406635197188848,
        "asp": 198.17181818181822,
        "units": 11,
        "refundRate": 0,
        "inboundRate": 0.22672695684534006,
        "platformFeeRate": 0.28474810861738736,
        "commissionRate": 0.12072434050521752,
        "promoRate": 0.00594979563188968,
        "deliveryRate": 0.16261582510587258,
        "storageRate": 0,
        "onsiteAdsRate": 0.2923873381395096,
        "offsiteAdsRate": 0,
        "valid": true
      }
    },
    {
      "sku": "A1333-00006-BK-FBM",
      "name": "JL 脚踏基础款（FBM）",
      "months": 7,
      "startMonth": "2026-03",
      "endMonth": "2026-09",
      "sales": 115783.66,
      "profit": -4369.38,
      "units": 637,
      "margin": -0.03773744930847755,
      "latest": {
        "month": "2026-09",
        "sales": 4239.79,
        "profit": 210.72930000000002,
        "margin": 0.04970276829748644,
        "asp": 201.8947619047619,
        "units": 21,
        "refundRate": 0.009434429535425103,
        "inboundRate": 0.13838697712565445,
        "platformFeeRate": 0.26492954174338273,
        "commissionRate": 0.12073814992789131,
        "promoRate": 0.006006736182688294,
        "deliveryRate": 0.14275633266206278,
        "storageRate": 0,
        "onsiteAdsRate": 0.2165548916474522,
        "offsiteAdsRate": 0,
        "valid": true
      }
    },
    {
      "sku": "A1333-00009-BK-FBM",
      "name": "Silverado 19-25 升级款（FBM）",
      "months": 7,
      "startMonth": "2026-03",
      "endMonth": "2026-09",
      "sales": 69653.41,
      "profit": -6040.17,
      "units": 309,
      "margin": -0.0867175060058079,
      "latest": {
        "month": "2026-09",
        "sales": 3338.3599999999997,
        "profit": -1390.7249,
        "margin": -0.416589253405864,
        "asp": 238.4542857142857,
        "units": 14,
        "refundRate": 0,
        "inboundRate": 0.19891211129040745,
        "platformFeeRate": 0.7611790274758561,
        "commissionRate": 0.12073120036925147,
        "promoRate": 0.006014749757365893,
        "deliveryRate": 0.639024469479766,
        "storageRate": 0,
        "onsiteAdsRate": 0.1561772684323321,
        "offsiteAdsRate": 0,
        "valid": true
      }
    },
    {
      "sku": "A1333-00007-BK",
      "name": "RAM 19-25 双层双踏板款",
      "months": 7,
      "startMonth": "2026-03",
      "endMonth": "2026-09",
      "sales": 32094.7,
      "profit": -2143.16,
      "units": 130,
      "margin": -0.06677613437732709,
      "latest": {
        "month": "2026-09",
        "sales": 4749.8099999999995,
        "profit": -236.36350000000002,
        "margin": -0.04976272735119932,
        "asp": 249.98999999999998,
        "units": 19,
        "refundRate": 0.05263157894736843,
        "inboundRate": 0.15011721848515236,
        "platformFeeRate": 0.49383135052212757,
        "commissionRate": 0.12076425794825059,
        "promoRate": 0.005957775153111388,
        "deliveryRate": 0.34807390065891886,
        "storageRate": 0.019242062495190396,
        "onsiteAdsRate": 0.06496222527557007,
        "offsiteAdsRate": 0,
        "valid": true
      }
    },
    {
      "sku": "A1333-00005-BK-FBM",
      "name": "JT 脚踏双层双踏板款（FBM）",
      "months": 7,
      "startMonth": "2026-03",
      "endMonth": "2026-09",
      "sales": 43796.88,
      "profit": -4068.75,
      "units": 212,
      "margin": -0.09290045318296647,
      "latest": {
        "month": "2026-09",
        "sales": 2939.8599999999997,
        "profit": -140.7554,
        "margin": -0.04787826631200126,
        "asp": 209.98999999999998,
        "units": 14,
        "refundRate": 0.07142857142857144,
        "inboundRate": 0.20045317510103078,
        "platformFeeRate": 0.29721962045502565,
        "commissionRate": 0.1208087827710158,
        "promoRate": 0.025347023327641452,
        "deliveryRate": 0.16163254057379106,
        "storageRate": 0,
        "onsiteAdsRate": 0.11901617762126042,
        "offsiteAdsRate": 0,
        "valid": true
      }
    },
    {
      "sku": "A1333-00008-BK",
      "name": "Silverado 19-25 基础款",
      "months": 7,
      "startMonth": "2026-03",
      "endMonth": "2026-09",
      "sales": 26821.34,
      "profit": -4130.22,
      "units": 119,
      "margin": -0.1539900691016929,
      "latest": {
        "month": "2026-09",
        "sales": 1609.93,
        "profit": -319.08299999999997,
        "margin": -0.19819681601063396,
        "asp": 201.24125,
        "units": 8,
        "refundRate": 0.14285714285714285,
        "inboundRate": 0.16848652764425956,
        "platformFeeRate": 0.6075471954164282,
        "commissionRate": 0.12082306775022195,
        "promoRate": 0.00580199139093004,
        "deliveryRate": 0.3989787824186677,
        "storageRate": 0.059796182574745414,
        "onsiteAdsRate": 0.1357727335606208,
        "offsiteAdsRate": 0,
        "valid": true
      }
    },
    {
      "sku": "A1333-00010-BK-FBM",
      "name": "RAM 09-18 脚踏升级款（FBM）",
      "months": 2,
      "startMonth": "2026-03",
      "endMonth": "2026-04",
      "sales": 12529.34,
      "profit": -1569.11,
      "units": 66,
      "margin": -0.12523484876298352,
      "latest": {
        "month": "2026-04",
        "sales": 10929.4183,
        "profit": -1220.2094,
        "margin": -0.11164449621257519,
        "asp": 188.43824655172412,
        "units": 58,
        "refundRate": 0.24062201919749018,
        "inboundRate": 0.11552496199538025,
        "platformFeeRate": 0.42503037678827,
        "commissionRate": 0.12808146705420767,
        "promoRate": 0.0027905510762635923,
        "deliveryRate": 0.2955930362342856,
        "storageRate": 0,
        "onsiteAdsRate": 0.12061587891393465,
        "offsiteAdsRate": 0,
        "valid": true
      }
    }
  ],
  "newProducts": [
    {
      "id": "bronco-base",
      "price": 209.99,
      "targets": {
        "margin": 0.2,
        "annualGmv": 182481,
        "roi": 0.4
      },
      "tag": "成熟需求下扩价格带",
      "name": "烈马脚踏 基础款",
      "shortName": "Ford Bronco 基础款",
      "vehicle": "Ford Bronco",
      "demand": {
        "internalSku": "A1333-00011-BK",
        "internalUnits30": 62,
        "internalGmv30": 15402.15,
        "internalAov30": 248.42,
        "ourPublicAsin": "B0H8P7P5D7",
        "marketGmvH1": 10706937,
        "marketAsins": 692,
        "targetSegment": {
          "yearRange": "2021-2026",
          "model": "Bronco · 6th Gen · 4 Door",
          "gmvH1": 1629470,
          "asinCount": 79
        },
        "topPriceBands": [
          {
            "label": "$250-300",
            "asinCount": 118,
            "gmv2026": 2810778,
            "monthlyGmv": 255525.27
          },
          {
            "label": "$150-200",
            "asinCount": 145,
            "gmv2026": 2056132,
            "monthlyGmv": 186921.09
          },
          {
            "label": "$200-250",
            "asinCount": 184,
            "gmv2026": 1943825,
            "monthlyGmv": 176711.36
          }
        ]
      },
      "gap": "内部已有 Bronco 四门侧踏板 30 天销售 62 台、$15.4k，但只有单一在售 SKU（对应公开 ASIN B0H8P7P5D7），价格带尚未展开。",
      "rationale": "参考销量最好的 A3302-00306-BK（牧马人JL踏板），做一款烈马的基础款脚踏，成本和运输包装均有利润优势。",
      "guardrail": "立项门槛：基础款必须带来净增量或保护份额；若只蚕食现有 A1333-00011-BK、且贡献毛利未改善，则停止扩款。"
    },
    {
      "id": "tundra-2021plus-base",
      "price": 229.99,
      "targets": {
        "margin": 0.22,
        "annualGmv": 91996,
        "roi": 0.46
      },
      "tag": "第三代空白代际",
      "name": "tundra 2021+ 脚踏 基础款",
      "shortName": "Tundra 2021+ 基础款",
      "vehicle": "Toyota Tundra",
      "demand": {
        "internalSku": "A1333-00022-BK",
        "internalUnits30": 0,
        "internalGmv30": 0,
        "internalAov30": null,
        "ourPublicAsin": null,
        "marketGmvH1": 6348313,
        "marketAsins": 310,
        "targetSegment": {
          "yearRange": "2022-2026",
          "model": "3rd Gen · CrewMax / Crew Cab",
          "gmvH1": 1208998,
          "asinCount": 56
        },
        "topPriceBands": [
          {
            "label": "$150-200",
            "asinCount": 96,
            "gmv2026": 1732413,
            "monthlyGmv": 157492.09
          },
          {
            "label": "$200-250",
            "asinCount": 71,
            "gmv2026": 1444228,
            "monthlyGmv": 131293.45
          },
          {
            "label": "$250-300",
            "asinCount": 44,
            "gmv2026": 1213113,
            "monthlyGmv": 110283
          }
        ]
      },
      "gap": "内部待上市 SKU A1333-00022-BK 仅覆盖 2007–2021 第二代；2021+ 第三代没有开发新品。市场看板把第三代统计为 2022–2026，第三代 CrewMax 细分 6 个月 GMV $1.21M、56 个 ASIN。",
      "rationale": "用基础款先占第三代主流 Crew Cab/CrewMax 价格带 $150–300，与 2007–2021 待上市款形成两代覆盖；先从缺口最大的 2022–2026 第三代切入。",
      "guardrail": "立项门槛：必须完成 2021+ 年款与 CrewMax 适配复核；若适配边界不清或成本无法落在主流价格带，则不进入开模。"
    },
    {
      "id": "ram-0918-three-step",
      "price": 369.99,
      "targets": {
        "margin": 0.19,
        "annualGmv": 133169,
        "roi": 0.5
      },
      "tag": "清货补位 + 利润修复",
      "name": "09-18 RAM1500 三台阶侧杠",
      "shortName": "RAM 09–18 三台阶",
      "vehicle": "Ram 1500",
      "demand": {
        "internalSku": "A1333-00010-BK",
        "internalUnits30": 18,
        "internalGmv30": 3306.6,
        "internalAov30": 183.7,
        "ourPublicAsin": "B0GXJ22CK4",
        "marketGmvH1": 23892972,
        "marketAsins": 811,
        "targetSegment": {
          "yearRange": "2009-2018",
          "model": "1500 Classic / DS · Crew Cab",
          "gmvH1": 1691865,
          "asinCount": 31
        },
        "adjacentSegment": {
          "yearRange": "2009-2018 / 2019-2024",
          "model": "1500 Classic / DS · Crew Cab",
          "gmvH1": 2038013,
          "asinCount": 55
        },
        "topPriceBands": [
          {
            "label": "$150-200",
            "asinCount": 263,
            "gmv2026": 7630803,
            "monthlyGmv": 693709.36
          },
          {
            "label": "$100-150",
            "asinCount": 113,
            "gmv2026": 4279153,
            "monthlyGmv": 389013.91
          },
          {
            "label": "$250-300",
            "asinCount": 110,
            "gmv2026": 4130423,
            "monthlyGmv": 375493
          }
        ],
        "pendingSku": "A1333-00019-BK",
        "pendingName": "2009-2018 RAM 1500 （Crew Cab）脚踏",
        "history": {
          "sku": "A1333-00010-BK-FBM",
          "name": "RAM 09-18 脚踏升级款（FBM）",
          "months": 2,
          "startMonth": "2026-03",
          "endMonth": "2026-04",
          "sales": 12529.34,
          "profit": -1569.11,
          "units": 66,
          "margin": -0.12523484876298352,
          "latest": {
            "month": "2026-04",
            "sales": 10929.4183,
            "profit": -1220.2094,
            "margin": -0.11164449621257519,
            "asp": 188.43824655172412,
            "units": 58,
            "refundRate": 0.24062201919749018,
            "inboundRate": 0.11552496199538025,
            "platformFeeRate": 0.42503037678827,
            "commissionRate": 0.12808146705420767,
            "promoRate": 0.0027905510762635923,
            "deliveryRate": 0.2955930362342856,
            "storageRate": 0,
            "onsiteAdsRate": 0.12061587891393465,
            "offsiteAdsRate": 0,
            "valid": true
          }
        },
        "competitor": {
          "asin": "B0H45K9W38",
          "monthlyUnits": "50+",
          "price": 389.99,
          "stockStatus": "目前已经断货",
          "observedAt": "2026-12-31",
          "source": "用户补充"
        }
      },
      "gap": "150–250 美元的两个价格带已经铺设 3 款脚踏；现以三层凸台脚踏向上拓展至 300–400 美元价格带，即使后续有折扣波动，也能维持在 250 美元以上的高价区间，保持较高利润。对标竞品月销 50+、售价 $389.99，目前已经断货，显示高价带存在真实成交与短期供给空窗。",
      "rationale": "不是再复制一个清货款，而是用 09–18 RAM1500 三台阶补位更宽的 Crew Cab/老款需求，并用三台阶结构拉开差异。旧款 FBM 历史口径利润率 -12.5%，新品必须以新成本把利润缺口翻正。",
      "guardrail": "立项门槛：新品按目标售价与采购成本测算，贡献利润必须为正且优于旧清货款；若仍然负毛利，只保留清货退出。"
    },
    {
      "id": "jk-costdown-base",
      "price": 209.99,
      "targets": {
        "margin": 0.2,
        "annualGmv": 93656,
        "roi": 0.37
      },
      "oldProductLink": "https://www.amazon.com/dp/B0G391GZW7",
      "optimizations": [
        "成本与包装缩减",
        "螺丝更换为较高规格（如8号螺丝，强度更好）",
        "左右件背面底板下切割“L、R”标识，防止装反",
        "加强品质管控，防止说明书漏放"
      ],
      "tag": "需求在、成本结构要换",
      "name": "JK 金属圆管侧边脚踏 基础款（A1333-00003-BK 降本款）",
      "shortName": "JK 基础款降本",
      "vehicle": "Jeep Wrangler",
      "demand": {
        "internalSku": "A1333-00003-BK",
        "internalUnits30": 71,
        "internalGmv30": 12453.25,
        "internalAov30": 175.4,
        "ourPublicAsin": "B0G391GZW7",
        "publicPrice": 179.99,
        "marketGmvH1": 15626067,
        "marketAsins": 541,
        "targetSegment": {
          "yearRange": "2007-2018",
          "model": "JK · 4 Door",
          "gmvH1": 1018459,
          "asinCount": 89
        },
        "topPriceBands": [
          {
            "label": "$200-250",
            "asinCount": 144,
            "gmv2026": 5118438,
            "monthlyGmv": 465312.55
          },
          {
            "label": "$150-200",
            "asinCount": 167,
            "gmv2026": 4963036,
            "monthlyGmv": 451185.09
          },
          {
            "label": "$250-300",
            "asinCount": 77,
            "gmv2026": 1867644,
            "monthlyGmv": 169785.82
          }
        ],
        "history": {
          "sku": "A1333-00003-BK-FBM",
          "name": "JK 脚踏升级款（FBM）",
          "months": 7,
          "startMonth": "2026-03",
          "endMonth": "2026-09",
          "sales": 39811.77,
          "profit": -6383.51,
          "units": 222,
          "margin": -0.1603422806873445,
          "latest": {
            "month": "2026-09",
            "sales": 1439.92,
            "profit": 199.8974,
            "margin": 0.13882535140841157,
            "asp": 179.99,
            "units": 8,
            "refundRate": 0,
            "inboundRate": 0.21449842633211536,
            "platformFeeRate": 0.2559188183708826,
            "commissionRate": 0.12073695658325594,
            "promoRate": 0.006048599922217901,
            "deliveryRate": 0.13375041616869077,
            "storageRate": 0,
            "onsiteAdsRate": 0.07254698033587652,
            "offsiteAdsRate": 0,
            "valid": true
          }
        },
        "novemberDemand": {
          "period": "2026-11",
          "units": 100,
          "gmv": 18000,
          "source": "用户补充"
        },
        "matrixRole": "Jeep 车型产品矩阵补位开发",
        "adjacentClearance": {
          "sku": "A1333-00002-BK",
          "units30": 28,
          "gmv30": 5696.72,
          "asin": "B0G393FTDS"
        }
      },
      "gap": "2026年11月老品月销100件、月GMV约$1.8万，需求仍有明确规模。本次降本款定位为Jeep车型产品矩阵的补位开发，用降本方案承接老品已验证的需求，并补齐Jeep车型矩阵的对应产品位。",
      "rationale": "作为Jeep车型产品矩阵的补位款，本款是A1333-00003-BK的成本与包装缩减降本款，并针对用户差评同步优化：（1）螺丝更换为较高规格，例如8号螺丝，强度更好；（2）左右件背面底板下切割“L、R”标识，防止用户左右件装反；（3）加强品质管控，重点解决用户反馈的说明书漏放问题。保留 $179.99 价位的成交能力，核心考核从“能不能卖”转为“降本后能不能赚”。",
      "guardrail": "立项门槛：成本与包装缩减后必须把基础款从历史负毛利拉回正向贡献利润；较高规格螺丝、左右件L/R防错标识及说明书漏放管控须通过样机验证和出货检验。若利润仍为负或关键改善未验证，则不立项、不量产。"
    }
  ],
  "otherMarket": {
    "vehicle": "其他车型 / 未归类",
    "aliases": [],
    "isOther": true,
    "marketAsinCount": 1980,
    "detailAsinCount": 1979,
    "reportedGapAsinCount": 1,
    "marketGmv2026": 15254127,
    "marketMonthlyGmv": 2542354.5,
    "marketShare": 0.17734299,
    "priceBands": [
      {
        "label": "$0-100",
        "low": 0,
        "high": 100,
        "asinCount": 148,
        "gmv2026": 668736,
        "monthlyGmv": 111456
      },
      {
        "label": "$100-150",
        "low": 100,
        "high": 150,
        "asinCount": 196,
        "gmv2026": 1342313,
        "monthlyGmv": 223718.83
      },
      {
        "label": "$150-200",
        "low": 150,
        "high": 200,
        "asinCount": 410,
        "gmv2026": 3412156,
        "monthlyGmv": 568692.67
      },
      {
        "label": "$200-250",
        "low": 200,
        "high": 250,
        "asinCount": 491,
        "gmv2026": 2726080,
        "monthlyGmv": 454346.67
      },
      {
        "label": "$250-300",
        "low": 250,
        "high": 300,
        "asinCount": 345,
        "gmv2026": 2800973,
        "monthlyGmv": 466828.83
      },
      {
        "label": "$300-400",
        "low": 300,
        "high": 400,
        "asinCount": 246,
        "gmv2026": 2070590,
        "monthlyGmv": 345098.33
      },
      {
        "label": "$400-500",
        "low": 400,
        "high": 500,
        "asinCount": 55,
        "gmv2026": 317948,
        "monthlyGmv": 52991.33
      },
      {
        "label": "$500+",
        "low": 500,
        "high": null,
        "asinCount": 88,
        "gmv2026": 1915331,
        "monthlyGmv": 319221.83
      }
    ],
    "groups": []
  },
  "focusTotals": {
    "verifiedAsins": 4949,
    "unresolvedAsins": 51,
    "uniqueMatchedAsins": 3021,
    "publicJoyAsins": 17
  }
};
