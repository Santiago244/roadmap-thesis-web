export type PaperReviewItem = {
  fileName: string;
  title: string;
  description: string;
};

export const papersReviewItems: PaperReviewItem[] = [
  {
    fileName:
      "A_Survey_of_Convolutional_Neural_Networks_Analysis_Applications_and_Prospects.pdf",
    title: "A Survey of Convolutional Neural Networks: Analysis, Applications, and Prospects",
    description:
      "Background reading for understanding CNN foundations, architecture ideas, and why convolutional models are useful before applying them to RF or AMC tasks.",
  },
  {
    fileName: "A_Survey_on_Automatic_Modulation_Classification_Techniques.pdf",
    title: "A Survey on Automatic Modulation Classification Techniques",
    description:
      "Core AMC survey paper that should help position your thesis in the wider landscape of classical and deep-learning modulation classification methods.",
  },
  {
    fileName: "AMC-NET AN EFFECTIVE NETWORK FOR AUTOMATIC MODULATION.pdf",
    title: "AMC-NET AN EFFECTIVE NETWORK FOR AUTOMATIC MODULATION",
    description:
      "Likely directly relevant to thesis model design, especially if it proposes a dedicated neural architecture for modulation classification.",
  },
  {
    fileName: "Analysis of spectrum sensing using deep learning algorithms CNNs.pdf",
    title: "Analysis of Spectrum Sensing Using Deep Learning Algorithms CNNs",
    description:
      "Useful supporting paper for RF-related deep learning, especially when discussing signal understanding beyond pure classification.",
  },
  {
    fileName: "attentionisallyouneed.pdf",
    title: "Attention Is All You Need",
    description:
      "A broader deep learning reference. Not AMC-specific, but valuable if you want a stronger understanding of modern neural architectures and representation learning.",
  },
  {
    fileName: "Automatic_Modulation_Classification_A_Deep_Architecture_Survey.pdf",
    title: "Automatic Modulation Classification: A Deep Architecture Survey",
    description:
      "Likely a high-value paper for comparing deep architectures used in AMC and understanding which designs are most relevant to your thesis.",
  },
  {
    fileName: "Bachelor_Thesis_Proposal_Signal_Analysis_Language_Model.pdf",
    title: "Bachelor Thesis Proposal Signal Analysis Language Model",
    description:
      "Project-context document that may help align the app and your study roadmap with your original thesis framing and expected outcomes.",
  },
  {
    fileName: "Communication in Presence of Noise thesis Sample.pdf",
    title: "Communication in Presence of Noise thesis Sample",
    description:
      "Helpful contextual material for strengthening your understanding of noisy channels, signal degradation, and communication-theory framing.",
  },
  {
    fileName: "Digital Communications Textbook Proakis and Salehi 5th Edition.pdf",
    title: "Digital Communications Textbook Proakis and Salehi 5th Edition",
    description:
      "Foundational communications reference for modulation, channels, and noise theory. This is likely one of your strongest theory sources for defense preparation.",
  },
  {
    fileName: "Machaj_BP_001_Santiago bachelorthesisassignment.pdf",
    title: "Machaj BP 001 Santiago Bachelor Thesis Assignment",
    description:
      "Administrative or assignment-level thesis document that can help define scope, formal objectives, and required deliverables.",
  },
  {
    fileName: "ml for RF signals example.pdf",
    title: "ML for RF Signals Example",
    description:
      "Practical ML-on-RF reference that may help bridge abstract concepts with implementation ideas and experimental workflows.",
  },
  {
    fileName:
      "StateOfArt-International Journal of Intelligent Systems - 2025 - Zheng - Recent Advances in Automatic Modulation Classification.pdf",
    title: "Recent Advances in Automatic Modulation Classification",
    description:
      "Strong state-of-the-art paper for positioning your thesis contribution and understanding current research trends in AMC.",
  },
];
