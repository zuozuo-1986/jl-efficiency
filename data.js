window.__SEMS_LOCAL__ = {
  "projects": [
    {
      "id": "DEMO1",
      "name": "示例项目A（省内·移动）",
      "branch": "示例分公司一",
      "city": "郑州",
      "province": "河南",
      "region": "省内",
      "carrier": "移动",
      "revenue": 120,
      "assistants": 4,
      "stockCombo": "已有2个及以上运营商（不含铁塔）",
      "cost": 84,
      "frameworkRate": 0.9,
      "actualHeadcount": 10,
      "hasLocalTeam": true,
      "createdAt": 1767225600000,
      "updatedAt": 1767225600000
    },
    {
      "id": "DEMO2",
      "name": "示例项目B（省内·联通）",
      "branch": "示例分公司二",
      "city": "洛阳",
      "province": "河南",
      "region": "省内",
      "carrier": "联通",
      "revenue": 300,
      "assistants": 3,
      "stockCombo": "仅有1个运营商（非铁塔）",
      "domesticFactor": 0.65,
      "cost": 210,
      "frameworkRate": 0.78,
      "actualHeadcount": 22,
      "hasLocalTeam": true,
      "createdAt": 1767225600000,
      "updatedAt": 1767225600000
    },
    {
      "id": "DEMO3",
      "name": "示例项目C（省内·电信）",
      "branch": "示例分公司三",
      "city": "开封",
      "province": "河南",
      "region": "省内",
      "carrier": "电信",
      "revenue": 200,
      "assistants": 2,
      "stockCombo": "已有铁塔+1个其他运营商",
      "domesticFactor": 0.75,
      "cost": 140,
      "frameworkRate": 0.66,
      "actualHeadcount": 15,
      "hasLocalTeam": true,
      "createdAt": 1767225600000,
      "updatedAt": 1767225600000
    },
    {
      "id": "DEMO4",
      "name": "示例项目D（省内·铁塔）",
      "branch": "示例分公司四",
      "city": "新乡",
      "province": "河南",
      "region": "省内",
      "carrier": "铁塔",
      "revenue": 90,
      "assistants": 1,
      "stockCombo": "仅有铁塔",
      "domesticFactor": 0.85,
      "cost": 63,
      "frameworkRate": 0.72,
      "actualHeadcount": 8,
      "hasLocalTeam": true,
      "createdAt": 1767225600000,
      "updatedAt": 1767225600000
    },
    {
      "id": "DEMO5",
      "name": "示例项目E（省外·移动）",
      "branch": "示例分公司五",
      "city": "安阳",
      "province": "河南",
      "region": "省外",
      "carrier": "移动",
      "revenue": 260,
      "assistants": 5,
      "stockCombo": "无存量（全新区域）",
      "relationType": "发展型",
      "overseasFactor": 0.95,
      "cost": 190,
      "frameworkRate": 0.9,
      "actualHeadcount": 26,
      "hasLocalTeam": false,
      "createdAt": 1767225600000,
      "updatedAt": 1767225600000
    },
    {
      "id": "DEMO6",
      "name": "示例项目F（省外·铁塔·人天）",
      "branch": "示例分公司六",
      "city": "南阳",
      "province": "河南",
      "region": "省外",
      "carrier": "铁塔",
      "revenue": 180,
      "assistants": 1,
      "stockCombo": "仅有铁塔",
      "relationType": "稳定型",
      "overseasFactor": 0.85,
      "manDaySettled": true,
      "manDayHeadcount": 18,
      "cost": 130,
      "frameworkRate": 0.85,
      "actualHeadcount": 18,
      "hasLocalTeam": true,
      "createdAt": 1767225600000,
      "updatedAt": 1767225600000
    }
  ],
  "rules": {
    "productivity": [
      {
        "region": "省内",
        "carrier": "联通",
        "maxRate": 30,
        "minRate": 16.5,
        "note": "省内计收30万最低配1人，最高配1.8人"
      },
      {
        "region": "省内",
        "carrier": "移动",
        "maxRate": 12,
        "minRate": 9.2,
        "note": "省内计收12万最低配1人，最高配1.3人"
      },
      {
        "region": "省内",
        "carrier": "电信",
        "maxRate": 25,
        "minRate": 10,
        "note": "省内计收25万最低配1人，最高配2.5人"
      },
      {
        "region": "省内",
        "carrier": "铁塔",
        "maxRate": 15,
        "minRate": 10,
        "note": "省内计收15万最低配1人，最高配1.5人"
      },
      {
        "region": "省外",
        "carrier": "联通",
        "maxRate": 20,
        "minRate": 15,
        "note": "省外计收20万最低配1人，最高配1.3人"
      },
      {
        "region": "省外",
        "carrier": "移动",
        "maxRate": 10,
        "minRate": 9.2,
        "note": "省外计收10万最低配1人，最高配1.1人"
      },
      {
        "region": "省外",
        "carrier": "电信",
        "maxRate": 20,
        "minRate": 10,
        "note": "省外计收20万最低配1人，最高配2人"
      },
      {
        "region": "省外",
        "carrier": "铁塔",
        "maxRate": 15,
        "minRate": 10,
        "note": "省外计收15万最低配1人，最高配1.5人"
      }
    ],
    "domesticRelation": [
      {
        "carrier": "联通",
        "lower": 0.6,
        "upper": 0.7,
        "note": "可大幅下浮，接近最低配置底线"
      },
      {
        "carrier": "电信",
        "lower": 0.7,
        "upper": 0.8,
        "note": "适度下浮"
      },
      {
        "carrier": "移动",
        "lower": 0.8,
        "upper": 0.9,
        "note": "小幅下浮或不浮"
      },
      {
        "carrier": "铁塔",
        "lower": 0.8,
        "upper": 0.9,
        "note": "小幅下浮或不浮"
      }
    ],
    "overseasRelation": [
      {
        "type": "紧密型",
        "lower": 0.7,
        "upper": 0.8,
        "criteria": "合作10年以上、业务稳定、后评估排名前列",
        "note": "大幅下浮，但略高于省内联通水平"
      },
      {
        "type": "稳定型",
        "lower": 0.8,
        "upper": 0.9,
        "criteria": "合作5-10年、业务量稳定、无有效投诉",
        "note": "适度下浮"
      },
      {
        "type": "发展型",
        "lower": 0.9,
        "upper": 1,
        "criteria": "合作2-5年、新中标区域",
        "note": "小幅下浮或不浮，保障服务质量"
      },
      {
        "type": "风险型",
        "lower": 1,
        "upper": 1,
        "criteria": "有投诉记录、甲方服务标准要求严苛",
        "note": "严格按最高配置限额执行，无任何优化精简"
      }
    ],
    "stockDiscount": [
      {
        "combo": "无存量（全新区域）",
        "newBiz": "任意",
        "factor": 1
      },
      {
        "combo": "仅有1个运营商（非铁塔）",
        "newBiz": "通移电",
        "factor": 0.7
      },
      {
        "combo": "仅有1个运营商（非铁塔）",
        "newBiz": "铁塔",
        "factor": 0.9
      },
      {
        "combo": "仅有铁塔",
        "newBiz": "通移电",
        "factor": 0.9
      },
      {
        "combo": "已有2个及以上运营商（不含铁塔）",
        "newBiz": "通移电",
        "factor": 0.7
      },
      {
        "combo": "已有2个及以上运营商（不含铁塔）",
        "newBiz": "铁塔",
        "factor": 0.8
      },
      {
        "combo": "已有铁塔+1个其他运营商",
        "newBiz": "通移电",
        "factor": 0.8
      },
      {
        "combo": "已有铁塔+2个及以上其他运营商",
        "newBiz": "通移电",
        "factor": 0.7
      }
    ],
    "grossMarginFloor": 0.25,
    "assistantApplyRelation": false,
    "rounding": "round"
  },
  "history": []
};
