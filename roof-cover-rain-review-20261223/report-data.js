window.RAIN_REPORT = {
  "report": {
    "title": "车顶罩淋雨强度与用户漏水关注度评估",
    "analysis_date": "2026-12-23",
    "market": "Amazon US",
    "asin": "B0GGBM465W",
    "review_url": "https://www.amazon.com/product-reviews/B0GGBM465W?sortBy=recent&filterByStar=all_stars&reviewerType=all_reviews&mediaType=all_contents&formatType=current_format&pageNumber=1"
  },
  "test_assessment": {
    "visual_rain_level": "NWS Heavy（大雨）",
    "weather_mapping": "按 NWS 常用降雨强度档位模糊归入 Heavy（大雨），等效区间 >7.62 mm/h（>0.30 in/h）；视觉估计，未经流量校准",
    "confidence": "中高（视觉模糊判断）",
    "leak_level": "S2 局部间断滴漏（初判）",
    "leak_location": "车内前横杆",
    "evidence": [
      "照片出现大面积连续水膜、明显积水、持续滴溅和地面湿痕",
      "视频122显示车顶表面持续受到较强喷淋，形成连续水膜与飞溅",
      "视频12约4.6秒帧可见车内前横杆附近的亮色拉长水滴/水痕",
      "用户说明：“会漏一点水，主要是前面横杆部分滴雨”"
    ],
    "gaps": [
      "没有喷头型号、流量、压力、喷嘴距离与角度",
      "没有车顶集水器测定均匀雨强 mm/h",
      "没有连续测试总时长、喷淋/间歇循环和重复样品",
      "没有滴水量、滴频、作用面积和是否进入座椅/电气件的记录",
      "单段视频5.7–7.1秒，只能作为现场证据片段，不能证明完整测试时长"
    ],
    "post_test_review_trigger": "测试后照片显示多处内饰水滴/湿痕；若确认均由车顶罩进入，应上调至 S3 复核",
    "post_test_interior_evidence": [
      {
        "file": "assets/after-01-windshield-dashboard.jpg",
        "finding": "前挡上沿、顶棚边缘与仪表台可见水滴/湿痕"
      },
      {
        "file": "assets/after-02-console-seats.jpg",
        "finding": "中控台、换挡区、杯架、挡把与座椅表面可见水滴"
      },
      {
        "file": "assets/after-03-steering-dashboard.jpg",
        "finding": "方向盘、组合仪表与仪表台多处水滴/受湿"
      },
      {
        "file": "assets/after-04-rear-seat-floor.jpg",
        "finding": "后排座椅、地面与覆盖物可见水滴"
      },
      {
        "caveat": "需排除侧向喷淋、已拆门或防护覆盖物影响；暂保留 S2 初判并触发 S3 复核"
      }
    ],
    "nws_intensity_estimate": {
      "fuzzy_class": "Heavy",
      "zh": "大雨",
      "indicative_rate": ">0.30 in/h (>7.62 mm/h)",
      "confidence": "中高",
      "nature": "视觉模糊判断，未经喷头流量和雨量计校准",
      "basis": [
        "连续、密集喷淋",
        "车顶罩完整水膜与活跃飞溅",
        "凹处明显汇集",
        "测试后前舱与座椅多处出现水滴/湿痕"
      ]
    }
  },
  "video_metadata": [
    {
      "file": "Video 1",
      "duration_s": 7.13,
      "resolution": "544×960",
      "role": "淋雨后的整车与车内状态；无刻度或流量仪器"
    },
    {
      "file": "Video 2",
      "duration_s": 5.66,
      "resolution": "544×960",
      "role": "车内前横杆近景；约4.6秒可见局部水滴/水痕"
    },
    {
      "file": "Video 3",
      "duration_s": 6.12,
      "resolution": "544×960",
      "role": "车顶罩表面强喷淋近景；连续水膜与飞溅"
    }
  ],
  "amazon_public": {
    "title": "JOYTUTUS Waterproof Sun Shade Top Compatible with Wrangler JL 4-Door 2018-2026 | UV Protection & Noise Reduction Roof Cover | Heavy-Duty Cab Bimini Top for Rain, Sun & Wind | No-Flap",
    "rating": 3.8,
    "ratings_count": 114,
    "date_first_available": "2026-01-12",
    "rating_distribution": {
      "1": 13,
      "2": 13,
      "3": 5,
      "4": 21,
      "5": 48
    },
    "asin_ai_summary": "Customers find this sun shade sturdy with little flapping. Some call it the best product, easy to put on, and well worth it, while others cite poor quality, very poor fitment, and feel it's not worth $70. One notes it shades the cabin well, though another says the sunroof glares. Some find straps easy to use, though one reports they get loose on the highway. One says it keeps the Jeep dry in light rain but another mentions water pooling, and while some say it holds up well, one reports a clip broke within a week.",
    "aspects": [
      {
        "name": "Quality",
        "zh": "品质",
        "mentions": 23,
        "positive": 13,
        "negative": 10,
        "sentiment": "mixed"
      },
      {
        "name": "Fit",
        "zh": "适配",
        "mentions": 19,
        "positive": 11,
        "negative": 8,
        "sentiment": "mixed"
      },
      {
        "name": "Value for money",
        "zh": "性价比",
        "mentions": 12,
        "positive": 8,
        "negative": 4,
        "sentiment": "mixed"
      },
      {
        "name": "Wind resistance",
        "zh": "抗风",
        "mentions": 10,
        "positive": 7,
        "negative": 3,
        "sentiment": "positive"
      },
      {
        "name": "Sun protection",
        "zh": "遮阳",
        "mentions": 10,
        "positive": 4,
        "negative": 6,
        "sentiment": "mixed"
      },
      {
        "name": "Strap adjustment",
        "zh": "绑带调节",
        "mentions": 8,
        "positive": 3,
        "negative": 5,
        "sentiment": "mixed"
      },
      {
        "name": "Water protection",
        "zh": "防水/漏水",
        "mentions": 8,
        "positive": 5,
        "negative": 3,
        "sentiment": "mixed"
      },
      {
        "name": "Durability",
        "zh": "耐用性",
        "mentions": 7,
        "positive": 4,
        "negative": 3,
        "sentiment": "mixed"
      }
    ],
    "water_summary": "Customers note mixed water protection: one finds the cover keeps the jeep dry in light rain, while another reports water pooling by the windows.",
    "water_quotes": [
      {
        "text": "Great for light rain, does pool water by the window. Used for months and held up for day to day....",
        "zh": "小雨可以，但窗边会积水；日常使用数月仍耐用。",
        "signal": "边界/负向"
      },
      {
        "text": "...It collects water on the top. But all in all nice purchase.",
        "zh": "顶部会积水，但总体仍觉得值得买。",
        "signal": "积水/中性"
      },
      {
        "text": "He does keep the rain out but I dont like the wind noise it does in the back. It flaps alot",
        "zh": "确实能挡雨，但后部风噪大、拍动明显。",
        "signal": "挡雨正向"
      },
      {
        "text": "...It does a good job in keeping the main part of the jeep dry in light rain showers....",
        "zh": "小雨天气下，能较好保持车内主要区域干燥。",
        "signal": "挡雨正向"
      }
    ],
    "cross_tag_quote": {
      "text": "Terrible product Ripped when I received the product and did NOT fit the jeep properly Water was all inside my jeep with minor rain...",
      "zh": "到货已撕裂且明显不适配；小雨时车内进水严重。",
      "context": "该引述在 Fit 与 Quality 话题下出现，属于伴随破损/适配失败的严重案例，不能视为正常安装基线，也不能与 Water protection 的3条负向提及重复计数。"
    },
    "listing_claims": [
      "标题使用 Waterproof",
      "五点写明 Water-resistant – Stay Dry in Light Rain",
      "五点写明 keeps the interior completely dry during light rain",
      "同时使用 repels sudden rain showers 与 covers front & rear passenger area; trunk area not covered"
    ],
    "access_scope": "Amazon 公开商品页显示评分分布、AI评论摘要、8个议题及Water protection摘录；评论详情页提示登录后才能查看逐条评论。本报告基于公开可见数据，不是114条正文的穷举编码。"
  },
  "metrics": {
    "water_mentions_per_114_ratings_pct": 7,
    "water_negative_mentions_per_114_ratings_pct": 2.6,
    "negative_share_within_water_pct": 37.5,
    "positive_share_within_water_pct": 62.5,
    "ratings_4_5_pct": 69,
    "ratings_1_2_pct": 26
  },
  "sources": [
    {
      "label": "Amazon 商品页（公开评论摘要与话题）",
      "url": "https://www.amazon.com/dp/B0GGBM465W?th=1&psc=1"
    },
    {
      "label": "用户指定的 Amazon 评论页",
      "url": "https://www.amazon.com/product-reviews/B0GGBM465W?sortBy=recent&filterByStar=all_stars&reviewerType=all_reviews&mediaType=all_contents&formatType=current_format&pageNumber=1"
    },
    {
      "label": "NWS / NOAA ASOS User's Guide",
      "url": "https://www.weather.gov/media/asos/aum-toc.pdf"
    }
  ],
  "weather_frameworks": {
    "nws_rain_intensity": {
      "name": "NWS rainfall intensity observation",
      "reference": "https://www.weather.gov/media/asos/aum-toc.pdf",
      "formal_classes": [
        "Light",
        "Moderate",
        "Heavy"
      ],
      "practical_bands": [
        {
          "band": "Trace",
          "zh": "微量",
          "in_per_hour": "<0.01",
          "mm_per_hour": "<0.25",
          "meaning": "零星湿润，基本不形成连续水流"
        },
        {
          "band": "Light",
          "zh": "小雨",
          "in_per_hour": "0.01–0.10",
          "mm_per_hour": "0.25–2.54",
          "meaning": "雨滴较小，通常不易快速积水"
        },
        {
          "band": "Moderate",
          "zh": "中等雨",
          "in_per_hour": "0.11–0.30",
          "mm_per_hour": "2.79–7.62",
          "meaning": "持续湿润，排水能力开始重要"
        },
        {
          "band": "Heavy",
          "zh": "大雨",
          "in_per_hour": ">0.30",
          "mm_per_hour": ">7.62",
          "meaning": "雨势明显，低洼和排水不良处可能积水"
        }
      ],
      "classification_this_test": "模糊归入 Heavy（大雨）；未经流量校准"
    }
  }
};