// data.js
const companies = [
  {
    companyName: "Argusoft",
    companyImage: "https://via.placeholder.com/150?text=Argusoft",
    shortDescription: "Software solutions and IT services",
    fullDescription: "Argusoft visited our campus for recruitment.",
    eligibility: { branchAllowed: ["CSE", "IT"], minCGPA: 7.0 },
    totalRounds: 3,
    rounds: [
      { roundNumber: 1, roundName: "Aptitude Test", description: "Quant + Verbal" },
      { roundNumber: 2, roundName: "Technical Interview", description: "DSA + Core Subjects" },
      { roundNumber: 3, roundName: "HR Round", description: "HR discussion" }
    ],
    alumniPOC: { name: "Rahul Sharma", designation: "SDE-1", email: "rahul@argusoft.com", linkedin: "https://linkedin.com/in/rahul", batch: "2022" },
    visitYear: 2024
  },
  {
    companyName: "LNT",
    companyImage: "https://via.placeholder.com/150?text=LNT",
    shortDescription: "Engineering and technology company",
    fullDescription: "LNT conducted on-campus recruitment for engineers.",
    eligibility: { branchAllowed: ["CSE", "ECE", "EEE"], minCGPA: 6.5 },
    totalRounds: 3,
    rounds: [
      { roundNumber: 1, roundName: "Aptitude Test", description: "Quant + Reasoning" },
      { roundNumber: 2, roundName: "Technical Interview", description: "Engineering Concepts" },
      { roundNumber: 3, roundName: "HR Round", description: "HR discussion" }
    ],
    alumniPOC: { name: "Anita Verma", designation: "Engineer", email: "anita@lnt.com", linkedin: "https://linkedin.com/in/anita", batch: "2021" },
    visitYear: 2023
  },
  {
    companyName: "RIL",
    companyImage: "https://via.placeholder.com/150?text=RIL",
    shortDescription: "Oil & Gas and energy sector",
    fullDescription: "RIL visited for summer internships and placements.",
    eligibility: { branchAllowed: ["CSE", "IT", "Mechanical"], minCGPA: 7.0 },
    totalRounds: 2,
    rounds: [
      { roundNumber: 1, roundName: "Technical Test", description: "Core subjects" },
      { roundNumber: 2, roundName: "HR Interview", description: "HR discussion" }
    ],
    alumniPOC: { name: "Vikram Singh", designation: "Engineer", email: "vikram@ril.com", linkedin: "https://linkedin.com/in/vikram", batch: "2020" },
    visitYear: 2024
  },
  {
    companyName: "JSW",
    companyImage: "https://via.placeholder.com/150?text=JSW",
    shortDescription: "Steel and infrastructure company",
    fullDescription: "JSW conducted campus recruitment drive.",
    eligibility: { branchAllowed: ["CSE", "Mechanical", "ECE"], minCGPA: 6.5 },
    totalRounds: 3,
    rounds: [
      { roundNumber: 1, roundName: "Aptitude", description: "Quant + Logical" },
      { roundNumber: 2, roundName: "Technical Interview", description: "Engineering basics" },
      { roundNumber: 3, roundName: "HR Round", description: "HR questions" }
    ],
    alumniPOC: { name: "Pooja Jain", designation: "Engineer", email: "pooja@jsw.com", linkedin: "https://linkedin.com/in/pooja", batch: "2021" },
    visitYear: 2023
  },
  {
    companyName: "IBM",
    companyImage: "https://via.placeholder.com/150?text=IBM",
    shortDescription: "Global IT and consulting company",
    fullDescription: "IBM recruited for software development roles.",
    eligibility: { branchAllowed: ["CSE", "IT"], minCGPA: 7.0 },
    totalRounds: 4,
    rounds: [
      { roundNumber: 1, roundName: "Online Test", description: "DSA + Aptitude" },
      { roundNumber: 2, roundName: "Technical Interview", description: "Core CS" },
      { roundNumber: 3, roundName: "Managerial Round", description: "Project discussion" },
      { roundNumber: 4, roundName: "HR Round", description: "HR questions" }
    ],
    alumniPOC: { name: "Ravi Kumar", designation: "SDE", email: "ravi@ibm.com", linkedin: "https://linkedin.com/in/ravi", batch: "2022" },
    visitYear: 2024
  },
  {
    companyName: "INOAX",
    companyImage: "https://via.placeholder.com/150?text=INOAX",
    shortDescription: "Construction and building materials",
    fullDescription: "INOAX visited for mechanical and civil roles.",
    eligibility: { branchAllowed: ["Mechanical", "Civil"], minCGPA: 6.0 },
    totalRounds: 2,
    rounds: [
      { roundNumber: 1, roundName: "Technical Interview", description: "Core concepts" },
      { roundNumber: 2, roundName: "HR Round", description: "HR discussion" }
    ],
    alumniPOC: { name: "Sneha Roy", designation: "Engineer", email: "sneha@inoax.com", linkedin: "https://linkedin.com/in/sneha", batch: "2021" },
    visitYear: 2023
  },
  {
    companyName: "IAVL",
    companyImage: "https://via.placeholder.com/150?text=IAVL",
    shortDescription: "Automotive solutions and manufacturing",
    fullDescription: "IAVL visited for internship and placements.",
    eligibility: { branchAllowed: ["Mechanical", "ECE"], minCGPA: 6.5 },
    totalRounds: 3,
    rounds: [
      { roundNumber: 1, roundName: "Aptitude", description: "Quant + Logical" },
      { roundNumber: 2, roundName: "Technical", description: "Engineering knowledge" },
      { roundNumber: 3, roundName: "HR", description: "HR discussion" }
    ],
    alumniPOC: { name: "Arun Das", designation: "Engineer", email: "arun@iavl.com", linkedin: "https://linkedin.com/in/arun", batch: "2022" },
    visitYear: 2024
  },
  {
    companyName: "UPL",
    companyImage: "https://via.placeholder.com/150?text=UPL",
    shortDescription: "Agrochemical and crop protection company",
    fullDescription: "UPL visited for chemistry and IT roles.",
    eligibility: { branchAllowed: ["CSE", "IT", "Chemistry"], minCGPA: 6.5 },
    totalRounds: 3,
    rounds: [
      { roundNumber: 1, roundName: "Aptitude", description: "Quant + Reasoning" },
      { roundNumber: 2, roundName: "Technical", description: "Core subjects" },
      { roundNumber: 3, roundName: "HR", description: "HR discussion" }
    ],
    alumniPOC: { name: "Meera Singh", designation: "Engineer", email: "meera@upl.com", linkedin: "https://linkedin.com/in/meera", batch: "2021" },
    visitYear: 2023
  },
  {
    companyName: "MOSCHIP",
    companyImage: "https://via.placeholder.com/150?text=MOSCHIP",
    shortDescription: "Semiconductor and electronics company",
    fullDescription: "MOSCHIP recruited for embedded and software roles.",
    eligibility: { branchAllowed: ["ECE", "CSE"], minCGPA: 7.0 },
    totalRounds: 3,
    rounds: [
      { roundNumber: 1, roundName: "Technical Test", description: "Core concepts" },
      { roundNumber: 2, roundName: "Technical Interview", description: "Embedded + DSA" },
      { roundNumber: 3, roundName: "HR Round", description: "HR discussion" }
    ],
    alumniPOC: { name: "Vikash Kumar", designation: "Engineer", email: "vikash@moschip.com", linkedin: "https://linkedin.com/in/vikash", batch: "2022" },
    visitYear: 2024
  },
  {
    companyName: "PieInfotech",
    companyImage: "https://via.placeholder.com/150?text=PieInfotech",
    shortDescription: "IT and software consulting",
    fullDescription: "PieInfotech visited for software roles.",
    eligibility: { branchAllowed: ["CSE", "IT"], minCGPA: 6.5 },
    totalRounds: 3,
    rounds: [
      { roundNumber: 1, roundName: "Aptitude", description: "Quant + Logical" },
      { roundNumber: 2, roundName: "Technical Interview", description: "Programming + DSA" },
      { roundNumber: 3, roundName: "HR Round", description: "HR discussion" }
    ],
    alumniPOC: { name: "Rina Das", designation: "Engineer", email: "rina@pieinfotech.com", linkedin: "https://linkedin.com/in/rina", batch: "2023" },
    visitYear: 2023
  },
  {
    companyName: "PPL",
    companyImage: "https://via.placeholder.com/150?text=PPL",
    shortDescription: "Energy and petrochemical company",
    fullDescription: "PPL visited for chemical and engineering roles.",
    eligibility: { branchAllowed: ["Chemical", "Mechanical"], minCGPA: 6.0 },
    totalRounds: 2,
    rounds: [
      { roundNumber: 1, roundName: "Technical Test", description: "Core subjects" },
      { roundNumber: 2, roundName: "HR Round", description: "HR discussion" }
    ],
    alumniPOC: { name: "Karan Mehta", designation: "Engineer", email: "karan@ppl.com", linkedin: "https://linkedin.com/in/karan", batch: "2021" },
    visitYear: 2024
  }
];

module.exports = companies;

