export const name = 'Md. Jawadul Karim';
export const email = 'mdjawad.ece17@gmail.com';
export const profiles = {
  GitHub: 'https://github.com/md-jawad-117',
  'Google Scholar': 'https://scholar.google.com/citations?user=eVt_VhcAAAAJ&hl=en',
  ORCID: 'https://orcid.org/0009-0006-4226-3652',
  LinkedIn: 'https://www.linkedin.com/in/md-jawadul-karim-3b5815235/',
  ResearchGate: 'https://www.researchgate.net/profile/Md-Karim-105',
};

export const thesis = {
  title: 'Multimodal-Guided Conformal Uncertainty Distillation for Efficient Camera-Only Scene Segmentation',
  description: 'This MSc thesis explores how a LiDAR–camera teacher can transfer geometric information to a lightweight camera-only segmentation model. It uses conformal prediction to estimate pixel-level uncertainty and studies semantic segmentation on SemanticKITTI and nuScenes.',
};

export const papers = [
  { id: 'rtdrnet-lite', image: 'paper-02.webp', imageAlt: 'Robotic arm and waste items marked with detection boxes', year: '2025', venue: 'Waste Management', title: 'RTDRNet-lite: A lightweight real-time detection framework for robotic waste sorting', doi: '10.1016/j.wasman.2025.115164', url: 'https://doi.org/10.1016/j.wasman.2025.115164', description: 'A lightweight RT-DETR variant achieved 97% mAP@50 on the study’s waste detection task. A custom four-degree-of-freedom arm demonstrated live sorting.' },
  { id: 'cotton-weed-detection', image: 'paper-03.webp', imageAlt: 'Illustration from the cotton weed detection and targeting project', year: '2024', venue: 'Knowledge-Based Systems', title: 'Development of an early detection and automatic targeting system for cotton weeds using an improved lightweight YOLOv8 architecture on an edge device', doi: '10.1016/j.knosys.2024.112204', url: 'https://doi.org/10.1016/j.knosys.2024.112204', description: 'Lightweight object detection for identifying and targeting cotton weeds on edge hardware.' },
  { id: 'grape-leaf-classification', image: 'paper-04.webp', imageAlt: 'Illustration from the grape leaf disease classification project', year: '2024', venue: 'Scientific Reports', title: 'Enhancing agriculture through real-time grape leaf disease classification via an edge device with a lightweight CNN architecture and Grad-CAM', doi: '10.1038/s41598-024-66899-9', url: 'https://doi.org/10.1038/s41598-024-66899-9', description: 'Real-time grape leaf disease classification with a compact CNN and Grad-CAM visualizations.' },
  { id: 'tomato-pollination', image: 'paper-05.webp', imageAlt: 'Illustration from the greenhouse tomato pollination project', year: '2024', venue: 'ICISET · IEEE', title: 'Autonomous pollination system for tomato plants in greenhouses: integrating deep learning and robotic hardware manipulation on edge device', url: 'https://ieeexplore.ieee.org/document/10939425', description: 'A greenhouse prototype combines edge-based flower detection with robotic actuation for tomato pollination.' },
];

export const roles = [
  { title: 'Intern Engineer, AI/ML', organization: 'Samsung R&D Institute Bangladesh', logo: 'samsung', dates: 'February 2026 – Present', description: 'Research and prototyping in computer vision, robotics software and simulation, and interactive 3D visualization for smart home applications.' },
  { title: 'Research Assistant', organization: 'Qatar University', logo: 'qatar-university', dates: 'November 2024 – January 2026', description: 'Prototyped remote photoplethysmography for contactless vital-sign monitoring, surface EMG gesture classification for exoskeleton control, and real-time robotics systems.' },
  { title: 'Research Member', organization: 'RUET AI Research Group', logo: 'ruet-ai-research', dates: 'January – August 2024', description: 'Collaborated on medical image processing, precision agriculture, and AI systems for sustainability.' },
  { title: 'Research Assistant', organization: 'Incubation Lab, RUET', logo: 'ruet-incubation-lab', dates: 'June 2022 – November 2023', description: 'Organized lab research, mentored student teams, and coordinated project documentation, reporting, and presentations.' },
  { title: 'Hardware Engineering Intern', organization: 'THiNK', logo: 'think', dates: 'May 2022', description: 'Worked on embedded firmware, electronics and PCB fabrication, IoT communication, and software and mechanical design for robotics.' },
];

export const education = [
  { title: 'MSc in Computer Science and Engineering', organization: 'BRAC University', logo: 'brac-university', dates: 'Started May 2025', description: 'Research in robot perception, uncertainty-aware learning, and edge AI. The thesis focuses on camera-only scene segmentation.', gradesUrl: '/education/grades/#brac' },
  { title: 'BSc in Electrical and Computer Engineering', organization: 'Rajshahi University of Engineering & Technology', logo: 'ruet', dates: 'Graduated October 2023', description: 'Undergraduate thesis on real-time grape leaf disease detection on edge devices using a lightweight CNN and Grad-CAM.', gradesUrl: '/education/grades/#ruet' },
  { title: 'Higher Secondary Certificate (HSC)', organization: 'Notre Dame College', logo: 'notre-dame-college', dates: '2017', description: 'Science, English version.' },
  { title: 'Secondary School Certificate (SSC)', organization: 'Rajuk Uttara Model College', logo: 'rajuk-uttara-model-college', dates: '2015', description: 'Science, English version.' },
];
