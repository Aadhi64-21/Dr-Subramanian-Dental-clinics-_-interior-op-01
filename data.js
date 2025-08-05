var APP_DATA = {
  "scenes": [
    {
      "id": "0-basement",
      "name": "BASEMENT",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.43206122595947605,
        "pitch": -0.1357636956771735,
        "fov": 1.3726308726687002
      },
      "linkHotspots": [
        {
          "yaw": -0.8552052193928823,
          "pitch": -0.15937481143851073,
          "rotation": 0,
          "target": "1-entrance"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-entrance",
      "name": "ENTRANCE",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.024803726337950138,
        "pitch": 0.003271414353665847,
        "fov": 1.3726308726687002
      },
      "linkHotspots": [
        {
          "yaw": 1.527725836756444,
          "pitch": -0.03687192078988666,
          "rotation": 5.497787143782138,
          "target": "6-lobby-ff"
        },
        {
          "yaw": 2.2961159066381924,
          "pitch": -0.007661347294829923,
          "rotation": 4.71238898038469,
          "target": "4-waiting-03"
        },
        {
          "yaw": 2.6654829854867277,
          "pitch": -0.010852347128160744,
          "rotation": 0,
          "target": "5-reception"
        },
        {
          "yaw": 2.8329993093622647,
          "pitch": -0.007953992909776275,
          "rotation": 0,
          "target": "3-waiting-02"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-waiting-01",
      "name": "WAITING 01",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3726308726687002
      },
      "linkHotspots": [
        {
          "yaw": 0.07406725087892951,
          "pitch": 0.035037978052969265,
          "rotation": 0,
          "target": "4-waiting-03"
        },
        {
          "yaw": 0.8989891518777213,
          "pitch": -0.0024307047935359094,
          "rotation": 0,
          "target": "5-reception"
        },
        {
          "yaw": -1.2549598831943403,
          "pitch": -0.02416215882898598,
          "rotation": 0,
          "target": "6-lobby-ff"
        },
        {
          "yaw": -1.968114365098863,
          "pitch": 0.0341822452617393,
          "rotation": 0,
          "target": "1-entrance"
        },
        {
          "yaw": -1.1442333194251475,
          "pitch": 0.2203542546820838,
          "rotation": 3.141592653589793,
          "target": "0-basement"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-waiting-02",
      "name": "WAITING 02",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3726308726687002
      },
      "linkHotspots": [
        {
          "yaw": 0.5874533061971263,
          "pitch": 0.12450402984118725,
          "rotation": 0,
          "target": "4-waiting-03"
        },
        {
          "yaw": 0.8772335519692973,
          "pitch": 0.3789671490626958,
          "rotation": 3.141592653589793,
          "target": "5-reception"
        },
        {
          "yaw": -0.3379993071836651,
          "pitch": 0.06255380422365953,
          "rotation": 0,
          "target": "6-lobby-ff"
        },
        {
          "yaw": -0.7176170583784796,
          "pitch": 0.0499763902928585,
          "rotation": 0,
          "target": "1-entrance"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-waiting-03",
      "name": "WAITING 03",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 1.058163265433933,
        "pitch": 0.02315100489465216,
        "fov": 1.3726308726687002
      },
      "linkHotspots": [
        {
          "yaw": -2.5456940084746122,
          "pitch": -0.0863276468181624,
          "rotation": 9.42477796076938,
          "target": "5-reception"
        },
        {
          "yaw": -1.7055818123359732,
          "pitch": 0.09667869558477449,
          "rotation": 0,
          "target": "3-waiting-02"
        },
        {
          "yaw": -0.8794401575178679,
          "pitch": 0.025518426716953257,
          "rotation": 1.5707963267948966,
          "target": "6-lobby-ff"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-reception",
      "name": "RECEPTION",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.5407621188869491,
        "pitch": -0.0001060625811621918,
        "fov": 1.3726308726687002
      },
      "linkHotspots": [
        {
          "yaw": 1.089384216800216,
          "pitch": -0.17812856001839528,
          "rotation": 1.5707963267948966,
          "target": "4-waiting-03"
        },
        {
          "yaw": -0.3984339814711504,
          "pitch": -0.13867670398886034,
          "rotation": 0,
          "target": "3-waiting-02"
        },
        {
          "yaw": 0.7635201167628587,
          "pitch": -0.12326647427106074,
          "rotation": 0.7853981633974483,
          "target": "6-lobby-ff"
        },
        {
          "yaw": 0.47057952562300187,
          "pitch": -0.1260489995338645,
          "rotation": 0,
          "target": "1-entrance"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-lobby-ff",
      "name": "LOBBY FF",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -1.0931404649073784,
        "pitch": 0.021688177800593067,
        "fov": 1.3726308726687002
      },
      "linkHotspots": [
        {
          "yaw": -1.4547620132733883,
          "pitch": -0.2688445039580909,
          "rotation": 0,
          "target": "9-lobby-sf"
        },
        {
          "yaw": -1.3470183278944567,
          "pitch": 0.29912326042039794,
          "rotation": 3.141592653589793,
          "target": "1-entrance"
        },
        {
          "yaw": -2.5938605704303086,
          "pitch": 0.06471025477149084,
          "rotation": 0,
          "target": "8-pediatric-op"
        },
        {
          "yaw": 0.7948255486974904,
          "pitch": 0.06751411030637655,
          "rotation": 0,
          "target": "7-family-room"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "7-family-room",
      "name": "FAMILY ROOM",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.030692873975262103,
        "pitch": -0.03598817774629026,
        "fov": 1.3726308726687002
      },
      "linkHotspots": [
        {
          "yaw": -3.074552881976894,
          "pitch": 0.03465787739447279,
          "rotation": 0,
          "target": "6-lobby-ff"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "8-pediatric-op",
      "name": "PEDIATRIC OP",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.08499565100842865,
        "pitch": -0.01962848612199508,
        "fov": 1.3726308726687002
      },
      "linkHotspots": [
        {
          "yaw": -2.9837364347880335,
          "pitch": 0.12582108797088765,
          "rotation": 0,
          "target": "6-lobby-ff"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "9-lobby-sf",
      "name": "LOBBY SF",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.19005971961606427,
        "pitch": 0,
        "fov": 1.3726308726687002
      },
      "linkHotspots": [
        {
          "yaw": 1.0472388737063287,
          "pitch": 0.10850431800229288,
          "rotation": 7.853981633974483,
          "target": "10-treatment-op"
        },
        {
          "yaw": 3.0146821795981786,
          "pitch": -0.17855652191724403,
          "rotation": 0,
          "target": "15-md-room"
        },
        {
          "yaw": -2.828234594187318,
          "pitch": 0.5219802181309383,
          "rotation": 3.141592653589793,
          "target": "1-entrance"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "10-treatment-op",
      "name": "TREATMENT OP",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.41566435028259896,
        "pitch": 0.017993560116723373,
        "fov": 1.3726308726687002
      },
      "linkHotspots": [
        {
          "yaw": 2.101026869426211,
          "pitch": 0.028750293755480882,
          "rotation": 5.497787143782138,
          "target": "14-lobby-tf"
        },
        {
          "yaw": 2.9067537014868723,
          "pitch": 0.18493160958685806,
          "rotation": 3.141592653589793,
          "target": "11-treatment-01"
        },
        {
          "yaw": 2.790139047083242,
          "pitch": 0.003474391189397963,
          "rotation": 0,
          "target": "12-treatment-02"
        },
        {
          "yaw": 2.411648179404409,
          "pitch": 0.04268933713516532,
          "rotation": 10.995574287564278,
          "target": "13-treatment-03"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "11-treatment-01",
      "name": "TREATMENT 01",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3726308726687002
      },
      "linkHotspots": [
        {
          "yaw": -0.4697924765055177,
          "pitch": 0.07473012971525783,
          "rotation": 0,
          "target": "10-treatment-op"
        },
        {
          "yaw": 0.29390428822553893,
          "pitch": 0.09317804468712154,
          "rotation": 0,
          "target": "14-lobby-tf"
        },
        {
          "yaw": 1.3939876191451983,
          "pitch": -0.010042800788829354,
          "rotation": 0,
          "target": "13-treatment-03"
        },
        {
          "yaw": 2.4867473282730828,
          "pitch": 0.08767614568753856,
          "rotation": 0,
          "target": "12-treatment-02"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "12-treatment-02",
      "name": "TREATMENT 02",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.3726308726687002
      },
      "linkHotspots": [
        {
          "yaw": -0.7075558655117895,
          "pitch": 0.026705097435462122,
          "rotation": 0,
          "target": "11-treatment-01"
        },
        {
          "yaw": 0.8119015734738255,
          "pitch": -0.017466270260211303,
          "rotation": 0,
          "target": "13-treatment-03"
        },
        {
          "yaw": -0.16257985912465678,
          "pitch": 0.009634481390619953,
          "rotation": 0,
          "target": "14-lobby-tf"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "13-treatment-03",
      "name": "TREATMENT 03",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.8461609123478251,
        "pitch": -0.07204715682311047,
        "fov": 1.3726308726687002
      },
      "linkHotspots": [
        {
          "yaw": 2.69353368185212,
          "pitch": -0.13006391647364524,
          "rotation": 0,
          "target": "13-treatment-03"
        },
        {
          "yaw": -2.454317888345509,
          "pitch": 0.04624495401487039,
          "rotation": 0,
          "target": "11-treatment-01"
        },
        {
          "yaw": -2.3024896763037503,
          "pitch": 0.16302264051324755,
          "rotation": 1.5707963267948966,
          "target": "15-md-room"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "14-lobby-tf",
      "name": "LOBBY TF",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0.11994820070679957,
        "pitch": -0.01892622567218538,
        "fov": 0.9558089629736811
      },
      "linkHotspots": [
        {
          "yaw": -2.6350521993392206,
          "pitch": -0.051783285502093435,
          "rotation": 0,
          "target": "15-md-room"
        },
        {
          "yaw": -1.0833832218130865,
          "pitch": -0.007094683284822878,
          "rotation": 0,
          "target": "1-entrance"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "15-md-room",
      "name": "MD ROOM",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": -0.1558253601821491,
        "pitch": -0.044179111682185024,
        "fov": 1.3726308726687002
      },
      "linkHotspots": [
        {
          "yaw": -3.130178307165135,
          "pitch": 0.039727654922980804,
          "rotation": 4.71238898038469,
          "target": "14-lobby-tf"
        },
        {
          "yaw": -3.1243872521751754,
          "pitch": 0.14954285301299564,
          "rotation": 3.141592653589793,
          "target": "1-entrance"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
