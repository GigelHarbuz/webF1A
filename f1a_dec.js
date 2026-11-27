// F1A decoder in JS
// by GigelHarbuz 2026

var F1A_TABLES = {"cos":[262144,262144,262143,262142,262140,262137,262133,262129,262125,262120,262114,262107,262100,262092,262084,262075,262065,262056,262045,262033,262022,262009,261995,261981,261967,261952,261936,261920,261903,261885,261867,261848,261828,261809,261788,261767,261745,261722,261699,261675,261651,261626,261601,261574,261548,261520,261492,261464,261434,261404,261374,261343,261311,261279,261245,261212,261178,261143,261108,261072,261035,260998,260960,260921,260882,260843,260802,260761,260720,260677,260634,260591,260547,260503,260457,260411,260365,260318,260270,260222,260173,260124,260074,260023,259972,259919,259867,259814,259760,259705,259650,259595,259539,259482,259424,259366,259307,259248,259188,259127,259066,259004,258942,258879,258816,258751,258687,258621,258555,258489,258421,258354,258285,258216,258146,258076,258005,257934,257862,257789,257716,257642,257567,257492,257416,257340,257263,257186,257107,257029,256949,256869,256789,256707,256626,256543,256460,256377,256292,256208,256123,256037,255950,255863,255774,255686,255597,255508,255418,255326,255235,255143,255051,254957,254863,254769,254674,254579,254482,254385,254288,254190,254092,253992,253893,253792,253691,253589,253487,253385,253281,253177,253073,252968,252862,252755,252648,252541,252433,252324,252215,252105,251994,251883,251772,251660,251546,251433,251319,251204,251089,250973,250856,250740,250622,250504,250385,250266,250146,250025,249904,249782,249660,249537,249414,249289,249165,249039,248913,248787,248660,248533,248404,248276,248147,248016,247886,247755,247623,247491,247358,247225,247090,246956,246820,246685,246549,246412,246274,246136,245998,245858,245719,245578,245437,245296,245153,245011,244867,244723,244578,244434,244288,244142,243995,243848,243700,243551,243403,243253,243103,242952,242801,242649,242496,242344,242189,242036,241881,241725,241569,241413,241256,241099,240940,240782,240623,240463,240302,240141,239979,239818,239655,239492,239328,239164,238999,238833,238667,238501,238334,238166,237997,237829,237659,237489,237319,237147,236975,236804,236631,236458,236284,236109,235934,235758,235582,235406,235229,235051,234873,234694,234514,234334,234153,233973,233791,233609,233426,233243,233059,232875,232690,232504,232318,232132,231945,231757,231569,231380,231190,231001,230810,230620,230428,230236,230044,229850,229657,229463,229268,229073,228877,228681,228484,228286,228088,227890,227691,227492,227292,227091,226890,226688,226486,226283,226080,225876,225672,225467,225261,225056,224848,224642,224434,224226,224018,223808,223599,223389,223178,222967,222755,222543,222330,222117,221903,221688,221473,221258,221042,220826,220609,220392,220174,219955,219736,219517,219297,219076,218855,218633,218411,218188,217965,217742,217517,217293,217067,216842,216615,216389,216162,215934,215706,215477,215247,215018,214788,214557,214325,214093,213861,213628,213395,213161,212927,212692,212457,212221,211985,211748,211511,211273,211035,210796,210556,210317,210077,209836,209595,209353,209111,208868,208625,208381,208136,207892,207647,207401,207155,206908,206660,206413,206165,205916,205667,205417,205168,204917,204666,204415,204162,203910,203657,203404,203150,202895,202640,202385,202130,201873,201617,201359,201102,200843,200585,200325,200066,199806,199546,199284,199023,198761,198498,198235,197972,197708,197444,197179,196914,196648,196382,196115,195848,195581,195313,195044,194776,194506,194236,193966,193695,193424,193152,192880,192608,192335,192061,191787,191513,191238,190963,190687,190411,190135,189857,189580,189302,189024,188745,188466,188186,187906,187625,187344,187063,186781,186498,186216,185932,185649,185364,185080,184795,184509,184224,183937,183650,183363,183076,182788,182499,182210,181921,181631,181341,181051,180759,180468,180176,179884,179591,179298,179004,178710,178416,178121,177826,177530,177234,176938,176640,176343,176045,175748,175449,175150,174851,174551,174251,173950,173649,173347,173046,172743,172441,172138,171834,171530,171225,170921,170616,170310,170004,169698,169391,169084,168777,168469,168161,167852,167543,167233,166924,166613,166302,165992,165680,165368,165056,164744,164431,164117,163804,163489,163175,162860,162545,162229,161913,161597,161279,160962,160645,160327,160009,159690,159371,159051,158732,158411,158091,157770,157449,157127,156805,156483,156159,155836,155512,155188,154864,154539,154215,153889,153563,153237,152911,152584,152257,151930,151602,151273,150945,150616,150287,149957,149627,149297,148966,148635,148304,147972,147640,147307,146975,146642,146308,145974,145639,145305,144970,144635,144300,143964,143627,143291,142954,142617,142279,141941,141603,141265,140926,140586,140246,139907,139566,139226,138885,138544,138202,137861,137518,137176,136833,136490,136146,135803,135458,135114,134769,134424,134079,133733,133387,133041,132694,132347,132000,131652,131304,130956,130608,130259,129910,129560,129210,128861,128510,128160,127809,127457,127106,126754,126402,126049,125697,125344,124991,124637,124283,123929,123574,123219,122864,122509,122153,121797,121441,121085,120728,120371,120013,119656,119298,118940,118581,118223,117863,117504,117144,116784,116424,116064,115703,115342,114981,114620,114257,113896,113534,113171,112808,112445,112081,111718,111354,110990,110625,110261,109896,109531,109165,108800,108434,108067,107701,107334,106967,106600,106232,105864,105497,105128,104760,104391,104022,103653,103283,102914,102544,102173,101803,101433,101061,100690,100318,99947,99575,99203,98831,98458,98085,97712,97339,96966,96592,96218,95844,95470,95095,94720,94344,93969,93594,93218,92842,92466,92090,91713,91336,90959,90582,90205,89827,89449,89071,88693,88314,87935,87557,87178,86798,86419,86039,85659,85279,84898,84518,84137,83756,83375,82994,82612,82230,81848,81466,81084,80702,80319,79936,79553,79170,78786,78402,78019,77635,77250,76866,76482,76096,75712,75327,74942,74556,74170,73785,73399,73013,72627,72240,71853,71467,71080,70692,70305,69917,69530,69142,68754,68366,67978,67590,67201,66812,66423,66034,65645,65256,64866,64476,64086,63696,63306,62916,62525,62135,61744,61353,60962,60571,60180,59788,59396,59005,58613,58221,57829,57436,57044,56652,56259,55866,55473,55080,54687,54293,53900,53507,53113,52719,52325,51931,51537,51142,50748,50353,49958,49564,49169,48773,48379,47983,47588,47192,46797,46401,46006,45609,45213,44817,44421,44025,43628,43232,42835,42438,42041,41644,41247,40850,40453,40055,39658,39260,38863,38465,38067,37669,37272,36873,36475,36077,35678,35280,34882,34483,34085,33686,33287,32888,32489,32089,31690,31291,30892,30493,30093,29694,29294,28895,28495,28095,27695,27296,26895,26495,26095,25695,25295,24895,24494,24094,23693,23293,22893,22492,22091,21690,21290,20889,20488,20087,19686,19285,18884,18483,18082,17681,17280,16878,16477,16076,15674,15273,14871,14470,14068,13667,13265,12863,12461,12060,11658,11256,10855,10453,10051,9649,9248,8845,8444,8042,7640,7238,6836,6433,6031,5629,5227,4825,4423,4021,3619,3217,2815,2413,2011,1609,1207,805,403,0],"huff1":[256,205,256,301,269,240,189,317,233,233,249,249,217,217,281,281,104,161,321,176,337,145,164,208,377,121,473,425,389,389,353,112,405,37,437,5,497,481,129,20,64,69,101,453,529,24,521,89,553,569,585,57,21,21,0,0],"huff2":[8197,8197,8197,8197,16397,176,8237,180,8217,8217,192,208,232,8253,320,344,8257,432,448,468,21,32773,24577,464,480,8273,488,16425,8341,8341,544,560,8425,568,672,8289,680,784,800,8457,8373,8373,768,784,800,8305,800,8385,808,16437,896,8485,16401,888,8321,976,24649,11274,8629,8629,932,980,1024,16553,1024,8513,1024,16449,8729,16569,8645,8645,960,976,992,16585,992,8353,992,1012,1056,8745,1064,1168,8661,8661,8529,1140,8545,1168,1184,8194,1188,16465,1216,40961,8465,1200,49177,8825,16517,16517,1152,1168,1184,1204,32785,1232,1256,24617,1344,8601,1344,8617,8501,8501,8401,1296,16789,1296,17414,1296,1312,8214,16805,1296,16625,1296,16481,1296,9218,1304,1408,16641,1408,15362,1412,16673,8433,49153,1408,40993,8981,24757,1380,1424,1440,57361,9045,9045,1408,25017,11290,1392,16937,24921,16689,1360,8757,12294,1344,1360,1376,16497,1376,10242,1380,1432,8805,16597,24593,1488,1504,8577,1504,16721,1504,16386,8897,8881,1472,16885,32885,1456,1472,40977,1472,8921,32857,1456,16745,8937,13318,13318,1412,8689,1440,16529,1448,57345,24817,1528,1632,9137,1632,49201,1632,24865,41009,1616,1632,32801,8969,49193,1600,1616,1632,1652,8853,8853,24769,1652,16833,1680,1696,16901,22534,1684,8993,1,9365,33029,1664,33013,1664,32913,18434,1660,1888,41153,8242,1872,32865,24785,1856,24689,1856,32833,24657,1840,8769,1840,9238,1840,16853,9013,1832,1940,1988,24905,9077,9077,1984,25610,8561,1968,1996,8673,9105,2196,2240,24801,16945,49217,2212,24578,16609,2224,41041,2224,16865,2224,2244,16821,16757,2260,14338,2288,2304,2324,32825,2352,8841,24681,8709,8709,9689,49561,17145,9673,8298,41337,43018,49401,27650,2160,9297,57393,9345,2136,21506,2232,2340,16657,9153,2360,32897,2448,9185,24881,2432,33045,28678,2416,57413,16981,9285,24949,32929,2364,2592,25073,33269,49317,41189,25221,41137,2512,41121,17041,41325,17373,33437,17469,17085,39950,9294,57501,57533,49517,49293,41453,33209,33209,41273,41273,33185,41233,8274,2196,2252,9057,9025,2448,2464,8865,2472,16705,16993,17009,9801,33337,9785,19482,17193,49162,41481,17337,2400,9621,37894,38918,25237,33141,49365,41285,33057,2288,2304,24625,24941,12318,2272,23566,19466,19466,2248,2356,2400,24989,9229,2384,9097,9097,2368,9325,2368,2384,29702,9413,17025,2352,2368,2384,47110,17430,24705,8945,32977,2320,9265,9233,2304,9253,2308,49237,26630,16965,2304,9381,2304,16769,24737,2288,2304,9125,2304,20486,2304,24721,25105,33794,57641,57657,8378,8715,55306,49529,17417,52234,2144,41225,9577,33241,33321,12330,49481,10314,2052,2100,10262,24837,49269,49269,57561,49465,44042,9769,41465,57481,1984,41089,33217,25121,9505,57425,1920,1936,1952,1968,49629,53262,41533,57597,17437,8463,9949,9757,49417,49417,25177,25177,1792,36866,1792,49441,9893,25301,9318,49637,1728,1744,17293,17357,57629,17389,57581,17309,41597,9741,49613,8350,57358,8366,41405,45070,1540,24961,1568,41025,1568,1584,25049,9258,9205,9205,41113,31754,33297,33281,41249,8258,1448,8785,33169,1524,57673,33385,49577,17401,9977,51210,48138,17321,49333,57461,33397,41365,1376,57441,1376,33089,41169,25201,25137,57505,9553,9266,13330,1268,41505,41377,46082,40962,1248,30722,9425,1232,11302,33413,9717,41301,1184,9441,1184,9169,24849,1176,9329,24993,32993,1236,57377,1264,9905,33345,1248,33157,9461,9477,9525,41205,9493,16406,34818,15378,1120,9346,57697,57713,57729,9841,41569,25265,9298,41986,8835,976,57681,8386,61442,9921,928,41413,17157,912,41057,916,9649,25153,9585,35842,25033,880,896,912,16921,8234,32953,880,896,8310,57765,14374,9537,17265,25185,816,49493,49653,41349,49541,17121,17217,33121,41425,17105,692,736,32961,736,752,768,784,18458,49433,17241,49305,49381,17205,49349,688,704,41073,57537,17169,41553,41537,64514,25313,10290,13346,54274,560,17093,9701,9605,9637,9393,496,49249,32770,25057,464,14354,33073,50178,8323,63490,400,49589,9829,41493,58374,10274,340,9857,9362,8322,57745,9809,56322,25345,9953,9985,57601,25089,33105,9873,8579,33249,17249,17057,116,62466,144,25333,8199,8422,59398,33365,25285,17445,25253,8963,16,32,8402,60418,9330],"side":[[-16670916,-16604797,-16540573,-16463532,-16361007,-16218216,-15998686,-15618867],[-16547368,-16448651,-16356326,-16257642,-16149463,-16023097,-15873964,-15699263,-15482418,-15213412,-14899846,-14534538,-14085127,-13502220,-12652504,-11166949],[-15947516,-15643278,-15386351,-15113621,-14818493,-14496890,-14135039,-13735356,-13296078,-12733504,-12052752,-11236591,-10416655,-9417118,-8115944,-6211613],[-14843122,-14077963,-13417277,-12881597,-12370747,-11845570,-11283483,-10682020,-10007928,-9207772,-8289522,-7318171,-6238540,-5013720,-3621245,-1508020],[-12031646,-11076184,-10156423,-9275955,-8435735,-7577933,-6747578,-5931551,-5069017,-4178701,-3230419,-2273883,-1208580,-18455,1403012,3098416],[-8379850,-7062218,-5935259,-4857557,-3947310,-3101017,-2250378,-1439770,-604684,256943,11747189,2107973,3121737,4284532,5443167,6736724],[-2224256,-529623,744237,1770298,2606307,3328633,3961386,4543874,5154364,5783392,6424013,7144578,7993421,8935109,10109179,11544218],[4524849,6188360,7417610,8482393,9511759,10639272,11915347,13592397,9240790,9773785,971274,10939953,11548043,12318990,13222610,14000050],[3238171,4698409,5618556,6377725,7033513,7622561,8171243,8698567],[13098392,13920392,14486254,14919794,15284295,15621266,15962179,16342720]],"scaleMem":[13667,13265,12863,12461,12060,11658,11256,10855,10453,10051,9649,9248,8845,8444,8042,7640,7238,6836,6433,6031,5629,5227,4825,4423,4021,3619,3217,2815,2413,2011,1609,1207,805,403,0,4221764,4200288,4202672,4210720,4198912,4200272,4199968,4198880,4198896,4199152,8388864,21823552,5439654,16777728,128,1044131880,555489300,269224972,4078603,2169862,1051653,977550360,488905740,202640392,15270354,116,4227984,4202704,4202752,262144,311743,370728,440872,1,10,100,1000,10000,100000,250000,0,65536,73532,82504,92572,103867,116541,130761,146716,164618,184705,207243,232530,260903,292738,328458,368536,413504,463959,520570,584090,1763488,1749973,1736961,1724419,1712317,1700629,1689328,1678393,1667804,1657540,1647584,1637920,1628534,1619410,1610536,1601900,1593491,1585298,1577311,1569522,1561921,1554501,1547253,1540172,1533250,1526480,1519858,1513376,1507031,1500816,1494727,1488760],"scale10ext":[1,10,100,1000,10000,100000,250000,0,65536,73532,82504,92572,103867,116541,130761,146716,164618,184705,207243,232530],"scale20":[65536,73532,82504,92572,103867,116541,130761,146716,164618,184705,207243,232530,260903,292738,328458,368536,413504,463959,520570,584090],"profiles":[[256,128,64],[333,166,83],[512,256,128]],"bands":[[48,60,62,20,24,28,33,12,12,12,16,11],[60,62,0,6,28,33,0,5,12,16,0,24],[60,68,58,12,28,36,29,8,12,20,12,210]],"tail":[466,233,116]};

'use strict';


const T = F1A_TABLES;

const COS = T.cos;
const HUFF1 = T.huff1;
const HUFF2 = T.huff2;
const SIDE = T.side;
const SCALEMEM = T.scaleMem;
const SCALE10 = T.scale10ext;
const SCALE20 = T.scale20;
const PROFILES = T.profiles;
const BANDS = T.bands;
const TAIL = T.tail;

function int8(x) { return (x << 24) >> 24; }


function mul32hilo(a, b) {
  a = a | 0; b = b | 0;
  const a0 = a & 0xffff, a1 = a >> 16;
  const b0 = b & 0xffff, b1 = b >> 16;
  const M = a1 * b0 + a0 * b1;
  const t = M * 65536 + a0 * b0;
  const carry = Math.floor(t / 4294967296);
  return [a1 * b1 + carry, t - carry * 4294967296];
}
function shift64(hi, lo, shift) {
  shift = shift & 0xff;
  if (shift >= 0x40) return hi < 0 ? -1 : 0;
  if (shift >= 0x20) return (hi >> (shift & 31)) | 0;
  if (shift === 0) return lo | 0;
  return (((lo >>> shift) | (hi << (32 - shift))) | 0);
}

function mulShift64(a, b, round, shift) {
  const p = mul32hilo(a, b);
  let lo = p[1];
  let hi = p[0];
  const rlo = (round | 0) >>> 0;
  const rhi = (round | 0) < 0 ? -1 : 0;
  const nlo = lo + rlo;
  const c = Math.floor(nlo / 4294967296);
  hi += rhi + c;
  lo = nlo - c * 4294967296;
  return shift64(hi, lo, shift);
}

function mulAddShift64(a, b, c, d, round, shift) {
  const p1 = mul32hilo(a, b);
  const p2 = mul32hilo(c, d);
  let lo = p1[1] + p2[1];
  let c1 = Math.floor(lo / 4294967296);
  lo -= c1 * 4294967296;
  let hi = p1[0] + p2[0] + c1;
  const rlo = (round | 0) >>> 0;
  const rhi = (round | 0) < 0 ? -1 : 0;
  const nlo = lo + rlo;
  const c2 = Math.floor(nlo / 4294967296);
  hi += rhi + c2;
  lo = nlo - c2 * 4294967296;
  return shift64(hi, lo, shift);
}

class BitReader {
  constructor(data) {
    this.data = data;
    this.buf = new Uint8Array(264);
    this.bitPos = 0x800;
    this.bitLen = 0x800;
    this.filePos = 0;
  }
  refill() {
    const bytePos = this.bitPos >> 3;
    const byteEnd = (this.bitLen + 7) >> 3;
    this.bitPos &= 7;
    let rem = 0;
    if (bytePos < byteEnd) {
      rem = byteEnd - bytePos;
      this.buf.copyWithin(0, bytePos, byteEnd);
    }
    const want = 0x100 - rem;
    const avail = Math.min(want, this.data.length - this.filePos);
    if (avail > 0) {
      this.buf.set(this.data.subarray(this.filePos, this.filePos + avail), rem);
      this.filePos += avail;
    }
    this.buf.fill(0, rem + avail);
    this.bitLen = (rem + avail) * 8;
  }
  peek32(bitOffset) {
    const i = bitOffset >> 3;
    const b0 = this.buf[i], b1 = this.buf[i + 1], b2 = this.buf[i + 2], b3 = this.buf[i + 3];
    const v = ((b0 << 24) | (b1 << 16) | (b2 << 8) | b3) >>> 0;
    return (v << (bitOffset & 7)) >>> 0;
  }
  readBits(n) {
    if (n === 0) return 0;
    const v = this.peek32(this.bitPos) >>> (32 - n);
    this.bitPos += n;
    return v;
  }
  readHuff(table) {
    let pos = this.bitPos;
    let bits = 4;
    let idx = this.peek32(pos) >>> 28;
    let entry = table[idx];
    while ((entry & 3) === 0) {
      pos += bits;
      bits = ((entry >> 2) & 3) + 1;
      idx += (entry >>> 4) + (this.peek32(pos) >>> (32 - bits));
      entry = table[idx];
    }
    this.bitPos = pos + ((entry >> 2) & 3) + 1;
    if ((entry & 3) === 1 && (entry >>> 4) < 0x200) return entry >>> 4;
    return ((entry << 14) | (entry >>> 4)) >>> 0;
  }
}


function normClamp(v) {
  if (v === 0) return [-14, 1];
  let a = v < 0 ? -v : v;
  let e = 0;
  while (a < 0x800000) { a *= 2; e--; }
  while (a > 0xffffff) { a = Math.floor(a / 2); e++; }
  if (e < -32) return [-32, 1];
  return [e, v < 0 ? -a : a];
}
function normNoClamp(v) {
  if (v === 0) return [-14, 1];
  let a = v < 0 ? -v : v;
  let e = 0;
  while (a < 0x800000) { a *= 2; e--; }
  while (a > 0xffffff) { a = Math.floor(a / 2); e++; }
  return [e, v < 0 ? -a : a];
}

function decodeF1A(inputBytes, opts) {
  opts = opts || {};
  const debugFrames = [];
  const bs = new BitReader(inputBytes);
  bs.refill();

  let sampleRate = 8000;
  let containerType = 0;
  if (bs.buf[0] === 0x46 && bs.buf[1] === 0x31 && bs.buf[2] === 0x41) {
    containerType = bs.buf[3];
    bs.bitPos += 32;
  }
  const srBit = bs.readBits(1);
  if (containerType === 1) sampleRate = 32000;
  else if (containerType === 2) sampleRate = 12000;
  else if (containerType === 3) sampleRate = 24000;
  else if (srBit) sampleRate = 16000;

  const flag4a = bs.readBits(1);
  const profileIdx = bs.readBits(2);
  const bandIdx = bs.readBits(2);
  bs.readBits(2);
  const expWidth = bs.readBits(2);
  const maxExp = 9;
  let exp157 = maxExp - bs.readBits(expWidth);
  let exp158 = maxExp - bs.readBits(expWidth);

  const param4e = bandIdx === 1 ? 3 : 4;
  const profile = PROFILES[profileIdx];
  const bands = BANDS[bandIdx];

  const spec = new Int32Array(1024);
  const tail = new Int16Array(512);
  const sideData = new Int32Array(10);
  const qArr = new Int16Array(4);
  const qFlags = new Uint8Array(4);
  const exps = new Int8Array(1024);

  let prngLo = 1, prngHi = 0, prngCount = 0;

  const pcm = [];


  function synth(N) {
    const half = N >> 1;
    const step = N === 0x200 ? 4 : (N === 0x100 ? 8 : 16);
    if (N < 1) return;
    let cosIdx = 0;
    let minExp = 0x7f;
    let minMant = 0;

    for (let k = 0; k < N; k++) {
      let c, inc = step;
      if (k < half) {
        c = COS[cosIdx] << 6;
      } else {
        c = COS[cosIdx] * -64;
        inc = -step;
      }
      cosIdx += inc;


      let u = (sideData[0] + c) | 0;
      for (let m = 2; m < 9; m += 2) u = mulShift64(sideData[m] + c, u, 0x800000, 24);
      let e1, m1;
      if (u === 0) { e1 = -14; m1 = 1; }
      else { const r = normClamp(u); e1 = r[0]; m1 = r[1]; }

      let sq = mulShift64(m1, m1, 0x800000, 24);
      let e2, m2;
      if (sq === 0) { e2 = e1 * 2 - 14; m2 = 1; }
      else { const r = normNoClamp(sq); e2 = e1 * 2 + r[0]; m2 = r[1]; }

      const v1 = (c + 0x1000000) | 0;
      let e3, m3;
      if (v1 === 0) { e3 = (c - 14) | 0; m3 = 1; }
      else { const r = normNoClamp(v1); e3 = r[0]; m3 = r[1]; }

      let t1M = mulShift64(m3, m2, 0x800000, 24);
      let t1E = (e2 + e3) | 0;


      let o = (sideData[1] + c) | 0;
      for (let m = 3; m < 10; m += 2) o = mulShift64(sideData[m] + c, o, 0x800000, 24);
      let oe1, om1;
      if (o === 0) { oe1 = -14; om1 = 1; }
      else { const r = normClamp(o); oe1 = r[0]; om1 = r[1]; }
      oe1 = (oe1 * 2) | 0;

      let osq = mulShift64(om1, om1, 0x800000, 24);
      let oe2, om2;
      if (osq === 0) { oe2 = (oe1 - 14) | 0; om2 = 1; }
      else { const r = normNoClamp(osq); oe2 = (oe1 + r[0]) | 0; om2 = r[1]; }

      const v2 = (-c + 0x1000000) | 0;
      let oe3, om3;
      if (v2 === 0) { oe3 = ((-c - 14) | 0); om3 = 1; }
      else { const r = normNoClamp(v2); oe3 = r[0]; om3 = r[1]; }

      let t2M = mulShift64(om2, om3, 0x800000, 24);
      let t2E = (oe2 + oe3) | 0;

      if (t1E < t2E) {
        const d = t2E - t1E;
        t1M = (t1M + (1 << ((d - 1) & 31))) >> (d & 31);
        t1E = t2E;
      } else if (t2E < t1E) {
        const d = t1E - t2E;
        t2M = (t2M + (1 << ((d - 1) & 31))) >> (d & 31);
      }

      const sum = (t2M + t1M) | 0;
      let se, sm;
      if (sum === 0) { se = -14; sm = 1; }
      else { const r = normNoClamp(sum); se = r[0]; sm = r[1]; }

      const finalE = (t1E + se) | 0;
      if (finalE < minExp || (finalE === minExp && (sm | 0) < (minMant | 0))) {
        minExp = finalE;
        minMant = sm;
      }
      exps[k] = finalE;
      spec[k] = sm;
    }

    if (minMant !== 0) {

      let rem = 0x800000;
      let rot = 0x800000;
      let acc = 0;
      for (let i = 23; i >= 0; i--) {
        const saved = rem;
        if (rem >= (minMant | 0)) rem = (rem - minMant) | 0;
        const a = (saved < (minMant | 0)) ? acc : ((rot + acc) | 0);
        rem = (rem * 2) | 0;
        rot = ((rot >>> 1) | ((rot & 1) << 31)) >>> 0;
        acc = a;
      }
      const recip = acc;

      for (let k = 0; k < N; k++) {
        const exp8 = exps[k];
        let prod = mulShift64(recip, spec[k], 0x800000, 24);
        prod = prod >> 10;
        spec[k] = prod;
        let e = 0;
        let sign = 1;
        if (prod === 0) {
          e = 0;
          sign = 0;
        } else {
          let a = prod;
          if (a < 0) { sign = -1; a = -a; spec[k] = a; }
          while (a < 0x20) { e--; a = (spec[k] * 2) | 0; spec[k] = a; }
          if (a > 0x3f) {
            do { e++; a = spec[k] >> 1; spec[k] = a; } while (a > 0x3f);
          }
          e = ((exp8 - minExp) + e) | 0;
          sign = (a * sign) | 0;
        }
        const c5 = int8((-e) >> 2);
        exps[k] = c5;
        const s1 = SCALEMEM[(((-e) & 3) + 64)];
        const s2 = SCALEMEM[(sign + 64)];
        const round = (1 << ((16 - c5) & 31)) | 0;
        spec[k] = mulShift64(s1, s2, round, 17 - c5);
      }
    }
  }


  function sideDecode(N) {
    sideData[0] = SIDE[0][bs.readBits(3)];
    sideData[1] = SIDE[1][bs.readBits(4)];
    sideData[2] = SIDE[2][bs.readBits(4)];
    sideData[3] = SIDE[3][bs.readBits(4)];
    sideData[4] = SIDE[4][bs.readBits(4)];
    sideData[5] = SIDE[5][bs.readBits(4)];
    sideData[6] = SIDE[6][bs.readBits(4)];
    sideData[7] = SIDE[7][bs.readBits(4)];
    sideData[8] = SIDE[8][bs.readBits(3)];
    sideData[9] = SIDE[9][bs.readBits(3)];
    synth(N);
  }


  function transform410(N, exp) {
    let stages = exp - 1;
    if (stages > 0) {
      let half = 1 << (stages & 31);
      do {
        let block = 0;
        if (N - half > 0) {
          let pL = 0;
          let pR = half;
          do {
            const step0 = (0x1000 / half) | 0;
            let cIdx = 0;
            let cSign = 1;
            let cStep = step0;
            const iters = ((half - 1) >> 1) + 1;
            for (let t = 0; t < iters; t++) {
              const a0 = spec[pL], a1 = spec[pL + 1];
              const b0 = spec[pR], b1 = spec[pR + 1];
              spec[pL] = (a0 + b0) | 0;
              spec[pL + 1] = (a1 + b1) | 0;
              const d0 = (a0 - b0) | 0;
              const d1 = (a1 - b1) | 0;
              const c = COS[cIdx] * cSign;
              const s = COS[1024 - cIdx];
              spec[pR] = mulAddShift64(d1, s, d0, c, 0x20000, 18);
              spec[pR + 1] = mulAddShift64(d1, c, -d0, s, 0x20000, 18);
              cIdx += cStep;
              const ns = (cIdx < 0x400) ? cSign : -cSign;
              const nst = (cIdx < 0x400) ? cStep : -cStep;
              cSign = ns;
              cStep = nst;
              pL += 2;
              pR += 2;
            }
            block += half * 2;
            pL = block;
            pR = block + half;
          } while (block < N - half);
        }
        half = ((half >>> 1) | ((half & 1) << 31)) >>> 0;
        stages--;
      } while (stages > 0);
    }

    for (let i = 1; i < (N >> 1); i++) {
      let rev = 0;
      for (let b = 0; b < exp; b++) rev |= ((i >> b) & 1) << (exp - 1 - b);
      const u = rev >>> 0;
      if ((i * 2) < u) {
        const t0 = spec[i * 2], t1 = spec[i * 2 + 1];
        spec[i * 2] = spec[u];
        spec[i * 2 + 1] = spec[u + 1];
        spec[u] = t0;
        spec[u + 1] = t1;
      }
    }
  }


  function transform680(N, exp) {
    const twoN = N * 2;
    let step = (0x1000 / twoN) | 0;
    let sign = 1;
    let idx1 = (0x400 / twoN) | 0;
    let idx2 = (0xc00 / twoN) | 0;
    const half = N >> 1;

    if (half > 0) {
      const iters = ((half - 1) >> 1) + 1;
      let pL = 0;
      let pR = N - 2;
      for (let t = 0; t < iters; t++) {
        const u2 = spec[pL], u4 = spec[pL + 1];
        const u5 = spec[pR], u3 = spec[pR + 1];

        const c1 = COS[idx1];
        const s1 = COS[1024 - idx1];
        idx1 += step;
        const nStep = (idx1 < 0x400) ? step : -step;
        const nSign = (idx1 < 0x400) ? sign : -sign;

        spec[pL] = mulAddShift64(c1 * sign, u2, s1, u3, 0x40000, 19);
        spec[pL + 1] = mulAddShift64(c1 * sign, u3, -s1, u2, 0x40000, 19);

        const nextIdx2 = idx2 + nStep;
        const c2 = COS[idx2];
        const s2 = COS[1024 - idx2];

        spec[pR] = mulAddShift64(c2 * nSign, u4, s2, u5, 0x40000, 19);
        spec[pR + 1] = mulAddShift64(s2, u4, -c2 * nSign, u5, 0x40000, 19);

        step = (nextIdx2 < 0x400) ? nStep : -nStep;
        sign = (nextIdx2 < 0x400) ? nSign : -nSign;
        idx2 = nextIdx2;
        pL += 2;
        pR -= 2;
      }

      transform410(N, exp);

      const step2 = (0x800 / N) | 0;
      let idxA = 0;
      let idxB = step2;
      let signA = sign;
      let stepA = step2;
      const iters2 = ((half - 1) >> 1) + 1;
      pL = 0;
      pR = N - 2;
      for (let t = 0; t < iters2; t++) {
        const u2 = spec[pL], u5 = spec[pL + 1];
        const u3 = spec[pR], u4 = spec[pR + 1];

        const c1 = COS[idxA];
        const s1 = COS[1024 - idxA];
        idxA += stepA;
        const nStepA = (idxA < 0x400) ? stepA : -stepA;
        const nSignA = (idxA < 0x400) ? signA : -signA;

        spec[pR + 1] = mulAddShift64(u2, c1 * signA, u5, s1, 0x40000, 19);
        spec[pL] = mulAddShift64(u2, s1, -u5, c1 * signA, 0x40000, 19);

        const nextIdxB = idxB + nStepA;
        const c2 = COS[idxB];
        const s2 = COS[1024 - idxB];

        spec[pR] = mulAddShift64(u3, c2 * nSignA, -u4, s2, 0x40000, 19);
        spec[pL + 1] = mulAddShift64(u4, c2 * nSignA, u3, s2, 0x40000, 19);

        signA = (nextIdxB < 0x400) ? nSignA : -nSignA;
        stepA = (nextIdxB < 0x400) ? nStepA : -nStepA;
        idxB = nextIdxB;
        pL += 2;
        pR -= 2;
      }
    } else {
      transform410(N, exp);
    }
  }

  function clip16(v) {
    if (v >= 0x8000) return 0x7fff;
    if (v < -0x8000) return -0x8000;
    return v;
  }


  function outputFrame() {
    let winLen = 1 << (exp159 & 31);
    const curN = 1 << (exp157 & 31);
    const nextN = 1 << (exp158 & 31);
    if (curN <= winLen) winLen = curN;
    winLen >>= 1;
    let flatEnd = curN >> 1;
    if (nextN <= curN) flatEnd = curN - (nextN >> 1);

    const step = (0x400 / (winLen * 2)) | 0;

    for (let local_c = winLen - 1; local_c >= 0; local_c--) {
      const t = (winLen - local_c - 1) * step;
      const c = COS[1 + t];
      const s = COS[1023 - t];
      const v = mulAddShift64(tail[winLen - 1 - local_c] * 2, c, -s, spec[local_c], 0x20000, 18);
      pcm.push(clip16(v));
    }
    for (let local_c = 0; local_c < winLen; local_c++) {
      const t = (local_c + winLen) * step;
      const c = COS[1 + t];
      const s = COS[1023 - t];
      const v = mulAddShift64(s, spec[local_c], tail[winLen - 1 - local_c] * 2, c, 0x20000, 18);
      pcm.push(clip16(v));
    }
    for (let k = winLen; k < flatEnd; k++) pcm.push(clip16(spec[k]));

    for (let k = flatEnd, t = 0; k < curN; k++, t++) tail[t] = clip16((spec[k] + 1) >> 1);
  }

  let exp159 = 0;
  let aborted = false;
  while (true) {
    bs.refill();
    if (bs.bitLen < 9) break;

    exp159 = exp157;
    exp157 = exp158;
    exp158 = maxExp - bs.readBits(expWidth);
    const N = 1 << (exp157 & 31);
    const nonZero = bs.readBits(1);
    const bandOffset = maxExp - exp157;

    if (!nonZero) {
      spec.fill(0, 0, N);
      outputFrame();
      continue;
    }

    let gain = 1;
    let part;
    do {
      part = bs.readBits(7);
      gain += part;
    } while (part === 0x7f);

    let escBits;
    if (gain < 0xf) escBits = 13;
    else if (gain < 0x20) escBits = 12;
    else if (gain < 0x28) escBits = 11;
    else escBits = (gain < 0x2d ? 10 : 9);

    let limit = TAIL[bandOffset];
    const bandRow = bandOffset * 4;
    if (flag4a) {
      for (let i = 0; i < param4e; i++) {
        const f = bs.readBits(1);
        qFlags[i] = f;
        if (f) limit -= bands[bandRow + i];
      }
      let prev = -0x80000000;
      for (let i = 0; i < param4e; i++) {
        if (qFlags[i]) {
          let v;
          if (prev === -0x80000000) v = bs.readBits(7) - 0x13;
          else v = ((bs.readHuff(HUFF1) & 0xffff) - 0x12) + prev;
          prev = v < 0 ? 0 : v;
          qArr[i] = prev;
        }
      }
    }

    if (exp157 === maxExp) {
      sideDecode(N);
    } else {
      const sideFlag = bs.readBits(1);
      if (sideFlag) sideDecode(N);
      else synth(N);
    }

    const mult1c = N === 0x200 ? 1 : (N === 0x100 ? 2 : (N === 0x80 ? 4 : TAIL[bandOffset]));
    let curVal = 0;
    let nextPos = 0;
    let totalDecoded = 0;
    let bandSub = 0;
    let useValue = true;
    let eob = false;

    let local10 = (gain / 20) | 0;
    let local48 = gain % 20;
    let local38 = profile[bandOffset];
    const frameDbg = opts.debug ? { qFlags: Array.from(qFlags.slice(0,param4e)), qArr: Array.from(qArr.slice(0,param4e)),
      frame: debugFrames.length, bitStart: bs.bitPos, exp159, exp157, exp158, N,
      bandOffset, nonZero, gain, escBits, limit, events: []
    } : null;

    for (let k = 0; k < N; k++) {
      if (curVal === 0 && k === nextPos && !eob) {
        if (bs.bitLen - bs.bitPos < 0x40) {
          bs.refill();
          if (bs.bitLen < 9) { aborted = true; break; }
        }
        const h = bs.readHuff(HUFF2);
        const lo = h & 0xffff;
        if (lo !== 1) {
          let mag, run;
          if (lo === 0) {
            mag = bs.readBits(escBits);
            run = bs.readBits(9);
          } else if ((lo >>> 14) === 1) {
            mag = (lo >>> 9) & 7;
            run = h & 0x1ff;
          } else if ((lo >>> 14) === 2) {
            mag = (lo >>> 6) & 0x3f;
            run = h & 0x3f;
          } else {
            mag = (lo >>> 3) & 0x1ff;
            run = h & 7;
          }
          const signBit = bs.readBits(1);
          curVal = signBit ? mag : -mag;
          nextPos += run;
          totalDecoded += 1 + run;
          if (frameDbg && frameDbg.events.length < 20) frameDbg.events.push({ k, bit: bs.bitPos, h, lo, mag, run, sign: signBit, total: totalDecoded });
          if (totalDecoded >= limit) eob = true;
        } else {
          eob = true;
          if (frameDbg && frameDbg.events.length < 20) frameDbg.events.push({ k, bit: bs.bitPos, eob: true });
        }
      }

      prngCount++;
      const oldLo = prngLo;
      prngLo = (Math.imul(oldLo, -0x34d1) + 1) & 0xffff;
      prngHi = ((((Math.imul(oldLo, 0x4cb2f) + 1) >>> 16)) + Math.imul(prngHi, -0x34d1)) & 0xffff;
      if (prngCount > 0x1fff) {
        prngLo = 1;
        prngHi = 0;
        prngCount = 0;
      }
      let noise = 0;

      if (flag4a) {
        const combined = (Math.imul(prngHi, 0x10000) + prngLo) | 0;
        const x = combined >> 8;
        noise = Math.floor((x * 0x2378ef) / 0x800000000) | 0;
      }

      if (local38 <= k) {
        local48 = gain;
        if (k < TAIL[bandOffset]) {
          local38 += bands[bandRow + bandSub];
          useValue = qFlags[bandSub] === 0;
          if (!useValue) local48 = qArr[bandSub];
          bandSub++;
        } else {
          local38 = N;
          useValue = false;
        }
        local10 = (local48 / 20) | 0;
        local48 = local48 % 20;
      }

      let u = mulShift64(spec[k], SCALE20[local48], 0x20000, 18);
      if (local10 < 6) {
        if (local10 === 0) {
          u = Math.imul(SCALE10[0], u);
        } else {
          const round = (1 << ((local10 * 4 - 1) & 31)) | 0;
          u = mulShift64(u, SCALE10[local10], round, local10 * 4);
        }
      } else {
        u = mulShift64(u, SCALE10[local10], 0x200000, 22);
      }
      const sg = Math.imul(u, mult1c);

      let outSpec;
      if (useValue) {
        if (k !== nextPos || eob) {
          const mult = noise | 0;
          const round = (1 << ((36 - local10 * 4) & 31)) | 0;
          outSpec = mulShift64(mult, sg, round, 37 - local10 * 4);
        } else {
          const v = curVal;
          curVal = 0;
          nextPos++;
          if (((v + 0x80) >>> 0) <= 0x100) {
            const mult = ((v * 0x2000 + noise) | 0);
            const round = (1 << ((36 - local10 * 4) & 31)) | 0;
            outSpec = mulShift64(mult, sg, round, 37 - local10 * 4);
          } else {
            const mult = (v << 6) | 0;
            const round = (1 << ((29 - local10 * 4) & 31)) | 0;
            outSpec = mulShift64(mult, sg, round, 30 - local10 * 4);
          }
        }
      } else {
        nextPos++;
        const mult = noise | 0;
        const round = (1 << ((36 - local10 * 4) & 31)) | 0;
        outSpec = mulShift64(mult, sg, round, 37 - local10 * 4);
      }
      spec[k] = outSpec;
    }

    if (aborted) break;
    if (frameDbg) {
      frameDbg.specHead = Array.from(spec.slice(0, 16));
      frameDbg.specSum = spec.reduce((a, v) => (a + (v | 0)) | 0, 0);
      frameDbg.outStart = pcm.length;
    }
    transform680(N, exp157);
    outputFrame();
    if (frameDbg) {
      frameDbg.outEnd = pcm.length;
      frameDbg.outHead = Array.from(spec.slice(0, 8));
      debugFrames.push(frameDbg);
    }
  }

  const pcmOut = new Int16Array(pcm.length);
  for (let i = 0; i < pcm.length; i++) pcmOut[i] = pcm[i];
  return { sampleRate, pcm: pcmOut, aborted, debugFrames };
}



// ui
(function(){
  var fileInput=document.getElementById('file');
  var drop=document.getElementById('drop');
  var statusEl=document.getElementById('status');
  var audio=document.getElementById('audio');
  var dl=document.getElementById('dl');
  var lastUrl=null, wavUrl=null;

  function setStatus(msg){ statusEl.textContent=msg; }

  // build a 16-bit pcm wav
  function encodeWav(pcm,sampleRate){
    var n=pcm.length;
    var buf=new ArrayBuffer(44+n*2);
    var v=new DataView(buf);
    function str(off,s){ for(var i=0;i<s.length;i++) v.setUint8(off+i,s.charCodeAt(i)); }
    str(0,'RIFF'); v.setUint32(4,36+n*2,true); str(8,'WAVE');
    str(12,'fmt '); v.setUint32(16,16,true); v.setUint16(20,1,true); v.setUint16(22,1,true);
    v.setUint32(24,sampleRate,true); v.setUint32(28,sampleRate*2,true);
    v.setUint16(32,2,true); v.setUint16(34,16,true);
    str(36,'data'); v.setUint32(40,n*2,true);
    for(var i=0;i<n;i++) v.setInt16(44+i*2,pcm[i],true);
    return new Blob([buf],{type:'audio/wav'});
  }

  function handleFile(file){
    if(!file) return;
    setStatus('decoding…');
    var reader=new FileReader();
    reader.onload=function(){
      try{
        var bytes=new Uint8Array(reader.result);
        var t0=performance.now();
        var r=decodeF1A(bytes);
        var ms=Math.round(performance.now()-t0);
        var blob=encodeWav(r.pcm,r.sampleRate);
        if(lastUrl) URL.revokeObjectURL(lastUrl);
        if(wavUrl) URL.revokeObjectURL(wavUrl);
        wavUrl=URL.createObjectURL(blob);
        lastUrl=wavUrl;
        audio.src=wavUrl;
        audio.hidden=false;
        dl.href=wavUrl;
        dl.download=file.name.replace(/\.[^.]+$/,'')+'.wav';
        dl.hidden=false;
        var secs=(r.pcm.length/r.sampleRate).toFixed(2);
        setStatus(r.pcm.length+' samples · '+r.sampleRate+' hz · '+secs+'s · '+ms+'ms'+(r.aborted?' · truncated':''));
      }catch(e){
        setStatus('error: '+e.message);
      }
    };
    reader.onerror=function(){ setStatus('could not read file'); };
    reader.readAsArrayBuffer(file);
  }

  fileInput.addEventListener('change',function(){ handleFile(fileInput.files[0]); });

  // drag and drop
  ['dragenter','dragover'].forEach(function(ev){
    drop.addEventListener(ev,function(e){ e.preventDefault(); drop.classList.add('over'); });
  });
  ['dragleave','drop'].forEach(function(ev){
    drop.addEventListener(ev,function(e){ e.preventDefault(); drop.classList.remove('over'); });
  });
  drop.addEventListener('drop',function(e){
    var f=e.dataTransfer.files[0];
    if(f) handleFile(f);
  });
  drop.addEventListener('click',function(){ fileInput.click(); });
})();


// example button
// this one was fixed by AI
document.getElementById('example').addEventListener('click', async () => {
  const url = 'example/Jingle_Bells.f1a';                 // correct, case-sensitive path on Pages
  const res = await fetch(url);

  if (!res.ok) {                          // fetch does NOT throw on 404
    console.error('example fetch failed', res.status, url);
    return;
  }
  const buf = new Uint8Array(await res.arrayBuffer());

  // cheap sanity checks before handing to the decoder
  if (buf.length < 4) { console.error('example too small', buf.length); return; }
  // optional: F1A files often (not always) start with the 'F1A' magic
  const magic = String.fromCharCode(buf[0], buf[1], buf[2]);
  if (magic !== 'F1A') console.warn('no F1A magic; proceeding anyway', magic);

  const file = new File([buf], 'Jingle_Bells.f1a');

  const input = document.getElementById('file');
  const dt = new DataTransfer();
  dt.items.add(file);
  input.files = dt.files;
  input.dispatchEvent(new Event('change', { bubbles: true }));
});
