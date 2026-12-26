export interface FacultyMember {
  name: string;
  subject_key: string;
  role_key: string;
  exp_val: string;
  qualification_key: string;
  image: string;
}

export const faculties: FacultyMember[] = [
  {
    name: "Gorkey Godara",
    subject_key: "Physics",
    role_key: "Founder & Academic Director",
    exp_val: "17+",
    qualification_key: "Specialist in JEE Advanced Physics",
    image: "https://lh3.googleusercontent.com/d/1luFFC0j_NJ1YOoyvtQV-el09soK4t_gf"
  },
  {
    name: "A. Vyas Sir",
    subject_key: "Chemistry",
    role_key: "Senior Faculty",
    exp_val: "14+",
    qualification_key: "B.Ed / BSc / MSc",
    image: "https://lh3.googleusercontent.com/d/16nwRLzBrMGb8R1FRD9pZzFqyJZyshPb9"
  },
  {
    name: "Alok Agrawal",
    subject_key: "Mathematics",
    role_key: "Senior Faculty",
    exp_val: "10+",
    qualification_key: "B.Tech in Mechanical from RTU, Kota (Raj.)",
    image: "https://lh3.googleusercontent.com/d/16mhfEFnK5EyO2YBB6x97m946OFsoyGNO"
  },
  {
    name: "Megha Ma'am",
    subject_key: "Biology",
    role_key: "Senior Faculty",
    exp_val: "10+",
    qualification_key: "BSc • MSc (Botany) • B.Ed (Biology) • GATE Qualify 2019",
    image: "https://lh3.googleusercontent.com/d/1ur9mXf023Unx4mWI2QD_Gs37QBIfJ4Du"
  }
];

export const galleryImages = [
  "https://lh3.googleusercontent.com/d/15_g06RoKEjDkn-yFAVUmOFT0hJlebYzv",
  "https://lh3.googleusercontent.com/d/1AwyA6Ybs4DaB20IxzbRttPWjG6U4WMF1",
  "https://lh3.googleusercontent.com/d/1Sgk9No6AHV1lLGPsYLiwCcAzeOYt4jhA",
  "https://lh3.googleusercontent.com/d/1RmD51O3oQecwir7dikBaqwX_WRtM9G_x"
];

export const BRAND_NAME = "EduQuantum Kota";
export const LEGAL_ENTITY_NAME = "EDUQUANTUM INNOVATIVE LEARNING SOLUTIONS PVT. LTD.";
export const FOUNDER_NAME = "Gorkey Godara";
export const FOUNDER_NICKNAME = "G.G. Sir";
export const LOGO_URL = "https://lh3.googleusercontent.com/d/1lv6QVksAjYZdSTpcTX6mxkCmOKZl85T_";
export const FOUNDER_IMAGE = "https://lh3.googleusercontent.com/d/1UykyRhRknVxLRI85iJW1AH6kC2h6yU7h";
export const PROPOSAL_PDF_URL = "./assets/aistudio/Franchise_Proposal_Final_495be0fc.pdf";
export const WHATSAPP_NUMBER = "919588944226";
export const CALL_NUMBER = "+919588944226";
export const WHATSAPP_DEFAULT_MESSAGE = `Hi ${FOUNDER_NICKNAME}, I am interested in opening an EduQuantum Kota 2027–28 center in my city. Please share details.`;
export const INVESTMENT_RANGE = "5 Lakh To 20 Lakh";
export const ANNUAL_ROYALTY_RATE = "15%";
export const SHOW_OFFICIAL_WEBSITE_LINK = false;
export const OFFICIAL_WEBSITE_URL = "https://eduquantumkota.com/";
