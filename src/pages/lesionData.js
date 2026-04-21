const lesionTypes = [
  {
    label: "mel",
    name: "Melanoma",
    analysis: [
      "Description: A serious form of skin cancer arising from pigment-producing melanocytes.",
      "Risk Level: High",
      "Doctor Consultation: Immediate consultation with a dermatologist or oncologist is advised.",
      "Precautions: Monthly self-skin checks, avoid excessive sun exposure, use sunscreen, wear protective clothing, avoid tanning beds.",
      "Medication/Treatment: Surgical removal; advanced cases may require immunotherapy, targeted therapy, chemotherapy, or radiation."
    ]
  },
  {
    label: "nv",
    name: "Melanocytic nevi",
    analysis: [
      "Description: Common moles formed by clusters of melanocytes, usually benign.",
      "Risk Level: Low",
      "Doctor Consultation: Routine dermatology checkup if mole changes in shape, size, or color.",
      "Precautions: Monitor moles using ABCDE rule, avoid prolonged sun exposure, report itching, bleeding, or rapid growth.",
      "Medication/Treatment: Usually no treatment; surgical excision if suspicious."
    ]
  },
  {
    label: "bkl",
    name: "Benign keratosis-like lesions",
    analysis: [
      "Description: Non-cancerous, often wart-like growths appearing on sun-exposed areas.",
      "Risk Level: Low to Medium",
      "Doctor Consultation: Check with a dermatologist if lesions change rapidly or become irritated.",
      "Precautions: Avoid scratching/picking, monitor for rapid growth or bleeding, protect from UV exposure.",
      "Medication/Treatment: Typically no treatment; cosmetic removal via cryotherapy, curettage, or laser therapy if desired."
    ]
  },
  {
    label: "bcc",
    name: "Basal cell carcinoma",
    analysis: [
      "Description: Most common type of skin cancer, caused often by sun exposure.",
      "Risk Level: Medium to High",
      "Doctor Consultation: Prompt evaluation by a dermatologist is essential.",
      "Precautions: Minimize sun exposure, daily sunscreen, wear protective clothing, regular skin checkups.",
      "Medication/Treatment: Surgical excision; options include Mohs surgery, topical treatments, cryotherapy, or radiation."
    ]
  },
  {
    label: "akiec",
    name: "Actinic keratoses and intraepithelial carcinoma",
    analysis: [
      "Description: Pre-cancerous lesions from sun damage; may progress to squamous cell carcinoma.",
      "Risk Level: Medium to High",
      "Doctor Consultation: Early dermatology consultation recommended.",
      "Precautions: Strict sun protection, avoid peak sunlight, regular monitoring for changes.",
      "Medication/Treatment: Topical treatments (5-fluorouracil, imiquimod), cryotherapy, laser therapy, or surgical removal if thick/suspicious."
    ]
  },
  {
    label: "vasc",
    name: "Vascular lesions",
    analysis: [
      "Description: Benign growths of blood vessels (e.g., hemangiomas, cherry angiomas).",
      "Risk Level: Low",
      "Doctor Consultation: Dermatologist visit if lesions bleed, grow rapidly, or cause discomfort.",
      "Precautions: Avoid trauma, monitor for sudden changes in size or color.",
      "Medication/Treatment: Usually no treatment; laser therapy or electrocautery for cosmetic reasons."
    ]
  },
  {
    label: "df",
    name: "Dermatofibroma",
    analysis: [
      "Description: Firm, benign skin nodules often caused by minor trauma or insect bites.",
      "Risk Level: Low",
      "Doctor Consultation: Consult dermatologist if lesion changes, becomes painful, or for cosmetic removal.",
      "Precautions: Avoid scratching or picking, monitor for changes in size, color, or tenderness.",
      "Medication/Treatment: Usually unnecessary; surgical excision for discomfort or cosmetic reasons."
    ]
  }
];

export default lesionTypes;