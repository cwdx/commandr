#!/usr/bin/env node

// src/main.ts
import { parseArgs } from "node:util";

// node_modules/tui/dist/text/width-data.js
var zeroWidth = [
  768,
  879,
  1155,
  1161,
  1425,
  1469,
  1471,
  1471,
  1473,
  1474,
  1476,
  1477,
  1479,
  1479,
  1536,
  1541,
  1552,
  1562,
  1564,
  1564,
  1611,
  1631,
  1648,
  1648,
  1750,
  1757,
  1759,
  1764,
  1767,
  1768,
  1770,
  1773,
  1807,
  1807,
  1809,
  1809,
  1840,
  1866,
  1958,
  1968,
  2027,
  2035,
  2045,
  2045,
  2070,
  2073,
  2075,
  2083,
  2085,
  2087,
  2089,
  2093,
  2137,
  2139,
  2192,
  2193,
  2199,
  2207,
  2250,
  2306,
  2362,
  2362,
  2364,
  2364,
  2369,
  2376,
  2381,
  2381,
  2385,
  2391,
  2402,
  2403,
  2433,
  2433,
  2492,
  2492,
  2497,
  2500,
  2509,
  2509,
  2530,
  2531,
  2558,
  2558,
  2561,
  2562,
  2620,
  2620,
  2625,
  2626,
  2631,
  2632,
  2635,
  2637,
  2641,
  2641,
  2672,
  2673,
  2677,
  2677,
  2689,
  2690,
  2748,
  2748,
  2753,
  2757,
  2759,
  2760,
  2765,
  2765,
  2786,
  2787,
  2810,
  2815,
  2817,
  2817,
  2876,
  2876,
  2879,
  2879,
  2881,
  2884,
  2893,
  2893,
  2901,
  2902,
  2914,
  2915,
  2946,
  2946,
  3008,
  3008,
  3021,
  3021,
  3072,
  3072,
  3076,
  3076,
  3132,
  3132,
  3134,
  3136,
  3142,
  3144,
  3146,
  3149,
  3157,
  3158,
  3170,
  3171,
  3201,
  3201,
  3260,
  3260,
  3263,
  3263,
  3270,
  3270,
  3276,
  3277,
  3298,
  3299,
  3328,
  3329,
  3387,
  3388,
  3393,
  3396,
  3405,
  3405,
  3426,
  3427,
  3457,
  3457,
  3530,
  3530,
  3538,
  3540,
  3542,
  3542,
  3633,
  3633,
  3636,
  3642,
  3655,
  3662,
  3761,
  3761,
  3764,
  3772,
  3784,
  3790,
  3864,
  3865,
  3893,
  3893,
  3895,
  3895,
  3897,
  3897,
  3953,
  3966,
  3968,
  3972,
  3974,
  3975,
  3981,
  3991,
  3993,
  4028,
  4038,
  4038,
  4141,
  4144,
  4146,
  4151,
  4153,
  4154,
  4157,
  4158,
  4184,
  4185,
  4190,
  4192,
  4209,
  4212,
  4226,
  4226,
  4229,
  4230,
  4237,
  4237,
  4253,
  4253,
  4448,
  4607,
  4957,
  4959,
  5906,
  5908,
  5938,
  5939,
  5970,
  5971,
  6002,
  6003,
  6068,
  6069,
  6071,
  6077,
  6086,
  6086,
  6089,
  6099,
  6109,
  6109,
  6155,
  6159,
  6277,
  6278,
  6313,
  6313,
  6432,
  6434,
  6439,
  6440,
  6450,
  6450,
  6457,
  6459,
  6679,
  6680,
  6683,
  6683,
  6742,
  6742,
  6744,
  6750,
  6752,
  6752,
  6754,
  6754,
  6757,
  6764,
  6771,
  6780,
  6783,
  6783,
  6832,
  6877,
  6880,
  6891,
  6912,
  6915,
  6964,
  6964,
  6966,
  6970,
  6972,
  6972,
  6978,
  6978,
  7019,
  7027,
  7040,
  7041,
  7074,
  7077,
  7080,
  7081,
  7083,
  7085,
  7142,
  7142,
  7144,
  7145,
  7149,
  7149,
  7151,
  7153,
  7212,
  7219,
  7222,
  7223,
  7376,
  7378,
  7380,
  7392,
  7394,
  7400,
  7405,
  7405,
  7412,
  7412,
  7416,
  7417,
  7616,
  7679,
  8203,
  8207,
  8234,
  8238,
  8288,
  8292,
  8294,
  8303,
  8400,
  8432,
  11503,
  11505,
  11647,
  11647,
  11744,
  11775,
  12330,
  12333,
  12441,
  12442,
  42607,
  42610,
  42612,
  42621,
  42654,
  42655,
  42736,
  42737,
  43010,
  43010,
  43014,
  43014,
  43019,
  43019,
  43045,
  43046,
  43052,
  43052,
  43204,
  43205,
  43232,
  43249,
  43263,
  43263,
  43302,
  43309,
  43335,
  43345,
  43392,
  43394,
  43443,
  43443,
  43446,
  43449,
  43452,
  43453,
  43493,
  43493,
  43561,
  43566,
  43569,
  43570,
  43573,
  43574,
  43587,
  43587,
  43596,
  43596,
  43644,
  43644,
  43696,
  43696,
  43698,
  43700,
  43703,
  43704,
  43710,
  43711,
  43713,
  43713,
  43756,
  43757,
  43766,
  43766,
  44005,
  44005,
  44008,
  44008,
  44013,
  44013,
  55216,
  55295,
  64286,
  64286,
  65024,
  65039,
  65056,
  65071,
  65279,
  65279,
  65529,
  65531,
  66045,
  66045,
  66272,
  66272,
  66422,
  66426,
  68097,
  68099,
  68101,
  68102,
  68108,
  68111,
  68152,
  68154,
  68159,
  68159,
  68325,
  68326,
  68900,
  68903,
  68969,
  68973,
  69291,
  69292,
  69370,
  69375,
  69446,
  69456,
  69506,
  69509,
  69633,
  69633,
  69688,
  69702,
  69744,
  69744,
  69747,
  69748,
  69759,
  69761,
  69811,
  69814,
  69817,
  69818,
  69821,
  69821,
  69826,
  69826,
  69837,
  69837,
  69888,
  69890,
  69927,
  69931,
  69933,
  69940,
  70003,
  70003,
  70016,
  70017,
  70070,
  70078,
  70089,
  70092,
  70095,
  70095,
  70191,
  70193,
  70196,
  70196,
  70198,
  70199,
  70206,
  70206,
  70209,
  70209,
  70367,
  70367,
  70371,
  70378,
  70400,
  70401,
  70459,
  70460,
  70464,
  70464,
  70502,
  70508,
  70512,
  70516,
  70587,
  70592,
  70606,
  70606,
  70608,
  70608,
  70610,
  70610,
  70625,
  70626,
  70712,
  70719,
  70722,
  70724,
  70726,
  70726,
  70750,
  70750,
  70835,
  70840,
  70842,
  70842,
  70847,
  70848,
  70850,
  70851,
  71090,
  71093,
  71100,
  71101,
  71103,
  71104,
  71132,
  71133,
  71219,
  71226,
  71229,
  71229,
  71231,
  71232,
  71339,
  71339,
  71341,
  71341,
  71344,
  71349,
  71351,
  71351,
  71453,
  71453,
  71455,
  71455,
  71458,
  71461,
  71463,
  71467,
  71727,
  71735,
  71737,
  71738,
  71995,
  71996,
  71998,
  71998,
  72003,
  72003,
  72148,
  72151,
  72154,
  72155,
  72160,
  72160,
  72193,
  72202,
  72243,
  72248,
  72251,
  72254,
  72263,
  72263,
  72273,
  72278,
  72281,
  72283,
  72330,
  72342,
  72344,
  72345,
  72544,
  72544,
  72546,
  72548,
  72550,
  72550,
  72752,
  72758,
  72760,
  72765,
  72767,
  72767,
  72850,
  72871,
  72874,
  72880,
  72882,
  72883,
  72885,
  72886,
  73009,
  73014,
  73018,
  73018,
  73020,
  73021,
  73023,
  73029,
  73031,
  73031,
  73104,
  73105,
  73109,
  73109,
  73111,
  73111,
  73459,
  73460,
  73472,
  73473,
  73526,
  73530,
  73536,
  73536,
  73538,
  73538,
  73562,
  73562,
  78896,
  78912,
  78919,
  78933,
  90398,
  90409,
  90413,
  90415,
  92912,
  92916,
  92976,
  92982,
  94031,
  94031,
  94095,
  94098,
  94180,
  94180,
  113821,
  113822,
  113824,
  113827,
  118528,
  118573,
  118576,
  118598,
  119143,
  119145,
  119155,
  119170,
  119173,
  119179,
  119210,
  119213,
  119362,
  119364,
  121344,
  121398,
  121403,
  121452,
  121461,
  121461,
  121476,
  121476,
  121499,
  121503,
  121505,
  121519,
  122880,
  122886,
  122888,
  122904,
  122907,
  122913,
  122915,
  122916,
  122918,
  122922,
  123023,
  123023,
  123184,
  123190,
  123566,
  123566,
  123628,
  123631,
  124140,
  124143,
  124398,
  124399,
  124643,
  124643,
  124646,
  124646,
  124654,
  124655,
  124661,
  124661,
  125136,
  125142,
  125252,
  125258,
  917505,
  917505,
  917536,
  917631,
  917760,
  917999
];
var wide = [
  4352,
  4447,
  8986,
  8987,
  9001,
  9002,
  9193,
  9196,
  9200,
  9200,
  9203,
  9203,
  9725,
  9726,
  9748,
  9749,
  9776,
  9783,
  9800,
  9811,
  9855,
  9855,
  9866,
  9871,
  9875,
  9875,
  9889,
  9889,
  9898,
  9899,
  9917,
  9918,
  9924,
  9925,
  9934,
  9934,
  9940,
  9940,
  9962,
  9962,
  9970,
  9971,
  9973,
  9973,
  9978,
  9978,
  9981,
  9981,
  9989,
  9989,
  9994,
  9995,
  10024,
  10024,
  10060,
  10060,
  10062,
  10062,
  10067,
  10069,
  10071,
  10071,
  10133,
  10135,
  10160,
  10160,
  10175,
  10175,
  11035,
  11036,
  11088,
  11088,
  11093,
  11093,
  11904,
  11929,
  11931,
  12019,
  12032,
  12245,
  12272,
  12329,
  12334,
  12350,
  12353,
  12438,
  12443,
  12543,
  12549,
  12591,
  12593,
  12686,
  12688,
  12773,
  12783,
  12830,
  12832,
  12871,
  12880,
  42124,
  42128,
  42182,
  43360,
  43388,
  44032,
  55203,
  63744,
  64255,
  65040,
  65049,
  65072,
  65106,
  65108,
  65126,
  65128,
  65131,
  65281,
  65376,
  65504,
  65510,
  94176,
  94179,
  94192,
  94198,
  94208,
  101589,
  101631,
  101662,
  101760,
  101874,
  110576,
  110579,
  110581,
  110587,
  110589,
  110590,
  110592,
  110882,
  110898,
  110898,
  110928,
  110930,
  110933,
  110933,
  110948,
  110951,
  110960,
  111355,
  119552,
  119638,
  119648,
  119670,
  126980,
  126980,
  127183,
  127183,
  127374,
  127374,
  127377,
  127386,
  127488,
  127490,
  127504,
  127547,
  127552,
  127560,
  127568,
  127569,
  127584,
  127589,
  127744,
  127776,
  127789,
  127797,
  127799,
  127868,
  127870,
  127891,
  127904,
  127946,
  127951,
  127955,
  127968,
  127984,
  127988,
  127988,
  127992,
  128062,
  128064,
  128064,
  128066,
  128252,
  128255,
  128317,
  128331,
  128334,
  128336,
  128359,
  128378,
  128378,
  128405,
  128406,
  128420,
  128420,
  128507,
  128591,
  128640,
  128709,
  128716,
  128716,
  128720,
  128722,
  128725,
  128728,
  128732,
  128735,
  128747,
  128748,
  128756,
  128764,
  128992,
  129003,
  129008,
  129008,
  129292,
  129338,
  129340,
  129349,
  129351,
  129535,
  129648,
  129660,
  129664,
  129674,
  129678,
  129734,
  129736,
  129736,
  129741,
  129756,
  129759,
  129770,
  129775,
  129784,
  131072,
  196605,
  196608,
  262141
];
var ambiguous = [
  161,
  161,
  164,
  164,
  167,
  168,
  170,
  170,
  174,
  174,
  176,
  180,
  182,
  186,
  188,
  191,
  198,
  198,
  208,
  208,
  215,
  216,
  222,
  225,
  230,
  230,
  232,
  234,
  236,
  237,
  240,
  240,
  242,
  243,
  247,
  250,
  252,
  252,
  254,
  254,
  257,
  257,
  273,
  273,
  275,
  275,
  283,
  283,
  294,
  295,
  299,
  299,
  305,
  307,
  312,
  312,
  319,
  322,
  324,
  324,
  328,
  331,
  333,
  333,
  338,
  339,
  358,
  359,
  363,
  363,
  462,
  462,
  464,
  464,
  466,
  466,
  468,
  468,
  470,
  470,
  472,
  472,
  474,
  474,
  476,
  476,
  593,
  593,
  609,
  609,
  708,
  708,
  711,
  711,
  713,
  715,
  717,
  717,
  720,
  720,
  728,
  731,
  733,
  733,
  735,
  735,
  913,
  929,
  931,
  937,
  945,
  961,
  963,
  969,
  1025,
  1025,
  1040,
  1103,
  1105,
  1105,
  8208,
  8208,
  8211,
  8214,
  8216,
  8217,
  8220,
  8221,
  8224,
  8226,
  8228,
  8231,
  8240,
  8240,
  8242,
  8243,
  8245,
  8245,
  8251,
  8251,
  8254,
  8254,
  8308,
  8308,
  8319,
  8319,
  8321,
  8324,
  8364,
  8364,
  8451,
  8451,
  8453,
  8453,
  8457,
  8457,
  8467,
  8467,
  8470,
  8470,
  8481,
  8482,
  8486,
  8486,
  8491,
  8491,
  8531,
  8532,
  8539,
  8542,
  8544,
  8555,
  8560,
  8569,
  8585,
  8585,
  8592,
  8601,
  8632,
  8633,
  8658,
  8658,
  8660,
  8660,
  8679,
  8679,
  8704,
  8704,
  8706,
  8707,
  8711,
  8712,
  8715,
  8715,
  8719,
  8719,
  8721,
  8721,
  8725,
  8725,
  8730,
  8730,
  8733,
  8736,
  8739,
  8739,
  8741,
  8741,
  8743,
  8748,
  8750,
  8750,
  8756,
  8759,
  8764,
  8765,
  8776,
  8776,
  8780,
  8780,
  8786,
  8786,
  8800,
  8801,
  8804,
  8807,
  8810,
  8811,
  8814,
  8815,
  8834,
  8835,
  8838,
  8839,
  8853,
  8853,
  8857,
  8857,
  8869,
  8869,
  8895,
  8895,
  8978,
  8978,
  9312,
  9449,
  9451,
  9547,
  9552,
  9587,
  9600,
  9615,
  9618,
  9621,
  9632,
  9633,
  9635,
  9641,
  9650,
  9651,
  9654,
  9655,
  9660,
  9661,
  9664,
  9665,
  9670,
  9672,
  9675,
  9675,
  9678,
  9681,
  9698,
  9701,
  9711,
  9711,
  9733,
  9734,
  9737,
  9737,
  9742,
  9743,
  9756,
  9756,
  9758,
  9758,
  9792,
  9792,
  9794,
  9794,
  9824,
  9825,
  9827,
  9829,
  9831,
  9834,
  9836,
  9837,
  9839,
  9839,
  9886,
  9887,
  9919,
  9919,
  9926,
  9933,
  9935,
  9939,
  9941,
  9953,
  9955,
  9955,
  9960,
  9961,
  9963,
  9969,
  9972,
  9972,
  9974,
  9977,
  9979,
  9980,
  9982,
  9983,
  10045,
  10045,
  10102,
  10111,
  11094,
  11097,
  12872,
  12879,
  57344,
  63743,
  65533,
  65533,
  127232,
  127242,
  127248,
  127277,
  127280,
  127337,
  127344,
  127373,
  127375,
  127376,
  127387,
  127404,
  983040,
  1048573,
  1048576,
  1114109
];
var pictographic = [
  169,
  169,
  174,
  174,
  8252,
  8252,
  8265,
  8265,
  8482,
  8482,
  8505,
  8505,
  8596,
  8601,
  8617,
  8618,
  8986,
  8987,
  9e3,
  9e3,
  9167,
  9167,
  9193,
  9203,
  9208,
  9210,
  9410,
  9410,
  9642,
  9643,
  9654,
  9654,
  9664,
  9664,
  9723,
  9726,
  9728,
  9732,
  9742,
  9742,
  9745,
  9745,
  9748,
  9749,
  9752,
  9752,
  9757,
  9757,
  9760,
  9760,
  9762,
  9763,
  9766,
  9766,
  9770,
  9770,
  9774,
  9775,
  9784,
  9786,
  9792,
  9792,
  9794,
  9794,
  9800,
  9811,
  9823,
  9824,
  9827,
  9827,
  9829,
  9830,
  9832,
  9832,
  9851,
  9851,
  9854,
  9855,
  9874,
  9879,
  9881,
  9881,
  9883,
  9884,
  9888,
  9889,
  9895,
  9895,
  9898,
  9899,
  9904,
  9905,
  9917,
  9918,
  9924,
  9925,
  9928,
  9928,
  9934,
  9935,
  9937,
  9937,
  9939,
  9940,
  9961,
  9962,
  9968,
  9973,
  9975,
  9978,
  9981,
  9981,
  9986,
  9986,
  9989,
  9989,
  9992,
  9997,
  9999,
  9999,
  10002,
  10002,
  10004,
  10004,
  10006,
  10006,
  10013,
  10013,
  10017,
  10017,
  10024,
  10024,
  10035,
  10036,
  10052,
  10052,
  10055,
  10055,
  10060,
  10060,
  10062,
  10062,
  10067,
  10069,
  10071,
  10071,
  10083,
  10084,
  10133,
  10135,
  10145,
  10145,
  10160,
  10160,
  10175,
  10175,
  10548,
  10549,
  11013,
  11015,
  11035,
  11036,
  11088,
  11088,
  11093,
  11093,
  12336,
  12336,
  12349,
  12349,
  12951,
  12951,
  12953,
  12953,
  126980,
  126980,
  127020,
  127023,
  127124,
  127135,
  127151,
  127152,
  127168,
  127168,
  127183,
  127184,
  127222,
  127231,
  127344,
  127345,
  127358,
  127359,
  127374,
  127374,
  127377,
  127386,
  127406,
  127461,
  127489,
  127503,
  127514,
  127514,
  127535,
  127535,
  127538,
  127546,
  127548,
  127551,
  127561,
  127583,
  127590,
  127777,
  127780,
  127891,
  127894,
  127895,
  127897,
  127899,
  127902,
  127984,
  127987,
  127989,
  127991,
  127994,
  128e3,
  128253,
  128255,
  128317,
  128329,
  128334,
  128336,
  128359,
  128367,
  128368,
  128371,
  128378,
  128391,
  128391,
  128394,
  128397,
  128400,
  128400,
  128405,
  128406,
  128420,
  128421,
  128424,
  128424,
  128433,
  128434,
  128444,
  128444,
  128450,
  128452,
  128465,
  128467,
  128476,
  128478,
  128481,
  128481,
  128483,
  128483,
  128488,
  128488,
  128495,
  128495,
  128499,
  128499,
  128506,
  128591,
  128640,
  128709,
  128715,
  128722,
  128725,
  128741,
  128745,
  128745,
  128747,
  128752,
  128755,
  128767,
  128986,
  129023,
  129036,
  129039,
  129096,
  129103,
  129114,
  129119,
  129160,
  129167,
  129198,
  129199,
  129212,
  129215,
  129218,
  129231,
  129241,
  129279,
  129292,
  129338,
  129340,
  129349,
  129351,
  129535,
  129624,
  129631,
  129646,
  129791,
  130048,
  131069
];

// node_modules/tui/dist/text/width.js
var ZERO = 0;
var NARROW = 1;
var WIDE = 2;
var AMBIGUOUS = 3;
var PICTOGRAPHIC = 4;
var plane = new Uint8Array(65536).fill(NARROW);
var astralStarts = [];
var astralEnds = [];
var astralKinds = [];
function mark(table, kind, astral) {
  for (let index = 0; index < table.length; index += 2) {
    const start = table[index] | 0;
    const end = table[index + 1] | 0;
    for (let point = start; point <= Math.min(end, 65535); point++) {
      plane[point] = kind === PICTOGRAPHIC ? plane[point] | PICTOGRAPHIC : kind;
    }
    if (end > 65535) {
      astral.push({ start: Math.max(start, 65536), end, kind });
    }
  }
}
function build() {
  const astral = [];
  mark(ambiguous, AMBIGUOUS, astral);
  mark(wide, WIDE, astral);
  mark(zeroWidth, ZERO, astral);
  const flags = [];
  mark(pictographic, PICTOGRAPHIC, flags);
  const bounds = /* @__PURE__ */ new Set();
  for (const range of [...astral, ...flags]) {
    bounds.add(range.start);
    bounds.add(range.end + 1);
  }
  const points = [...bounds].toSorted((a, b) => a - b);
  for (let index = 0; index < points.length - 1; index++) {
    const start = points[index] | 0;
    const end = points[index + 1] - 1 | 0;
    let kind = NARROW;
    for (const range of astral) {
      if (range.start <= start && end <= range.end) {
        kind = range.kind;
      }
    }
    for (const range of flags) {
      if (range.start <= start && end <= range.end) {
        kind |= PICTOGRAPHIC;
      }
    }
    if (kind !== NARROW) {
      astralStarts.push(start);
      astralEnds.push(end);
      astralKinds.push(kind);
    }
  }
}
build();
function kindOf(codePoint) {
  if (codePoint < 65536) {
    return plane[codePoint] | 0;
  }
  let low = 0;
  let high = astralStarts.length - 1;
  while (low <= high) {
    const middle = low + high >> 1;
    if (codePoint < astralStarts[middle]) {
      high = middle - 1;
    } else if (codePoint > astralEnds[middle]) {
      low = middle + 1;
    } else {
      return astralKinds[middle] | 0;
    }
  }
  return NARROW;
}
function pointWidth(codePoint, ambiguousWidth) {
  const kind = kindOf(codePoint) & 3;
  if (kind === AMBIGUOUS) {
    return ambiguousWidth;
  }
  return kind;
}
function isPictographic(codePoint) {
  return (kindOf(codePoint) & PICTOGRAPHIC) !== 0;
}
function isRegionalIndicator(codePoint) {
  return codePoint >= 127462 && codePoint <= 127487;
}

// node_modules/tui/dist/text/text.js
var ZWJ = 8205;
var VS15 = 65038;
var VS16 = 65039;
var KEYCAP = 8419;
function isControl(codePoint) {
  return codePoint < 32 || codePoint >= 127 && codePoint <= 159;
}
function isSkinTone(codePoint) {
  return codePoint >= 127995 && codePoint <= 127999;
}
function isKeycapBase(codePoint) {
  return codePoint >= 48 && codePoint <= 57 || codePoint === 35 || codePoint === 42;
}
function sizeOf(codePoint) {
  return codePoint > 65535 ? 2 : 1;
}
function scan(text2, index, ambiguousWidth) {
  const first = text2.charCodeAt(index);
  if (first >= 32 && first < 127) {
    const next = index + 1 < text2.length ? text2.charCodeAt(index + 1) : 0;
    if (next < 768) {
      return (index + 1) * 4 + 1;
    }
  }
  if (first >= 160 && (first < 55296 || first > 57343)) {
    const following = index + 1 < text2.length ? text2.charCodeAt(index + 1) : 32;
    if ((following < 55296 || following > 57343) && pointWidth(following, 1) !== 0) {
      return (index + 1) * 4 + pointWidth(first, ambiguousWidth);
    }
  }
  return scanCluster(text2, index, ambiguousWidth);
}
function scanCluster(text2, index, ambiguousWidth) {
  const base = text2.codePointAt(index) ?? 0;
  let end = index + sizeOf(base);
  if (isControl(base)) {
    return end * 4 + 1;
  }
  let width = pointWidth(base, ambiguousWidth);
  const emoji = isPictographic(base);
  if (isRegionalIndicator(base)) {
    const next = text2.codePointAt(end) ?? 0;
    if (isRegionalIndicator(next)) {
      return (end + 2) * 4 + 2;
    }
    return end * 4 + width;
  }
  while (end < text2.length) {
    const next = text2.codePointAt(end) ?? 0;
    if (next === VS16) {
      if (emoji) {
        width = 2;
      }
    } else if (next === VS15) {
      if (emoji) {
        width = 1;
      }
    } else if (next === KEYCAP) {
      if (isKeycapBase(base)) {
        width = 2;
      }
    } else if (next === ZWJ) {
      const joined = text2.codePointAt(end + 1) ?? 0;
      if (emoji && isPictographic(joined)) {
        width = 2;
        end += 1 + sizeOf(joined);
        continue;
      }
    } else if (isSkinTone(next)) {
      if (!emoji) {
        break;
      }
      width = 2;
    } else if (pointWidth(next, 1) !== 0 || isControl(next)) {
      break;
    }
    end += sizeOf(next);
  }
  return end * 4 + width;
}
function clusterEnd(packed) {
  return packed >> 2;
}
function clusterWidth(packed) {
  return packed & 3;
}
function isBreakingSpace(char) {
  return char === " " || char === "	" || char === "\n" || char === "\r";
}
function isCjkLetter(codePoint) {
  return codePoint >= 12353 && codePoint <= 12447 || codePoint >= 12449 && codePoint <= 12543 || codePoint >= 12784 && codePoint <= 12799 || codePoint >= 13312 && codePoint <= 19903 || codePoint >= 19968 && codePoint <= 40959 || codePoint >= 63744 && codePoint <= 64255 || codePoint >= 65382 && codePoint <= 65437 || codePoint >= 110592 && codePoint <= 110847 || codePoint >= 131072 && codePoint <= 262143;
}
function isClosing(codePoint) {
  switch (codePoint) {
    case 33:
    case 41:
    case 44:
    case 46:
    case 47:
    case 58:
    case 59:
    case 63:
    case 93:
    case 125:
    case 12289:
    case 12290:
    case 12293:
    case 12297:
    case 12299:
    case 12301:
    case 12303:
    case 12305:
    case 12309:
    case 12311:
    case 12313:
    case 12315:
    case 12316:
    case 12318:
    case 12319:
    case 12336:
    case 12337:
    case 12338:
    case 12339:
    case 12340:
    case 12341:
    case 12347:
    case 12349:
    case 12353:
    case 12355:
    case 12357:
    case 12359:
    case 12361:
    case 12387:
    case 12419:
    case 12421:
    case 12423:
    case 12430:
    case 12437:
    case 12438:
    case 12443:
    case 12444:
    case 12445:
    case 12446:
    case 12448:
    case 12449:
    case 12451:
    case 12453:
    case 12455:
    case 12457:
    case 12483:
    case 12515:
    case 12517:
    case 12519:
    case 12526:
    case 12533:
    case 12534:
    case 12539:
    case 12540:
    case 12541:
    case 12542:
    case 8217:
    case 8221:
    case 8229:
    case 8230:
    case 8252:
    case 8263:
    case 8264:
    case 8265:
    case 65281:
    case 65289:
    case 65292:
    case 65294:
    case 65306:
    case 65307:
    case 65311:
    case 65341:
    case 65373:
    case 65376:
    case 65377:
    case 65379:
    case 65380:
    case 65381:
    case 65383:
    case 65384:
    case 65385:
    case 65386:
    case 65387:
    case 65388:
    case 65389:
    case 65390:
    case 65391:
    case 65392:
    case 65438:
    case 65439:
      return true;
    default:
      return false;
  }
}
function isOpening(codePoint) {
  switch (codePoint) {
    case 40:
    case 91:
    case 123:
    case 8216:
    case 8220:
    case 8222:
    case 12296:
    case 12298:
    case 12300:
    case 12302:
    case 12304:
    case 12308:
    case 12310:
    case 12312:
    case 12314:
    case 12317:
    case 65288:
    case 65339:
    case 65371:
    case 65375:
    case 65378:
      return true;
    default:
      return false;
  }
}
function isGlue(codePoint) {
  return codePoint === 160 || codePoint === 8239 || codePoint === 8288 || codePoint === 65279;
}
function breaksBetweenCodes(first, last, next) {
  if (first < 128 && last < 128 && next < 128) {
    return false;
  }
  if (isGlue(first) || isGlue(last) || isGlue(next) || last === 8205 || next === 8205) {
    return false;
  }
  if (!isCjkLetter(first) && !isCjkLetter(next)) {
    return false;
  }
  return !isClosing(next) && !isOpening(first);
}
function breaksBetween(before, after) {
  const first = before.codePointAt(0) ?? 0;
  const last = before.length > 0 ? before.charCodeAt(before.length - 1) : 0;
  const next = after.codePointAt(0) ?? 0;
  return breaksBetweenCodes(first, last, next);
}
function widthOf(text2, ambiguousWidth = 1) {
  let width = 0;
  let index = 0;
  while (index < text2.length) {
    const packed = scan(text2, index, ambiguousWidth);
    width += clusterWidth(packed);
    index = clusterEnd(packed);
  }
  return width;
}
function wrap(text2, columns, ambiguousWidth = 1) {
  if (text2 === "") {
    return [];
  }
  const room2 = Math.max(1, columns);
  const lines = [];
  for (const paragraph of text2.split("\n")) {
    let line = "";
    let used = 0;
    let breakAt = 0;
    let breakUsed = 0;
    let previous = "";
    let index = 0;
    while (index < paragraph.length) {
      const packed = scan(paragraph, index, ambiguousWidth);
      const end = clusterEnd(packed);
      const cluster = paragraph.slice(index, end);
      index = end;
      if (isBreakingSpace(cluster)) {
        if (used + 1 > room2) {
          lines.push(line);
          line = "";
          used = 0;
          breakAt = 0;
          previous = "";
          continue;
        }
        line += " ";
        used += 1;
        breakAt = line.length;
        breakUsed = used;
        previous = "";
        continue;
      }
      const width = clusterWidth(packed);
      if (used > 0 && breaksBetween(previous, cluster)) {
        breakAt = line.length;
        breakUsed = used;
      }
      previous = cluster;
      if (used + width > room2 && breakAt > 0) {
        lines.push(line.slice(0, breakAt).trimEnd());
        line = line.slice(breakAt);
        used -= breakUsed;
        breakAt = 0;
      }
      if (used + width > room2 && used > 0) {
        lines.push(line);
        line = "";
        used = 0;
      }
      line += cluster;
      used += width;
    }
    lines.push(line.trimEnd());
  }
  return lines;
}
function truncate(text2, columns, ellipsis = "\u2026", ambiguousWidth = 1) {
  if (widthOf(text2, ambiguousWidth) <= columns) {
    return text2;
  }
  const room2 = columns - widthOf(ellipsis, ambiguousWidth);
  if (room2 < 0) {
    return "";
  }
  let used = 0;
  let index = 0;
  while (index < text2.length) {
    const packed = scan(text2, index, ambiguousWidth);
    if (used + clusterWidth(packed) > room2) {
      break;
    }
    used += clusterWidth(packed);
    index = clusterEnd(packed);
  }
  return text2.slice(0, index) + ellipsis;
}

// node_modules/tui/dist/cells/cells.js
var SPACE = 32;
var CLUSTER = 2147483648;
var CONTINUATION = 0;
function createCells(columns, rows) {
  const size = Math.max(0, columns) * Math.max(0, rows);
  const cells2 = {
    columns: Math.max(0, columns) | 0,
    rows: Math.max(0, rows) | 0,
    chars: new Uint32Array(size).fill(SPACE),
    styles: new Uint32Array(size),
    widths: new Uint8Array(size).fill(1),
    clusters: [],
    ambiguousWidth: 1
  };
  return cells2;
}
function pictureOf(codePoint) {
  if (codePoint === 9) {
    return SPACE;
  }
  if (codePoint < 32) {
    return 9216 + codePoint;
  }
  if (codePoint === 127) {
    return 9249;
  }
  return 65533;
}
function blank(cells2, at, style) {
  cells2.chars[at] = SPACE;
  cells2.widths[at] = 1;
  cells2.styles[at] = style;
}
function release(cells2, at, rowStart, rowEnd) {
  if (cells2.widths[at] === 0 && at > rowStart) {
    blank(cells2, at - 1, cells2.styles[at - 1]);
  }
  if (cells2.widths[at] === 2 && at + 1 < rowEnd) {
    blank(cells2, at + 1, cells2.styles[at + 1]);
  }
}
function write(cells2, x, y, text2, style = 0, right = cells2.columns, left = 0) {
  let column = x | 0;
  const row = y | 0;
  const edge = Math.min(right | 0, cells2.columns);
  const origin = Math.max(left | 0, 0);
  if (row < 0 || row >= cells2.rows || column >= edge) {
    return column;
  }
  const rowStart = row * cells2.columns;
  const rowEnd = rowStart + cells2.columns;
  const chars = cells2.chars;
  const widths = cells2.widths;
  const styles = cells2.styles;
  const length = text2.length;
  let index = 0;
  while (index < length && column < edge) {
    const unit = text2.charCodeAt(index);
    if (unit >= 32 && unit < 127 && column >= origin && (index + 1 === length || text2.charCodeAt(index + 1) < 128)) {
      const at2 = rowStart + column;
      if (widths[at2] !== 1) {
        release(cells2, at2, rowStart, rowEnd);
      }
      chars[at2] = unit;
      widths[at2] = 1;
      styles[at2] = style;
      column++;
      index++;
      continue;
    }
    const packed = scan(text2, index, cells2.ambiguousWidth);
    const end = clusterEnd(packed);
    const width = clusterWidth(packed);
    const start = index;
    index = end;
    if (width === 0) {
      continue;
    }
    if (column < origin) {
      column += width;
      continue;
    }
    const at = rowStart + column;
    if (column + width > edge) {
      release(cells2, at, rowStart, rowEnd);
      blank(cells2, at, style);
      column = edge;
      break;
    }
    if (cells2.widths[at] !== 1) {
      release(cells2, at, rowStart, rowEnd);
    }
    if (end === start + 1 && unit >= 32 && unit < 127) {
      cells2.chars[at] = unit;
      cells2.widths[at] = 1;
      cells2.styles[at] = style;
      column += 1;
      continue;
    }
    const codePoint = text2.codePointAt(start) ?? SPACE;
    if (end - start === (codePoint > 65535 ? 2 : 1)) {
      cells2.chars[at] = isControl(codePoint) ? pictureOf(codePoint) : codePoint;
    } else {
      cells2.chars[at] = (CLUSTER | cells2.clusters.length) >>> 0;
      cells2.clusters.push(text2.slice(start, end));
    }
    cells2.widths[at] = width;
    cells2.styles[at] = style;
    if (width === 2) {
      if (cells2.widths[at + 1] !== 1) {
        release(cells2, at + 1, rowStart, rowEnd);
      }
      cells2.chars[at + 1] = CONTINUATION;
      cells2.widths[at + 1] = 0;
      cells2.styles[at + 1] = style;
    }
    column += width;
  }
  return column;
}
function setCell(cells2, x, y, codePoint, style = 0) {
  const column = x | 0;
  const row = y | 0;
  if (column < 0 || row < 0 || column >= cells2.columns || row >= cells2.rows) {
    return;
  }
  const rowStart = row * cells2.columns;
  const at = rowStart + column;
  if (cells2.widths[at] !== 1) {
    release(cells2, at, rowStart, rowStart + cells2.columns);
  }
  cells2.chars[at] = isControl(codePoint) ? pictureOf(codePoint) : codePoint;
  cells2.widths[at] = 1;
  cells2.styles[at] = style;
}
function fill(cells2, rect, style = 0) {
  const left = Math.max(0, rect.x | 0);
  const top = Math.max(0, rect.y | 0);
  const right = Math.min(cells2.columns, rect.x + rect.columns | 0);
  const bottom = Math.min(cells2.rows, rect.y + rect.rows | 0);
  for (let row = top; row < bottom; row++) {
    const rowStart = row * cells2.columns;
    if (left < right) {
      release(cells2, rowStart + left, rowStart, rowStart + cells2.columns);
      release(cells2, rowStart + right - 1, rowStart, rowStart + cells2.columns);
    }
    for (let column = left; column < right; column++) {
      blank(cells2, rowStart + column, style);
    }
  }
}
function clear(cells2) {
  cells2.chars.fill(SPACE);
  cells2.styles.fill(0);
  cells2.widths.fill(1);
  cells2.clusters.length = 0;
}
function cellText(cells2, at) {
  if (cells2.widths[at] === 0) {
    return "";
  }
  const value = cells2.chars[at] ?? 32;
  return value >= CLUSTER ? cells2.clusters[value - CLUSTER] ?? "" : String.fromCodePoint(value);
}
function rowText(cells2, y) {
  let text2 = "";
  const rowStart = (y | 0) * cells2.columns;
  for (let column = 0; column < cells2.columns; column++) {
    text2 += cellText(cells2, rowStart + column);
  }
  return text2;
}

// node_modules/tui/dist/cells/style.js
var BOLD = 1;
var DIM = 2;
var ITALIC = 4;
var UNDERLINE = 8;
var INVERSE = 16;
var STRIKETHROUGH = 32;
var DEFAULT_COLOR = -1;
var RGB = 16777216;
var PACKED = 2147483648;
function unpack(value) {
  const red = value >> 10 & 31;
  const green = value >> 5 & 31;
  const blue = value & 31;
  return (red << 3 | red >> 2) << 16 | (green << 3 | green >> 2) << 8 | blue << 3 | blue >> 2;
}
function packedColor(id, background) {
  return unpack(background ? id & 32767 : id >>> 15 & 32767);
}
function hexDigit(code) {
  if (code >= 48 && code <= 57) {
    return code - 48;
  }
  if (code >= 97 && code <= 102) {
    return code - 87;
  }
  if (code >= 65 && code <= 70) {
    return code - 55;
  }
  return -1;
}
function colorOf(color) {
  if (color === void 0 || color === "default") {
    return DEFAULT_COLOR;
  }
  if (typeof color === "number") {
    return Math.max(0, Math.min(255, color | 0));
  }
  if (color.length !== 7) {
    return DEFAULT_COLOR;
  }
  let value = 0;
  for (let index = 1; index < 7; index++) {
    const digit = hexDigit(color.charCodeAt(index));
    if (digit < 0) {
      return DEFAULT_COLOR;
    }
    value = value * 16 + digit;
  }
  return RGB | value;
}
function level(value, threshold) {
  return Math.min(31, Math.floor((value & 255) * 31 / 255 + threshold));
}
function rgb(fg, bg, fgThreshold = 0.5, bgThreshold = 0.5) {
  return (PACKED | level(fg >> 16, fgThreshold) << 25 | level(fg >> 8, fgThreshold) << 20 | level(fg, fgThreshold) << 15 | level(bg >> 16, bgThreshold) << 10 | level(bg >> 8, bgThreshold) << 5 | level(bg, bgThreshold)) >>> 0;
}
function createStyles() {
  const foregrounds = [DEFAULT_COLOR];
  const backgrounds = [DEFAULT_COLOR];
  const attributes = [0];
  const links = [""];
  const linkIds = /* @__PURE__ */ new Map([["", 0]]);
  const linkUrls = [""];
  const tables = [/* @__PURE__ */ new Map([[0, 0]])];
  function linkOf(url) {
    if (!url) {
      return 0;
    }
    const known = linkIds.get(url);
    if (known !== void 0) {
      return known;
    }
    let clean2 = "";
    for (let index = 0; index < url.length; index++) {
      const code = url.charCodeAt(index);
      if (code >= 32 && code !== 127 && !(code >= 128 && code < 160)) {
        clean2 += url[index] ?? "";
      }
    }
    const id = linkUrls.length;
    linkUrls.push(clean2);
    linkIds.set(url, id);
    return id;
  }
  function idOf(fg, bg, attrs, link = 0) {
    const slot = attrs + link * 64;
    let table = tables[slot];
    if (!table) {
      table = /* @__PURE__ */ new Map();
      tables[slot] = table;
    }
    const key2 = (fg + 1) * 67108864 + (bg + 1);
    const known = table.get(key2);
    if (known !== void 0) {
      return known;
    }
    const id = foregrounds.length;
    foregrounds.push(fg);
    backgrounds.push(bg);
    attributes.push(attrs);
    links.push(linkUrls[link] ?? "");
    table.set(key2, id);
    return id;
  }
  function style(input) {
    const attrs = (input.bold ? BOLD : 0) | (input.dim ? DIM : 0) | (input.italic ? ITALIC : 0) | (input.underline ? UNDERLINE : 0) | (input.inverse ? INVERSE : 0) | (input.strikethrough ? STRIKETHROUGH : 0);
    return idOf(colorOf(input.fg), colorOf(input.bg), attrs, linkOf(input.link));
  }
  function colors(fg, bg) {
    return idOf(fg < 0 ? DEFAULT_COLOR : RGB | fg & 16777215, bg < 0 ? DEFAULT_COLOR : RGB | bg & 16777215, 0);
  }
  return { attributes, backgrounds, colors, foregrounds, links, rgb, style };
}

// node_modules/tui/dist/cells/renderer.js
var GAP = 4;
function createOutput() {
  const out = { bytes: new Uint8Array(64 * 1024), length: 0 };
  return out;
}
function room(out, more) {
  if (out.length + more <= out.bytes.length) {
    return;
  }
  const grown = new Uint8Array(Math.max(out.bytes.length * 2, out.length + more));
  grown.set(out.bytes.subarray(0, out.length));
  out.bytes = grown;
}
function writeAscii(out, value) {
  room(out, value.length);
  const bytes = out.bytes;
  let length = out.length;
  for (let index = 0; index < value.length; index++) {
    bytes[length++] = value.charCodeAt(index);
  }
  out.length = length;
}
function writeNumber(out, value) {
  room(out, 10);
  const bytes = out.bytes;
  if (value === 0) {
    bytes[out.length++] = 48;
    return;
  }
  let divisor = 1;
  while (divisor * 10 <= value) {
    divisor *= 10;
  }
  let length = out.length;
  while (divisor > 0) {
    bytes[length++] = 48 + (value / divisor | 0) % 10;
    divisor = divisor / 10 | 0;
  }
  out.length = length;
}
function writeCodePoint(out, value) {
  room(out, 4);
  const bytes = out.bytes;
  let length = out.length;
  if (value < 128) {
    bytes[length++] = value;
  } else if (value < 2048) {
    bytes[length++] = 192 | value >> 6;
    bytes[length++] = 128 | value & 63;
  } else if (value < 65536) {
    bytes[length++] = 224 | value >> 12;
    bytes[length++] = 128 | value >> 6 & 63;
    bytes[length++] = 128 | value & 63;
  } else {
    bytes[length++] = 240 | value >> 18;
    bytes[length++] = 128 | value >> 12 & 63;
    bytes[length++] = 128 | value >> 6 & 63;
    bytes[length++] = 128 | value & 63;
  }
  out.length = length;
}
function writeText(out, value) {
  for (let index = 0; index < value.length; ) {
    const point = value.codePointAt(index) ?? 32;
    writeCodePoint(out, point);
    index += point > 65535 ? 2 : 1;
  }
}
var cube = [0, 95, 135, 175, 215, 255];
function nearestLevel(value) {
  let best = 0;
  for (let index = 1; index < 6; index++) {
    if (Math.abs(cube[index] - value) < Math.abs(cube[best] - value)) {
      best = index;
    }
  }
  return best;
}
function rgbTo256(rgb4) {
  const red = rgb4 >> 16 & 255;
  const green = rgb4 >> 8 & 255;
  const blue = rgb4 & 255;
  const r = nearestLevel(red);
  const g = nearestLevel(green);
  const b = nearestLevel(blue);
  const cubeIndex = 16 + 36 * r + 6 * g + b;
  const cubeDistance = (cube[r] - red) ** 2 + (cube[g] - green) ** 2 + (cube[b] - blue) ** 2;
  const gray = Math.max(0, Math.min(23, Math.round(((red + green + blue) / 3 - 8) / 10)));
  const level2 = 8 + gray * 10;
  const grayDistance = (level2 - red) ** 2 + (level2 - green) ** 2 + (level2 - blue) ** 2;
  return grayDistance < cubeDistance ? 232 + gray : cubeIndex;
}
var basic = [
  0,
  8388608,
  32768,
  8421376,
  128,
  8388736,
  32896,
  12632256,
  8421504,
  16711680,
  65280,
  16776960,
  255,
  16711935,
  65535,
  16777215
];
function rgbOfIndex(index) {
  if (index < 16) {
    return basic[index];
  }
  if (index >= 232) {
    const level2 = 8 + (index - 232) * 10;
    return level2 << 16 | level2 << 8 | level2;
  }
  const value = index - 16;
  return cube[value / 36 | 0] << 16 | cube[(value / 6 | 0) % 6] << 8 | cube[value % 6];
}
function rgbTo16(rgb4) {
  let best = 0;
  let bestDistance = Infinity;
  for (let index = 0; index < 16; index++) {
    const color = basic[index] | 0;
    const distance = ((color >> 16 & 255) - (rgb4 >> 16 & 255)) ** 2 + ((color >> 8 & 255) - (rgb4 >> 8 & 255)) ** 2 + ((color & 255) - (rgb4 & 255)) ** 2;
    if (distance < bestDistance) {
      best = index;
      bestDistance = distance;
    }
  }
  return best;
}
function lengthOf(cells2, y) {
  const start = y * cells2.columns;
  for (let x = cells2.columns - 1; x >= 0; x--) {
    const at = start + x;
    if (cells2.chars[at] !== 32 || cells2.styles[at] !== 0) {
      return x + Math.max(1, cells2.widths[at] | 0);
    }
  }
  return 0;
}
function createRenderer(styles, options = {}) {
  const colors = options.colors ?? "truecolor";
  const inline = options.inline ?? false;
  const plain = options.plain ?? false;
  const out = createOutput();
  let previous = null;
  let style = -1;
  let link = "";
  let cursorX = -1;
  let cursorY = inline ? 0 : -1;
  function color(value, background) {
    if (value === DEFAULT_COLOR || colors === "none") {
      return;
    }
    const isRgb = (value & RGB) !== 0;
    const rgb4 = value & 16777215;
    if (colors === "truecolor" && isRgb) {
      rgbOut(background ? ";48;2;" : ";38;2;", rgb4);
      return;
    }
    if (colors === "16") {
      const index = isRgb ? rgbTo16(rgb4) : value < 16 ? value : rgbTo16(rgbOfIndex(value));
      writeAscii(out, ";");
      writeNumber(out, (background ? 40 : 30) + (index < 8 ? index : 60 + index - 8));
      return;
    }
    writeAscii(out, background ? ";48;5;" : ";38;5;");
    writeNumber(out, isRgb ? rgbTo256(rgb4) : value);
  }
  function rgbOut(prefix, rgb4) {
    writeAscii(out, prefix);
    writeNumber(out, rgb4 >> 16 & 255);
    writeAscii(out, ";");
    writeNumber(out, rgb4 >> 8 & 255);
    writeAscii(out, ";");
    writeNumber(out, rgb4 & 255);
  }
  function setPacked(id) {
    const fg = packedColor(id, false);
    const bg = packedColor(id, true);
    if (style >= PACKED && colors === "truecolor") {
      const fgChanged = fg !== packedColor(style, false);
      const bgChanged = bg !== packedColor(style, true);
      style = id;
      if (fgChanged) {
        rgbOut("\x1B[38;2;", fg);
        if (bgChanged) {
          rgbOut(";48;2;", bg);
        }
      } else {
        rgbOut("\x1B[48;2;", bg);
      }
      writeAscii(out, "m");
      return;
    }
    style = id;
    writeAscii(out, "\x1B[0");
    color(RGB | fg, false);
    color(RGB | bg, true);
    writeAscii(out, "m");
    if (link) {
      writeAscii(out, "\x1B]8;;\x1B\\");
      link = "";
    }
  }
  function setStyle(id) {
    if (id === style) {
      return;
    }
    if (id >= PACKED) {
      setPacked(id);
      return;
    }
    style = id;
    const attrs = styles.attributes[id] ?? 0;
    writeAscii(out, "\x1B[0");
    if (attrs & BOLD) {
      writeAscii(out, ";1");
    }
    if (attrs & DIM) {
      writeAscii(out, ";2");
    }
    if (attrs & ITALIC) {
      writeAscii(out, ";3");
    }
    if (attrs & UNDERLINE) {
      writeAscii(out, ";4");
    }
    if (attrs & INVERSE) {
      writeAscii(out, ";7");
    }
    if (attrs & STRIKETHROUGH) {
      writeAscii(out, ";9");
    }
    color(styles.foregrounds[id] ?? DEFAULT_COLOR, false);
    color(styles.backgrounds[id] ?? DEFAULT_COLOR, true);
    writeAscii(out, "m");
    const next = styles.links[id] ?? "";
    if (next !== link) {
      writeAscii(out, "\x1B]8;;");
      writeText(out, next);
      writeAscii(out, "\x1B\\");
      link = next;
    }
  }
  function endLink() {
    if (link) {
      writeAscii(out, "\x1B]8;;\x1B\\");
      link = "";
      style = -1;
    }
  }
  function moveTo(x, y) {
    if (x === cursorX && y === cursorY) {
      return;
    }
    if (inline) {
      if (y < cursorY) {
        writeAscii(out, "\x1B[");
        writeNumber(out, cursorY - y);
        writeAscii(out, "A");
      } else if (y > cursorY) {
        writeAscii(out, "\x1B[");
        writeNumber(out, y - cursorY);
        writeAscii(out, "B");
      }
      writeAscii(out, "\x1B[");
      writeNumber(out, x + 1);
      writeAscii(out, "G");
      cursorX = x;
      cursorY = y;
      return;
    }
    writeAscii(out, "\x1B[");
    writeNumber(out, y + 1);
    writeAscii(out, ";");
    writeNumber(out, x + 1);
    writeAscii(out, "H");
    cursorX = x;
    cursorY = y;
  }
  function same(next, at) {
    if (previous === null) {
      return false;
    }
    const char = next.chars[at];
    const before = previous.chars[at];
    if (next.styles[at] !== previous.styles[at] || next.widths[at] !== previous.widths[at]) {
      return false;
    }
    if (char >= CLUSTER && before >= CLUSTER) {
      return next.clusters[char - CLUSTER] === previous.clusters[before - CLUSTER];
    }
    return char === before;
  }
  function unchanged(next, start, end) {
    if (previous === null) {
      return false;
    }
    const chars = next.chars;
    const before = previous.chars;
    for (let at = start; at < end; at++) {
      if (chars[at] !== before[at]) {
        return false;
      }
    }
    const cellStyles = next.styles;
    const stylesBefore = previous.styles;
    for (let at = start; at < end; at++) {
      if (cellStyles[at] !== stylesBefore[at]) {
        return false;
      }
    }
    const widths = next.widths;
    const widthsBefore = previous.widths;
    for (let at = start; at < end; at++) {
      if (widths[at] !== widthsBefore[at]) {
        return false;
      }
    }
    for (let at = start; at < end; at++) {
      if (chars[at] >= CLUSTER && next.clusters[chars[at] - CLUSTER] !== previous.clusters[before[at] - CLUSTER]) {
        return false;
      }
    }
    return true;
  }
  function row(next, y) {
    const columns = next.columns;
    const start = y * columns;
    if (unchanged(next, start, start + columns)) {
      return;
    }
    const chars = next.chars;
    const cellStyles = next.styles;
    const widths = next.widths;
    const before = previous;
    let x = 0;
    while (x < columns) {
      if (before !== null && same(next, start + x)) {
        x++;
        continue;
      }
      if (widths[start + x] === 0 && x > 0) {
        x--;
      }
      while (x < columns) {
        const at = start + x;
        const width = widths[at] | 0;
        const blank2 = before === null && chars[at] === 32 && cellStyles[at] === 0;
        if (width !== 0 && !blank2) {
          if (x !== cursorX || y !== cursorY) {
            moveTo(x, y);
          }
          const id = cellStyles[at] >>> 0;
          if (id !== style) {
            setStyle(id);
          }
          const char = chars[at];
          if (char >= CLUSTER) {
            writeText(out, next.clusters[char - CLUSTER] ?? " ");
          } else if (char < 2048) {
            if (out.length + 2 > out.bytes.length) {
              room(out, 2);
            }
            if (char < 128) {
              out.bytes[out.length++] = char;
            } else {
              out.bytes[out.length++] = 192 | char >> 6;
              out.bytes[out.length++] = 128 | char & 63;
            }
          } else {
            writeCodePoint(out, char);
          }
          cursorX += width;
        }
        x += width > 0 ? width : 1;
        if (before === null) {
          continue;
        }
        const beforeChars = before.chars;
        const beforeStyles = before.styles;
        const beforeWidths = before.widths;
        let ahead = 0;
        while (ahead < GAP && x + ahead < columns) {
          const later = start + x + ahead;
          const now = chars[later];
          const old = beforeChars[later];
          if (cellStyles[later] !== beforeStyles[later] || widths[later] !== beforeWidths[later]) {
            break;
          }
          if (now >= CLUSTER && old >= CLUSTER ? next.clusters[now - CLUSTER] !== before.clusters[old - CLUSTER] : now !== old) {
            break;
          }
          ahead++;
        }
        if (ahead === GAP || x + ahead >= columns) {
          x += ahead;
          break;
        }
      }
    }
  }
  function plainFrame(next) {
    out.length = 0;
    let last = -1;
    for (let y = 0; y < next.rows; y++) {
      if (rowText(next, y).trimEnd().length > 0) {
        last = y;
      }
    }
    for (let y = 0; y <= last; y++) {
      writeText(out, rowText(next, y).trimEnd());
      writeAscii(out, "\n");
    }
    return out.bytes.subarray(0, out.length);
  }
  function render(next, cursor = null) {
    if (plain) {
      return plainFrame(next);
    }
    out.length = 0;
    writeAscii(out, "\x1B[?2026h\x1B[?25l");
    if (previous === null || previous.columns !== next.columns || previous.rows !== next.rows) {
      previous = null;
      style = -1;
      if (inline) {
        begin(next.rows);
      } else {
        cursorX = -1;
        writeAscii(out, "\x1B[0m\x1B[2J");
      }
    }
    for (let y = 0; y < next.rows; y++) {
      row(next, y);
    }
    endLink();
    if (cursor) {
      moveTo(cursor.x | 0, cursor.y | 0);
      writeAscii(out, "\x1B[?25h");
    }
    writeAscii(out, "\x1B[?2026l");
    if (previous === null) {
      previous = createCells(next.columns, next.rows);
    }
    previous.chars.set(next.chars);
    previous.styles.set(next.styles);
    previous.widths.set(next.widths);
    previous.clusters = next.clusters.slice();
    return out.bytes.subarray(0, out.length);
  }
  function begin(rows) {
    moveTo(0, 0);
    writeAscii(out, "\x1B[0m\x1B[J");
    if (rows > 1) {
      for (let line = 1; line < rows; line++) {
        writeAscii(out, "\n");
      }
      writeAscii(out, "\x1B[");
      writeNumber(out, rows - 1);
      writeAscii(out, "A");
    }
    cursorX = 0;
    cursorY = 0;
  }
  function leave() {
    if (plain) {
      return new Uint8Array(0);
    }
    out.length = 0;
    endLink();
    let rows = 0;
    if (previous !== null) {
      for (let y = previous.rows - 1; y >= 0 && rows === 0; y--) {
        const at = y * previous.columns;
        for (let x = 0; x < previous.columns; x++) {
          if (previous.chars[at + x] !== 32 || previous.styles[at + x] !== 0) {
            rows = y + 1;
            break;
          }
        }
      }
    }
    if (rows > 0) {
      moveTo(0, rows - 1);
      writeAscii(out, "\x1B[0m\r\n");
    } else {
      moveTo(0, 0);
    }
    writeAscii(out, "\x1B[0m\x1B[J\x1B[?25h");
    previous = null;
    style = -1;
    cursorX = -1;
    cursorY = 0;
    return out.bytes.subarray(0, out.length);
  }
  function invalidate() {
    previous = null;
  }
  function resize(columns) {
    if (inline && previous !== null && columns > 0 && columns !== previous.columns) {
      let above = 0;
      for (let y = 0; y < cursorY && y < previous.rows; y++) {
        above += Math.max(1, Math.ceil(lengthOf(previous, y) / columns));
      }
      if (cursorY < previous.rows) {
        above += Math.floor(Math.min(Math.max(0, cursorX), lengthOf(previous, cursorY)) / columns);
      }
      cursorY = above;
      cursorX = -1;
    }
    previous = null;
  }
  return { invalidate, leave, render, resize };
}
function colorDepthOf(env) {
  if (env.NO_COLOR) {
    return "none";
  }
  const colorterm = env.COLORTERM ?? "";
  if (colorterm === "truecolor" || colorterm === "24bit") {
    return "truecolor";
  }
  if ((env.TERM ?? "").includes("256color")) {
    return "256";
  }
  return "16";
}

// node_modules/tui/dist/draw/canvas.js
var EMPTY = -1;
var UPPER = 9600;
var LOWER = 9604;
var FULL = 9608;
var BRAILLE = 10240;
var DOTS = [1, 8, 2, 16, 4, 32, 64, 128];
var scratch = null;
function cut(direction, distance, into) {
  if (direction === 0) {
    return distance >= 0;
  }
  const at = distance / direction;
  if (direction < 0) {
    if (at > (into[1] ?? 1)) {
      return false;
    }
    into[0] = Math.max(into[0] ?? 0, at);
  } else {
    if (at < (into[0] ?? 0)) {
      return false;
    }
    into[1] = Math.min(into[1] ?? 1, at);
  }
  return true;
}
function createCanvas(mode = "blocks") {
  const across = mode === "blocks" ? 1 : 2;
  const down = mode === "blocks" ? 2 : 4;
  let pixels = new Int32Array(0);
  const canvas = {
    mode,
    /** Pixels across. */
    width: 0,
    /** Pixels down. */
    height: 0,
    /** Sizes the canvas to `columns` by `rows` cells, and empties it. */
    resize(columns, rows) {
      const width = Math.max(0, columns | 0) * across;
      const height = Math.max(0, rows | 0) * down;
      if (width * height !== pixels.length) {
        pixels = new Int32Array(width * height);
      }
      canvas.width = width;
      canvas.height = height;
      pixels.fill(EMPTY);
    },
    /** Sets every pixel to `color`, or empties them all. */
    clear(color = EMPTY) {
      pixels.fill(color < 0 ? EMPTY : color & 16777215);
    },
    /** A pixel's color, or -1 when it's empty or outside. */
    get(x, y) {
      const column = Math.floor(x);
      const row = Math.floor(y);
      if (column < 0 || row < 0 || column >= canvas.width || row >= canvas.height) {
        return EMPTY;
      }
      return pixels[row * canvas.width + column] ?? EMPTY;
    },
    /** Sets a pixel to `color`, or empties it with -1. */
    set(x, y, color) {
      const column = Math.floor(x);
      const row = Math.floor(y);
      if (column < 0 || row < 0 || column >= canvas.width || row >= canvas.height) {
        return;
      }
      pixels[row * canvas.width + column] = color < 0 ? EMPTY : color & 16777215;
    },
    /**
     * A line from one pixel to another, both ends included. It's cut to the canvas first, so
     * one reaching far outside costs only what it shows.
     */
    line(x0, y0, x1, y1, color) {
      const spanX = x1 - x0;
      const spanY = y1 - y0;
      if (!Number.isFinite(spanX) || !Number.isFinite(spanY)) {
        return;
      }
      const range = scratch ??= new Float64Array(2);
      range[0] = 0;
      range[1] = 1;
      if (!cut(-spanX, x0, range) || !cut(spanX, canvas.width - 0.5 - x0, range) || !cut(-spanY, y0, range) || !cut(spanY, canvas.height - 0.5 - y0, range)) {
        return;
      }
      const from = range[0] ?? 0;
      const to = range[1] ?? 1;
      let x = Math.floor(x0 + spanX * from);
      let y = Math.floor(y0 + spanY * from);
      const endX = Math.floor(x0 + spanX * to);
      const endY = Math.floor(y0 + spanY * to);
      const dx = Math.abs(endX - x);
      const dy = -Math.abs(endY - y);
      const stepX = x < endX ? 1 : -1;
      const stepY = y < endY ? 1 : -1;
      let error = dx + dy;
      let left = dx - dy + 1;
      while (left-- > 0) {
        canvas.set(x, y, color);
        if (x === endX && y === endY) {
          return;
        }
        const twice = error * 2;
        if (twice >= dy) {
          error += dy;
          x += stepX;
        }
        if (twice <= dx) {
          error += dx;
          y += stepY;
        }
      }
    },
    /** A filled rectangle of `width` by `height` pixels. */
    rect(x, y, width, height, color) {
      const left = Math.max(0, Math.floor(x));
      const top = Math.max(0, Math.floor(y));
      const right = Math.min(canvas.width, Math.floor(x + width));
      const bottom = Math.min(canvas.height, Math.floor(y + height));
      const value = color < 0 ? EMPTY : color & 16777215;
      for (let row = top; row < bottom; row++) {
        pixels.fill(value, row * canvas.width + left, row * canvas.width + Math.max(left, right));
      }
    },
    /** A filled circle around a point. */
    circle(x, y, radius, color) {
      const reach = Math.max(0, radius);
      const top = Math.max(0, Math.floor(y - reach));
      const bottom = Math.min(canvas.height - 1, Math.floor(y + reach));
      for (let row = top; row <= bottom; row++) {
        const offset = row + 0.5 - y;
        const half = Math.sqrt(Math.max(0, reach * reach - offset * offset));
        canvas.rect(x - half + 0.5, row, half * 2, 1, color);
      }
    },
    /** @internal */
    pixels: () => pixels
  };
  return canvas;
}
function drawCanvas(frame, rect, canvas) {
  const pixels = canvas.pixels();
  const width = canvas.width;
  const blocks = canvas.mode === "blocks";
  const columns = Math.min(rect.columns, blocks ? width : width >> 1);
  const rows = Math.min(rect.rows, blocks ? canvas.height >> 1 : canvas.height >> 2);
  const styles = frame.styles;
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      const x = rect.x + column;
      const y = rect.y + row;
      if (blocks) {
        const at = row * 2 * width + column;
        const top = pixels[at] ?? EMPTY;
        const bottom = pixels[at + width] ?? EMPTY;
        if (top === EMPTY && bottom === EMPTY) {
          continue;
        }
        if (top === bottom) {
          setCell(frame.cells, x, y, FULL, styles.colors(top, EMPTY));
        } else if (bottom === EMPTY) {
          setCell(frame.cells, x, y, UPPER, styles.colors(top, EMPTY));
        } else if (top === EMPTY) {
          setCell(frame.cells, x, y, LOWER, styles.colors(bottom, EMPTY));
        } else {
          setCell(frame.cells, x, y, UPPER, styles.colors(top, bottom));
        }
        continue;
      }
      let dots = 0;
      let color = EMPTY;
      for (let dot = 0; dot < 8; dot++) {
        const value = pixels[(row * 4 + (dot >> 1)) * width + column * 2 + (dot & 1)] ?? EMPTY;
        if (value !== EMPTY) {
          dots |= DOTS[dot] ?? 0;
          if (color === EMPTY) {
            color = value;
          }
        }
      }
      if (dots) {
        setCell(frame.cells, x, y, BRAILLE + dots, styles.colors(color, EMPTY));
      }
    }
  }
}

// node_modules/tui/dist/app/glyphs.js
var defaultGlyphs = {
  checked: "\u25FC",
  unchecked: "\u25FB",
  radioOn: "\u25C9",
  radioOff: "\u25CB",
  switchOn: "\u2501\u2501\u25CF",
  switchOff: "\u25CB\u2500\u2500",
  expanded: "\u25BE",
  collapsed: "\u25B8",
  selectOpen: "\u25B4",
  selectClosed: "\u25BE",
  selected: "\u2713",
  check: "\u2713",
  sliderFilled: "\u2501",
  sliderEmpty: "\u2500",
  sliderKnob: "\u25CF",
  scrollThumb: "\u2503",
  scrollTrack: " ",
  buttonStart: "[",
  buttonEnd: "]",
  border: "rounded"
};
function mergeGlyphs(glyphs, over) {
  if (!over) {
    return glyphs;
  }
  return {
    checked: over.checked ?? glyphs.checked,
    unchecked: over.unchecked ?? glyphs.unchecked,
    radioOn: over.radioOn ?? glyphs.radioOn,
    radioOff: over.radioOff ?? glyphs.radioOff,
    switchOn: over.switchOn ?? glyphs.switchOn,
    switchOff: over.switchOff ?? glyphs.switchOff,
    expanded: over.expanded ?? glyphs.expanded,
    collapsed: over.collapsed ?? glyphs.collapsed,
    selectOpen: over.selectOpen ?? glyphs.selectOpen,
    selectClosed: over.selectClosed ?? glyphs.selectClosed,
    selected: over.selected ?? glyphs.selected,
    check: over.check ?? glyphs.check,
    sliderFilled: over.sliderFilled ?? glyphs.sliderFilled,
    sliderEmpty: over.sliderEmpty ?? glyphs.sliderEmpty,
    sliderKnob: over.sliderKnob ?? glyphs.sliderKnob,
    scrollThumb: over.scrollThumb ?? glyphs.scrollThumb,
    scrollTrack: over.scrollTrack ?? glyphs.scrollTrack,
    buttonStart: over.buttonStart ?? glyphs.buttonStart,
    buttonEnd: over.buttonEnd ?? glyphs.buttonEnd,
    border: over.border ?? glyphs.border
  };
}

// node_modules/tui/dist/app/spacing.js
var defaultSpacing = { gap: 1, padding: 1, indent: 2, columnGap: 1 };
function cells(value) {
  return Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0;
}
function mergeSpacing(spacing, over) {
  if (!over) {
    return spacing;
  }
  return {
    gap: cells(over.gap ?? spacing.gap),
    padding: cells(over.padding ?? spacing.padding),
    indent: cells(over.indent ?? spacing.indent),
    columnGap: cells(over.columnGap ?? spacing.columnGap)
  };
}

// node_modules/tui/dist/app/theme.js
var defaultTheme = {
  primary: { fg: 6, bold: true },
  success: { fg: 2, bold: true },
  destructive: { fg: 1, bold: true },
  muted: { dim: true },
  // Inverse, so the text takes the terminal's own background: readable on light and dark.
  highlight: { fg: 6, inverse: true },
  selected: { bold: true },
  code: { fg: 3 },
  link: { fg: 4, underline: true },
  heading: { bold: true },
  border: {},
  match: { fg: 0, bg: 3 },
  disabled: { dim: true },
  hover: { underline: true },
  active: { fg: 6, bold: true, underline: true },
  warning: { fg: 3, bold: true },
  info: { fg: 4 },
  selection: { bg: 8 },
  focusBorder: { fg: 6, bold: true },
  surface: "auto"
};
var classicTheme = {
  // The roles both looks share, kept as one object each: only the three below differ.
  primary: defaultTheme.primary,
  success: defaultTheme.success,
  destructive: defaultTheme.destructive,
  muted: defaultTheme.muted,
  highlight: { inverse: true },
  selected: defaultTheme.selected,
  code: defaultTheme.code,
  link: defaultTheme.link,
  heading: defaultTheme.heading,
  border: defaultTheme.border,
  match: defaultTheme.match,
  disabled: defaultTheme.disabled,
  hover: defaultTheme.hover,
  active: { bold: true },
  warning: defaultTheme.warning,
  info: defaultTheme.info,
  selection: defaultTheme.selection,
  focusBorder: defaultTheme.focusBorder
};
var CHANNEL_MOST = [15, 255, 4095, 65535];
function hexByte(value) {
  const hex = Math.round(value).toString(16);
  return hex.length < 2 ? `0${hex}` : hex;
}
function hexDigit2(code) {
  if (code >= 48 && code <= 57) {
    return code - 48;
  }
  if (code >= 97 && code <= 102) {
    return code - 87;
  }
  if (code >= 65 && code <= 70) {
    return code - 55;
  }
  return -1;
}
function channel(reply, from, to) {
  const digits = to - from;
  if (digits < 1 || digits > 4) {
    return -1;
  }
  let value = 0;
  for (let index = from; index < to; index++) {
    const digit = hexDigit2(reply.charCodeAt(index));
    if (digit < 0) {
      return -1;
    }
    value = value * 16 + digit;
  }
  const most = CHANNEL_MOST[digits - 1];
  return Math.round(value / most * 255);
}
function backgroundFrom(reply) {
  if (reply.length < 8 || reply.charCodeAt(0) !== 49 || reply.charCodeAt(1) !== 49 || reply.charCodeAt(2) !== 59 || (reply.charCodeAt(3) | 32) !== 114 || (reply.charCodeAt(4) | 32) !== 103 || (reply.charCodeAt(5) | 32) !== 98) {
    return null;
  }
  let at;
  if ((reply.charCodeAt(6) | 32) === 97) {
    if (reply.charCodeAt(7) !== 58) {
      return null;
    }
    at = 8;
  } else if (reply.charCodeAt(6) === 58) {
    at = 7;
  } else {
    return null;
  }
  const first = reply.indexOf("/", at);
  const second = first < 0 ? -1 : reply.indexOf("/", first + 1);
  if (first < 0 || second < 0) {
    return null;
  }
  let end = second + 1;
  while (end < reply.length && end < second + 5 && hexDigit2(reply.charCodeAt(end)) >= 0) {
    end++;
  }
  const red = channel(reply, at, first);
  const green = channel(reply, first + 1, second);
  const blue = channel(reply, second + 1, end);
  if (red < 0 || green < 0 || blue < 0) {
    return null;
  }
  return `#${hexByte(red)}${hexByte(green)}${hexByte(blue)}`;
}
function surfaceFor(background) {
  const red = Number.parseInt(background.slice(1, 3), 16);
  const green = Number.parseInt(background.slice(3, 5), 16);
  const blue = Number.parseInt(background.slice(5, 7), 16);
  const light = (red * 0.2126 + green * 0.7152 + blue * 0.0722) / 255;
  const toward = light < 0.5 ? 255 : 0;
  const amount = light < 0.5 ? 0.08 : 0.06;
  return {
    bg: `#${hexByte(red + (toward - red) * amount)}${hexByte(green + (toward - green) * amount)}${hexByte(blue + (toward - blue) * amount)}`
  };
}
var drawing = null;
function beginDraw(frame) {
  drawing = frame;
}
function endDraw() {
  drawing = null;
}

// node_modules/tui/dist/app/frame.js
var serials = 0;
function createFrame(cells2, styles, redraw, theme = defaultTheme, glyphs = defaultGlyphs, spacing = defaultSpacing) {
  const frame = {
    cells: cells2,
    styles,
    theme,
    background: null,
    tint: null,
    surfaces: false,
    surfaceUsed: false,
    glyphs,
    spacing,
    rect: { x: 0, y: 0, columns: cells2.columns, rows: cells2.rows },
    cellSize: null,
    pixelSize: null,
    cursor: null,
    time: 0,
    delta: 0,
    fps: 0,
    held: () => false,
    copy: () => {
    },
    animate: () => {
    },
    captureKey: null,
    pointerRoot: "",
    animating: false,
    pointer: { x: -1, y: -1 },
    graphics: false,
    graphicsOut: [],
    mouse: false,
    wheelRows: 3,
    regions: [],
    owner: "",
    blocked: false,
    keysHandler: null,
    keysHandlerOwner: "",
    focusables: [],
    focused: "",
    serial: serials++,
    generation: 0,
    seen: /* @__PURE__ */ new Set(),
    trapDepth: 0,
    trapIds: [],
    layers: [],
    keysFirstAllowed: null,
    agents: [],
    privateParts: [],
    redraw,
    focus: () => false,
    focusComponent: () => false,
    beginFocusTransaction: () => frame.focusTransaction?.begin(),
    endFocusTransaction: (allowed, settle) => frame.focusTransaction?.end(allowed, settle) ?? false
  };
  return frame;
}
function text(frame, x, y, value, style = 0, clip = frame.rect) {
  if (y < clip.y || y >= clip.y + clip.rows) {
    return x;
  }
  const id = typeof style === "number" ? style : frame.styles.style(style);
  return write(frame.cells, x, y, value, id, clip.x + clip.columns, clip.x);
}
function paint(frame, rect, style = 0) {
  fill(frame.cells, rect, typeof style === "number" ? style : frame.styles.style(style));
}
function finite(value, fallback) {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}
function resolveSize(size) {
  if (typeof size === "number") {
    const value = finite(size, 0);
    return value >= 0 ? { size: Math.floor(value), weight: 0, percent: 0, min: 0, max: Infinity } : { size: 0, weight: -value, percent: 0, min: 0, max: Infinity };
  }
  const grow = Math.max(0, finite(size.grow, 0));
  const min = Math.max(0, Math.floor(finite(size.min, 0)));
  const max = size.max === void 0 ? Infinity : Math.max(min, Math.floor(finite(size.max, 0)));
  if (size.cells !== void 0) {
    return {
      size: Math.max(0, Math.floor(finite(size.cells, 0))),
      weight: grow,
      percent: 0,
      min,
      max
    };
  }
  return {
    size: 0,
    weight: grow,
    percent: Math.max(0, finite(size.percent, 0)),
    min,
    max
  };
}
function growParts(parts, amount) {
  let pool = amount;
  let active = parts.filter((part) => part.weight > 0 && part.size < part.max);
  while (pool > 0 && active.length > 0) {
    let weights = 0;
    for (const part of active) {
      weights += part.weight;
    }
    let given = 0;
    let capped = false;
    for (const part of active) {
      const share = Math.floor(pool * part.weight / weights);
      const room2 = part.max - part.size;
      if (share > room2) {
        capped = true;
      }
      const take = Math.max(0, Math.min(share, room2));
      part.size += take;
      given += take;
    }
    pool -= given;
    active = active.filter((part) => part.size < part.max);
    if (pool > 0 && active.length > 0 && !capped) {
      const last = active[active.length - 1];
      const take = Math.min(pool, last.max - last.size);
      last.size += take;
      pool -= take;
      active = active.filter((part) => part.size < part.max);
    }
  }
}
function numericSizes(sizes) {
  for (const size of sizes) {
    if (typeof size !== "number") {
      return false;
    }
  }
  return true;
}
function fixedAfter(sizes, start) {
  for (let index = start; index < sizes.length; index++) {
    const later = sizes[index];
    if (typeof later !== "number" || later < 0) {
      return false;
    }
  }
  return true;
}
function splitNumbers(rect, direction, sizes, gap) {
  const total = direction === "rows" ? rect.rows : rect.columns;
  let fixed = gap * Math.max(0, sizes.length - 1);
  let shares = 0;
  for (let index = 0; index < sizes.length; index++) {
    const value = sizes[index];
    const size = typeof value === "number" ? value : 0;
    if (size >= 0) {
      fixed += size;
    } else {
      shares -= size;
    }
  }
  const left = Math.max(0, total - fixed);
  const out = [];
  let at = 0;
  let given = 0;
  for (let index = 0; index < sizes.length; index++) {
    const value = sizes[index];
    const size = typeof value === "number" ? value : 0;
    let length = size >= 0 ? size : Math.floor(left * -size / Math.max(1, shares));
    if (size < 0) {
      given += length;
      if (fixedAfter(sizes, index + 1)) {
        length += left - given;
      }
    }
    length = Math.max(0, Math.min(length, total - at));
    out.push(direction === "rows" ? { x: rect.x, y: rect.y + at, columns: rect.columns, rows: length } : { x: rect.x + at, y: rect.y, columns: length, rows: rect.rows });
    at += length + gap;
  }
  return out;
}
function split(rect, direction, sizes, gap = 0) {
  if (numericSizes(sizes)) {
    return splitNumbers(rect, direction, sizes, gap);
  }
  const total = direction === "rows" ? rect.rows : rect.columns;
  const available = Math.max(0, total - gap * Math.max(0, sizes.length - 1));
  const parts = [];
  for (const size of sizes) {
    parts.push(resolveSize(size));
  }
  let percentTotal = 0;
  for (const part of parts) {
    if (part.percent > 0) {
      percentTotal += part.percent;
      part.size = Math.floor(available * part.percent / 100);
    }
    part.size = Math.max(part.min, Math.min(part.max, part.size));
  }
  let used = 0;
  for (const part of parts) {
    used += part.size;
  }
  if (used < available) {
    const grow = parts.filter((part) => part.weight > 0);
    if (grow.length > 0) {
      growParts(grow, available - used);
    } else if (percentTotal >= 100) {
      let left = available - used;
      let moved = left > 0;
      while (left > 0 && moved) {
        moved = false;
        for (let index = parts.length - 1; index >= 0 && left > 0; index--) {
          const part = parts[index];
          if (part.percent > 0 && part.size < part.max) {
            part.size++;
            left--;
            moved = true;
          }
        }
      }
    }
  }
  let excess = -available;
  for (const part of parts) {
    excess += part.size;
  }
  for (let index = parts.length - 1; index >= 0 && excess > 0; index--) {
    const room2 = parts[index].size - parts[index].min;
    const take = Math.min(room2, excess);
    parts[index].size -= take;
    excess -= take;
  }
  const out = [];
  let at = 0;
  for (const part of parts) {
    const start = Math.min(at, total);
    const length = Math.max(0, Math.min(part.size, total - start));
    out.push(direction === "rows" ? { x: rect.x, y: rect.y + start, columns: rect.columns, rows: length } : { x: rect.x + start, y: rect.y, columns: length, rows: rect.rows });
    at = start + length + gap;
  }
  return out;
}
function align(rect, options = {}) {
  const width = Math.max(0, Math.min(Math.floor(finite(options.width, rect.columns)), rect.columns));
  const height = Math.max(0, Math.min(Math.floor(finite(options.height, rect.rows)), rect.rows));
  const horizontal = options.horizontal ?? "start";
  const vertical = options.vertical ?? "start";
  return {
    x: rect.x + (horizontal === "center" ? Math.floor((rect.columns - width) / 2) : horizontal === "end" ? rect.columns - width : 0),
    y: rect.y + (vertical === "center" ? Math.floor((rect.rows - height) / 2) : vertical === "end" ? rect.rows - height : 0),
    columns: width,
    rows: height
  };
}
function inset(rect, padding) {
  const vertical = typeof padding === "number" ? padding : padding[0];
  const horizontal = typeof padding === "number" ? padding : padding[1];
  return {
    x: rect.x + horizontal,
    y: rect.y + vertical,
    columns: Math.max(0, rect.columns - horizontal * 2),
    rows: Math.max(0, rect.rows - vertical * 2)
  };
}

// node_modules/tui/dist/draw/shader.js
var UPPER2 = 9600;
var BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
var THRESHOLDS = BAYER.map((value) => (value + 0.5) / 16);
function drawShader(frame, rect, shade) {
  const cells2 = frame.cells;
  const styles = frame.styles;
  const left = Math.max(0, rect.x | 0);
  const top = Math.max(0, rect.y | 0);
  const right = Math.min(cells2.columns, rect.x + rect.columns | 0);
  const bottom = Math.min(cells2.rows, rect.y + rect.rows | 0);
  const time = frame.time / 1e3;
  for (let row = top; row < bottom; row++) {
    const y = (row - rect.y) * 2;
    for (let column = left; column < right; column++) {
      const x = column - rect.x;
      const upper = shade(x, y, time);
      const lower = shade(x, y + 1, time);
      const at = (y & 3) << 2 | x & 3;
      const style = styles.rgb(upper, lower, THRESHOLDS[at] ?? 0.5, THRESHOLDS[at + 4 & 15] ?? 0.5);
      setCell(cells2, column, row, UPPER2, style);
    }
  }
}

// node_modules/tui/dist/search/filter.js
var RESUME = 24;
function matchesCase(query) {
  for (let index = 0; index < query.length; index++) {
    const code = query.charCodeAt(index);
    if (code >= 65 && code <= 90) {
      return true;
    }
  }
  return false;
}
var failureQuery = "";
var failureTable = new Int32Array(0);
function failureOf(query) {
  if (query === failureQuery) {
    return failureTable;
  }
  const table = new Int32Array(query.length);
  for (let index = 1, length = 0; index < query.length; index++) {
    const code = query.charCodeAt(index);
    while (length > 0 && code !== query.charCodeAt(length)) {
      length = table[length - 1] ?? 0;
    }
    if (code === query.charCodeAt(length)) {
      length++;
    }
    table[index] = length;
  }
  failureQuery = query;
  failureTable = table;
  return table;
}
function resumeMatch(value, query, at) {
  const table = failureOf(query);
  const length = query.length;
  let matched = 0;
  for (; at < value.length; at++) {
    let code = value.charCodeAt(at);
    if (code >= 65 && code <= 90) {
      code += 32;
    }
    while (matched > 0 && code !== query.charCodeAt(matched)) {
      matched = table[matched - 1] ?? 0;
    }
    if (code === query.charCodeAt(matched) && ++matched === length) {
      return at - length + 1;
    }
  }
  return -1;
}
function findMatch(value, query, from = 0) {
  if (!query) {
    return -1;
  }
  if (matchesCase(query)) {
    return value.indexOf(query, from);
  }
  const length = query.length;
  const first = query.charCodeAt(0);
  const last = value.length - length;
  const window = length < RESUME ? length : RESUME;
  for (let at = Math.max(0, from); at <= last; at++) {
    let code = value.charCodeAt(at);
    if (code >= 65 && code <= 90) {
      code += 32;
    }
    if (code !== first) {
      continue;
    }
    let index = 1;
    while (index < window) {
      let next = value.charCodeAt(at + index);
      if (next >= 65 && next <= 90) {
        next += 32;
      }
      if (next !== query.charCodeAt(index)) {
        break;
      }
      index++;
    }
    if (index === length) {
      return at;
    }
    if (index === window) {
      return resumeMatch(value, query, at);
    }
  }
  return -1;
}
function drawMatches(frame, x, y, value, query, style = 0, clip = frame.rect, match = frame.theme.match) {
  if (y < clip.y || y >= clip.y + clip.rows) {
    return x;
  }
  const cells2 = frame.cells;
  const base = typeof style === "number" ? style : frame.styles.style(style);
  const end = Math.min(cells2.columns, clip.x + clip.columns);
  const left = Math.max(x, clip.x);
  const after = write(cells2, x, y, value, base, end, clip.x);
  let start = findMatch(value, query);
  if (start < 0 || y < 0 || y >= cells2.rows) {
    return after;
  }
  const id = typeof match === "number" ? match : frame.styles.style(match);
  const rowStart = y * cells2.columns;
  const origin = Math.max(left, 0);
  let column = x;
  let index = 0;
  while (index < value.length && column < end && start >= 0) {
    const unit = value.charCodeAt(index);
    let next = index + 1;
    let width = 1;
    if (unit < 32 || unit >= 127 || next < value.length && value.charCodeAt(next) >= 128) {
      const packed = scan(value, index, cells2.ambiguousWidth);
      next = clusterEnd(packed);
      width = clusterWidth(packed);
    }
    if (index >= start && column >= origin) {
      for (let cell = column; cell < column + width && cell < end; cell++) {
        cells2.styles[rowStart + cell] = id;
      }
    }
    column += width;
    index = next;
    if (index >= start + query.length) {
      start = findMatch(value, query, index);
    }
  }
  return after;
}

// node_modules/tui/dist/motion/motion.js
var STEP = 4;
var MOST = 64;
function linear(progress) {
  return progress;
}
function easeOut(progress) {
  const left = 1 - progress;
  return 1 - left * left * left;
}
function createSpring(value = 0, options = {}) {
  const stiffness = options.stiffness ?? 170;
  const damping = options.damping ?? 26;
  const mass = Math.max(1e-4, options.mass ?? 1);
  const precision = options.precision ?? 0.01;
  let last = -1;
  const spring = {
    /** Where it is, as of the last `update`. */
    value,
    /** Where it's going. */
    target: value,
    /** How fast it moves, in units a second. */
    velocity: 0,
    /** Whether it's on its way, rather than at rest at its target. */
    moving: false,
    /** Sends it toward `target`, from where it is, at the speed it has. */
    to(target) {
      if (target === spring.target) {
        return;
      }
      spring.target = target;
      if (!spring.moving) {
        spring.moving = true;
        last = -1;
      }
    },
    /** Puts it at `value` at once, at rest. */
    set(next) {
      spring.value = next;
      spring.target = next;
      spring.velocity = 0;
      spring.moving = false;
    },
    /** Moves it to `frame`'s time, and returns where it is. */
    update(frame) {
      if (!spring.moving) {
        return spring.value;
      }
      let left = last < 0 ? 0 : Math.min(MOST, Math.max(0, frame.time - last));
      last = frame.time;
      while (left > 0) {
        const step = Math.min(STEP, left) / 1e3;
        const force = -stiffness * (spring.value - spring.target) - damping * spring.velocity;
        spring.velocity += force / mass * step;
        spring.value += spring.velocity * step;
        left -= STEP;
      }
      if (Math.abs(spring.velocity) < precision && Math.abs(spring.value - spring.target) < precision) {
        spring.value = spring.target;
        spring.velocity = 0;
        spring.moving = false;
        return spring.value;
      }
      frame.animate();
      return spring.value;
    }
  };
  return spring;
}
function createTransition(value = 0, options = {}) {
  const duration = Math.max(0, options.duration ?? 250);
  const easing = options.easing ?? easeOut;
  let from = value;
  let started = -1;
  const transition = {
    /** Where it is, as of the last `update`. */
    value,
    /** Where it's going. */
    target: value,
    /** Whether it's on its way. */
    moving: false,
    /** Sends it toward `target`, from where it is now. */
    to(target) {
      if (target === transition.target) {
        return;
      }
      from = transition.value;
      transition.target = target;
      transition.moving = true;
      started = -1;
    },
    /** Puts it at `value` at once. */
    set(next) {
      transition.value = next;
      transition.target = next;
      transition.moving = false;
    },
    /** Moves it to `frame`'s time, and returns where it is. */
    update(frame) {
      if (!transition.moving) {
        return transition.value;
      }
      if (started < 0) {
        started = frame.time;
      }
      const progress = duration > 0 ? Math.min(1, (frame.time - started) / duration) : 1;
      if (progress >= 1) {
        transition.value = transition.target;
        transition.moving = false;
        return transition.value;
      }
      transition.value = from + (transition.target - from) * easing(Math.max(0, progress));
      frame.animate();
      return transition.value;
    }
  };
  return transition;
}

// node_modules/tui/dist/terminal/keys.js
var ESC = "\x1B";
var PASTE_START = "\x1B[200~";
var PASTE_END = "\x1B[201~";
var REPLY_OSC = "\x1B]";
var REPLY_APC = "\x1B_";
var tildeKeys = {
  "1": "home",
  "2": "insert",
  "3": "delete",
  "4": "end",
  "5": "pageup",
  "6": "pagedown",
  "7": "home",
  "8": "end",
  "11": "f1",
  "12": "f2",
  "13": "f3",
  "14": "f4",
  "15": "f5",
  "17": "f6",
  "18": "f7",
  "19": "f8",
  "20": "f9",
  "21": "f10",
  "23": "f11",
  "24": "f12"
};
var letterKeys = {
  A: "up",
  B: "down",
  C: "right",
  D: "left",
  H: "home",
  F: "end",
  P: "f1",
  Q: "f2",
  R: "f3",
  S: "f4"
};
function baseOf(name, text2) {
  if (name !== "char") {
    return name;
  }
  return text2 === " " ? "space" : text2.toLowerCase();
}
function key(name, text2 = "", modifiers = 0, event = "press", base = baseOf(name, text2)) {
  const bits = Math.max(0, modifiers - 1);
  return {
    name,
    text: text2,
    base,
    event,
    ctrl: (bits & 4) !== 0,
    alt: (bits & 2) !== 0,
    shift: (bits & 1) !== 0,
    mouse: void 0,
    alone: false
  };
}
function controlKey(code, alt) {
  const modifiers = alt ? 3 : 1;
  if (code === 13) {
    return alt ? key("newline", "", modifiers) : key("enter");
  }
  if (code === 10) {
    return key("newline", "", modifiers);
  }
  if (code === 9) {
    return key("tab", "", modifiers);
  }
  if (code === 127 || code === 8) {
    return key("backspace", "", modifiers);
  }
  if (code === 0) {
    return key("char", " ", alt ? 7 : 5);
  }
  return key("char", String.fromCharCode(code + 96), alt ? 7 : 5);
}
function fromCodePoint(code, modifiers, event = "press", typed = "") {
  if (code === 13) {
    return modifiers > 1 ? key("newline", "", modifiers, event) : key("enter", "", 1, event);
  }
  if (code === 9) {
    return key("tab", "", modifiers, event);
  }
  if (code === 27) {
    return key("escape", "", modifiers, event);
  }
  if (code === 127 || code === 8) {
    return key("backspace", "", modifiers, event);
  }
  const plain = String.fromCodePoint(code);
  return key("char", typed || plain, modifiers, event, baseOf("char", plain));
}
var PRIVATE_START = 57344;
var PRIVATE_END = 63743;
var modifierKeys = {
  57441: "shift",
  57442: "ctrl",
  57443: "alt",
  57447: "shift",
  57448: "ctrl",
  57449: "alt"
};
var KEYPAD_TEXT = "0123456789./*-+";
var keypadKeys = {
  57414: "enter",
  57417: "left",
  57418: "right",
  57419: "up",
  57420: "down",
  57421: "pageup",
  57422: "pagedown",
  57423: "home",
  57424: "end",
  57425: "insert",
  57426: "delete"
};
function eventOf(field2) {
  const event = field2.split(":")[1];
  return event === "2" ? "repeat" : event === "3" ? "release" : "press";
}
function codeKey(parts, modifiers, event) {
  const code = parseInt((parts[0] ?? "").split(":")[0] ?? "", 10) || 0;
  const modifier = modifierKeys[code];
  if (modifier) {
    return key(modifier, "", modifiers, event);
  }
  if (modifiers - 1 & 56) {
    return null;
  }
  if (code >= 57399 && code < 57399 + KEYPAD_TEXT.length) {
    return key("char", KEYPAD_TEXT[code - 57399] ?? "", modifiers, event);
  }
  const keypad = keypadKeys[code];
  if (keypad) {
    return key(keypad, "", modifiers, event);
  }
  if (code >= PRIVATE_START && code <= PRIVATE_END || code > 1114111) {
    return null;
  }
  const typed = parts[2];
  let text2 = "";
  if (typed) {
    for (const unit of typed.split(":")) {
      const point = parseInt(unit, 10);
      if (point > 31 && point <= 1114111 && (point < PRIVATE_START || point > PRIVATE_END)) {
        text2 += String.fromCodePoint(point);
      }
    }
  }
  return fromCodePoint(code, modifiers, event, text2);
}
var BUTTONS = ["left", "middle", "right", "none"];
var SCROLLS = ["scroll-up", "scroll-down", "scroll-left", "scroll-right"];
function mouseKey(params, final) {
  const parts = params.slice(1).split(";");
  const code = parseInt(parts[0] ?? "", 10);
  const x = parseInt(parts[1] ?? "", 10);
  const y = parseInt(parts[2] ?? "", 10);
  if (!(code >= 0 && code < 128 && x >= 1 && y >= 1) || final !== "M" && final !== "m") {
    return null;
  }
  const item = key("mouse", "", 1 + (code >> 2 & 7));
  const button = BUTTONS[code & 3] ?? "none";
  let action = final === "m" ? "release" : "press";
  if (code & 64) {
    action = SCROLLS[code & 3] ?? "scroll-up";
  } else if (code & 32) {
    action = button === "none" ? "move" : "drag";
  }
  item.mouse = { action, button: code & 64 ? "none" : button, x: x - 1, y: y - 1 };
  return item;
}
function csiKey(params, final) {
  if (params.startsWith("<")) {
    return mouseKey(params, final);
  }
  if (params === "" && (final === "I" || final === "O")) {
    return key(final === "I" ? "focus" : "blur");
  }
  if (params.startsWith("?")) {
    return null;
  }
  if (final === "t") {
    const report2 = params.split(";");
    if (report2.length === 3 && /^[0-9]+$/.test(report2[0] ?? "") && /^[0-9]+$/.test(report2[1] ?? "") && /^[0-9]+$/.test(report2[2] ?? "")) {
      return key("reply", `[${params}t`);
    }
    return null;
  }
  const parts = params.split(";");
  const modifiers = parseInt(parts[1] ?? "1", 10) || 1;
  const event = eventOf(parts[1] ?? "");
  if (final === "~") {
    if (parts[0] === "27" && parts.length >= 3) {
      const code = parseInt(parts[2] ?? "", 10) || 0;
      if (code <= 0 || code > 1114111 || code >= 55296 && code <= 57343 || code >= PRIVATE_START && code <= PRIVATE_END) {
        return null;
      }
      return fromCodePoint(code, modifiers, event);
    }
    const name2 = tildeKeys[parts[0] ?? ""];
    return name2 ? key(name2, "", modifiers, event) : null;
  }
  if (final === "u") {
    return codeKey(parts, modifiers, event);
  }
  if (final === "Z") {
    return key("tab", "", 2, event);
  }
  const name = letterKeys[final];
  return name ? key(name, "", modifiers, event) : null;
}
function isTyped(item) {
  if (item.event === "release") {
    return false;
  }
  const name = item.name;
  return name !== "reply" && name !== "focus" && name !== "blur" && name !== "shift" && name !== "ctrl" && name !== "alt" && name !== "mouse";
}
function createKeyReader(options = {}) {
  const escapeDelay = options.escapeDelay ?? 25;
  const sequenceDelay = options.sequenceDelay ?? 250;
  let pasting = false;
  let pasted = "";
  let held = "";
  let heldDelay = 0;
  let heldAlone = false;
  function holdFor(prefix, delay) {
    held = prefix;
    heldDelay = delay;
  }
  function read2(input) {
    const keys = [];
    let chunk;
    if (held && !pasting && input.startsWith(ESC) && !held.startsWith(REPLY_OSC) && !held.startsWith(REPLY_APC)) {
      if (held === ESC) {
        chunk = held + input;
      } else if (held === ESC + ESC) {
        const escape = key("escape", "", 3);
        escape.alone = true;
        keys.push(escape);
        chunk = input;
      } else {
        chunk = input;
      }
    } else {
      chunk = held + input;
    }
    held = "";
    heldDelay = 0;
    heldAlone = false;
    let index = 0;
    while (index < chunk.length) {
      if (pasting) {
        const close = chunk.indexOf(PASTE_END, index);
        if (close < 0) {
          const tail = chunk.slice(index);
          let keep = 0;
          for (let size = Math.min(PASTE_END.length - 1, tail.length); size > 0; size--) {
            if (tail.endsWith(PASTE_END.slice(0, size))) {
              keep = size;
              break;
            }
          }
          pasted += tail.slice(0, tail.length - keep);
          if (keep > 0) {
            holdFor(tail.slice(tail.length - keep), 0);
          }
          break;
        }
        keys.push(key("paste", pasted + chunk.slice(index, close)));
        pasting = false;
        pasted = "";
        index = close + PASTE_END.length;
        continue;
      }
      if (chunk.startsWith(PASTE_START, index)) {
        pasting = true;
        index += PASTE_START.length;
        continue;
      }
      if (chunk.startsWith(REPLY_APC, index)) {
        const close = chunk.indexOf("\x1B\\", index);
        if (close < 0) {
          if (chunk.length - index < 4096) {
            holdFor(chunk.slice(index), sequenceDelay);
            break;
          }
          index += 2;
          continue;
        }
        keys.push(key("reply", chunk.slice(index + 2, close)));
        index = close + 2;
        continue;
      }
      if (chunk.startsWith(REPLY_OSC, index)) {
        const bell = chunk.indexOf("\x07", index);
        const st = chunk.indexOf("\x1B\\", index);
        const close = bell < 0 ? st : st < 0 ? bell : Math.min(bell, st);
        if (close < 0) {
          if (chunk.length - index < 256) {
            holdFor(chunk.slice(index), sequenceDelay);
            break;
          }
          index += 2;
          continue;
        }
        keys.push(key("reply", chunk.slice(index + 2, close)));
        index = close + (close === bell ? 1 : 2);
        continue;
      }
      const char = chunk[index];
      if (char === ESC) {
        const next = chunk[index + 1];
        const alt = next === ESC;
        const at = alt ? index + 1 : index;
        if (alt) {
          if (chunk.startsWith(PASTE_START, at) || chunk.startsWith(REPLY_OSC, at) || chunk.startsWith(REPLY_APC, at)) {
            keys.push(key("escape"));
            index = at;
            continue;
          }
        }
        const symbol = chunk[at + 1];
        if (symbol === "[" || symbol === "O") {
          let end = at + 2;
          while (end < chunk.length && chunk.charCodeAt(end) >= 48 && chunk.charCodeAt(end) <= 63) {
            end++;
          }
          while (end < chunk.length && chunk.charCodeAt(end) >= 32 && chunk.charCodeAt(end) <= 47) {
            end++;
          }
          if (end >= chunk.length) {
            if (chunk.length - index < 32) {
              holdFor(chunk.slice(index), sequenceDelay);
              break;
            }
            index = end;
            continue;
          }
          const parsed = csiKey(chunk.slice(at + 2, end), chunk[end] ?? "");
          if (parsed) {
            if (alt) {
              parsed.alt = true;
            }
            keys.push(parsed);
            index = end + 1;
            continue;
          }
          const point3 = chunk.codePointAt(end);
          const width = point3 !== void 0 && point3 > 65535 ? 2 : 1;
          if (!alt && point3 !== void 0 && end === at + 2 && point3 >= 32 && point3 !== 127) {
            keys.push(key("char", String.fromCodePoint(point3)));
          }
          index = end + width;
          continue;
        }
        if (symbol === void 0) {
          holdFor(chunk.slice(index), escapeDelay);
          break;
        }
        if (alt) {
          keys.push(key("escape", "", 3));
          index = at + 1;
          continue;
        }
        const code2 = symbol.charCodeAt(0);
        if (code2 < 32 || code2 === 127) {
          keys.push(controlKey(code2, true));
          index = at + 2;
          continue;
        }
        const point2 = chunk.codePointAt(at + 1) ?? code2;
        keys.push(key("char", String.fromCodePoint(point2), 3));
        index = at + 2 + (point2 > 65535 ? 1 : 0);
        continue;
      }
      const code = chunk.charCodeAt(index);
      if (code < 32 || code === 127) {
        keys.push(controlKey(code, false));
        index += 1;
        continue;
      }
      const point = chunk.codePointAt(index) ?? code;
      keys.push(key("char", String.fromCodePoint(point)));
      index += point > 65535 ? 2 : 1;
    }
    let typed = 0;
    for (const item of keys) {
      if (isTyped(item)) {
        typed++;
      }
    }
    if (typed + (held === ESC || held === ESC + ESC ? 1 : 0) === 1) {
      for (const item of keys) {
        if (isTyped(item) && item.name !== "paste") {
          item.alone = true;
        }
      }
    }
    if (held === ESC || held === ESC + ESC) {
      heldAlone = typed === 0;
    }
    return keys;
  }
  function flushDelay() {
    return held ? heldDelay : 0;
  }
  function flush() {
    if (!held || pasting) {
      return [];
    }
    const prefix = held;
    const alone = heldAlone;
    held = "";
    heldDelay = 0;
    heldAlone = false;
    if (prefix === ESC) {
      const escape = key("escape");
      escape.alone = alone;
      return [escape];
    }
    if (prefix === ESC + ESC) {
      const escape = key("escape", "", 3);
      escape.alone = alone;
      return [escape];
    }
    return [];
  }
  return { read: read2, flush, flushDelay };
}
function matchesShortcut(item, shortcut) {
  const parts = shortcut.toLowerCase().split("+");
  const name = parts[parts.length - 1];
  const wants = (modifier) => parts.includes(modifier);
  if (wants("ctrl") !== item.ctrl || wants("alt") !== item.alt || wants("shift") !== item.shift) {
    return false;
  }
  if (item.name !== "char") {
    return item.name === name;
  }
  return item.text === " " ? name === "space" : item.text.toLowerCase() === name;
}

// node_modules/tui/dist/terminal/terminal.js
import { writeSync } from "node:fs";
function plainOutput(env, isTTY) {
  return !isTTY || (env.TERM ?? "").toLowerCase() === "dumb";
}
var PASTE_ON = "\x1B[?2004h";
var PASTE_OFF = "\x1B[?2004l";
var inputFramed = true;
var ENTER = "\x1B[?1049h\x1B[?2004h\x1B[>1u\x1B[H\x1B[2J";
var LEAVE = "\x1B[0m\x1B[?25h\x1B[<u\x1B[?1007l\x1B[?2004l\x1B[?1049l";
var ALT_SCROLL_ON = "\x1B[?1007h";
var ALT_SCROLL_OFF = "\x1B[?1007l";
var ENTER_INLINE = "\x1B[?2004h\x1B[>1u";
var LEAVE_INLINE = "\x1B[0m\x1B[?25h\x1B[<u\x1B[?2004l";
var FOCUS_ON = "\x1B[?1004h";
var FOCUS_OFF = "\x1B[?1004l";
var EVENTS_ON = "\x1B[<u\x1B[>27u" + FOCUS_ON;
var EVENTS_OFF = FOCUS_OFF;
var MOUSE_ON = ALT_SCROLL_OFF + "\x1B[?1003h\x1B[?1006h";
var MOUSE_CLICKS_ON = ALT_SCROLL_OFF + "\x1B[?1000h\x1B[?1006h";
var MOUSE_OFF = "\x1B[?1006l\x1B[?1003l\x1B[?1000l";
function mouseMode(setting) {
  if (setting === void 0 || setting === false) {
    return "off";
  }
  if (setting === true) {
    return "motion";
  }
  return setting.motion === false ? "clicks" : "motion";
}
var BASE64 = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
function base64(text2) {
  return base64Bytes(new TextEncoder().encode(text2));
}
function base64Bytes(bytes) {
  let out = "";
  for (let at = 0; at < bytes.length; at += 3) {
    const first = bytes[at] ?? 0;
    const second = bytes[at + 1] ?? 0;
    const third = bytes[at + 2] ?? 0;
    const group = first << 16 | second << 8 | third;
    out += BASE64[group >> 18 & 63] ?? "";
    out += BASE64[group >> 12 & 63] ?? "";
    out += at + 1 < bytes.length ? BASE64[group >> 6 & 63] ?? "" : "=";
    out += at + 2 < bytes.length ? BASE64[group & 63] ?? "" : "=";
  }
  return out;
}
function watch(name, handler) {
  try {
    process.on(name, handler);
  } catch {
  }
}
function unwatch(name, handler) {
  try {
    process.off(name, handler);
  } catch {
  }
}
var SIGNALS = [
  { name: "SIGHUP", code: 129 },
  { name: "SIGINT", code: 130 },
  { name: "SIGQUIT", code: 131 },
  { name: "SIGTERM", code: 143 }
];
var SIGNAL_TIMEOUT = 2e3;
var SUSPEND_RESTART = 100;
function bindTerminal(options) {
  const customInput = options.input;
  const customOutput = options.output;
  const reader = createKeyReader();
  const inline = options.inline ?? false;
  let mouse = inline ? "off" : mouseMode(options.mouse);
  const plain = options.plain ?? plainOutput(process.env, customOutput ? customOutput.isTTY === true : process.stdout.isTTY === true);
  let bound = false;
  let suspended = false;
  let pasteOn = false;
  let keeper = null;
  let restartTimer = null;
  let inputWatched = false;
  let resizeWatched = false;
  let lastSize = size();
  let terminating = false;
  let cellReport = null;
  let screenReport = null;
  const signals = SIGNALS.map(({ name, code }) => ({
    name,
    handler: () => {
      void terminate(code, name);
    }
  }));
  function size() {
    if (customOutput) {
      return { columns: customOutput.columns || 80, rows: customOutput.rows || 24 };
    }
    return { columns: process.stdout.columns || 80, rows: process.stdout.rows || 24 };
  }
  function cellSize() {
    if (cellReport) {
      return cellReport;
    }
    if (!screenReport) {
      return null;
    }
    const screen = size();
    return {
      width: Math.max(1, Math.round(screenReport.width / screen.columns)),
      height: Math.max(1, Math.round(screenReport.height / screen.rows))
    };
  }
  function pixelSize() {
    if (screenReport) {
      return screenReport;
    }
    if (!cellReport) {
      return null;
    }
    const screen = size();
    return {
      width: cellReport.width * screen.columns,
      height: cellReport.height * screen.rows
    };
  }
  function reportPixels() {
    options.onPixels?.(cellSize(), pixelSize());
  }
  function askPixels() {
    if (!plain) {
      write2("\x1B[14t\x1B[16t");
    }
  }
  function readPixels(report2) {
    const parts = report2.slice(1, -1).split(";");
    if (parts.length !== 3) {
      return false;
    }
    const code = parseInt(parts[0] ?? "", 10);
    const height = parseInt(parts[1] ?? "", 10);
    const width = parseInt(parts[2] ?? "", 10);
    if (!(width > 0 && height > 0) || code !== 4 && code !== 6) {
      return false;
    }
    const found = { width, height };
    if (code === 6) {
      cellReport = found;
    } else {
      screenReport = found;
    }
    reportPixels();
    return true;
  }
  function write2(bytes) {
    if (customOutput) {
      customOutput.write(bytes);
    } else {
      process.stdout.write(bytes);
    }
  }
  function rawMode(on) {
    if (customInput) {
      if (customInput.isTTY && customInput.setRawMode) {
        customInput.setRawMode(on);
      }
    } else if (process.stdin.isTTY) {
      process.stdin.setRawMode(on);
    }
  }
  function frameInput(on) {
    if (customInput) {
      if (!customInput.write) {
        return false;
      }
      try {
        customInput.write(on ? PASTE_ON : PASTE_OFF);
        return true;
      } catch {
        return false;
      }
    }
    try {
      writeSync(process.stdin.fd, on ? PASTE_ON : PASTE_OFF);
      return true;
    } catch {
      return false;
    }
  }
  const decoder = new TextDecoder();
  let flushTimer = null;
  function scheduleFlush() {
    if (flushTimer !== null) {
      clearTimeout(flushTimer);
      flushTimer = null;
    }
    const delay = reader.flushDelay();
    if (delay > 0) {
      flushTimer = setTimeout(() => {
        flushTimer = null;
        if (bound) {
          deliver(reader.flush());
        }
      }, delay);
    }
  }
  function readReply(item) {
    return item.name === "reply" && item.text.startsWith("[") && item.text.endsWith("t") && readPixels(item.text);
  }
  function deliver(keys) {
    let kept = null;
    for (let index = 0; index < keys.length; index++) {
      if (readReply(keys[index])) {
        if (!kept) {
          kept = keys.slice(0, index);
        }
      } else if (kept) {
        kept.push(keys[index]);
      }
    }
    const out = kept ?? keys;
    if (out.length === 0) {
      return;
    }
    if (options.onKeys) {
      options.onKeys(out);
    } else {
      for (const item of out) {
        options.onKey(item);
      }
    }
  }
  const onData = (chunk) => {
    if (!bound) {
      return;
    }
    deliver(reader.read(decoder.decode(chunk, { stream: true })));
    scheduleFlush();
  };
  const onResize = () => {
    if (!bound) {
      return;
    }
    lastSize = size();
    screenReport = null;
    options.onResize?.(lastSize);
    reportPixels();
    askPixels();
  };
  function leave() {
    if (restartTimer !== null) {
      clearTimeout(restartTimer);
      restartTimer = null;
    }
    if (keeper !== null) {
      clearInterval(keeper);
      keeper = null;
    }
    if (!bound) {
      return;
    }
    bound = false;
    if (flushTimer !== null) {
      clearTimeout(flushTimer);
      flushTimer = null;
    }
    if (pasteOn) {
      frameInput(false);
      pasteOn = false;
    }
    inputFramed = true;
    if (!plain) {
      if (options.onRestore) {
        write2(options.onRestore());
      }
      write2(
        // Ends a synchronized update a signal caught in the middle of.
        "\x1B[?2026l" + (options.keyEvents ? EVENTS_OFF : mouse === "off" ? "" : FOCUS_OFF) + (mouse === "off" ? "" : MOUSE_OFF) + (inline ? LEAVE_INLINE : LEAVE)
      );
    }
    rawMode(false);
    if (customInput) {
      customInput.pause();
      if (inputWatched) {
        if (customInput.off) {
          customInput.off("data", onData);
          inputWatched = false;
        } else if (customInput.removeListener) {
          customInput.removeListener("data", onData);
          inputWatched = false;
        }
      }
    } else {
      process.stdin.pause();
    }
    if (customOutput && resizeWatched) {
      if (customOutput.off) {
        customOutput.off("resize", onResize);
        resizeWatched = false;
      } else if (customOutput.removeListener) {
        customOutput.removeListener("resize", onResize);
        resizeWatched = false;
      }
    }
    process.off("exit", onExit);
    unwatch("SIGCONT", onContinue);
    unwatch("SIGTSTP", suspend);
    process.off("uncaughtException", onCrash);
    for (const { name, handler } of signals) {
      unwatch(name, handler);
    }
  }
  function setMouse(setting) {
    const next = inline ? "off" : mouseMode(setting);
    if (next === mouse) {
      return;
    }
    const previous = mouse;
    mouse = next;
    if (!bound || plain) {
      return;
    }
    if (!options.keyEvents && previous === "off" !== (next === "off")) {
      write2(next === "off" ? FOCUS_OFF : FOCUS_ON);
    }
    if (previous !== "off") {
      write2(MOUSE_OFF);
    }
    if (next === "motion") {
      write2(MOUSE_ON);
    } else if (next === "clicks") {
      write2(MOUSE_CLICKS_ON);
    } else {
      write2(ALT_SCROLL_ON);
    }
  }
  function enter() {
    bound = true;
    inputFramed = !plain;
    scheduleFlush();
    if (!plain) {
      write2((inline ? ENTER_INLINE : ENTER) + (options.keyEvents ? EVENTS_ON : mouse === "off" ? "" : FOCUS_ON) + (mouse === "motion" ? MOUSE_ON : mouse === "clicks" ? MOUSE_CLICKS_ON : inline ? "" : ALT_SCROLL_ON));
    } else {
      const inputTTY = customInput ? customInput.isTTY === true : process.stdin.isTTY === true;
      inputFramed = false;
      if (inputTTY) {
        pasteOn = frameInput(true);
      }
    }
    rawMode(true);
    if (customInput) {
      if (!inputWatched) {
        customInput.on("data", onData);
        inputWatched = true;
      }
      customInput.resume();
    } else {
      if (!inputWatched) {
        process.stdin.on("data", onData);
        inputWatched = true;
      }
      process.stdin.resume();
    }
    if (!plain) {
      if (customOutput) {
        if (customOutput.on && !resizeWatched) {
          customOutput.on("resize", onResize);
          resizeWatched = true;
        }
      } else if (!resizeWatched) {
        process.stdout.on("resize", onResize);
        resizeWatched = true;
      }
    }
    process.on("exit", onExit);
    watch("SIGCONT", onContinue);
    watch("SIGTSTP", suspend);
    process.on("uncaughtException", onCrash);
    for (const { name, handler } of signals) {
      watch(name, handler);
    }
    askPixels();
    reportPixels();
  }
  function restore() {
    leave();
  }
  async function terminate(code, name) {
    if (terminating) {
      return;
    }
    terminating = true;
    try {
      options.onSignalStart?.();
    } catch {
    }
    leave();
    const timer = setTimeout(() => process.exit(code), SIGNAL_TIMEOUT);
    try {
      await options.onSignal?.(name);
    } catch {
    }
    clearTimeout(timer);
    process.exit(code);
  }
  const onExit = () => leave();
  function onCrash(error) {
    leave();
    process.stderr.write(`${error instanceof Error ? error.stack ?? error.message : String(error)}
`);
    process.exit(1);
  }
  function suspend() {
    if (!bound || suspended) {
      return;
    }
    suspended = true;
    leave();
    keeper = setInterval(() => {
    }, 1e3);
    watch("SIGCONT", onContinue);
    try {
      process.kill(process.pid, "SIGTSTP");
    } catch {
      suspended = false;
      if (keeper !== null) {
        clearInterval(keeper);
        keeper = null;
      }
      restart();
      return;
    }
    restartTimer = setTimeout(onContinue, SUSPEND_RESTART);
  }
  function restart() {
    enter();
    const next = size();
    if (next.columns !== lastSize.columns || next.rows !== lastSize.rows) {
      lastSize = next;
      options.onResize?.(next);
    }
    options.onResume?.();
  }
  function onContinue() {
    if (restartTimer !== null) {
      clearTimeout(restartTimer);
      restartTimer = null;
    }
    unwatch("SIGCONT", onContinue);
    if (!suspended) {
      return;
    }
    suspended = false;
    if (keeper !== null) {
      clearInterval(keeper);
      keeper = null;
    }
    restart();
  }
  enter();
  return {
    get columns() {
      return size().columns;
    },
    get rows() {
      return size().rows;
    },
    /** One cell's size in device pixels, or null when the terminal hasn't reported it. */
    get cellSize() {
      return cellSize();
    },
    /** The screen's size in device pixels, or null when the terminal hasn't reported it. */
    get pixelSize() {
      return pixelSize();
    },
    /** Writes bytes as they are: a renderer's frame. */
    write: (bytes) => write2(bytes),
    /**
     * Puts text on the system clipboard, through the terminal (OSC 52): it works over SSH too.
     * Some terminals ask first, or need it turned on.
     */
    copy: (text2) => {
      if (!plain) {
        write2(`\x1B]52;c;${base64(text2)}\x07`);
      }
    },
    /** Asks for the terminal's background color; the answer comes as a `reply` key. */
    askBackground: () => {
      if (!plain) {
        write2("\x1B]11;?\x1B\\");
      }
    },
    /** Changes how much of the mouse the terminal sends, while the app runs. */
    setMouse,
    /** Puts the terminal back and stops the process until it's continued. */
    suspend,
    restore
  };
}

// node_modules/tui/dist/primitive/primitive.js
var controlledChanged = false;
function takeControlledChange() {
  const changed = controlledChanged;
  controlledChanged = false;
  return changed;
}

// node_modules/tui/dist/app/app.js
var HOLD_WITHOUT_RELEASE = 500;
function graphicsOf(env) {
  if (env.TMUX || (env.TERM ?? "").startsWith("screen")) {
    return false;
  }
  return env.TERM === "xterm-kitty" || env.TERM === "xterm-ghostty" || env.TERM === "xterm-rex";
}
var ARROWS = {
  "scroll-up": "up",
  "scroll-down": "down",
  "scroll-left": "left",
  "scroll-right": "right"
};
function arrowKey(name) {
  return {
    name,
    text: "",
    base: name,
    event: "press",
    ctrl: false,
    alt: false,
    shift: false,
    alone: true
  };
}
function wheeled(item) {
  return item.mouse !== void 0 && item.mouse.action.startsWith("scroll-");
}
function navigation(item) {
  if (item.mouse) {
    return wheeled(item);
  }
  return item.name === "up" || item.name === "down" || item.name === "left" || item.name === "right" || item.name === "home" || item.name === "end" || item.name === "pageup" || item.name === "pagedown";
}
var UNHANDLED = 0;
var COMPONENT = 1;
var APP = 2;
function inside(rect, x, y) {
  return x >= rect.x && y >= rect.y && x < rect.x + rect.columns && y < rect.y + rect.rows;
}
function positive(value, fallback) {
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? Math.floor(value) : fallback;
}
function sameBytes(first, second) {
  if (first.length !== second.length) {
    return false;
  }
  for (let index = 0; index < first.length; index++) {
    if (first[index] !== second[index]) {
      return false;
    }
  }
  return true;
}
var ANIMATION_INTERVAL = 1e3 / 60;
var SYNC_START = "\x1B[?2026h";
var FPS_WINDOW = 240;
function createLoop(options, columns, rows, clock) {
  const styles = createStyles();
  let cells2 = createCells(columns, rows);
  let dirty = true;
  let unpainted = false;
  let scheduled = null;
  const frame = createFrame(cells2, styles, () => {
    dirty = true;
    scheduled?.();
  }, options.theme ?? defaultTheme, mergeGlyphs(defaultGlyphs, options.glyphs), mergeSpacing(defaultSpacing, options.spacing));
  frame.animate = () => {
    frame.animating = true;
  };
  frame.focusHooks = {
    getHeard: () => focusHeard,
    reason: () => focusReason,
    setHeard: (part) => {
      focusHeard = part;
    },
    setReason: (reason) => {
      focusReason = reason;
    },
    deliver: deliverFocus,
    compose,
    snapshot: () => ({
      layers: openLayers.slice(),
      saved: new Map(savedFocus)
    }),
    restore: (snapshot) => {
      openLayers.length = 0;
      for (const layer of snapshot.layers) {
        openLayers.push(layer);
      }
      savedFocus.clear();
      snapshot.saved.forEach((saved, id) => savedFocus.set(id, saved));
    }
  };
  frame.focus = focus;
  frame.focusComponent = focusComponent;
  function draw2() {
    const now = clock();
    frame.delta = frame.generation ? Math.max(0, now - frame.time) : 0;
    frame.time = now;
    beginDraw(frame);
    try {
      compose();
    } finally {
      endDraw();
    }
    takeControlledChange();
  }
  let focusReason = "auto";
  let focusHeard = null;
  const savedFocus = /* @__PURE__ */ new Map();
  const openLayers = [];
  function topLayer() {
    return frame.layers.length ? frame.layers[frame.layers.length - 1] ?? null : null;
  }
  function modalOpen() {
    for (let index = 0; index < frame.layers.length; index++) {
      if (frame.layers[index]?.modal) {
        return true;
      }
    }
    return false;
  }
  function allowedOwner(owner) {
    return !frame.keysFirstAllowed || owner === "" || frame.keysFirstAllowed(owner);
  }
  function candidates() {
    return modalOpen() ? frame.focusables.filter((item) => item.trapped) : frame.focusables;
  }
  function eligible() {
    return candidates().filter((item) => !item.disabled);
  }
  function tabOrder() {
    const all = eligible();
    const ranked = all.filter((item) => item.tabIndex !== void 0 && (item.tabIndex ?? 0) >= 0);
    ranked.sort((left, right) => (left.tabIndex ?? 0) - (right.tabIndex ?? 0));
    return ranked.concat(all.filter((item) => item.tabIndex === void 0));
  }
  function targetOf(id) {
    return frame.focusables.find((item) => item.id === id) ?? frame.focusables.find((item) => item.root === id && !item.disabled);
  }
  function layerTarget(id) {
    const exact = frame.focusables.find((item) => item.id === id);
    if (exact) {
      return exact.disabled ? void 0 : exact;
    }
    return frame.focusables.find((item) => item.root === id && !item.disabled);
  }
  function focusOn(target, reason) {
    if (!target || target.disabled) {
      return false;
    }
    if (modalOpen() && !target.trapped) {
      return false;
    }
    if (frame.focused !== target.id) {
      frame.focused = target.id;
      focusReason = reason;
      frame.redraw();
    }
    return true;
  }
  function focus(id, reason = "programmatic") {
    return focusOn(targetOf(id), reason);
  }
  function focusComponent(id) {
    return focusOn(frame.focusables.find((item) => item.root === id && !item.disabled), "programmatic");
  }
  function deliverFocus(allowed) {
    const next = frame.focusables.find((item) => item.id === frame.focused) ?? null;
    if ((next?.id ?? "") === (focusHeard?.id ?? "")) {
      focusHeard = next;
      return false;
    }
    if (next && allowed && !allowed(next.root)) {
      return false;
    }
    const reason = next ? focusReason : "removed";
    if (focusHeard) {
      focusHeard.onBlur?.({ id: focusHeard.root, part: focusHeard.id, reason });
    }
    if (next) {
      next.onFocus?.({ id: next.root, part: next.id, reason });
    }
    focusHeard = next;
    focusReason = "auto";
    return true;
  }
  function compose() {
    dirty = false;
    unpainted = true;
    frame.surfaceUsed = false;
    clear(cells2);
    frame.focusables.length = 0;
    frame.seen.clear();
    frame.generation++;
    frame.cursor = null;
    frame.trapDepth = 0;
    frame.layers.length = 0;
    frame.trapIds.length = 0;
    frame.agents.length = 0;
    frame.privateParts.length = 0;
    frame.regions.length = 0;
    frame.owner = "";
    frame.blocked = false;
    frame.keysHandler = null;
    frame.keysHandlerOwner = "";
    frame.animating = false;
    const before = frame.focused;
    options.view(frame);
    const layers = frame.layers;
    let restored = "";
    let finalTarget = "";
    for (let index = openLayers.length - 1; index >= 0; index--) {
      const closed = openLayers[index];
      if (!closed) {
        continue;
      }
      let open = false;
      for (let next = 0; next < layers.length; next++) {
        if (layers[next]?.id === closed.id) {
          open = true;
          break;
        }
      }
      if (open) {
        continue;
      }
      if (closed.finalFocus) {
        finalTarget = closed.finalFocus;
      }
      if (closed.restoreFocus) {
        const saved = savedFocus.get(closed.id);
        if (saved !== void 0) {
          restored = saved;
        }
      }
      savedFocus.delete(closed.id);
    }
    let opened = null;
    for (let index = 0; index < layers.length; index++) {
      const layer = layers[index];
      if (!layer) {
        continue;
      }
      let known = false;
      for (let previous = 0; previous < openLayers.length; previous++) {
        if (openLayers[previous]?.id === layer.id) {
          known = true;
          break;
        }
      }
      if (known) {
        continue;
      }
      if (layer.restoreFocus && (layer.modal || layer.initialFocus)) {
        savedFocus.set(layer.id, before);
      }
      if (layer.initialFocus || layer.modal) {
        opened = layer;
      }
    }
    openLayers.length = 0;
    for (let index = 0; index < layers.length; index++) {
      const layer = layers[index];
      if (layer) {
        openLayers.push(layer);
      }
    }
    let refocus = false;
    if (opened) {
      let next = opened.initialFocus ? layerTarget(opened.initialFocus) : void 0;
      if (next && modalOpen() && !next.trapped) {
        next = void 0;
      }
      if (!next && opened.modal) {
        const members = eligible().filter((item) => item.trap === opened.id);
        next = members.find((item) => item.autoFocus) ?? members[0];
      }
      if (next && frame.focused !== next.id) {
        frame.focused = next.id;
        focusReason = "auto";
        refocus = true;
      }
    }
    let back = finalTarget ? layerTarget(finalTarget) : void 0;
    if (back && modalOpen() && !back.trapped) {
      back = void 0;
    }
    if (!back && restored) {
      back = eligible().find((item) => item.id === restored);
    }
    if (back) {
      if (frame.focused !== back.id) {
        frame.focused = back.id;
        focusReason = "restore";
        refocus = true;
      }
    }
    const restoring = restored !== "" || finalTarget !== "";
    const order = eligible();
    if (order.length && !order.some((item) => item.id === frame.focused)) {
      const next = restoring ? order[0] : order.find((item) => item.autoFocus) ?? order[0];
      frame.focused = next.id;
      focusReason = restoring ? "restore" : "auto";
      compose();
      return;
    }
    if (!order.length && frame.focused) {
      frame.focused = "";
      focusReason = "removed";
      refocus = true;
    }
    if (refocus) {
      compose();
      return;
    }
    if (!frame.focusTransaction?.record()) {
      deliverFocus();
    }
  }
  function key2(item) {
    const handled = route2(item) !== UNHANDLED;
    if (dirty) {
      draw2();
    }
    return handled;
  }
  function keys(items, unhandled) {
    let wheelBefore = false;
    for (let index = 0; index < items.length; index++) {
      const item = items[index];
      const moves = navigation(item);
      const wheel = wheeled(item);
      if (dirty && (wheel ? !wheelBefore : !moves)) {
        draw2();
      }
      const handled = route2(item);
      if (handled === UNHANDLED && unhandled) {
        unhandled(item);
      }
      const controlled = takeControlledChange();
      const shares = moves && handled === COMPONENT && !controlled;
      if (dirty && (!shares || index === items.length - 1)) {
        draw2();
      }
      wheelBefore = wheel;
    }
  }
  const held = /* @__PURE__ */ new Map();
  let releases = false;
  frame.held = (name) => {
    const at = held.get(name);
    if (at === void 0) {
      return false;
    }
    return releases || clock() - at < HOLD_WITHOUT_RELEASE;
  };
  function track(item) {
    if (item.name === "blur") {
      held.clear();
      return true;
    }
    if (item.name === "focus") {
      return true;
    }
    if (item.event === "release") {
      releases = true;
      held.delete(item.base);
      return true;
    }
    if (item.name !== "paste" && item.name !== "reply") {
      held.set(item.base, clock());
    }
    return item.name === "shift" || item.name === "ctrl" || item.name === "alt";
  }
  frame.mouse = options.mouse === true || typeof options.mouse === "object" && options.mouse !== null;
  frame.wheelRows = positive(options.wheelRows, 3);
  const surfaces = options.surfaces !== false && (options.colors ?? colorDepthOf(process.env)) === "truecolor";
  frame.surfaces = surfaces;
  function setBackground(background) {
    if (background === null || background === frame.background) {
      return;
    }
    frame.background = background;
    if (!surfaces) {
      return;
    }
    frame.tint = surfaceFor(background);
    if (frame.surfaceUsed) {
      frame.redraw();
    }
  }
  function unhandledMouse(item) {
    if (modalOpen()) {
      return UNHANDLED;
    }
    if (options.keys?.(item, frame)) {
      frame.redraw();
      return APP;
    }
    return UNHANDLED;
  }
  function point(item, mouse) {
    frame.pointer.x = mouse.x;
    frame.pointer.y = mouse.y;
    const top = topLayer();
    const outsideOwner = top?.onOutsidePressOwner ?? "";
    if (top?.onOutsidePress && mouse.action === "press") {
      const on = top.contains ? top.contains(mouse.x, mouse.y) : inside(top.rect, mouse.x, mouse.y);
      if (!on && allowedOwner(outsideOwner) && top.onOutsidePress(item)) {
        frame.redraw();
        return COMPONENT;
      }
    }
    const trapping = modalOpen();
    const regions = frame.regions;
    if (mouse.action.startsWith("scroll-") && !options.wheelAsArrows) {
      for (let index = regions.length - 1; index >= 0; index--) {
        const region = regions[index];
        if (!region || trapping && !region.trapped || !inside(region.rect, mouse.x, mouse.y)) {
          continue;
        }
        if (region.disabled) {
          continue;
        }
        frame.pointerRoot = region.root;
        const took = region.wheel?.(item) === true || region.mouse?.(item) === true;
        frame.pointerRoot = "";
        if (took) {
          frame.redraw();
          return COMPONENT;
        }
      }
      return trapping ? UNHANDLED : unhandledMouse(item);
    }
    for (let index = regions.length - 1; index >= 0; index--) {
      const region = regions[index];
      if (!region || trapping && !region.trapped || !inside(region.rect, mouse.x, mouse.y)) {
        continue;
      }
      const click = mouse.action === "press" && mouse.button === "left";
      if (click && region.owner && !region.disabled) {
        focus(region.owner, "click");
      }
      let tookMouse = false;
      if (!region.disabled) {
        frame.pointerRoot = region.root;
        tookMouse = region.mouse?.(item) === true;
        frame.pointerRoot = "";
      }
      if (tookMouse) {
        frame.redraw();
        return COMPONENT;
      }
      if (click && !region.disabled && (region.owner || region.press)) {
        frame.pointerRoot = region.root;
        region.press?.(item);
        frame.pointerRoot = "";
        frame.redraw();
        return COMPONENT;
      }
      const arrow = ARROWS[mouse.action];
      if (arrow && !region.disabled) {
        const owner = region.owner ? targetOf(region.owner) : void 0;
        if (region.keys?.(arrowKey(arrow))) {
          frame.redraw();
          return COMPONENT;
        }
        if (owner && owner.keys !== region.keys && owner.keys(arrowKey(arrow))) {
          frame.redraw();
          return COMPONENT;
        }
      }
    }
    if (trapping) {
      return UNHANDLED;
    }
    return unhandledMouse(item);
  }
  function route2(item) {
    if (item.name === "reply") {
      setBackground(backgroundFrom(item.text));
    }
    if (frame.captureKey !== null) {
      const result = frame.captureKey(item);
      if (result === 3) {
        return unhandledMouse(item);
      }
      if (result !== 0) {
        frame.redraw();
        return result === 2 ? APP : COMPONENT;
      }
    }
    if (track(item)) {
      return UNHANDLED;
    }
    if (item.mouse) {
      return point(item, item.mouse);
    }
    const top = topLayer();
    const firstOwner = top?.keysFirstOwner ?? "";
    if (top?.keysFirst && allowedOwner(firstOwner) && top.keysFirst(item)) {
      frame.redraw();
      return APP;
    }
    if (frame.keysFirstAllowed) {
      const current = frame.focusables.find((candidate) => candidate.id === frame.focused);
      if (current && !frame.keysFirstAllowed(current.root)) {
        return UNHANDLED;
      }
    }
    if (item.name === "tab" && !item.ctrl && !item.alt || matchesShortcut(item, "shift+tab")) {
      const current = eligible().find((candidate) => candidate.id === frame.focused);
      if (current?.acceptsTab && current.keys(item)) {
        frame.redraw();
        return COMPONENT;
      }
      const order = tabOrder();
      if (order.length && item.name !== "paste") {
        const at = order.findIndex((candidate) => candidate.id === frame.focused);
        if (at < 0) {
          frame.focused = order[item.shift ? order.length - 1 : 0].id;
          focusReason = item.shift ? "shift-tab" : "tab";
        } else {
          const step = item.shift ? order.length - 1 : 1;
          frame.focused = order[(at + step) % order.length].id;
          focusReason = item.shift ? "shift-tab" : "tab";
        }
        frame.redraw();
        return COMPONENT;
      }
    }
    const focused = eligible().find((candidate) => candidate.id === frame.focused);
    if (focused?.keys(item)) {
      frame.redraw();
      return COMPONENT;
    }
    const keysOwner = top?.keysOwner ?? "";
    if (top?.keys && allowedOwner(keysOwner) && top.keys(item)) {
      frame.redraw();
      return APP;
    }
    const escapeOwner = top?.onEscapeOwner ?? "";
    if (item.name === "escape" && top?.onEscape && allowedOwner(escapeOwner) && top.onEscape(item)) {
      frame.redraw();
      return APP;
    }
    if (modalOpen()) {
      return UNHANDLED;
    }
    if (options.keys?.(item, frame)) {
      frame.redraw();
      return APP;
    }
    return UNHANDLED;
  }
  function resize(nextColumns, nextRows) {
    cells2 = createCells(nextColumns, nextRows);
    frame.cells = cells2;
    frame.rect = { x: 0, y: 0, columns: nextColumns, rows: nextRows };
    frame.redraw();
  }
  function press(shortcut) {
    const parts = shortcut.split("+");
    const name = parts[parts.length - 1];
    const space = name === "space";
    const single = space || name.length === 1;
    return key2({
      name: single ? "char" : name,
      text: single ? space ? " " : name : "",
      base: single ? space || name === " " ? "space" : name.toLowerCase() : name,
      event: "press",
      ctrl: parts.includes("ctrl"),
      alt: parts.includes("alt"),
      shift: parts.includes("shift"),
      alone: true
    });
  }
  function type(text2) {
    for (const char of text2) {
      key2({
        name: "char",
        text: char,
        base: char === " " ? "space" : char.toLowerCase(),
        event: "press",
        ctrl: false,
        alt: false,
        shift: false,
        alone: true
      });
    }
  }
  function screen() {
    const lines = [];
    for (let row = 0; row < frame.cells.rows; row++) {
      lines.push(rowText(frame.cells, row).trimEnd());
    }
    return lines;
  }
  return {
    frame,
    styles,
    surfaces,
    setBackground,
    draw: draw2,
    key: key2,
    keys,
    press,
    type,
    screen,
    resize,
    get dirty() {
      return dirty;
    },
    /** Takes the frame drawn since the last call, if there is one. */
    takeFrame: () => {
      const fresh = unpainted;
      unpainted = false;
      return fresh;
    },
    onDirty: (callback) => {
      scheduled = callback;
    }
  };
}
function runApp(options) {
  const agent2 = options.agent;
  const mcp = agent2?.serve() ?? false;
  let terminal2 = null;
  const inline = options.rows !== void 0;
  const height = (screen) => inline ? Math.max(1, Math.min(options.rows ?? 1, screen)) : screen;
  const columns = options.output ? options.output.columns || 80 : process.stdout.columns || 80;
  const rows = height(options.output ? options.output.rows || 24 : process.stdout.rows || 24);
  const started = performance.now();
  const clock = () => performance.now() - started;
  const loop = createLoop(options, columns, rows, clock);
  const capture = options.mouse === void 0 || options.mouse === false ? true : options.mouse;
  let wantedMouse = loop.frame.mouse;
  let asked = false;
  const plain = plainOutput(process.env, options.output ? options.output.isTTY === true : process.stdout.isTTY === true);
  const renderer = createRenderer(loop.styles, {
    colors: options.colors ?? colorDepthOf(process.env),
    inline,
    plain
  });
  let pending = false;
  let shown = null;
  const painted = new Float64Array(FPS_WINDOW);
  let paints = 0;
  const interval = options.fps && options.fps > 0 ? 1e3 / options.fps : 0;
  let ticker = null;
  let animator = null;
  let due = 0;
  let stoppedWith = null;
  let awaiting = false;
  let halted = false;
  let settleDone = null;
  const completion = new Promise((resolve2) => {
    settleDone = resolve2;
  });
  function finish(code) {
    if (stoppedWith !== null) {
      return;
    }
    stoppedWith = code;
    settleDone?.(code);
  }
  function measure(now) {
    let count = 0;
    const kept = Math.min(paints, FPS_WINDOW);
    for (let index = 0; index < kept; index++) {
      if (now - (painted[index] ?? 0) < 1e3) {
        count++;
      }
    }
    return count;
  }
  function paint2(final = false) {
    pending = false;
    if (!terminal2 || halted) {
      return;
    }
    if (loop.dirty) {
      loop.frame.fps = measure(clock());
      loop.draw();
    }
    if (loop.frame.mouse !== wantedMouse) {
      wantedMouse = loop.frame.mouse;
      terminal2.setMouse(wantedMouse ? capture : false);
    }
    if (!loop.takeFrame()) {
      return;
    }
    if ((!plain || inline) && loop.frame.animating && !interval && !animator) {
      animator = setTimeout(animateFrame, ANIMATION_INTERVAL);
    }
    if (!plain) {
      const graphics = loop.frame.graphicsOut;
      if (graphics.length) {
        terminal2.write(SYNC_START);
        for (const piece of graphics) {
          terminal2.write(piece);
        }
        graphics.length = 0;
      }
    }
    const bytes = renderer.render(loop.frame.cells, loop.frame.cursor);
    if (plain) {
      if (!inline && !final) {
        return;
      }
      if (shown && sameBytes(shown, bytes)) {
        return;
      }
      shown = bytes.slice();
    }
    terminal2.write(bytes);
    if (!asked && !final && !plain && loop.surfaces && loop.frame.surfaceUsed && process.env.TERM !== "linux") {
      asked = true;
      terminal2.askBackground();
    }
    painted[paints % FPS_WINDOW] = clock();
    paints++;
  }
  function animateFrame() {
    animator = null;
    if (terminal2 && !halted) {
      loop.frame.redraw();
    }
  }
  function tick() {
    ticker = null;
    if (!terminal2 || halted) {
      return;
    }
    loop.frame.redraw();
    const now = clock();
    due = Math.max(due + interval, now);
    ticker = setTimeout(tick, due - now);
  }
  loop.onDirty(() => {
    if (!pending && !halted) {
      pending = true;
      setImmediate(paint2);
    }
  });
  function halt() {
    halted = true;
    if (ticker) {
      clearTimeout(ticker);
      ticker = null;
    }
    if (animator) {
      clearTimeout(animator);
      animator = null;
    }
  }
  function release2() {
    if (ticker) {
      clearTimeout(ticker);
      ticker = null;
    }
    if (animator) {
      clearTimeout(animator);
      animator = null;
    }
    loop.frame.redraw();
    paint2(true);
    terminal2?.restore();
    terminal2 = null;
  }
  function stop() {
    release2();
    finish(0);
  }
  function exit(code = 0) {
    release2();
    finish(code);
    process.exit(code);
  }
  function interrupt(code) {
    release2();
    finish(code);
    if (awaiting) {
      process.exitCode = code;
    } else {
      process.exit(code);
    }
  }
  const app = {
    frame: loop.frame,
    stop,
    exit,
    /**
     * A promise that settles when the app stops, with the code it stopped with: 0 for `stop`,
     * `exit`'s code, or 130 for an unhandled Ctrl+C. Calling it takes over Ctrl+C: the terminal
     * is given back and the promise settles, instead of the process exiting at once.
     */
    done: () => {
      awaiting = true;
      return completion;
    },
    redraw: () => loop.frame.redraw(),
    /**
     * Moves the focus to a part by its id, or to a component's id for its first part that takes
     * keys. False when it isn't drawn, takes no keys, or a dialog keeps it out.
     */
    focus: (id) => {
      const moved = loop.frame.focus(id);
      if (moved) {
        paint2();
      }
      return moved;
    },
    /** The id of the part with the focus, or "" when none takes it. */
    focused: () => loop.frame.focused,
    /** Draws now what changed, instead of on the next turn of the event loop. */
    settle: paint2,
    press: (shortcut) => {
      loop.press(shortcut);
      paint2();
    },
    type: (text2) => {
      loop.type(text2);
      paint2();
    },
    screen: () => {
      paint2();
      return loop.screen();
    }
  };
  if (mcp) {
    return app;
  }
  loop.frame.copy = (value) => {
    terminal2?.copy(value);
  };
  loop.frame.graphics = !plain && graphicsOf(process.env) && (options.colors ?? colorDepthOf(process.env)) === "truecolor";
  function unhandled(item) {
    if (matchesShortcut(item, "ctrl+c")) {
      interrupt(130);
    } else if (matchesShortcut(item, "ctrl+z")) {
      terminal2?.suspend();
    }
  }
  terminal2 = bindTerminal({
    input: options.input,
    output: options.output,
    inline,
    plain,
    keyEvents: options.heldKeys ?? false,
    mouse: inline ? false : options.mouse ?? false,
    onSignal: options.onSignal,
    onSignalStart: halt,
    onKey: (item) => {
      if (!loop.key(item)) {
        unhandled(item);
      }
    },
    onKeys: (items) => loop.keys(items, unhandled),
    onResize: (size) => {
      renderer.resize(size.columns);
      loop.resize(size.columns, height(size.rows));
    },
    onPixels: (cell, screen) => {
      loop.frame.cellSize = cell;
      loop.frame.pixelSize = screen;
      loop.frame.redraw();
      paint2();
    },
    onRestore: () => inline ? renderer.leave() : new Uint8Array(0),
    onResume: () => {
      renderer.invalidate();
      loop.frame.redraw();
      paint2();
    }
  });
  paint2();
  if (interval) {
    due = clock();
    tick();
  }
  agent2?.listen(app);
  return app;
}

// src/themes.ts
var themes = [
  {
    name: "tide",
    bg: "#101216",
    panel: "#15181d",
    line: "#22272e",
    active: "#1c2528",
    sky: "#7582ac",
    sunset: "#9c8ba1",
    water: "#81bdb0",
    sun: "#d4e7df",
    accent: "#9fcabc",
    text: "#e3e6e7",
    secondary: "#b1b8c0",
    muted: "#828c99",
    warning: "#d3b589",
    error: "#d39795",
    info: "#a3b3cc"
  },
  {
    name: "ember",
    bg: "#171312",
    panel: "#211b1a",
    line: "#342621",
    active: "#442c22",
    sky: "#743849",
    sunset: "#ee7848",
    water: "#793d34",
    sun: "#ffec91",
    accent: "#ffac75",
    text: "#fff4ea",
    secondary: "#ddc2b1",
    muted: "#b49e91",
    warning: "#ffdb80",
    error: "#ff898b",
    info: "#b9b2ff"
  },
  {
    name: "paper",
    bg: "#faf8f2",
    panel: "#f0ede5",
    line: "#e5e2d9",
    active: "#dde8fe",
    sky: "#6595bb",
    sunset: "#eab793",
    water: "#699baf",
    sun: "#fff4d2",
    accent: "#174bba",
    text: "#252a30",
    secondary: "#414d59",
    muted: "#5d666e",
    warning: "#924700",
    error: "#ad263a",
    info: "#07665d"
  }
];
function palette(name) {
  const theme = themes.find((t) => t.name === name);
  if (!theme) throw Error("Unknown theme. Choose " + themes.map((t) => t.name).join(", "));
  return theme;
}

// src/model.ts
function clean(s) {
  return s.replace(/[\x00-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069]/g, " ");
}
function host(t) {
  return t.address.includes("/") ? t.address.split("/")[0] : "local";
}
function pathOf(t) {
  return t.foreground?.cwd || t.cwd;
}
function title(t) {
  return t.status?.title || t.name || t.title || t.address;
}
function stateOf(t) {
  if (t.state === "finished") return t.exit_code === 0 ? "finished" : "failed";
  if (t.reason) return "recovering";
  return t.status?.state || "unknown";
}
function identity(t) {
  return JSON.stringify([t.address, t.created_ms, t.identity, t.pid]);
}
function report(t) {
  return JSON.stringify([
    identity(t),
    stateOf(t),
    t.turn,
    t.status_ms,
    t.status?.kind,
    t.status?.msg,
    title(t),
    t.status?.app,
    t.exit_code,
    pathOf(t),
    t.labels?.task
  ]);
}
var Desk = class {
  mode;
  ready;
  theme = themes[0];
  phone = false;
  reducedMotion = false;
  plain = false;
  panels = [];
  panelTitle = "";
  session = "";
  terminals = [];
  checkouts = [];
  machines = [];
  // The last few comparisons live in RAM. Only digests go to disk.
  recent = /* @__PURE__ */ new Map();
  marks = /* @__PURE__ */ new Map();
  hash = (s) => s;
  problem = "";
  gitError = "";
  notice = "";
  selected = "";
  query = "";
  typing = false;
  unseen = false;
  pane = "brief";
  scroll = 0;
  screen = "";
  inspected = "";
  busy = false;
  scope = "";
  constructor(mode) {
    this.mode = mode;
    this.ready = mode === "demo";
  }
};
var desk = (mode) => new Desk(mode);
function entries(d) {
  const rows = d.terminals.map((t) => {
    const remote = t.address.includes("/");
    const machine = remote ? d.machines.find((m) => m.name === host(t)) : void 0;
    const path = pathOf(t);
    const git2 = remote ? void 0 : d.checkouts.find((g) => path === g.root || path.startsWith(g.root + "/"));
    const root = git2?.root || path;
    const id = d.hash(JSON.stringify([machine?.id, t.address, t.created_ms, t.identity]));
    const state = stateOf(t);
    const online = d.ready && (!remote || machine?.state === "connected");
    const canOpen = online && t.state === "live" && !t.reason;
    const project = t.labels?.task || root.split("/").pop() || "shell";
    return { t, id, state, online, canOpen, root, project, git: git2, remote, host: host(t) };
  });
  const groups = /* @__PURE__ */ new Map();
  for (const r of rows) {
    if (!r.canOpen || !r.root) continue;
    const key2 = JSON.stringify([r.remote, r.host, r.root]);
    if (!groups.has(key2)) groups.set(key2, []);
    groups.get(key2).push(r);
  }
  return rows.map((r) => {
    const peers = (groups.get(JSON.stringify([r.remote, r.host, r.root])) || []).filter((p) => p !== r);
    const mark2 = {
      report: d.hash(report(r.t)),
      tree: r.git?.hash || "",
      peers: d.hash(JSON.stringify(peers.map((p) => p.id).sort()))
    };
    const prior = d.marks.get(r.id);
    const changes = [];
    if (prior) {
      if (prior.report !== mark2.report) changes.push("report");
      if (prior.tree !== mark2.tree) changes.push("checkout");
      if (prior.peers !== mark2.peers) changes.push("neighbors");
    }
    const seen = !!prior && !changes.length;
    const needs = ["blocked", "error", "failed", "recovering"].includes(r.state);
    const review = needs || changes.length > 0 || ["done", "finished"].includes(r.state);
    const rank = !r.online ? 6 : seen ? 5 : needs ? 0 : changes.length ? 1 : review ? 2 : r.state === "working" ? 3 : 4;
    return { ...r, peers, changes, mark: mark2, seen, needs, review, rank };
  }).sort((a, b) => a.rank - b.rank || (a.t.status_ms ?? a.t.created_ms) - (b.t.status_ms ?? b.t.created_ms) || a.t.address.localeCompare(b.t.address));
}
function visible(d, rows = entries(d)) {
  const words = d.query.toLowerCase().trim().split(/\s+/);
  return rows.filter((r) => {
    if (d.unseen && (r.seen || !r.review || !r.online)) return false;
    if (d.scope && d.scope !== r.t.labels?.task) return false;
    const content = [
      r.t.address,
      r.host,
      r.project,
      r.state,
      r.t.name,
      r.t.status?.app,
      r.t.status?.msg,
      title(r.t),
      r.root,
      r.git?.branch
    ].join(" ").toLowerCase();
    return words.every((w) => content.includes(w));
  });
}
function edits(r) {
  return (r.git?.patch || "").slice(0, 64e3).split("\n").filter((l) => (l[0] === "+" || l[0] === "-") && !l.startsWith("+++ ") && !l.startsWith("--- ")).slice(0, 200);
}
function markSeen(d, r) {
  if (r.seen) {
    d.marks.delete(r.id);
    d.recent.delete(r.id);
    return;
  }
  d.marks.delete(r.id);
  d.marks.set(r.id, r.mark);
  d.recent.set(r.id, { msg: (r.t.status?.msg || "").slice(0, 500), edits: edits(r) });
  if (d.recent.size > 20) d.recent.delete([...d.recent.keys()][0]);
}
function stamp(r) {
  return JSON.stringify([r.id, r.mark]);
}
function pick(d, id) {
  d.selected = id;
  d.scroll = 0;
  d.pane = "brief";
  d.inspected = "";
  d.screen = "";
}

// src/scene.ts
function rgb3(c) {
  return parseInt(c.slice(1), 16);
}
function mix(a, b, t) {
  const s = 1 - t;
  return Math.round((a >> 16) * s + (b >> 16) * t) << 16 | Math.round((a >> 8 & 255) * s + (b >> 8 & 255) * t) << 8 | Math.round((a & 255) * s + (b & 255) * t);
}
function tint(a, b, t) {
  return "#" + mix(rgb3(a), rgb3(b), Math.round(t * 32) / 32).toString(16).padStart(6, "0");
}
function tide(frame, area, c, theme, shift, phase) {
  c.resize(area.columns, area.rows);
  const base = rgb3(theme.bg);
  const pulse = phase < 1 ? Math.sin(Math.PI * phase) : 0;
  for (let strand = 0; strand < 3; strand++) {
    let last = 0;
    const ink = rgb3(strand === 0 ? theme.sky : strand === 1 ? theme.sunset : theme.water);
    for (let x = 0; x < c.width; x++) {
      const u = x / (c.width - 1), a = strand / 2;
      const v = u + shift * 0.055;
      const envelope = Math.sin(u * Math.PI);
      const wave = Math.sin(v * 9.3 - 3 + a * 1.8) * 0.68 + Math.sin(v * 13.6 + 2.35 - a * 0.7) * 0.32;
      const distance = (u - phase) * 9;
      const crest = pulse * Math.exp(-distance * distance);
      const y = Math.round((0.53 + envelope * (0.41 * wave + (a - 0.5) * 0.24 - crest * 0.07)) * (c.height - 1));
      const shade = Math.round(envelope * (0.44 + 0.36 * a) * 16) / 16;
      const color = mix(mix(base, ink, shade), rgb3(theme.sun), Math.round(crest * envelope * 9) / 12);
      if (x) c.line(x - 1, last, x, y, color);
      last = y;
    }
  }
  drawCanvas(frame, area, c);
  for (let y = area.y; y < area.y + area.rows; y++) for (let x = area.x; x < area.x + area.columns; x++) {
    const i = y * frame.cells.columns + x;
    if (frame.cells.chars[i] >= 10240 && frame.cells.chars[i] <= 10495)
      frame.cells.styles[i] = frame.styles.colors(frame.styles.foregrounds[frame.cells.styles[i]], base);
  }
}
function createScene() {
  const lines = createCanvas("braille");
  const pan = createSpring(0, { stiffness: 130, damping: 22, precision: 0.01 });
  const rail = createSpring(0, { stiffness: 680, damping: 50, precision: 0.08 });
  const ripple = createTransition(1, { duration: 850, easing: linear });
  const previous = /* @__PURE__ */ new Map();
  const fresh = /* @__PURE__ */ new Set();
  let size = "";
  return function scene(frame, d, all, row, area, aim) {
    const still = d.reducedMotion || d.plain;
    const dim = frame.rect.columns + "/" + frame.rect.rows + "/" + area.rows;
    const host2 = row?.remote ? d.machines.findIndex((m) => m.name === row.host) + 1 : 0;
    const target = host2 ? (host2 % 2 === 0 ? -1 : 1) * (1 + host2 % 5 * 0.15) : 0;
    function updated(r) {
      const p = previous.get(r.id);
      return !p || p.online !== r.online || p.mark.report !== r.mark.report || p.mark.tree !== r.mark.tree || p.mark.peers !== r.mark.peers;
    }
    if (previous.size !== all.length || all.some(updated)) {
      fresh.clear();
      if (previous.size) {
        for (const r of all) if (updated(r)) fresh.add(r.id);
      }
      previous.clear();
      for (const r of all) previous.set(r.id, r);
      if (fresh.size) {
        ripple.set(0);
        ripple.to(1);
      }
    }
    if (still || dim !== size || aim <= 0 || rail.target <= 0) rail.set(aim);
    else rail.to(aim);
    if (still || !area.rows || dim !== size) pan.set(target);
    else pan.to(target);
    if (still || !area.rows && !aim) ripple.set(1);
    size = dim;
    const phase = ripple.update(frame), shift = pan.update(frame);
    if (area.rows) tide(frame, area, lines, d.theme, shift, phase);
    return { cursor: rail.update(frame), pulse: phase < 1 ? Math.sin(phase * Math.PI) : 0, fresh };
  };
}

// src/patch.ts
function patchLines(patch) {
  let hunk = false, plus = 0, minus = 0;
  const rows = patch.slice(0, 64e3).split("\n").map((value) => {
    if (value.startsWith("diff ")) hunk = false;
    if (value.startsWith("@@ ")) hunk = true;
    const sign = hunk && (value[0] === "+" || value[0] === "-") ? value[0] : "";
    if (sign === "+") plus++;
    if (sign === "-") minus++;
    return { value, sign };
  });
  return { rows, plus, minus, clipped: patch.length > 64e3 };
}
function drawOverview(frame, rect, lines, offset, t) {
  const n = rect.rows * 2;
  const lengths = new Array(n).fill(0);
  const colors = new Array(n).fill(0);
  for (let i = 0; i < lines.length; i++) {
    const bin = Math.floor(i * n / lines.length);
    const line = lines[i];
    const length = widthOf(line.value);
    const edit = line.fg === t.accent || line.fg === t.error;
    if (!length || length <= lengths[bin] && !edit) continue;
    lengths[bin] = length;
    colors[bin] = parseInt(tint(t.bg, line.fg, edit ? 0.78 : 0.37).slice(1), 16);
  }
  const panel = parseInt(t.panel.slice(1), 16), bar = parseInt(t.line.slice(1), 16);
  drawShader(frame, rect, (x, y) => {
    const index = Math.floor(y * lines.length / n);
    return x > 0 && x <= Math.ceil(lengths[y] * (rect.columns - 2) / 58) ? colors[y] : index >= offset && index < offset + rect.rows ? bar : panel;
  });
}

// src/phone.ts
function actions(d, seen = false) {
  if (d.typing) return [["Clear", "escape"], ["Find", "enter"]];
  if (d.pane === "sessions") return [["Back", "escape"], ["Up", "up"], ["Down", "down"], [d.unseen ? "All" : "Review", "tab"]];
  if (d.pane === "screen" && d.mode !== "demo") return d.mode === "core" ? [["Back", "escape"], ["Reload", "p"], ["Watch", "o"], ["Attach", "enter"]] : [["Back", "escape"], ["Reload", "p"], ["Focus", "enter"]];
  if (d.pane === "extension" && d.panelTitle === "Phone handoff" && d.mode === "herdr")
    return [["Back", "escape"], ["Up", "pageup"], ["Down", "pagedown"], ["Copy", "y"]];
  if (d.pane !== "brief") return [["Back", "escape"], ["Up", "pageup"], ["Down", "pagedown"], ["Theme", "t"]];
  return [["\u2191", "up"], ["\u2193", "down"], [seen ? "Reopen" : "Seen", " "], ["Diff", "d"], ["Peek", "p"], ["More", ";"]];
}
function route(row, mode, session) {
  if (mode !== "herdr") return [
    "Moshi  /  Core",
    "",
    "Use this host\u2019s SSH or Mosh session.",
    "Enter to preview, then o to observe.",
    "Enter again to attach. Ctrl+\\ to return.",
    "",
    "Target   " + row.t.address,
    (mode === "demo" ? "Example   " : "Open in shell   ") + "hc attach " + row.t.address,
    "",
    "The Moshi picker needs moshi-hook on the host running Core."
  ].join("\n");
  const t = row.t;
  if (!t.workspace || !t.tab) return "Herdr did not report a workspace and tab.";
  const link = "moshi://herdr?" + (session ? "session=" + encodeURIComponent(session) + "&" : "") + "workspace=" + encodeURIComponent(t.workspace) + "&tab=" + encodeURIComponent(t.tab) + "&pane=" + encodeURIComponent(t.address);
  return [
    "Moshi  /  Herdr TUI",
    "",
    link,
    "",
    "y  Copy link",
    "",
    "For an active or minimized card on this host. Verify the session before using the link.",
    session ? "Named card   " + session : "Default card. For a named card use --moshi-session NAME."
  ].join("\n");
}

// src/view.ts
function status(r) {
  if (!r.online) return "offline";
  if (r.seen) return "seen";
  if (r.changes.length) return "changed";
  return r.state === "blocked" ? r.t.status?.kind || "blocked" : r.state;
}
function location(t) {
  return t.address.includes("/") ? t.address : "local/" + t.address;
}
function help(d) {
  return [
    "j k      Move through sessions or scroll a view",
    "/        Match host, task, name, status or path",
    "Left     Open sessions on a phone",
    "Tab      Toggle the unseen review queue",
    "f        Isolate the selected task across hosts",
    "Space    Mark seen locally / reopen",
    ";        Modules and actions",
    "t        Cycle through themes",
    ".        Motion / still / compact",
    "b        Toggle phone layout",
    "m        Phone handoff",
    "d        View tracked changes in a trusted repo",
    "PgUp/Dn  Scroll details or output",
    "Enter    Preview the current terminal screen",
    "p        Refresh the screen preview",
    ...d.mode === "demo" ? ["n        Inject a change, question or disconnect"] : d.mode === "herdr" ? ["Enter    From preview, focus the Herdr pane"] : ["Enter    From preview, attach with hc", "o        From preview, observe without resizing", "Ctrl+\\   Detach and return to Commandr"],
    "r        Refresh sources in live mode",
    "Esc      Back / clear search or scope",
    "?        Toggle this guide",
    "q        Quit without stopping any terminals"
  ];
}
function draw(frame, d, list, all, scene) {
  const { columns: w, rows: h } = frame.rect;
  const { bg, active, accent: mint, text: white, secondary: gray, muted: dim, warning: gold, error: red } = d.theme;
  function color(r) {
    return !r.online || r.seen ? dim : r.state === "blocked" ? gold : r.needs ? red : r.review ? mint : dim;
  }
  const hits = { width: 0, rows: [], buttons: [], widthHint: 35 };
  function block(x2, y2, columns, rows, bg2) {
    if (columns > 0 && rows > 0) paint(frame, { x: x2, y: y2, columns, rows }, { bg: bg2 });
  }
  function put(x2, y2, value, fg = gray, back = bg, max = w - x2 - 1) {
    if (y2 >= 0 && y2 < h && max > 0 && x2 >= 0) text(frame, x2, y2, truncate(clean(value), max, "\u2026"), { fg, bg: back });
  }
  block(0, 0, w, h, bg);
  if (w < 34 || h < 13) {
    put(1, 1, "Commandr \xB7 resize to 34 \xD7 13", mint);
    return hits;
  }
  const wide2 = w >= 88 && !d.phone;
  const picker = !wide2 && (d.pane === "sessions" || d.typing);
  const roomy = h >= 30 && !d.plain;
  const pad = wide2 ? w >= 112 ? 4 : 3 : w >= 44 ? 3 : 2;
  const gap = wide2 ? Math.min(12, Math.floor(w * 0.075)) : 0;
  const footHeight = h >= 19 ? 3 : 1;
  const banner = roomy ? 6 : h >= 21 && !d.plain ? 4 : 2;
  const [head, body, foot] = split(frame.rect, "rows", [banner, -1, footHeight]);
  const [rail, page] = split(inset(body, [0, pad]), "columns", [wide2 ? Math.max(32, Math.min(46, Math.floor(w * 0.33))) : 0, -1], gap);
  const side = wide2 ? rail.x + rail.columns : w - pad;
  const index = list.findIndex((r) => r.id === d.selected);
  const row = list[index];
  const pending = all.filter((r) => r.online && r.review && !r.seen).length;
  const offline = d.machines.filter((m) => m.state !== "connected").map((m) => m.name);
  const notice = d.problem || d.gitError || d.notice || (offline.length ? "Offline \xB7 " + offline.join(", ") : "");
  const end = foot.y - (notice ? 1 : 0);
  const mode = !d.ready ? "offline" : d.mode;
  const brandY = Math.floor((banner - 1) / 2);
  const hosts = d.machines.length + 1;
  const tag = mode + (wide2 ? "  \xB7  " + hosts + (hosts === 1 ? " host" : " hosts") : "");
  put(pad, brandY, "\u224B", mint);
  put(pad + 3, brandY, "commandr", white);
  put(pad + 14, brandY, tag, d.ready ? dim : red);
  const crest = align(head, {
    width: Math.min(w - pad * 2 - 16 - tag.length, Math.floor(w * (wide2 ? 0.365 : 0.42)), 68),
    height: wide2 ? banner - 1 : Math.min(3, banner - 1),
    horizontal: "end"
  });
  crest.y = Math.floor((banner - crest.rows) / 2);
  crest.x -= pad;
  if (d.plain || h < 21 || crest.columns < 14) crest.rows = 0;
  if (crest.rows) hits.buttons.push({ x: crest.x, y: crest.y, w: crest.columns, h: crest.rows, key: "." });
  const nav = body.y;
  const first = nav + (roomy ? 3 : 2);
  const space = foot.y - first - (wide2 ? 0 : 1);
  const stride = space >= 18 ? 3 : space >= 11 ? 2 : 1;
  const count = wide2 || picker ? Math.max(1, Math.ceil((space - (picker && stride === 3 ? 1 : 0)) / stride)) : 0;
  const shown = Math.min(count, list.length);
  const start = Math.max(0, Math.min(list.length - count, index - Math.floor(count / 2)));
  const aim = row && shown ? first + (index - start) * stride : 0;
  const motion = scene(frame, d, all, row, crest, aim);
  const pos = index + 1 + "/" + list.length;
  const filtered = d.typing || d.query || d.scope;
  const badge = d.unseen ? "All sessions" : pending + " to review";
  const navRight = side - widthOf(badge);
  hits.width = side + 1;
  if (wide2 || picker || d.pane === "brief") {
    if (filtered) {
      const label = d.typing || d.query ? "/ " + d.query + (d.typing ? "\u258F" : "") : "Task  /  " + d.scope;
      put(pad, nav, label, mint, bg, side - pad - pos.length - 2);
      put(side - pos.length, nav, pos, dim);
      if (!d.typing) hits.buttons.push({ x: pad, y: nav, w: side - pad, h: 1, key: "escape" });
    } else {
      const label = d.unseen ? "Review" : "Sessions";
      const suffix = !wide2 && !picker ? "  \u203A" : "";
      put(pad, nav, label, gray);
      const n = wide2 && shown === list.length ? String(list.length) : pos;
      const room2 = navRight - pad - label.length - 3;
      if (room2 >= n.length) put(pad + label.length + 2, nav, n + (room2 >= n.length + suffix.length ? suffix : ""), dim);
      put(navRight, nav, badge, pending ? mint : dim);
      hits.buttons.push({ x: navRight - 1, y: nav - 1, w: side - navRight + 2, h: 3, key: "tab" });
      if (!wide2) hits.buttons.push({ x: 0, y: nav - 1, w: navRight - 1, h: 3, key: picker ? "escape" : "left" });
    }
  }
  const terms = d.query.toLowerCase().trim().split(/\s+/);
  function highlight(x2, y2, value, fg, back, max) {
    const label = truncate(clean(value), max, "\u2026");
    const query = d.query && terms.find((word) => label.toLowerCase().includes(word));
    if (query) drawMatches(frame, x2, y2, label, query, { fg, bg: back }, frame.rect, { fg: mint, bg: back });
    else put(x2, y2, label, fg, back, max);
  }
  let clipped = false;
  for (let offset = 0; offset < shown; offset++) {
    let wash2 = function(y2) {
      const distance = Math.abs(y2 - motion.cursor - (picker && stride === 3 ? 0.5 : 0));
      const focus = stride === 3 ? Math.min(1, (picker ? 1.5 : 2) - distance) : 1 - Math.abs(at - motion.cursor) / stride;
      const base = tint(bg, active, Math.max(0, focus));
      return fresh ? tint(base, mint, 0.09 * fresh) : base;
    };
    var wash = wash2;
    const i = start + offset, r = list[i];
    const at = first + offset * stride;
    const selected = i === index;
    const fresh = motion.fresh.has(r.id) ? motion.pulse : 0;
    const above = stride === 3 && !picker ? 1 : 0;
    const below = Math.min(foot.y - at - 1, stride - 1 - above);
    for (let yy = at - above; yy <= at + below; yy++) {
      if (yy >= end && !wide2) break;
      hits.rows[yy] = r.id;
      const fill2 = wash2(yy);
      if (fill2 !== bg) block(pad - 2, yy, side - pad + 4, 1, fill2);
    }
    const back = wash2(at);
    const host2 = truncate(r.host, Math.min(12, Math.floor((side - pad) / 4)), "\u2026");
    const edge = side - widthOf(host2);
    const icon = !r.online ? "\xD7" : r.seen ? "\xB7" : r.needs ? r.state === "blocked" ? "?" : "!" : r.changes.length ? "\u2022" : r.review ? "\u2713" : r.state === "working" ? "\xB7" : "\u25CB";
    const nameX = pad + 3;
    if (selected) clipped = widthOf(title(r.t)) > edge - nameX - 1;
    put(pad, at, icon, color(r), back);
    highlight(nameX, at, title(r.t), selected ? white : r.seen || !r.online ? dim : gray, back, edge - nameX - 1);
    highlight(edge, at, host2, dim, back, widthOf(host2));
    if (d.plain && selected) put(pad - 2, at, "\u203A", mint, back);
    if (picker && stride === 3 && at + 1 < end) {
      const meta = (r.t.status?.app || r.t.foreground?.name || "terminal") + "  \xB7  " + status(r);
      highlight(nameX, at + 1, meta, dim, wash2(at + 1), side - nameX);
    }
  }
  const x = page.x;
  const y = wide2 || !picker && d.pane !== "brief" ? nav : first;
  const available = picker && shown ? 0 : Math.max(0, end - y);
  const overview = !d.plain && d.pane === "patch" && page.columns >= 66 && (row?.git?.patch.split("\n", available + 1).length || 0) > available;
  const width = page.columns - (overview ? 12 : 0);
  hits.widthHint = width;
  const lines = [];
  const add = (s = "", fg = gray, balance = false, wash2) => {
    if (!s) lines.push({ value: "", fg });
    else {
      const message2 = clean(s);
      let parts = wrap(message2, width);
      if (balance && parts.length > 1 && parts.length <= 4 && widthOf(parts[parts.length - 1]) < width / 2) {
        const ideal = Math.ceil(widthOf(message2) / parts.length);
        for (let measure = ideal; measure < Math.min(width, ideal + 10); measure++) {
          const even = wrap(message2, measure);
          if (even.length === parts.length) {
            parts = even;
            break;
          }
        }
      }
      for (const value of parts) lines.push({ value, fg, wash: wash2 });
    }
  };
  function pair(left, right, fg = white, ink = dim) {
    const room2 = width - widthOf(right) - 2;
    if (room2 < 10) {
      add(left, fg);
      add(right, ink);
      return;
    }
    lines.push({ value: truncate(clean(left), room2, "\u2026"), fg, right, ink });
  }
  function related(t, state) {
    const host2 = location(t);
    const room2 = width - widthOf(host2) - widthOf(state) - widthOf(title(t)) - 2;
    if (room2 < 1) {
      pair(host2, state, dim);
      add(title(t), gray);
      return;
    }
    const gap2 = Math.min(room2, Math.max(2, 11 - widthOf(host2)));
    pair(host2 + " ".repeat(gap2) + title(t), state, gray, dim);
  }
  function edit(value, sign) {
    const ink = sign === "+" ? mint : red;
    add(value, ink, false, tint(bg, ink, 0.1 + (motion.fresh.has(d.selected) ? motion.pulse * 0.07 : 0)));
  }
  const menu = [
    ["t", "Theme \xB7 " + d.theme.name],
    ["b", d.phone ? "Automatic layout" : "Phone layout"],
    ["f", "Follow task"],
    ["m", "Phone handoff"],
    [".", d.plain ? "Turn on motion" : d.reducedMotion ? "Compact header" : "Reduce motion"],
    d.mode === "demo" ? ["n", "Next event"] : ["r", "Refresh"],
    ...d.panels.map((p) => [p.key, p.name]),
    ["?", "Keyboard guide"],
    ["q", "Quit"]
  ];
  if (d.pane === "menu") {
    add("Modules and actions", mint);
    add();
    for (const [key2, label] of menu) {
      add("  " + key2 + "    " + label, white);
      add();
    }
  } else if (d.pane === "help") {
    add("Keyboard", mint);
    add();
    for (const s of help(d)) add(s);
  } else if (!row) {
    add(d.problem ? "Waiting for a connection" : d.query ? "No matches" : d.unseen ? "Review queue clear" : "No sessions here", mint);
    add();
    add(d.problem || (d.unseen ? "Tab to show all sessions." : d.query || d.scope ? "Esc clears the filter." : d.mode === "herdr" ? "Open an agent in Herdr." : "Start a terminal with hc run --bg in another shell."), gray);
  } else if (!picker) {
    const t = row.t;
    const where = location(t);
    const app = t.status?.app || t.foreground?.name || "terminal";
    const flag = !row.online ? "offline" : t.status?.kind || row.state;
    const origin = where + "  \xB7  " + app;
    if (d.pane === "brief" && (!wide2 || clipped)) {
      add(title(t), gray);
    }
    pair(widthOf(origin) + widthOf(flag) + 2 <= width ? origin : where, flag, dim, color(row));
    add();
    if (d.pane === "brief") {
      if (roomy) add();
      add(t.status?.msg || (t.state === "finished" ? "Process ended \xB7 " + (t.reason || "exit") + " " + (t.exit_code ?? "") : t.reason || "No status reported by this program."), white, true);
      if (row.changes.length || row.seen) {
        add();
        if (row.seen) add("Seen locally", dim);
        else pair("Changed since seen", row.changes.join(" + "), mint);
        const last = d.recent.get(row.id);
        if (last && row.changes.includes("report") && last.msg && last.msg !== t.status?.msg)
          add("Before  " + truncate(last.msg, Math.max(10, width * 2 - 10), "\u2026"), dim);
        if (last && row.changes.includes("checkout") && row.git) {
          const fresh = edits(row).filter((l) => !last.edits.includes(l)).slice(0, 2);
          for (const l of fresh) edit(l, l[0]);
        }
      }
      add();
      if (roomy) add();
      if (row.git) {
        const count2 = row.git.files.length;
        const files = count2 === 0 ? "clean" : count2 + (count2 === 1 ? " file" : " files") + "  \u203A";
        add("Worktree", dim);
        pair(row.git.branch, files, gray);
        lines[lines.length - 1].key = "d";
      } else {
        add("Directory", dim);
        add(row.root || "Directory unavailable", gray);
      }
      if (row.peers.length) {
        add();
        if (roomy) add();
        add(row.git ? "Shared checkout" : "Same directory", dim);
        for (const p of row.peers) related(p.t, p.state);
      }
      if (t.labels?.task) {
        const others = all.filter((p) => p.host !== row.host && p.t.labels?.task === t.labels.task);
        if (others.length) {
          add();
          if (roomy) add();
          add("Task  /  " + t.labels.task, dim);
          for (const p of others) related(p.t, status(p));
        }
      }
    } else if (d.pane === "extension") {
      add(d.panelTitle + (d.inspected === stamp(row) ? "" : " \xB7 outdated"), mint);
      add();
      for (const s of d.screen.split("\n")) add(s, gray);
    } else if (d.pane === "patch") {
      const patch = patchLines(row.git?.patch || "");
      const tally = patch.clipped ? "partial diff" : "+" + patch.plus + "  \u2212" + patch.minus;
      if (row.git) {
        pair("Working tree \xB7 " + row.git.branch, tally, mint, gray);
        add(row.root, dim);
      } else add("No Git evidence", mint);
      add();
      if (!row.git) add(row.remote ? "Remote Git is not read. Run Commandr on that host to inspect a trusted checkout." : "Supply --repo /trusted/checkout to inspect this directory.", gray);
      else {
        for (const file2 of row.git.files.slice(0, 100)) add(file2, gray);
        if (row.git.files.length > 100) add("First 100 filenames shown.", gold);
        add();
        if (!row.git.patch) add("No tracked changes.", gray);
        for (const line of patch.rows) {
          const s = line.value;
          if (line.sign) edit(s, line.sign);
          else if (s.startsWith("diff --git ")) add(s, gray);
          else if (s === "Staged" || s === "Unstaged") add(s, dim);
          else add(s, s.startsWith("@@") ? dim : gray);
        }
        if (patch.clipped) add("Preview truncated. Review the full diff in Git.", gold);
      }
    } else {
      const stale = d.inspected !== stamp(row) || !row.canOpen;
      add(stale ? "Outdated preview \xB7 p to reload" : d.mode === "demo" ? "Simulated screen \xB7 read only" : "Screen snapshot \xB7 p to refresh", stale ? gold : mint, true);
      add();
      for (const s of (d.screen || "Reading\u2026").split("\n")) add(s, gray);
    }
  }
  d.scroll = Math.min(d.scroll, Math.max(0, lines.length - available));
  for (let i = 0; i < available; i++) {
    const a = lines[i + d.scroll];
    if (!a) break;
    if (a.key) hits.buttons.push({ x, y: y + i - 1, w: width, h: 2, key: a.key });
    if (a.wash) block(x - 1, y + i, width + 2, 1, a.wash);
    put(x, y + i, a.value, a.fg, a.wash || bg, width);
    if (a.right) put(x + width - widthOf(a.right), y + i, a.right, a.ink, bg, widthOf(a.right));
  }
  if (d.pane === "menu") {
    menu.forEach(([key2], i) => {
      const at = y + 2 + i * 2 - d.scroll;
      if (at >= y && at < end) hits.buttons.push({ x, y: at, w: width, h: Math.min(2, end - at), key: key2 });
    });
  }
  if (overview) {
    const left = x + width + 2;
    drawOverview(frame, { x: left, y, columns: 10, rows: available }, lines, d.scroll, d.theme);
    hits.map = { x: left, y, w: 10, h: available, count: lines.length };
  } else if (lines.length > available) {
    const down = d.scroll + available < lines.length;
    put(w - 1, y, down ? "\u2193" : "\u2191", mint, bg, 1);
    hits.buttons.push({ x: w - pad, y, w: pad, h: Math.min(3, available), key: down ? "pagedown" : "pageup" });
  }
  if (notice) put(x, end, notice, d.problem || d.gitError || offline.length ? gold : gray, bg, width);
  const footY = foot.y + Math.floor(footHeight / 2);
  if (!wide2) {
    const buttons = actions(d, !!row?.seen);
    const slots = split(foot, "columns", buttons.map(([label]) => ({ min: label.length + 1, grow: 1 })));
    buttons.forEach(([name, key2], i) => {
      const slot = slots[i];
      put(slot.x + Math.max(0, Math.floor((slot.columns - widthOf(name)) / 2)), footY, name, key2 === "p" ? mint : gray, bg, slot.columns);
      hits.buttons.push({ x: slot.x, y: foot.y, w: slot.columns, h: footHeight, key: key2 });
    });
  } else {
    const keys = d.typing ? ["Enter apply", "Esc clear"] : d.pane === "screen" && d.mode !== "demo" ? d.mode === "core" ? ["Enter attach", "o observe", "Esc back"] : ["Enter focus", "Esc back"] : d.pane !== "brief" ? ["Esc back", "j/k scroll"] : ["j/k move", "/ find", row?.seen ? "Space reopen" : "Space seen", "d diff", "Enter peek"];
    let at = pad;
    const helpX = w - pad - 6;
    for (const label of keys) {
      if (at + widthOf(label) + 2 > helpX) break;
      const key2 = label.split(" ")[0];
      put(at, footY, key2, gray);
      put(at + key2.length, footY, label.slice(key2.length), dim);
      if (key2 !== "j/k") {
        const actionKey = key2 === "Space" ? " " : key2 === "Enter" ? "enter" : key2 === "Esc" ? "escape" : key2;
        hits.buttons.push({ x: at, y: foot.y, w: widthOf(label), h: footHeight, key: actionKey });
      }
      at += widthOf(label) + 4;
    }
    put(helpX, footY, "?", gray);
    put(helpX + 1, footY, " help", dim);
    hits.buttons.push({ x: helpX, y: foot.y, w: 6, h: footHeight, key: "?" });
  }
  return hits;
}

// src/ui.ts
function interfaceFor(d, fx) {
  const scene = createScene();
  let hits = { width: 0, rows: [], buttons: [], widthHint: 35 };
  function keys(k, frame) {
    if (k.ctrl || k.alt || k.name === "paste") return false;
    const m = k.mouse;
    const tap = m && m.action === "press" && m.button === "left" ? hits.buttons.find((b) => m.y >= b.y && m.y < b.y + b.h && m.x >= b.x && m.x < b.x + b.w)?.key : void 0;
    const key2 = tap || (k.name === "char" ? k.text : k.name);
    if (d.busy) {
      if (key2 === "q") fx.quit?.();
      return true;
    }
    d.notice = "";
    const map = hits.map;
    if (map && m && m.action === "press" && m.button === "left" && m.x >= map.x && m.x < map.x + map.w && m.y >= map.y && m.y < map.y + map.h) {
      d.scroll = Math.max(0, Math.floor((m.y - map.y) * map.count / Math.max(1, map.h - 1) - map.h / 2));
      return true;
    }
    const picker = d.pane === "sessions";
    const items = visible(d);
    const i = items.findIndex((r2) => r2.id === d.selected);
    const r = items[i];
    const plugin = d.panels.find((p) => p.key === key2);
    if (d.typing) {
      if (key2 === "escape") {
        d.typing = false;
        d.query = "";
      } else if (key2 === "enter") d.typing = false;
      else if (key2 === "backspace") d.query = [...d.query].slice(0, -1).join("");
      else if (k.name === "char" && d.query.length < 100) d.query += k.text;
      pick(d, visible(d)[0]?.id || "");
    } else if (key2 === "escape") {
      if (d.pane !== "brief") pick(d, d.selected);
      else if (d.query) d.query = "";
      else if (d.scope) d.scope = "";
      else d.unseen = false;
    } else if (key2 === "left" && (d.phone || frame.rect.columns < 88) && d.pane === "brief") {
      d.pane = "sessions";
      d.scroll = 0;
    } else if (picker && (key2 === "enter" || key2 === "right")) pick(d, d.selected);
    else if (key2 === "q") fx.quit?.();
    else if (key2 === ".") {
      d.plain = d.reducedMotion && !d.plain;
      d.reducedMotion = d.plain || !d.reducedMotion;
      d.notice = d.plain ? "Compact" : d.reducedMotion ? "Still" : "Motion on";
      if (d.pane === "menu") pick(d, d.selected);
    } else if (key2 === "t") {
      d.theme = themes[(themes.indexOf(d.theme) + 1) % themes.length];
      d.notice = "Theme \xB7 " + d.theme.name;
    } else if (key2 === "b") {
      d.phone = !d.phone;
      pick(d, d.selected);
      d.notice = d.phone ? "Phone layout" : "Automatic layout";
    } else if (key2 === "y" && d.mode === "herdr" && d.pane === "extension" && d.panelTitle === "Phone handoff" && r) {
      const link = d.screen.split("\n").find((s) => s.startsWith("moshi://herdr?"));
      if (link && stamp(r) === d.inspected && r.canOpen) {
        frame.copy(link);
        d.notice = "Copy requested from terminal.";
      } else d.notice = "Refresh the handoff first.";
    } else if (key2 === ";") {
      d.pane = d.pane === "menu" ? "brief" : "menu";
      d.scroll = 0;
    } else if (key2 === "m" && r) {
      d.pane = "extension";
      d.scroll = 0;
      d.panelTitle = "Phone handoff";
      d.inspected = stamp(r);
      d.screen = route(r, d.mode, d.session);
    } else if (plugin && r && (tap || k.alone)) {
      d.pane = "extension";
      d.scroll = 0;
      d.inspected = stamp(r);
      d.panelTitle = plugin.name;
      d.screen = "Loading\u2026";
      const token = d.inspected;
      const show = (s) => {
        if (d.pane !== "extension" || d.inspected !== token || d.panelTitle !== plugin.name) return;
        d.screen = s;
        frame.redraw();
      };
      const data = plugin.input === "patch" ? r.git?.patch : JSON.stringify({ address: r.t.address, host: r.host, task: r.t.labels?.task, state: r.state, online: r.online, changes: r.changes });
      if (data === void 0) show("Select a session inside a trusted --repo checkout.");
      else plugin.render(data, hits.widthHint).then(show, (e) => show(e instanceof Error ? e.message : "Plugin failed"));
    } else if (key2 === "?") {
      d.pane = d.pane === "help" ? "brief" : "help";
      d.scroll = 0;
    } else if (key2 === "n" && fx.advance) fx.advance();
    else if (key2 === "r") fx.refresh?.();
    else if (key2 === "mouse" && k.mouse?.action === "press" && k.mouse.button === "left" && hits.rows[k.mouse.y] && k.mouse.x < hits.width) {
      pick(d, hits.rows[k.mouse.y]);
    } else if (key2 === "/") {
      d.typing = true;
      d.query = "";
      pick(d, d.selected);
    } else if (key2 === "tab") {
      d.unseen = !d.unseen;
      const next = visible(d);
      pick(d, next.find((item) => item.id === d.selected)?.id || next[0]?.id || "");
      if (picker) d.pane = "sessions";
    } else if (key2 === "f") {
      d.scope = d.scope ? "" : r?.t.labels?.task || "";
      if (!d.scope && !r?.t.labels?.task) d.notice = "No task label on this session.";
      pick(d, d.selected);
    } else if (["j", "k", "down", "up", "pageup", "pagedown", "home", "end"].includes(key2) || k.mouse?.action.startsWith("scroll")) {
      const delta = key2 === "home" ? -1e6 : key2 === "end" ? 1e6 : key2 === "pageup" ? -8 : key2 === "pagedown" ? 8 : key2 === "k" || key2 === "up" || k.mouse?.action === "scroll-up" ? -1 : 1;
      if (!picker && (d.pane !== "brief" || key2.startsWith("page"))) d.scroll = Math.max(0, d.scroll + delta);
      else if (items.length) {
        pick(d, items[Math.min(items.length - 1, Math.max(0, i + delta))].id);
        if (picker) d.pane = "sessions";
      }
    } else if (d.pane === "help") return true;
    else if (key2 === "d" && r) {
      d.pane = d.pane === "patch" ? "brief" : "patch";
      d.scroll = 0;
    } else if (key2 === " " && r && r.online) {
      if (!tap && !k.alone) return true;
      markSeen(d, r);
      d.notice = r.seen ? "Reopened locally." : "Marked seen. No input sent.";
      fx.save?.();
      pick(d, d.unseen ? visible(d)[Math.min(i, visible(d).length - 1)]?.id || "" : r.id);
    } else if ((key2 === "enter" || key2 === "o" || key2 === "p") && r) {
      if (!tap && !k.alone) return true;
      if (!r.canOpen) {
        d.notice = "Unavailable. No active connection to this program.";
        return true;
      }
      if (key2 !== "p" && d.pane === "screen" && d.inspected === stamp(r) && fx.open) {
        fx.open(r, key2 === "o");
      } else {
        d.pane = "screen";
        d.inspected = stamp(r);
        d.scroll = 0;
        d.screen = "";
        fx.read(r);
      }
    } else return false;
    return true;
  }
  return { mouse: { motion: false }, keys, view(frame) {
    if (d.pane === "sessions" && !d.phone && frame.rect.columns >= 88) d.pane = "brief";
    const all = entries(d);
    const list = visible(d, all);
    if (!list.some((r) => r.id === d.selected)) {
      const missing = !!d.selected;
      pick(d, list[0]?.id || "");
      if (missing) d.notice = "Selection left this view. Check the new target.";
    }
    hits = draw(frame, d, list, all, scene);
  } };
}

// src/demo.ts
function demo(quit, d = desk("demo")) {
  const root = "/work/atlas";
  function job(address2, name, task, cwd, app, state, title2, msg) {
    return {
      address: address2,
      name,
      cwd,
      labels: { task },
      state: "live",
      turn: 1,
      created_ms: 100,
      status: { state, title: title2, msg, app }
    };
  }
  const auth = job(
    "t2",
    "token",
    "auth",
    root,
    "Claude Code",
    "blocked",
    "Rotate refresh tokens",
    "Should a second refresh invalidate the entire session, or only the reused token?"
  );
  auth.status.kind = "question";
  const build2 = job(
    "vps/t6",
    "cache",
    "build",
    "/srv/forge",
    "Codex",
    "error",
    "Restore CI cache",
    "Two integration tests failed after restoring the dependency cache."
  );
  const docs = job(
    "studio/t9",
    "manual",
    "auth",
    "/src/atlas",
    "Pi",
    "done",
    "Update sign-in guide",
    "The revised guide covers token expiry. Ready for review."
  );
  const test = job(
    "t8",
    "replay",
    "auth",
    root + "/tests",
    "Codex",
    "working",
    "Test token reuse",
    "Replaying two requests against the same session."
  );
  const web = job(
    "vps/t3",
    "search",
    "search",
    "/srv/meridian",
    "Grok",
    "working",
    "Index the catalog",
    "Checking the new prefix index against the previous query plan."
  );
  const shell = job("studio/t5", "shell", "website", "/src/site", "zsh", "unknown", "Site preview", "");
  shell.status = null;
  shell.name = "Site preview";
  d.terminals = [auth, build2, docs, test, web, shell];
  d.machines = ["studio", "vps"].map((name) => ({ name, id: name, state: "connected" }));
  const tree = {
    root,
    branch: "fix/token-reuse",
    hash: "one",
    files: [" M src/session.ts", " M tests/replay.ts"],
    patch: "Unstaged\ndiff --git a/src/session.ts b/src/session.ts\n@@ -42,2 +42,3 @@ async function refresh(token) {\n-  return issue(token.user)\n+  await revoke(token.id)\n+  return issue(token.user)\n }\n\ndiff --git a/tests/replay.ts b/tests/replay.ts\n@@ -8,1 +8,2 @@\n   const jwt = await refresh(first)\n+  await expect(refresh(first)).rejects.toThrow()"
  };
  d.checkouts = [tree];
  const originalPatch = tree.patch;
  let step = 0;
  function advance() {
    const event = step++ % 5;
    if (event === 0) {
      tree.hash = tree.hash === "one" ? "two" : "one";
      tree.patch = tree.hash === "one" ? originalPatch : originalPatch.replace("+8,2", "+8,3") + "\n+  assert(await verify(jwt))";
      d.notice = "Tests changed \xB7 d for diff";
    } else if (event === 1) {
      auth.turn++;
      auth.status.msg = "The new token stays valid. Should concurrent requests share the same result?";
      d.notice = "A new question arrived on local/t2.";
    } else if (event === 2) {
      d.machines[1].state = "unreachable";
      d.notice = "vps disconnected. Its last reports are stale.";
    } else if (event === 3) {
      d.machines[1].state = "connected";
      build2.status.state = "done";
      build2.status.msg = "Both tests pass with a clean cache.";
      d.notice = "vps reconnected. The retry passed.";
    } else {
      test.status.state = test.status.state === "working" ? "done" : "working";
      test.status.msg = test.status.state === "done" ? "All 18 replay checks passed." : "Running the replay suite again.";
      d.notice = "Test status changed. Press n to continue.";
    }
  }
  return interfaceFor(d, {
    advance,
    quit,
    read: (r) => {
      d.screen = r.t === auth ? "$ pnpm test replay\n PASS   tests/replay.ts   18 tests\n\nClaude Code\n" + auth.status.msg + "\n\n\u203A Waiting for your answer" : r.t === build2 && build2.status.state === "error" ? "$ pnpm test:integration\n FAIL  tests/cache.spec.ts\n Expected hash to equal the manifest\n 2 failed   43 passed" : (r.t.status?.app || "shell") + "\n" + (r.t.status?.msg || "$ pnpm dev\nReady on localhost");
    }
  });
}

// src/extension.ts
import { execFile } from "node:child_process";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { stripVTControlCharacters } from "node:util";
function loadPlugin(file2, panels) {
  const spec = JSON.parse(readFileSync(file2, "utf8"));
  if (!/^[a-z][a-z0-9-]{0,19}$/.test(spec?.name || "")) throw Error("Invalid plugin name");
  if (spec.theme) {
    const theme = { ...themes[0], ...spec.theme, name: spec.name };
    if (themes.some((t) => t.name === theme.name) || Object.entries(theme).some(([k, v]) => k !== "name" && (!(k in themes[0]) || !/^#[0-9a-f]{6}$/i.test(v)))) throw Error("Bad or duplicate palette");
    themes.push(theme);
    return;
  }
  const name = spec.name;
  const key2 = spec.key;
  const argv = spec.command;
  const input = spec.input;
  if (typeof key2 !== "string" || !/^[aceghilsuvwxz]$/.test(key2) || panels.some((p) => p.key === key2) || !["session", "patch"].includes(input) || !Array.isArray(argv) || !argv[0] || !argv.every((v) => typeof v === "string")) throw Error("Invalid command, input or duplicate/reserved shortcut in " + file2);
  panels.push({ key: key2, name, input, async render(data, columns) {
    return new Promise((ok, fail) => {
      const child = execFile(argv[0], argv.slice(1), {
        cwd: dirname(resolve(file2)),
        env: { PATH: process.env.PATH, COMMANDR_COLS: String(columns) },
        timeout: 2500,
        maxBuffer: 65536,
        encoding: "utf8"
      }, (error, out) => {
        if (error) fail(Error(name + " failed or timed out. Check the plugin build."));
        else ok(stripVTControlCharacters(out).trimEnd() || "(no output)");
      });
      child.stdin?.on("error", () => fail(Error("Plugin closed its input.")));
      child.stdin?.end(data);
    });
  } });
}

// src/live.ts
import { stripVTControlCharacters as stripVTControlCharacters2 } from "node:util";

// src/marks.ts
import { createHash, randomUUID } from "node:crypto";
import { mkdirSync, readFileSync as readFileSync2, renameSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
function checkpoints(d) {
  d.hash = (text2) => createHash("sha256").update(text2).digest("hex");
  const { XDG_STATE_HOME, HC_SESSION, HC_SOCKET, HERDR_SOCKET_PATH } = process.env;
  const dir = join(XDG_STATE_HOME || join(homedir(), ".local/state"), "commandr");
  const scope = d.mode === "core" ? [HC_SESSION, HC_SOCKET] : [HERDR_SOCKET_PATH];
  const path = join(dir, d.mode + "-" + d.hash(JSON.stringify(scope)).slice(0, 16) + ".json");
  try {
    d.marks = new Map(JSON.parse(readFileSync2(path, "utf8")));
  } catch (e) {
    if (e.code !== "ENOENT") d.notice = "Could not load previous marks.";
  }
  return () => {
    try {
      mkdirSync(dir, { recursive: true, mode: 448 });
      const temp = path + "." + randomUUID();
      writeFileSync(temp, JSON.stringify([...d.marks].slice(-1e3)), { mode: 384, flag: "wx" });
      renameSync(temp, path);
    } catch {
      d.notice = "Mark held in memory only. State directory is not writable.";
    }
  };
}

// src/live.ts
var message = (e) => e instanceof Error ? e.message : "Request failed";
async function validate(source, d, row) {
  const id = row.t.address;
  if (row.remote) {
    const current = (await source.machines()).find((m) => m.name === row.host);
    if (!current || current.state !== "connected" || current.id !== d.machines.find((m) => m.name === row.host)?.id)
      throw Error("Host changed or disconnected.");
  }
  const now = await source.get(id);
  const selected = entries(d).find((p) => p.id === d.selected);
  if (!now || !selected?.canOpen || stamp(selected) !== stamp(row) || report(now) !== report(row.t))
    throw Error("Target changed. Refresh the preview with p.");
}
async function live(d, source, worktrees) {
  const save = checkpoints(d);
  for (; ; ) {
    let disconnect2 = function(reason) {
      generation++;
      d.ready = false;
      d.problem = reason;
      d.inspected = "";
      app.redraw();
    };
    var disconnect = disconnect2;
    d.ready = false;
    d.busy = false;
    d.problem = "Connecting\u2026";
    pick(d, d.selected);
    let target;
    let stopped = false, polling = false, generation = 0;
    const app = runApp(interfaceFor(d, {
      save,
      quit: () => app.stop(),
      refresh: () => void poll(),
      read: (row) => void request(row, false, false),
      open: (row, observe) => void request(row, true, observe)
    }));
    async function request(row, open, observe) {
      if (d.busy || stopped) return;
      const ticket = generation;
      d.busy = true;
      d.notice = "Checking " + row.t.address + "\u2026";
      try {
        const address2 = row.t.address;
        await validate(source, d, row);
        if (stopped || ticket !== generation) throw Error("Connection changed. Peek again.");
        if (open) {
          if (source.focus) {
            await source.focus(address2);
            pick(d, row.id);
            d.notice = "Focused " + address2;
          } else {
            if (!source.attach) throw Error("No attach provider.");
            target = { address: address2, observe };
            app.stop();
          }
        } else {
          const screen = await source.read(address2);
          await validate(source, d, row);
          if (ticket !== generation) throw Error("Connection changed. Peek again.");
          d.screen = stripVTControlCharacters2(screen).replaceAll("\r", "").trimEnd().slice(-16e3) || "(empty screen)";
          d.notice = "";
        }
      } catch (e) {
        d.inspected = "";
        d.screen = message(e);
        d.notice = message(e);
      } finally {
        d.busy = false;
        if (!stopped && !target) app.redraw();
      }
    }
    async function poll() {
      if (polling || stopped) return;
      polling = true;
      const git2 = Promise.all(worktrees.map((load) => load())).then((trees) => {
        if (stopped) return;
        d.checkouts = trees.sort((a, b) => b.root.length - a.root.length);
        d.gitError = "";
      }).catch((e) => {
        if (!stopped) {
          d.checkouts = [];
          d.gitError = message(e);
        }
      });
      try {
        if (source.list) {
          const next = await source.list();
          if (stopped) return;
          d.terminals = next;
          d.ready = true;
          d.problem = "";
        } else if (source.machines) {
          const next = await source.machines();
          if (!stopped) d.machines = next;
        }
      } catch (e) {
        if (stopped) return;
        if (source.list) disconnect2(message(e));
        else {
          d.machines = d.machines.map((m) => ({ ...m, state: "unknown" }));
          d.notice = "Could not verify remote hosts.";
        }
      }
      await git2;
      polling = false;
      if (!stopped) app.redraw();
    }
    const stopEvents = source.watch?.((rows) => {
      d.terminals = rows;
      d.problem = "";
      d.ready = true;
      app.redraw();
    }, disconnect2);
    void poll();
    const timer = setInterval(poll, source.interval);
    const code = await app.done();
    stopped = true;
    clearInterval(timer);
    stopEvents?.();
    if (!target) return code;
    const status2 = source.attach(target.address, target.observe);
    d.notice = status2 === 0 ? "Detached from " + target.address : "Attach ended. Check the session.";
  }
}

// src/git.ts
import { execFile as execFile2 } from "node:child_process";
import { createHash as createHash2 } from "node:crypto";
import { realpath } from "node:fs/promises";
import { promisify } from "node:util";
var run = promisify(execFile2);
async function git(cwd, ...args) {
  const env = Object.fromEntries(Object.entries(process.env).filter(([k]) => !k.startsWith("GIT_")));
  try {
    const { stdout } = await run("git", ["--no-optional-locks", "-c", "core.fsmonitor=false", ...args], {
      cwd,
      env,
      encoding: "utf8",
      timeout: 3e3,
      maxBuffer: 1024 * 1024
    });
    if (stdout.includes("\uFFFD")) throw new Error("Git output contains replacement characters");
    return stdout;
  } catch (error) {
    const { code, killed } = error;
    if (code === "ERR_CHILD_PROCESS_STDIO_MAXBUFFER") throw new Error("Git output exceeded 1 MiB");
    if (error instanceof Error && error.message.startsWith("Git output")) throw error;
    if (killed) throw new Error("Git review timed out");
    throw new Error(`Git ${args[0]} failed. Check --repo and your Git installation.`);
  }
}
function file(record) {
  if (record.startsWith("? ")) return "?? " + record.slice(2);
  const [kind, xy, ...fields] = record.split(" ");
  const name = fields.slice(kind === "u" ? 8 : 6).join(" ");
  if (!["1", "u"].includes(kind) || xy?.length !== 2 || !name) throw new Error("Invalid Git status");
  return xy.replaceAll(".", " ") + " " + name;
}
async function inspect(root) {
  if (!root) throw new Error("Expected a local checkout for --repo");
  root = await realpath((await git(root, "rev-parse", "--show-toplevel")).replace(/\n$/, ""));
  const diff = ["--no-ext-diff", "--no-textconv", "--no-color", "--no-renames", "--full-index", "--"];
  const [status2, staged, unstaged] = await Promise.all([
    git(root, "status", "--porcelain=v2", "--branch", "--no-ahead-behind", "-z", "-uall", "--no-renames"),
    git(root, "diff", "--cached", ...diff),
    git(root, "diff", ...diff)
  ]);
  const records = status2.split("\0");
  const branch = records.find((s) => s.startsWith("# branch.head "))?.slice(14);
  if (!branch || !status2.startsWith("# branch.oid ")) throw new Error("Missing Git HEAD information");
  const files = records.filter((s) => s && !s.startsWith("# ")).map(file);
  const patch = [staged && "Staged\n" + staged, unstaged && "Unstaged\n" + unstaged].filter(Boolean).join("\n");
  const hash = createHash2("sha256").update(status2).update("\0").update(patch).digest("hex");
  return { root, branch, files, patch, hash };
}

// src/core.ts
import { execFile as execFile3, spawn, spawnSync } from "node:child_process";
import { promisify as promisify2 } from "node:util";
var exec = promisify2(execFile3);
var hc = () => process.env.COMMANDR_HC || "hc";
function address(s) {
  if (!/^(?:[a-zA-Z0-9_][a-zA-Z0-9_.-]*\/)?t[a-z0-9]+$/.test(s)) throw Error("Invalid Core address");
  return s;
}
function terminal(t) {
  if (!t || typeof t.address !== "string" || typeof t.cwd !== "string" || !Number.isSafeInteger(t.created_ms) || !["live", "finished"].includes(t.state) || [
    t.name,
    t.title,
    t.identity,
    t.foreground?.cwd,
    t.foreground?.name,
    t.labels?.task,
    t.status?.app,
    t.status?.state,
    t.status?.title,
    t.status?.kind,
    t.status?.msg,
    t.reason
  ].some((s) => s != null && typeof s !== "string")) throw Error("Unexpected Core terminal");
  address(t.address);
  return t;
}
async function json(...args) {
  try {
    const { stdout } = await exec(hc(), [...args, "--json"], {
      timeout: 4500,
      maxBuffer: 2 ** 20,
      encoding: "utf8"
    });
    return JSON.parse(stdout);
  } catch {
    throw Error("hc " + args[0] + " failed. Check the connection and retry.");
  }
}
async function machines() {
  const result = await json("machine", "ls");
  if (!Array.isArray(result?.machines) || result.machines.some((m) => !m || [m.name, m.id, m.state].some((v) => typeof v !== "string"))) throw Error("Unexpected machine list");
  return result.machines;
}
async function get(id) {
  return terminal(await json("get", address(id)));
}
async function read(id) {
  const result = await json("read", address(id), "--lines", "0");
  if (typeof result?.text !== "string") throw Error("Unexpected screen response");
  return result.text;
}
function attach(id, observe) {
  return spawnSync(hc(), ["attach", ...observe ? ["--observe"] : [], address(id)], { stdio: "inherit" }).status;
}
function subscription() {
  let seq = -1;
  const rows = /* @__PURE__ */ new Map();
  return function receive(line) {
    const msg = JSON.parse(line);
    const p = msg.method ? msg.params : msg;
    if (!Number.isSafeInteger(p?.seq) || p.seq < 0) throw Error("Invalid event cursor");
    if (seq < 0 && !msg.method || seq >= 0 && msg.method === "missed") {
      if (!Array.isArray(p.terminals) || p.seq < seq) throw Error("Invalid snapshot");
      rows.clear();
      for (const t of p.terminals) rows.set(terminal(t).address, t);
      seq = p.seq;
      return [...rows.values()];
    }
    if (seq < 0) throw Error("Expected initial snapshot");
    if (msg.method === "heartbeat" && p.seq === seq) return;
    if (p.seq <= seq) return;
    if (msg.method !== "event" || p.seq !== seq + 1) throw Error("Event gap");
    seq = p.seq;
    const id = p.terminal, data = p.data;
    if (p.type === "doc" || p.type === "size" || p.type === "keep") return;
    if (p.type === "removed") rows.delete(id);
    else if (p.type === "created" || p.type === "restarted") {
      if (terminal(data).address !== id) throw Error("Address mismatch");
      rows.set(id, data);
    } else {
      const old = rows.get(id);
      if (!old) throw Error("Missing terminal");
      let change;
      switch (p.type) {
        case "status":
          change = { status: data.status, status_ms: data.status_ms === void 0 ? old.status_ms : data.status_ms };
          break;
        case "turn":
          change = { turn: data.turn };
          break;
        case "labels":
          change = { labels: data.labels };
          break;
        case "title":
          change = { title: data.title };
          break;
        case "foreground":
          change = { foreground: data };
          break;
        case "lost":
          change = { reason: data.reason || "lost", pid: null, foreground: null };
          break;
        case "finished":
          change = { state: "finished", reason: data.reason, exit_code: data.exit_code, foreground: null, status: null };
          break;
        default:
          return;
      }
      rows.set(id, terminal({ ...old, ...change }));
    }
    return [...rows.values()];
  };
}
function follow(update, down) {
  let stopped = false, backoff = 500;
  let timer;
  let cancel = () => {
  };
  function start() {
    const receive = subscription();
    const child = spawn(hc(), ["events", "--json"], { stdio: ["ignore", "pipe", "ignore"] });
    let closed = false;
    function finish(reason) {
      if (closed) return;
      closed = true;
      clearTimeout(timer);
      child.kill();
      if (stopped) return;
      down(reason);
      timer = setTimeout(start, backoff);
      backoff = Math.min(backoff * 2, 15e3);
    }
    cancel = () => finish("");
    const deadline = () => setTimeout(() => finish("Core heartbeat expired. Reconnecting\u2026"), 35e3);
    timer = deadline();
    let input = "";
    child.stdout.setEncoding("utf8").on("data", (chunk) => {
      if (closed) return;
      input += chunk;
      if (input.length > 8 * 1024 * 1024) return finish("Core snapshot exceeds 8 MiB.");
      let lf;
      while ((lf = input.indexOf("\n")) !== -1) {
        try {
          const rows = receive(input.slice(0, lf));
          input = input.slice(lf + 1);
          clearTimeout(timer);
          timer = deadline();
          if (rows) {
            backoff = 500;
            update(rows);
          }
        } catch {
          return finish("Core stream out of sync. Getting a new snapshot\u2026");
        }
      }
    });
    child.on("error", () => finish("Could not start hc. Install Herdr Core or set COMMANDR_HC."));
    child.on("close", () => finish("Core disconnected. Retrying\u2026"));
  }
  start();
  return () => {
    stopped = true;
    clearTimeout(timer);
    cancel();
  };
}

// src/legacy.ts
import { execFile as execFile4 } from "node:child_process";
import { promisify as promisify3 } from "node:util";
var run2 = promisify3(execFile4);
function pane(id) {
  if (typeof id !== "string" || !/^w[1-9]\d{0,19}:p[1-9]\d{0,19}$/.test(id))
    throw new Error("Expected a Herdr pane ID such as w1:p2");
  return id;
}
async function agent(...args) {
  try {
    const { stdout } = await run2(process.env.HERDR_BIN_PATH || "herdr", ["agent", ...args], {
      encoding: "utf8",
      timeout: 3e3,
      maxBuffer: 1024 * 1024
    });
    return stdout;
  } catch (error) {
    const { code, killed } = error;
    if (code === "ENOENT") throw new Error("Herdr executable missing. Check PATH or HERDR_BIN_PATH.");
    if (code === "ERR_CHILD_PROCESS_STDIO_MAXBUFFER") throw new Error("Herdr output exceeded 1 MiB");
    throw new Error(`Herdr agent ${args[0]} ${killed ? "timed out" : "failed"}. Check the Herdr session.`);
  }
}
var field = (value) => typeof value === "string" && value ? value : void 0;
async function listLegacy() {
  const output = await agent("list");
  let result;
  try {
    result = JSON.parse(output)?.result;
  } catch {
    throw new Error("Invalid JSON from Herdr agent list");
  }
  if (result?.type !== "agent_list" || !Array.isArray(result.agents))
    throw new Error("Unexpected Herdr agent list");
  return result.agents.map((a) => {
    const identity2 = field(a.terminal_id);
    if (!identity2) throw new Error("Missing Herdr terminal ID");
    return {
      address: pane(a.pane_id),
      identity: identity2,
      created_ms: 0,
      state: "live",
      workspace: field(a.workspace_id),
      tab: field(a.tab_id),
      name: field(a.name),
      title: field(a.title) ?? field(a.terminal_title_stripped) ?? field(a.terminal_title),
      cwd: field(a.foreground_cwd) ?? field(a.cwd) ?? "",
      status: { state: field(a.agent_status) ?? "unknown", app: field(a.display_agent) ?? field(a.agent) },
      // A screen revision changes with every repaint. Only state transitions should re-open work.
      turn: typeof a.state_change_seq === "number" ? a.state_change_seq : 0
    };
  });
}
async function readLegacy(address2) {
  return agent("read", pane(address2), "--source", "visible", "--format", "text");
}
async function focusLegacy(address2) {
  await agent("focus", pane(address2));
}

// src/sources.ts
var coreSource = {
  id: "core",
  interval: 5e3,
  watch: follow,
  machines,
  get,
  read,
  attach
};
var herdrSource = {
  id: "herdr",
  interval: 2500,
  list: listLegacy,
  get: async (id) => (await listLegacy()).find((t) => t.address === id),
  read: readLegacy,
  focus: focusLegacy
};

// src/main.ts
var { values } = parseArgs({ options: {
  demo: { type: "boolean" },
  herdr: { type: "boolean" },
  help: { type: "boolean", short: "h" },
  repo: { type: "string", multiple: true },
  plugin: { type: "string", multiple: true },
  theme: { type: "string" },
  phone: { type: "boolean" },
  still: { type: "boolean" },
  plain: { type: "boolean" },
  "moshi-session": { type: "string" }
} });
if (values.help) {
  console.log("Commandr   node commandr.mjs [--demo | --herdr] [--repo DIR]\u2026 [--phone]\n        [--still | --plain] [--theme tide|ember|paper] [--plugin FILE]\u2026 [--moshi-session NAME]\nDefault uses hc. Only pass trusted directories and plugins. Press ? for keys.");
} else if (!process.stdin.isTTY || !process.stdout.isTTY) {
  console.error("Commandr needs an interactive terminal.");
  process.exitCode = 1;
} else {
  const source = values.herdr ? herdrSource : coreSource;
  const d = desk(values.demo ? "demo" : source.id);
  d.phone = !!values.phone || process.env.MOSHI_CLIENT === "1";
  d.plain = !!values.plain || !!process.env.NO_COLOR;
  d.reducedMotion = !!values.still || d.plain;
  d.session = values["moshi-session"] || "";
  for (const file2 of values.plugin || []) loadPlugin(file2, d.panels);
  d.theme = palette(values.theme || "tide");
  if (values.demo) {
    const app = runApp(demo(() => app.stop(), d));
    process.exitCode = await app.done();
  } else {
    process.exitCode = await live(d, source, (values.repo || []).map((root) => () => inspect(root)));
  }
}
/* Includes Vercel Labs tui 0.5.0, Apache License 2.0

                                 Apache License
                           Version 2.0, January 2004
                        http://www.apache.org/licenses/

   TERMS AND CONDITIONS FOR USE, REPRODUCTION, AND DISTRIBUTION

   1. Definitions.

      "License" shall mean the terms and conditions for use, reproduction,
      and distribution as defined by Sections 1 through 9 of this document.

      "Licensor" shall mean the copyright owner or entity authorized by
      the copyright owner that is granting the License.

      "Legal Entity" shall mean the union of the acting entity and all
      other entities that control, are controlled by, or are under common
      control with that entity. For the purposes of this definition,
      "control" means (i) the power, direct or indirect, to cause the
      direction or management of such entity, whether by contract or
      otherwise, or (ii) ownership of fifty percent (50%) or more of the
      outstanding shares, or (iii) beneficial ownership of such entity.

      "You" (or "Your") shall mean an individual or Legal Entity
      exercising permissions granted by this License.

      "Source" form shall mean the preferred form for making modifications,
      including but not limited to software source code, documentation
      source, and configuration files.

      "Object" form shall mean any form resulting from mechanical
      transformation or translation of a Source form, including but
      not limited to compiled object code, generated documentation,
      and conversions to other media types.

      "Work" shall mean the work of authorship, whether in Source or
      Object form, made available under the License, as indicated by a
      copyright notice that is included in or attached to the work
      (an example is provided in the Appendix below).

      "Derivative Works" shall mean any work, whether in Source or Object
      form, that is based on (or derived from) the Work and for which the
      editorial revisions, annotations, elaborations, or other modifications
      represent, as a whole, an original work of authorship. For the purposes
      of this License, Derivative Works shall not include works that remain
      separable from, or merely link (or bind by name) to the interfaces of,
      the Work and Derivative Works thereof.

      "Contribution" shall mean any work of authorship, including
      the original version of the Work and any modifications or additions
      to that Work or Derivative Works thereof, that is intentionally
      submitted to Licensor for inclusion in the Work by the copyright owner
      or by an individual or Legal Entity authorized to submit on behalf of
      the copyright owner. For the purposes of this definition, "submitted"
      means any form of electronic, verbal, or written communication sent
      to the Licensor or its representatives, including but not limited to
      communication on electronic mailing lists, source code control systems,
      and issue tracking systems that are managed by, or on behalf of, the
      Licensor for the purpose of discussing and improving the Work, but
      excluding communication that is conspicuously marked or otherwise
      designated in writing by the copyright owner as "Not a Contribution."

      "Contributor" shall mean Licensor and any individual or Legal Entity
      on behalf of whom a Contribution has been received by Licensor and
      subsequently incorporated within the Work.

   2. Grant of Copyright License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      copyright license to reproduce, prepare Derivative Works of,
      publicly display, publicly perform, sublicense, and distribute the
      Work and such Derivative Works in Source or Object form.

   3. Grant of Patent License. Subject to the terms and conditions of
      this License, each Contributor hereby grants to You a perpetual,
      worldwide, non-exclusive, no-charge, royalty-free, irrevocable
      (except as stated in this section) patent license to make, have made,
      use, offer to sell, sell, import, and otherwise transfer the Work,
      where such license applies only to those patent claims licensable
      by such Contributor that are necessarily infringed by their
      Contribution(s) alone or by combination of their Contribution(s)
      with the Work to which such Contribution(s) was submitted. If You
      institute patent litigation against any entity (including a
      cross-claim or counterclaim in a lawsuit) alleging that the Work
      or a Contribution incorporated within the Work constitutes direct
      or contributory patent infringement, then any patent licenses
      granted to You under this License for that Work shall terminate
      as of the date such litigation is filed.

   4. Redistribution. You may reproduce and distribute copies of the
      Work or Derivative Works thereof in any medium, with or without
      modifications, and in Source or Object form, provided that You
      meet the following conditions:

      (a) You must give any other recipients of the Work or
          Derivative Works a copy of this License; and

      (b) You must cause any modified files to carry prominent notices
          stating that You changed the files; and

      (c) You must retain, in the Source form of any Derivative Works
          that You distribute, all copyright, patent, trademark, and
          attribution notices from the Source form of the Work,
          excluding those notices that do not pertain to any part of
          the Derivative Works; and

      (d) If the Work includes a "NOTICE" text file as part of its
          distribution, then any Derivative Works that You distribute must
          include a readable copy of the attribution notices contained
          within such NOTICE file, excluding those notices that do not
          pertain to any part of the Derivative Works, in at least one
          of the following places: within a NOTICE text file distributed
          as part of the Derivative Works; within the Source form or
          documentation, if provided along with the Derivative Works; or,
          within a display generated by the Derivative Works, if and
          wherever such third-party notices normally appear. The contents
          of the NOTICE file are for informational purposes only and
          do not modify the License. You may add Your own attribution
          notices within Derivative Works that You distribute, alongside
          or as an addendum to the NOTICE text from the Work, provided
          that such additional attribution notices cannot be construed
          as modifying the License.

      You may add Your own copyright statement to Your modifications and
      may provide additional or different license terms and conditions
      for use, reproduction, or distribution of Your modifications, or
      for any such Derivative Works as a whole, provided Your use,
      reproduction, and distribution of the Work otherwise complies with
      the conditions stated in this License.

   5. Submission of Contributions. Unless You explicitly state otherwise,
      any Contribution intentionally submitted for inclusion in the Work
      by You to the Licensor shall be under the terms and conditions of
      this License, without any additional terms or conditions.
      Notwithstanding the above, nothing herein shall supersede or modify
      the terms of any separate license agreement you may have executed
      with Licensor regarding such Contributions.

   6. Trademarks. This License does not grant permission to use the trade
      names, trademarks, service marks, or product names of the Licensor,
      except as required for reasonable and customary use in describing the
      origin of the Work and reproducing the content of the NOTICE file.

   7. Disclaimer of Warranty. Unless required by applicable law or
      agreed to in writing, Licensor provides the Work (and each
      Contributor provides its Contributions) on an "AS IS" BASIS,
      WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or
      implied, including, without limitation, any warranties or conditions
      of TITLE, NON-INFRINGEMENT, MERCHANTABILITY, or FITNESS FOR A
      PARTICULAR PURPOSE. You are solely responsible for determining the
      appropriateness of using or redistributing the Work and assume any
      risks associated with Your exercise of permissions under this License.

   8. Limitation of Liability. In no event and under no legal theory,
      whether in tort (including negligence), contract, or otherwise,
      unless required by applicable law (such as deliberate and grossly
      negligent acts) or agreed to in writing, shall any Contributor be
      liable to You for damages, including any direct, indirect, special,
      incidental, or consequential damages of any character arising as a
      result of this License or out of the use or inability to use the
      Work (including but not limited to damages for loss of goodwill,
      work stoppage, computer failure or malfunction, or any and all
      other commercial damages or losses), even if such Contributor
      has been advised of the possibility of such damages.

   9. Accepting Warranty or Additional Liability. While redistributing
      the Work or Derivative Works thereof, You may choose to offer,
      and charge a fee for, acceptance of support, warranty, indemnity,
      or other liability obligations and/or rights consistent with this
      License. However, in accepting such obligations, You may act only
      on Your own behalf and on Your sole responsibility, not on behalf
      of any other Contributor, and only if You agree to indemnify,
      defend, and hold each Contributor harmless for any liability
      incurred by, or claims asserted against, such Contributor by reason
      of your accepting any such warranty or additional liability.

   END OF TERMS AND CONDITIONS

   APPENDIX: How to apply the Apache License to your work.

      To apply the Apache License to your work, attach the following
      boilerplate notice, with the fields enclosed by brackets "[]"
      replaced with your own identifying information. (Don't include
      the brackets!)  The text should be enclosed in the appropriate
      comment syntax for the file format. We also recommend that a
      file or class name and description of purpose be included on the
      same "printed page" as the copyright notice for easier
      identification within third-party archives.

   Copyright 2026 Vercel, Inc.

   Licensed under the Apache License, Version 2.0 (the "License");
   you may not use this file except in compliance with the License.
   You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.

*/
