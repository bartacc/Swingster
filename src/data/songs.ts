// The full catalog: tunes #1–#1000 of https://www.jazzstandards.com/compositions/index.htm (index.htm,
// index2.htm … index10.htm), split into batch files that were researched separately. See the header of
// songs-001-020.ts for how the data was collected, and research/ for the per-batch research notes.

import type { Song } from '../catalog.ts';
import { songs as b001_020 } from './songs-001-020.ts';
import { songs as b021_030 } from './songs-021-030.ts';
import { songs as b031_040 } from './songs-031-040.ts';
import { songs as b041_050 } from './songs-041-050.ts';
import { songs as b051_060 } from './songs-051-060.ts';
import { songs as b061_070 } from './songs-061-070.ts';
import { songs as b071_080 } from './songs-071-080.ts';
import { songs as b081_090 } from './songs-081-090.ts';
import { songs as b091_100 } from './songs-091-100.ts';
import { songs as b101_110 } from './songs-101-110.ts';
import { songs as b111_120 } from './songs-111-120.ts';
import { songs as b121_130 } from './songs-121-130.ts';
import { songs as b131_140 } from './songs-131-140.ts';
import { songs as b141_150 } from './songs-141-150.ts';
import { songs as b151_160 } from './songs-151-160.ts';
import { songs as b161_170 } from './songs-161-170.ts';
import { songs as b171_180 } from './songs-171-180.ts';
import { songs as b181_190 } from './songs-181-190.ts';
import { songs as b191_200 } from './songs-191-200.ts';
import { songs as b201_210 } from './songs-201-210.ts';
import { songs as b211_220 } from './songs-211-220.ts';
import { songs as b221_230 } from './songs-221-230.ts';
import { songs as b231_240 } from './songs-231-240.ts';
import { songs as b241_250 } from './songs-241-250.ts';
import { songs as b251_260 } from './songs-251-260.ts';
import { songs as b261_270 } from './songs-261-270.ts';
import { songs as b271_280 } from './songs-271-280.ts';
import { songs as b281_290 } from './songs-281-290.ts';
import { songs as b291_300 } from './songs-291-300.ts';
import { songs as b301_320 } from './songs-301-320.ts';
import { songs as b321_340 } from './songs-321-340.ts';
import { songs as b341_360 } from './songs-341-360.ts';
import { songs as b361_380 } from './songs-361-380.ts';
import { songs as b381_400 } from './songs-381-400.ts';
import { songs as b401_420 } from './songs-401-420.ts';
import { songs as b421_440 } from './songs-421-440.ts';
import { songs as b441_460 } from './songs-441-460.ts';
import { songs as b461_480 } from './songs-461-480.ts';
import { songs as b481_500 } from './songs-481-500.ts';
import { songs as b501_520 } from './songs-501-520.ts';
import { songs as b521_540 } from './songs-521-540.ts';
import { songs as b541_560 } from './songs-541-560.ts';
import { songs as b561_580 } from './songs-561-580.ts';
import { songs as b581_600 } from './songs-581-600.ts';
import { songs as b601_620 } from './songs-601-620.ts';
import { songs as b621_640 } from './songs-621-640.ts';
import { songs as b641_660 } from './songs-641-660.ts';
import { songs as b661_680 } from './songs-661-680.ts';
import { songs as b681_700 } from './songs-681-700.ts';
import { songs as b701_720 } from './songs-701-720.ts';
import { songs as b721_740 } from './songs-721-740.ts';
import { songs as b741_760 } from './songs-741-760.ts';
import { songs as b761_780 } from './songs-761-780.ts';
import { songs as b781_800 } from './songs-781-800.ts';
import { songs as b801_820 } from './songs-801-820.ts';
import { songs as b821_840 } from './songs-821-840.ts';
import { songs as b841_860 } from './songs-841-860.ts';
import { songs as b861_880 } from './songs-861-880.ts';
import { songs as b881_900 } from './songs-881-900.ts';
import { songs as b901_920 } from './songs-901-920.ts';
import { songs as b921_940 } from './songs-921-940.ts';
import { songs as b941_960 } from './songs-941-960.ts';
import { songs as b961_980 } from './songs-961-980.ts';
import { songs as b981_1000 } from './songs-981-1000.ts';
import { songs as b1001_1008 } from './songs-1001-1008.ts';
import { songs as b1009_1016 } from './songs-1009-1016.ts';
import { songs as b1017_1024 } from './songs-1017-1024.ts';
import { songs as b1025_1033 } from './songs-1025-1033.ts';
import { songs as b1034_1041 } from './songs-1034-1041.ts';
import { songs as b1042_1049 } from './songs-1042-1049.ts';
import { songs as b1050_1057 } from './songs-1050-1057.ts';
import { songs as b1058_1065 } from './songs-1058-1065.ts';
import { songs as b1066_1073 } from './songs-1066-1073.ts';
import { songs as b1074_1081 } from './songs-1074-1081.ts';
import { songs as b1082_1089 } from './songs-1082-1089.ts';
import { songs as b1090_1097 } from './songs-1090-1097.ts';
import { songs as b1098_1105 } from './songs-1098-1105.ts';
import { songs as b1106_1113 } from './songs-1106-1113.ts';
import { songs as b1114_1121 } from './songs-1114-1121.ts';
import { songs as b1122_1129 } from './songs-1122-1129.ts';
import { songs as b1130_1136 } from './songs-1130-1136.ts';
import { songs as b1137_1144 } from './songs-1137-1144.ts';
import { songs as b1145_1152 } from './songs-1145-1152.ts';
import { songs as b1153_1160 } from './songs-1153-1160.ts';
import { songs as b1161_1168 } from './songs-1161-1168.ts';
import { songs as b1169_1176 } from './songs-1169-1176.ts';
import { songs as b1177_1184 } from './songs-1177-1184.ts';
import { songs as b1185_1192 } from './songs-1185-1192.ts';
import { songs as b1193_1200 } from './songs-1193-1200.ts';
import { songs as b1201_1208 } from './songs-1201-1208.ts';
import { songs as b1209_1216 } from './songs-1209-1216.ts';
import { songs as b1217_1224 } from './songs-1217-1224.ts';
import { songs as b1225_1232 } from './songs-1225-1232.ts';
import { songs as b1233_1240 } from './songs-1233-1240.ts';
import { songs as b1241_1243 } from './songs-1241-1243.ts';

export const songs: Song[] = [
  ...b001_020,
  ...b021_030,
  ...b031_040,
  ...b041_050,
  ...b051_060,
  ...b061_070,
  ...b071_080,
  ...b081_090,
  ...b091_100,
  ...b101_110,
  ...b111_120,
  ...b121_130,
  ...b131_140,
  ...b141_150,
  ...b151_160,
  ...b161_170,
  ...b171_180,
  ...b181_190,
  ...b191_200,
  ...b201_210,
  ...b211_220,
  ...b221_230,
  ...b231_240,
  ...b241_250,
  ...b251_260,
  ...b261_270,
  ...b271_280,
  ...b281_290,
  ...b291_300,
  ...b301_320,
  ...b321_340,
  ...b341_360,
  ...b361_380,
  ...b381_400,
  ...b401_420,
  ...b421_440,
  ...b441_460,
  ...b461_480,
  ...b481_500,
  ...b501_520,
  ...b521_540,
  ...b541_560,
  ...b561_580,
  ...b581_600,
  ...b601_620,
  ...b621_640,
  ...b641_660,
  ...b661_680,
  ...b681_700,
  ...b701_720,
  ...b721_740,
  ...b741_760,
  ...b761_780,
  ...b781_800,
  ...b801_820,
  ...b821_840,
  ...b841_860,
  ...b861_880,
  ...b881_900,
  ...b901_920,
  ...b921_940,
  ...b941_960,
  ...b961_980,
  ...b981_1000,
  ...b1001_1008,
  ...b1009_1016,
  ...b1017_1024,
  ...b1025_1033,
  ...b1034_1041,
  ...b1042_1049,
  ...b1050_1057,
  ...b1058_1065,
  ...b1066_1073,
  ...b1074_1081,
  ...b1082_1089,
  ...b1090_1097,
  ...b1098_1105,
  ...b1106_1113,
  ...b1114_1121,
  ...b1122_1129,
  ...b1130_1136,
  ...b1137_1144,
  ...b1145_1152,
  ...b1153_1160,
  ...b1161_1168,
  ...b1169_1176,
  ...b1177_1184,
  ...b1185_1192,
  ...b1193_1200,
  ...b1201_1208,
  ...b1209_1216,
  ...b1217_1224,
  ...b1225_1232,
  ...b1233_1240,
  ...b1241_1243,
].sort((a, b) => a.rank - b.rank);
