// High-yield SEO keyword intelligence & search query targets for UP Census 2011 Data Portal

export const globalSeoKeywords = [
  "UP Census 2011 data",
  "Uttar Pradesh Census 2011",
  "UP district wise census 2011",
  "UP census 2011 PDF download",
  "District Census Handbook Uttar Pradesh",
  "UP literacy rate census 2011",
  "UP population 2011 district wise",
  "UP sex ratio 2011 census",
  "Highest population district in UP",
  "Lowest population district in UP",
  "Highest literacy district in UP",
  "Lowest literacy district in UP",
  "Highest sex ratio district in UP",
  "UPPSC Census 2011 notes",
  "UPSC UP Census facts",
  "UP Police SI census questions",
  "UPSSSC PET census 2011 data",
  "UP demographics facts and figures",
  "Census of India Uttar Pradesh 75 districts",
  "उत्तर प्रदेश जनगणना 2011",
  "यूपी जनगणना 2011 आंकड़े",
  "जिलेवार जनसंख्या उत्तर प्रदेश",
  "UP Census 2011 MCQs and questions",
  "Census 2011 UP GK for competitive exams",
  "UP RO ARO census 2011 questions",
  "UP Lekhpal census data",
  "Uttar Pradesh population ranking 2011",
  "UP child sex ratio census 2011",
  "UP decadal growth rate 2001 to 2011",
  "UP SC ST population percentage 2011",
  "UP religion census 2011 percentage"
];

export const siteConfig = {
  name: "UP Census 2011 Data",
  shortName: "UP Census 2011",
  url: "https://uttarpradeshcensus.vercel.app",
  author: "UP Census Analytics",
  description:
    "Explore the complete Census 2011 data for all 75 districts of Uttar Pradesh. Population statistics, literacy rates, demographics, sex ratio, and official District Census Handbooks.",
};

export function getDistrictKeywords(districtName, division = "") {
  return [
    `${districtName} Census 2011 data`,
    `${districtName} district population 2011`,
    `${districtName} literacy rate Census 2011`,
    `${districtName} sex ratio Census 2011`,
    `${districtName} male female population 2011`,
    `${districtName} demographics UP Census`,
    `${districtName} District Census Handbook PDF`,
    `${districtName} DCHB Census 2011 download`,
    `${districtName} area and population density`,
    `${districtName} religion percentage 2011`,
    `${districtName} SC ST population 2011`,
    `${districtName} urban rural population 2011`,
    `${districtName} division ${division} UP census`,
    `${districtName} census 2011 facts for UPPSC`,
    `${districtName} jila janganana 2011`,
    `${districtName} population rank in UP`,
    `${districtName} literacy rank in UP`
  ];
}
