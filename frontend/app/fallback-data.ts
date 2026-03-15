import type {
  ProgressResponse,
  ReadinessResponse,
  RoadmapResponse,
} from "./types";

export const fallbackRoadmap: RoadmapResponse = {
  focus: "AMC thesis preparation",
  competencies: [
    {
      id: "comp-signal-processing",
      name: "Signal Processing",
      description:
        "Understand transforms, sampling, filtering, and correlation for RF signals.",
      thesis_link:
        "Explains how RF signals are represented and processed before classification.",
    },
    {
      id: "comp-ml-basics",
      name: "Classical Machine Learning",
      description: "Use feature-based models such as SVMs and decision trees.",
      thesis_link:
        "Supports comparison between classical ML and CNN methods under noise.",
    },
    {
      id: "comp-deep-learning",
      name: "Deep Learning for I/Q Classification",
      description:
        "Build and evaluate CNN-based classifiers over complex signal representations.",
      thesis_link:
        "Covers the deep learning branch of the AMC thesis evaluation.",
    },
    {
      id: "comp-radioml",
      name: "RadioML Evaluation",
      description:
        "Work with the RadioML dataset and evaluate performance across SNR conditions.",
      thesis_link:
        "Directly maps to the dataset and experimental evaluation used in the thesis.",
    },
  ],
  stages: [
    {
      id: "stage-1",
      name: "Mathematical Foundations",
      description:
        "Build the math required to understand optimization, vectors, and model behavior.",
      estimated_weeks: 4,
      goal: "Explain the mathematical language behind ML and signal processing.",
      topics: [
        {
          id: "topic-linear-algebra",
          stage_id: "stage-1",
          name: "Linear Algebra",
          description: "Vectors, matrices, eigenvalues, and matrix operations.",
          difficulty: "medium",
          estimated_hours: 12,
          proof_day_relevance:
            "Supports explaining neural network computations and feature transformations.",
          prerequisites: [],
          competency_ids: ["comp-ml-basics", "comp-deep-learning"],
        },
        {
          id: "topic-calculus",
          stage_id: "stage-1",
          name: "Calculus for Optimization",
          description:
            "Gradients, partial derivatives, chain rule, and optimization intuition.",
          difficulty: "medium",
          estimated_hours: 10,
          proof_day_relevance:
            "Needed to explain backpropagation and loss minimization.",
          prerequisites: [],
          competency_ids: ["comp-deep-learning"],
        },
      ],
      projects: [],
    },
    {
      id: "stage-2",
      name: "Probability and Statistics",
      description:
        "Learn uncertainty, distributions, variance, and noisy-signal reasoning.",
      estimated_weeks: 3,
      goal: "Reason clearly about noise, SNR, and model evaluation.",
      topics: [
        {
          id: "topic-probability",
          stage_id: "stage-2",
          name: "Probability and Distributions",
          description:
            "Expectation, variance, distributions, and Bayesian thinking.",
          difficulty: "medium",
          estimated_hours: 10,
          proof_day_relevance:
            "Useful when discussing noise, uncertainty, and signal statistics.",
          prerequisites: ["topic-linear-algebra"],
          competency_ids: ["comp-signal-processing", "comp-radioml"],
        },
        {
          id: "topic-hypothesis-testing",
          stage_id: "stage-2",
          name: "Statistical Evaluation",
          description:
            "Hypothesis testing, confidence, and interpreting metrics.",
          difficulty: "medium",
          estimated_hours: 8,
          proof_day_relevance:
            "Helps justify claims about comparative performance.",
          prerequisites: ["topic-probability"],
          competency_ids: ["comp-ml-basics", "comp-radioml"],
        },
      ],
      projects: [],
    },
    {
      id: "stage-3",
      name: "Signal Processing Fundamentals",
      description:
        "Establish the signal-processing basis for understanding RF modulation data.",
      estimated_weeks: 4,
      goal: "Explain what I/Q samples mean and how signals behave under transformations and noise.",
      topics: [
        {
          id: "topic-fourier",
          stage_id: "stage-3",
          name: "Fourier Transform and Frequency Domain",
          description:
            "Frequency representation, spectra, and signal decomposition.",
          difficulty: "hard",
          estimated_hours: 12,
          proof_day_relevance:
            "Important for explaining RF analysis and spectral behavior.",
          prerequisites: ["topic-probability"],
          competency_ids: ["comp-signal-processing"],
        },
        {
          id: "topic-iq-signals",
          stage_id: "stage-3",
          name: "Complex Baseband I/Q Signals",
          description:
            "In-phase and quadrature representation of digitally modulated signals.",
          difficulty: "hard",
          estimated_hours: 12,
          proof_day_relevance:
            "Central to the thesis because the models classify from I/Q samples.",
          prerequisites: ["topic-fourier"],
          competency_ids: ["comp-signal-processing", "comp-radioml"],
        },
      ],
      projects: [
        {
          id: "project-signal-visualizer",
          stage_id: "stage-3",
          name: "IQ Signal Visualization",
          description:
            "Visualize synthetic noisy I/Q signals and inspect how modulation patterns change.",
          estimated_weeks: 2,
          unlock_topic_ids: ["topic-fourier", "topic-iq-signals"],
          competency_ids: ["comp-signal-processing"],
        },
      ],
    },
    {
      id: "stage-4",
      name: "Machine Learning Foundations",
      description:
        "Develop the classical ML baseline needed for thesis comparisons.",
      estimated_weeks: 4,
      goal: "Understand supervised learning, evaluation, and overfitting.",
      topics: [
        {
          id: "topic-supervised-learning",
          stage_id: "stage-4",
          name: "Supervised Learning",
          description:
            "Classification, regression, train-test split, and generalization.",
          difficulty: "medium",
          estimated_hours: 8,
          proof_day_relevance:
            "Needed to justify model design and evaluation choices.",
          prerequisites: ["topic-hypothesis-testing"],
          competency_ids: ["comp-ml-basics"],
        },
        {
          id: "topic-svm-trees",
          stage_id: "stage-4",
          name: "SVM and Decision Trees",
          description:
            "Train and compare classical models used as AMC baselines.",
          difficulty: "medium",
          estimated_hours: 10,
          proof_day_relevance:
            "Supports the thesis comparison against CNN models.",
          prerequisites: ["topic-supervised-learning"],
          competency_ids: ["comp-ml-basics"],
        },
      ],
      projects: [
        {
          id: "project-feature-baseline",
          stage_id: "stage-4",
          name: "Feature-Based Signal Classifier",
          description:
            "Build a baseline classifier using hand-crafted signal features and classical ML.",
          estimated_weeks: 3,
          unlock_topic_ids: ["topic-supervised-learning", "topic-svm-trees"],
          competency_ids: ["comp-ml-basics", "comp-signal-processing"],
        },
      ],
    },
    {
      id: "stage-5",
      name: "Feature Engineering for AMC",
      description:
        "Learn how to extract signal features used in traditional AMC systems.",
      estimated_weeks: 2,
      goal: "Understand why feature design matters and when it fails.",
      topics: [
        {
          id: "topic-statistical-features",
          stage_id: "stage-5",
          name: "Statistical and Higher-Order Features",
          description:
            "Signal statistics, cumulants, and feature scaling for modulation classification.",
          difficulty: "hard",
          estimated_hours: 10,
          proof_day_relevance:
            "Required to explain feature-based AMC pipelines.",
          prerequisites: ["topic-iq-signals", "topic-svm-trees"],
          competency_ids: ["comp-ml-basics", "comp-signal-processing"],
        },
      ],
      projects: [],
    },
    {
      id: "stage-6",
      name: "Deep Learning with CNNs",
      description:
        "Learn neural networks and CNNs for end-to-end modulation classification.",
      estimated_weeks: 4,
      goal: "Explain why CNNs can outperform hand-crafted features in noisy settings.",
      topics: [
        {
          id: "topic-neural-networks",
          stage_id: "stage-6",
          name: "Neural Networks and Backpropagation",
          description:
            "Loss functions, optimization, regularization, and gradient-based learning.",
          difficulty: "hard",
          estimated_hours: 12,
          proof_day_relevance: "Needed for answering how CNN training works.",
          prerequisites: ["topic-calculus", "topic-supervised-learning"],
          competency_ids: ["comp-deep-learning"],
        },
        {
          id: "topic-cnn-signals",
          stage_id: "stage-6",
          name: "CNNs for Signal Classification",
          description:
            "Convolutional architectures for I/Q input representations.",
          difficulty: "hard",
          estimated_hours: 12,
          proof_day_relevance:
            "Directly supports the deep learning part of the thesis.",
          prerequisites: ["topic-neural-networks", "topic-iq-signals"],
          competency_ids: ["comp-deep-learning", "comp-radioml"],
        },
      ],
      projects: [
        {
          id: "project-cnn-classifier",
          stage_id: "stage-6",
          name: "CNN Signal Classifier",
          description:
            "Train a CNN on synthetic or simplified I/Q data before moving to RadioML.",
          estimated_weeks: 3,
          unlock_topic_ids: ["topic-neural-networks", "topic-cnn-signals"],
          competency_ids: ["comp-deep-learning"],
        },
      ],
    },
    {
      id: "stage-7",
      name: "RF Modulation and Channel Effects",
      description:
        "Understand the modulation families and channel impairments behind AMC.",
      estimated_weeks: 3,
      goal: "Explain what the models are classifying and why noise affects performance.",
      topics: [
        {
          id: "topic-digital-modulation",
          stage_id: "stage-7",
          name: "Digital Modulation Schemes",
          description: "BPSK, QPSK, QAM, and modulation characteristics.",
          difficulty: "medium",
          estimated_hours: 10,
          proof_day_relevance:
            "Fundamental to explaining the target classes in AMC.",
          prerequisites: ["topic-iq-signals"],
          competency_ids: ["comp-signal-processing", "comp-radioml"],
        },
        {
          id: "topic-snr-noise",
          stage_id: "stage-7",
          name: "SNR and Channel Noise",
          description:
            "Model channel noise and understand its effect on signal classification.",
          difficulty: "medium",
          estimated_hours: 8,
          proof_day_relevance:
            "Critical because the thesis evaluates robustness across SNR values.",
          prerequisites: ["topic-probability", "topic-digital-modulation"],
          competency_ids: ["comp-radioml"],
        },
      ],
      projects: [],
    },
    {
      id: "stage-8",
      name: "AMC with RadioML",
      description:
        "Integrate theory, models, and evaluation into the actual thesis problem.",
      estimated_weeks: 4,
      goal: "Confidently explain the thesis pipeline, experiments, and results.",
      topics: [
        {
          id: "topic-radioml-dataset",
          stage_id: "stage-8",
          name: "RadioML Dataset",
          description:
            "Dataset structure, classes, SNR labels, and experimental splits.",
          difficulty: "medium",
          estimated_hours: 8,
          proof_day_relevance:
            "Directly maps to the evaluation environment in the thesis.",
          prerequisites: ["topic-snr-noise"],
          competency_ids: ["comp-radioml"],
        },
        {
          id: "topic-amc-comparison",
          stage_id: "stage-8",
          name: "Classical ML vs CNN Robustness",
          description:
            "Compare feature-based models and CNNs across varying SNR conditions.",
          difficulty: "hard",
          estimated_hours: 10,
          proof_day_relevance:
            "This is the core comparative argument of the thesis.",
          prerequisites: [
            "topic-statistical-features",
            "topic-cnn-signals",
            "topic-radioml-dataset",
          ],
          competency_ids: [
            "comp-ml-basics",
            "comp-deep-learning",
            "comp-radioml",
          ],
        },
      ],
      projects: [
        {
          id: "project-radioml-amc",
          stage_id: "stage-8",
          name: "RadioML AMC Evaluation",
          description:
            "Train and compare feature-based and CNN models on RadioML under varying SNR conditions.",
          estimated_weeks: 4,
          unlock_topic_ids: ["topic-radioml-dataset", "topic-amc-comparison"],
          competency_ids: [
            "comp-ml-basics",
            "comp-deep-learning",
            "comp-radioml",
          ],
        },
      ],
    },
  ],
};

export const fallbackReadiness: ReadinessResponse = {
  thesis_focus: `The objective of this thesis is to design and evaluate a machine-learning-based system that
classifies modulation types from complex baseband I/Q samples under varying Signal-to-Noise
Ratio (SNR) conditions. Special emphasis is placed on comparing the robustness of traditional
feature-based machine learning approaches with deep learning-based methods.
The evaluation is performed using the publicly available RadioML dataset, which contains
digitally modulated signals affected by realistic channel impairments.`,
  overall_score: 42,
  areas: [
    {
      name: "Signal Theory",
      score: 45,
      rationale:
        "I/Q representation and Fourier intuition still need reinforcement.",
    },
    {
      name: "Classical ML Baselines",
      score: 50,
      rationale:
        "You can build baseline models, but feature engineering depth is still forming.",
    },
    {
      name: "CNN-Based AMC",
      score: 35,
      rationale:
        "Deep learning concepts are present, but model design and justification need more practice.",
    },
    {
      name: "Proof-Day Defense Clarity",
      score: 40,
      rationale:
        "The thesis comparison story is visible, but not yet fully defendable end to end.",
    },
  ],
};

export const fallbackProgress: ProgressResponse = {
  completed_topic_ids: [
    "topic-linear-algebra",
    "topic-calculus",
    "topic-probability",
  ],
  completed_count: 3,
  total_topics: 14,
  completion_percent: 21,
};
