import {withQA} from './qa/QAProbe';
import React from 'react';
import {Composition} from 'remotion';
import {Ep03, TOTAL as T03, FPS} from './episodes/Ep03_Taaruf';
import {Ep04, TOTAL as T04} from './episodes/Ep04_Balagh';
import {Ep05, TOTAL as T05} from './episodes/Ep05_Ikrah';
import {Ep06, TOTAL as T06} from './episodes/Ep06_Birr';
import {Ep07, TOTAL as T07} from './episodes/Ep07_Ghuluw';
import {Ep08, TOTAL as T08} from './episodes/Ep08_Ahsan';
import {Ep09, TOTAL as T09} from './episodes/Ep09_Qist';
import {Ep10, TOTAL as T10} from './episodes/Ep10_Salih';
import {Ep11, TOTAL as T11} from './episodes/Ep11_Fasad';
import {Ep12, TOTAL as T12} from './episodes/Ep12_Islah';
import {Ep13, TOTAL as T13} from './oneword/Ep13_Mudhakkir';
import {Ep14, TOTAL as T14} from './oneword/Ep14_Uswah';
import {Ep15, TOTAL as T15} from './oneword/Ep15_Shukr';
import {Ep16, TOTAL as T16} from './oneword/Ep16_Tuzakku';
import {Ep17, TOTAL as T17} from './oneword/Ep17_Shanaan';
import {Ep18, TOTAL as T18} from './oneword/Ep18_Jadilhum';
import {Ep19, TOTAL as T19} from './oneword/Ep19_Tanha';
import {Ep20, TOTAL as T20} from './oneword/Ep20_Yahkumu';
import {Ep21, TOTAL as T21} from './oneword/Ep21_Din';
import {Ep22, TOTAL as T22} from './oneword/Ep22_Jazaa';
import {Ep23, TOTAL as T23} from './oneword/Ep23_Khayr';
import {Ep24, TOTAL as T24} from './oneword/Ep24_Rasul';
import {Ep25, TOTAL as T25} from './oneword/Ep25_Adl';
import {Ep26, TOTAL as T26} from './oneword/Ep26_Karramna';
import {Ep27, TOTAL as T27} from './oneword/Ep27_Alam';
import {Web01R, TOTAL_R} from './episodes/Webinar01_Reel';
import {Web01R1, TOTAL_R as TOTAL_R1} from './episodes/Webinar01_Story_R1';
import {Web01R2, TOTAL_R as TOTAL_R2} from './episodes/Webinar01_Story_R2';
import {Web01R3, TOTAL_R as TOTAL_R3} from './episodes/Webinar01_Story_R3';
import {Web01R4, TOTAL_R as TOTAL_R4} from './episodes/Webinar01_Story_R4';
import {Web01V, TOTAL_V} from './episodes/Webinar01_Collage';
import {CollageFrames} from './episodes/Webinar01_CollageFrames';
import {Web01, Web01S, TOTAL_FULL, TOTAL_SHORT} from './episodes/Webinar01_Khadijah';
import {B01, TOTAL as TB01} from './trackb/B01_AllahuAkbar';
import {Q01, TOTAL as TQ01} from './quiz/Q01';
import {Q02, TOTAL as TQ02} from './quiz/Q02';
import {Q03, TOTAL as TQ03} from './quiz/Q03';
import {Q04, TOTAL as TQ04} from './quiz/Q04';
import {L01, TOTAL as TL01} from './list/L01';
import {L02, TOTAL as TL02} from './list/L02';
import {L03, TOTAL as TL03} from './list/L03';
import {L04, TOTAL as TL04} from './list/L04';
import {L05, TOTAL as TL05} from './list/L05';
import {L06, TOTAL as TL06} from './list/L06';
import {L07, TOTAL as TL07} from './list/L07';
import {L08, TOTAL as TL08} from './list/L08';
import {B02, TOTAL as TB02} from './trackb/B02_Bismillah';
import {B03, TOTAL as TB03} from './trackb/B03_Alhamdulillah';
import {B04, TOTAL as TB04} from './trackb/B04_RahmanRahim';
import {B05, TOTAL as TB05} from './trackb/B05_MalikiYawmAlDin';
import {B06, TOTAL as TB06} from './trackb/B06_IyyakaNabudu';
import {B07, TOTAL as TB07} from './trackb/B07_WaIyyakaNastain';
import {B08, TOTAL as TB08} from './trackb/B08_IhdinaSiratMustaqim';
import {B09, TOTAL as TB09} from './trackb/B09_SiratAlladhinaAnamta';
import {B10, TOTAL as TB10} from './trackb/B10_GhayrAlMaghdubi';
import {B11, TOTAL as TB11} from './trackb/B11_SubhanaRabbiAlAzim';
import {B12, TOTAL as TB12} from './trackb/B12_SamiaAllahu';
import {B13, TOTAL as TB13} from './trackb/B13_SubhanaRabbiAlAla';
import {B14, TOTAL as TB14} from './trackb/B14_RabbiGhfirLi';
import {B15, TOTAL as TB15} from './trackb/B15_AtTahiyyatu';
import {B16, TOTAL as TB16} from './trackb/B16_RabbiGhfirLiSayAlong';
import {B17, TOTAL as TB17} from './trackb/B17_AsSalamuAlaykum';
import {B18, TOTAL as TB18} from './trackb/B18_HayyaAlaAlFalah';
import {B19, TOTAL as TB19} from './trackb/B19_Ashhadu';
import {B20, TOTAL as TB20} from './trackb/B20_AdhanTakbir';
import {B21, TOTAL as TB21} from './trackb/B21_Niyyah';
import {B22, TOTAL as TB22} from './trackb/B22_TakbirNextRakah';
import {B23, TOTAL as TB23} from './trackb/B23_SalamAfterPrayer';
import {B24, TOTAL as TB24} from './trackb/B24_IyyakaPromise';
// Track B episodes: import {BNN, TOTAL as TBNN} from './trackb/BNN_<slug>';
// Register each new episode here: import {EpNN, TOTAL as TNN} from './episodes/EpNN_<slug>';
import {FX1, FX2, FX3, FX4, FX5, FX6, FX7, FX_TOTALS} from './fx/FX';
import {PoseSheet} from './qa/PoseSheet';
export const Root: React.FC = () => (<>
  <Composition id="ep03" component={withQA(Ep03)} durationInFrames={Math.round(T03 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="ep04" component={withQA(Ep04)} durationInFrames={Math.round(T04 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="ep05" component={withQA(Ep05)} durationInFrames={Math.round(T05 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="ep06" component={withQA(Ep06)} durationInFrames={Math.round(T06 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="ep07" component={withQA(Ep07)} durationInFrames={Math.round(T07 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="ep08" component={withQA(Ep08)} durationInFrames={Math.round(T08 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="ep09" component={withQA(Ep09)} durationInFrames={Math.round(T09 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="ep10" component={withQA(Ep10)} durationInFrames={Math.round(T10 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="ep11" component={withQA(Ep11)} durationInFrames={Math.round(T11 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="ep12" component={withQA(Ep12)} durationInFrames={Math.round(T12 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="ep13" component={withQA(Ep13)} durationInFrames={Math.round(T13 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="ep14" component={withQA(Ep14)} durationInFrames={Math.round(T14 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="ep15" component={withQA(Ep15)} durationInFrames={Math.round(T15 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="ep16" component={withQA(Ep16)} durationInFrames={Math.round(T16 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="ep17" component={withQA(Ep17)} durationInFrames={Math.round(T17 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="ep18" component={withQA(Ep18)} durationInFrames={Math.round(T18 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="ep19" component={withQA(Ep19)} durationInFrames={Math.round(T19 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="ep20" component={withQA(Ep20)} durationInFrames={Math.round(T20 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="ep21" component={withQA(Ep21)} durationInFrames={Math.round(T21 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="ep22" component={withQA(Ep22)} durationInFrames={Math.round(T22 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="ep23" component={withQA(Ep23)} durationInFrames={Math.round(T23 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="ep24" component={withQA(Ep24)} durationInFrames={Math.round(T24 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="ep25" component={withQA(Ep25)} durationInFrames={Math.round(T25 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="ep26" component={withQA(Ep26)} durationInFrames={Math.round(T26 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="ep27" component={withQA(Ep27)} durationInFrames={Math.round(T27 * FPS)} fps={FPS} width={1080} height={1920} />
  {/* Weekly quiz: The One Word Challenge */}
  <Composition id="q01" component={withQA(Q01)} durationInFrames={Math.round(TQ01 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="q02" component={withQA(Q02)} durationInFrames={Math.round(TQ02 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="q03" component={withQA(Q03)} durationInFrames={Math.round(TQ03 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="q04" component={withQA(Q04)} durationInFrames={Math.round(TQ04 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="l01" component={withQA(L01)} durationInFrames={Math.round(TL01 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="l02" component={withQA(L02)} durationInFrames={Math.round(TL02 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="l03" component={withQA(L03)} durationInFrames={Math.round(TL03 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="l04" component={withQA(L04)} durationInFrames={Math.round(TL04 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="l05" component={withQA(L05)} durationInFrames={Math.round(TL05 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="l06" component={withQA(L06)} durationInFrames={Math.round(TL06 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="l07" component={withQA(L07)} durationInFrames={Math.round(TL07 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="l08" component={withQA(L08)} durationInFrames={Math.round(TL08 * FPS)} fps={FPS} width={1080} height={1920} />
  {/* Track B ("a phrase you say every day", light stick-figure style) */}
  <Composition id="b01" component={withQA(B01)} durationInFrames={Math.round(TB01 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="b02" component={withQA(B02)} durationInFrames={Math.round(TB02 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="b03" component={withQA(B03)} durationInFrames={Math.round(TB03 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="b04" component={withQA(B04)} durationInFrames={Math.round(TB04 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="b05" component={withQA(B05)} durationInFrames={Math.round(TB05 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="b06" component={withQA(B06)} durationInFrames={Math.round(TB06 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="b07" component={withQA(B07)} durationInFrames={Math.round(TB07 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="b08" component={withQA(B08)} durationInFrames={Math.round(TB08 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="b09" component={withQA(B09)} durationInFrames={Math.round(TB09 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="b10" component={withQA(B10)} durationInFrames={Math.round(TB10 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="b11" component={withQA(B11)} durationInFrames={Math.round(TB11 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="b12" component={withQA(B12)} durationInFrames={Math.round(TB12 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="b13" component={withQA(B13)} durationInFrames={Math.round(TB13 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="b14" component={withQA(B14)} durationInFrames={Math.round(TB14 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="b15" component={withQA(B15)} durationInFrames={Math.round(TB15 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="b16" component={withQA(B16)} durationInFrames={Math.round(TB16 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="qa-poses" component={withQA(PoseSheet)} durationInFrames={1} fps={FPS} width={1080} height={1920} />
  <Composition id="fx1" component={withQA(FX1)} durationInFrames={Math.round(FX_TOTALS.fx1 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="fx2" component={withQA(FX2)} durationInFrames={Math.round(FX_TOTALS.fx2 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="fx3" component={withQA(FX3)} durationInFrames={Math.round(FX_TOTALS.fx3 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="fx4" component={withQA(FX4)} durationInFrames={Math.round(FX_TOTALS.fx4 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="fx5" component={withQA(FX5)} durationInFrames={Math.round(FX_TOTALS.fx5 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="fx6" component={withQA(FX6)} durationInFrames={Math.round(FX_TOTALS.fx6 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="fx7" component={withQA(FX7)} durationInFrames={Math.round(FX_TOTALS.fx7 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="b17" component={withQA(B17)} durationInFrames={Math.round(TB17 * FPS)} fps={FPS} width={1080} height={1920} />
      <Composition id="b18" component={withQA(B18)} durationInFrames={Math.round(TB18 * FPS)} fps={FPS} width={1080} height={1920} />
      <Composition id="b19" component={withQA(B19)} durationInFrames={Math.round(TB19 * FPS)} fps={FPS} width={1080} height={1920} />
      <Composition id="b20" component={withQA(B20)} durationInFrames={Math.round(TB20 * FPS)} fps={FPS} width={1080} height={1920} />
      <Composition id="b21" component={withQA(B21)} durationInFrames={Math.round(TB21 * FPS)} fps={FPS} width={1080} height={1920} />
      <Composition id="b22" component={withQA(B22)} durationInFrames={Math.round(TB22 * FPS)} fps={FPS} width={1080} height={1920} />
      <Composition id="b23" component={withQA(B23)} durationInFrames={Math.round(TB23 * FPS)} fps={FPS} width={1080} height={1920} />
      <Composition id="b24" component={withQA(B24)} durationInFrames={Math.round(TB24 * FPS)} fps={FPS} width={1080} height={1920} />
  {/* webinar teaser: full 16:9 explainer and the 9:16 short cut */}
  <Composition id="web01" component={withQA(Web01)} durationInFrames={Math.round(TOTAL_FULL * FPS)} fps={FPS} width={1920} height={1080} />
  <Composition id="web01s" component={withQA(Web01S)} durationInFrames={Math.round(TOTAL_SHORT * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="collage" component={withQA(CollageFrames)} durationInFrames={4} fps={FPS} width={1920} height={1080} />
  <Composition id="web01r" component={withQA(Web01R)} durationInFrames={Math.round(TOTAL_R * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="web01r1" component={withQA(Web01R1)} durationInFrames={Math.round(TOTAL_R1 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="web01r2" component={withQA(Web01R2)} durationInFrames={Math.round(TOTAL_R2 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="web01r3" component={withQA(Web01R3)} durationInFrames={Math.round(TOTAL_R3 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="web01r4" component={withQA(Web01R4)} durationInFrames={Math.round(TOTAL_R4 * FPS)} fps={FPS} width={1080} height={1920} />
  <Composition id="web01v" component={withQA(Web01V)} durationInFrames={Math.round(TOTAL_V * FPS)} fps={FPS} width={1920} height={1080} />
</>);
