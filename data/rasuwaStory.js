// Scroll story for the Rasuwa flood article. Every time, figure and evidence
// rating comes from content/blog/reconstructing-rasuwa-bhote-koshi-trishuli-
// flood-2026.md; the source location (north face of Langtang Lirung) comes from
// content/blog/misnamed-and-unmonitored-rethinking-mountain-hazards-after-rasuwa.md.
// Lakes: UNOSAT product 4260, cited in the article.
// Update the article first, then this file.
export const rasuwaStory = {
  slug: "reconstructing-rasuwa-bhote-koshi-trishuli-flood-2026",
  steps: [
    {
      time: "About 08:37", place: "Langtang Lirung", lon: 85.519, lat: 28.272,
      title: "A mountainside gives way",
      text: "A very large mass of rock and glacial ice breaks away high above the Lhende river. Experts estimate 100 to 200 million m³, still to be refined. The signal was first reported as an M4.4 earthquake. USGS later attributed it to the collapse itself, equivalent to about M5.2.",
      evidence: "Seismic signal confirmed. Volume is an expert estimate.",
    },
    {
      time: "Shortly after", place: "Lhende river", lon: 85.47, lat: 28.33,
      title: "Into the river",
      text: "Ice and rock drop into the Lhende. Most analyses find that the river is barely held back and the mass travels almost straight on down the valley as a surge of water, ice, rock and sediment.",
      evidence: "Disputed. One rapid analysis finds the river was blocked for 18 to 19 hours.",
    },
    {
      time: "About 09:00", place: "Rasuwagadhi", lon: 85.3777, lat: 28.2777,
      title: "The surge enters Nepal",
      text: "Authorities receive reports of a large flood coming from Tibet. Rasuwagadhi, at the border, is among the first places hit. Customs facilities, roads, bridges and buildings are destroyed.",
      evidence: "Reported timeline.",
    },
    {
      time: "09:15", place: "Syabrubesi", lon: 85.342, lat: 28.163,
      title: "Warnings go out",
      text: "The first downstream warnings are issued, followed by about 679,000 text messages. Around Timure and Syabrubesi, emergency satellite mapping later finds hundreds of affected or destroyed buildings.",
      evidence: "Reported timeline. Building damage from Copernicus EMS image mapping.",
    },
    {
      time: "09:20", place: "Betrawati", lon: 85.1859, lat: 27.9731,
      title: "The gauge goes silent",
      text: "The Betrawati river gauge sends its last reading, about 3.55 m, and goes offline. Several monitoring stations along the corridor are destroyed or lose data as the flood passes.",
      evidence: "Reported technical record.",
    },
    {
      time: "10:28", place: "Galchhi", lon: 85.0004, lat: 27.7973,
      title: "Into Dhading",
      text: "The flood reaches Galchhi and more warnings go downstream. Satellite measurements at 13 selected points between Betrawati and Benighat show the river corridor widening from about 100 m in January to about 350 m two days after the flood.",
      evidence: "Reported timeline. Widths are selected points, not a uniform average.",
    },
    {
      time: "11:50", place: "Malekhu", lon: 84.8272, lat: 27.8137,
      title: "10.8 metres, then nothing",
      text: "The station here crosses its danger level at 11:43. Seven minutes later the flood is in Malekhu Bazaar. The station records about 10.8 m before it is washed away.",
      evidence: "Reported timeline.",
    },
    {
      time: "13:00", place: "Mugling", lon: 84.5609, lat: 27.8561,
      title: "Past Mugling",
      text: "The flood has passed Mugling. Warnings are extended toward Devghat and farther downstream.",
      evidence: "Reported timeline.",
    },
    {
      time: "About 15:20", place: "Devghat", lon: 84.428, lat: 27.742,
      title: "Still rising at Devghat",
      text: "Nearly seven hours after the collapse, the flood reaches Devghat. The water peaks at about 6.57 m around 16:00 and is back near normal by about 18:30.",
      evidence: "Reported timeline.",
    },
    {
      time: "Afterwards", place: null, lon: 84.428, lat: 27.742,
      title: "One collapse, more than 150 km of river",
      text: "Two new lakes, of about 12 and 19 hectares, form behind avalanche debris near the collapse and raise fears of a second flood. The physical assessment is not finished. The exact volume of the collapse and the mix of water, ice, rock and sediment at the peak are still open questions.",
      evidence: "Lakes mapped by UNOSAT from 28 August imagery, not yet checked in the field.",
    },
  ],
};
