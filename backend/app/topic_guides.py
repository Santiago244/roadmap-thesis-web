from app.data import STAGES


TOPIC_GUIDES = {
    "topic-linear-algebra": {
        "checkpoints": [
            "Explain vectors, matrices, and matrix multiplication without notes.",
            "Work through eigenvalues and eigenvectors conceptually and numerically.",
            "Relate matrix operations to how inputs move through neural networks.",
        ],
        "completion_criteria": [
            "Solve small matrix and eigenvalue exercises correctly.",
            "Explain why matrix multiplication matters in ML models.",
            "Summarize the topic aloud in thesis-defense style.",
        ],
        "defense_questions": [
            "Why is linear algebra important for machine learning?",
            "What do eigenvalues and eigenvectors represent intuitively?",
            "How do matrix operations appear in neural networks?",
        ],
    },
    "topic-calculus": {
        "checkpoints": [
            "Understand gradients and partial derivatives.",
            "Explain the chain rule step by step.",
            "Connect derivatives to optimization and backpropagation.",
        ],
        "completion_criteria": [
            "Differentiate simple multivariable expressions.",
            "Explain gradient descent in plain language.",
            "Describe how backpropagation uses the chain rule.",
        ],
        "defense_questions": [
            "What is a gradient?",
            "Why is the chain rule important in deep learning?",
            "How does optimization update model parameters?",
        ],
    },
    "topic-probability": {
        "checkpoints": [
            "Review random variables, expectation, and variance.",
            "Understand distributions used to model uncertainty and noise.",
            "Relate probability to noisy communication channels.",
        ],
        "completion_criteria": [
            "Compute expectation and variance for simple cases.",
            "Explain why probability matters when signals are noisy.",
            "Describe SNR uncertainty using statistical language.",
        ],
        "defense_questions": [
            "How does probability relate to noise modeling?",
            "What is the difference between expectation and variance?",
            "Why is uncertainty important in RF classification?",
        ],
    },
    "topic-hypothesis-testing": {
        "checkpoints": [
            "Understand basic evaluation confidence and comparison logic.",
            "Learn what statistical significance means in experiments.",
            "Connect hypothesis testing to model comparison claims.",
        ],
        "completion_criteria": [
            "Explain what a null hypothesis is.",
            "Describe how you would compare two classifiers responsibly.",
            "Avoid overclaiming results from small experiments.",
        ],
        "defense_questions": [
            "How do you justify that one model performs better than another?",
            "What is hypothesis testing used for?",
            "Why should evaluation claims be statistically careful?",
        ],
    },
    "topic-fourier": {
        "checkpoints": [
            "Explain time-domain versus frequency-domain views.",
            "Understand what the Fourier transform reveals about a signal.",
            "Relate spectra to RF signal analysis.",
        ],
        "completion_criteria": [
            "Describe why frequency information is useful.",
            "Interpret a simple spectrum plot.",
            "Explain how transforms help analyze modulation behavior.",
        ],
        "defense_questions": [
            "Why do we use the Fourier transform in signal processing?",
            "What does the frequency domain tell us?",
            "How does this help with RF analysis?",
        ],
    },
    "topic-iq-signals": {
        "checkpoints": [
            "Understand in-phase and quadrature representation.",
            "Explain why complex baseband I/Q samples are used.",
            "Connect I/Q signals directly to the thesis dataset.",
        ],
        "completion_criteria": [
            "Explain I and Q components clearly.",
            "Describe why AMC models use I/Q samples as input.",
            "Interpret I/Q samples as a compact RF signal representation.",
        ],
        "defense_questions": [
            "What are I/Q samples?",
            "Why is complex baseband representation useful?",
            "How does the thesis use I/Q data for classification?",
        ],
    },
    "topic-supervised-learning": {
        "checkpoints": [
            "Understand labeled data, training, and testing.",
            "Review classification workflow and generalization.",
            "Connect supervised learning to modulation recognition.",
        ],
        "completion_criteria": [
            "Explain train, validation, and test splits.",
            "Describe overfitting and generalization.",
            "Frame AMC as a supervised classification task.",
        ],
        "defense_questions": [
            "Why is AMC a supervised learning problem?",
            "What causes overfitting?",
            "How do you measure whether a classifier generalizes?",
        ],
    },
    "topic-svm-trees": {
        "checkpoints": [
            "Learn how SVMs and decision trees make decisions.",
            "Understand their strengths as classical baselines.",
            "Connect them to feature-based AMC pipelines.",
        ],
        "completion_criteria": [
            "Explain the role of features in classical ML.",
            "Describe when SVMs and trees are good baseline choices.",
            "Compare them conceptually with CNNs.",
        ],
        "defense_questions": [
            "Why use SVMs or decision trees as baselines?",
            "What kind of input do these models expect?",
            "How are they different from deep learning approaches?",
        ],
    },
    "topic-statistical-features": {
        "checkpoints": [
            "Review statistical signal descriptors and higher-order properties.",
            "Understand how engineered features summarize modulation patterns.",
            "Learn the limits of hand-crafted features under noise.",
        ],
        "completion_criteria": [
            "Explain what a feature-based AMC pipeline looks like.",
            "List a few useful signal features.",
            "Describe why feature design can break under difficult conditions.",
        ],
        "defense_questions": [
            "What kinds of features are used in classical AMC?",
            "Why do higher-order statistics matter?",
            "What are the limitations of manual feature engineering?",
        ],
    },
    "topic-neural-networks": {
        "checkpoints": [
            "Understand neurons, layers, loss, and parameter updates.",
            "Explain backpropagation conceptually.",
            "Connect optimization and regularization to training behavior.",
        ],
        "completion_criteria": [
            "Explain how neural networks learn.",
            "Describe what loss functions and gradients do.",
            "Summarize why regularization matters.",
        ],
        "defense_questions": [
            "How does backpropagation work conceptually?",
            "What role does the loss function play?",
            "Why do neural networks need regularization?",
        ],
    },
    "topic-cnn-signals": {
        "checkpoints": [
            "Understand convolution, filters, and hierarchical feature learning.",
            "Explain why CNNs can learn from raw or structured signal input.",
            "Connect CNNs to AMC robustness under noisy conditions.",
        ],
        "completion_criteria": [
            "Explain why CNNs may outperform hand-crafted features.",
            "Describe how convolutions learn local patterns.",
            "Relate CNN design to I/Q signal classification.",
        ],
        "defense_questions": [
            "Why are CNNs useful for signal classification?",
            "What does a convolution layer learn?",
            "Why might CNNs be more robust than classical methods?",
        ],
    },
    "topic-digital-modulation": {
        "checkpoints": [
            "Review BPSK, QPSK, and QAM families.",
            "Understand how modulation schemes differ in representation.",
            "Connect modulation classes to AMC labels.",
        ],
        "completion_criteria": [
            "Differentiate common digital modulation types.",
            "Explain what changes in constellation structure.",
            "Describe what the classifier is trying to recognize.",
        ],
        "defense_questions": [
            "What is digital modulation?",
            "How do BPSK, QPSK, and QAM differ?",
            "What is the classifier trying to distinguish between?",
        ],
    },
    "topic-snr-noise": {
        "checkpoints": [
            "Understand signal-to-noise ratio conceptually and practically.",
            "Review how noise degrades separability of modulation classes.",
            "Connect SNR variation to evaluation difficulty.",
        ],
        "completion_criteria": [
            "Explain what low and high SNR mean.",
            "Describe why performance drops under heavy noise.",
            "Connect noisy conditions to thesis evaluation design.",
        ],
        "defense_questions": [
            "What is SNR?",
            "Why does classification get harder at low SNR?",
            "Why should robustness across SNR be evaluated?",
        ],
    },
    "topic-radioml-dataset": {
        "checkpoints": [
            "Understand the structure of RadioML samples and labels.",
            "Review class labels and SNR metadata.",
            "Connect dataset design to the thesis experiments.",
        ],
        "completion_criteria": [
            "Explain what RadioML contains.",
            "Describe how samples, labels, and SNR values are organized.",
            "Justify why RadioML is suitable for AMC evaluation.",
        ],
        "defense_questions": [
            "What is the RadioML dataset?",
            "Why is it relevant for AMC research?",
            "How is SNR represented in the dataset?",
        ],
    },
    "topic-amc-comparison": {
        "checkpoints": [
            "Compare feature-based pipelines with CNN-based pipelines.",
            "Analyze robustness tradeoffs across SNR conditions.",
            "Build a defense-ready explanation of the thesis comparison.",
        ],
        "completion_criteria": [
            "Explain the full thesis comparison clearly.",
            "Describe why one approach may win under certain conditions.",
            "Summarize the thesis contribution in a concise defense answer.",
        ],
        "defense_questions": [
            "How do classical ML and CNN methods compare in AMC?",
            "Why might CNNs be more robust under noise?",
            "What is the main takeaway of your thesis evaluation?",
        ],
    },
}


def get_topic_guide(topic_id: str) -> dict:
    for stage in STAGES:
        for topic in stage["topics"]:
            if topic["id"] == topic_id:
                guide = TOPIC_GUIDES.get(
                    topic_id,
                    {
                        "checkpoints": ["Review the theory, explain it aloud, and connect it to the thesis."],
                        "completion_criteria": ["Be able to explain the topic clearly and apply it in context."],
                        "defense_questions": ["How does this topic support the thesis?"],
                    },
                )
                return {
                    "stage_name": stage["name"],
                    **topic,
                    **guide,
                }
    raise KeyError(topic_id)
