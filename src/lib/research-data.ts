
export type ResearchPaper = {
  title: string;
  authors: string;
  summary: string;
  publication: string;
  sourceType: string;
  date: string;
  link: string;
};

export const researchPapers: ResearchPaper[] = [
  {
    title: 'A Novel Deep Learning-based Intrusion Detection System for IoT an Fog Computing Environments',
    authors: 'Ismail Lamaakal, Mohammed Moughyt, Ibrahim Ouahbi, et al.',
    summary: 'This paper proposes a novel Intrusion Detection System (IDS) based on deep learning for IoT and Fog computing. The system leverages a combination of Convolutional Neural Networks (CNN) and Gated Recurrent Units (GRU) to effectively detect a wide range of cyber-attacks in complex, distributed environments.',
    publication: 'IEEE Internet of Things Journal',
    sourceType: 'IEEE Xplore',
    date: 'January 2024',
    link: 'https://www.researchgate.net/publication/377543881_A_Novel_Deep_Learning-based_Intrusion_Detection_System_for_IoT_an_Fog_Computing_Environments',
  },
  {
    title: 'An Effective Deep Learning Based-Approach for Intrusion Detection System in Industrial Internet of Things',
    authors: 'Ismail Lamaakal, Ibrahim Ouahbi, Jalal Laassiri, et al.',
    summary: 'This work introduces a deep learning-based IDS tailored for the Industrial Internet of Things (IIoT). By using a hybrid model of autoencoders and deep neural networks, our approach achieves high accuracy in detecting anomalies and malicious activities specific to industrial control systems, enhancing the security and reliability of IIoT.',
    publication: 'Intl. Journal of Computer Network and Information Security',
    sourceType: 'Publication',
    date: 'April 2023',
    link: 'https://www.researchgate.net/publication/370216447_An_Effective_Deep_Learning_Based-Approach_for_Intrusion_Detection_System_in_Industrial_Internet_of_Things',
  },
  {
    title: 'An Effective Intrusion Detection System for IoT Environment Based on Feature Engineering and Ensemble Learning Methods',
    authors: 'Ismail Lamaakal, Ibrahim Ouahbi, Jalal Laassiri',
    summary: 'We present a robust IDS for IoT environments that combines advanced feature engineering with an ensemble learning model. This method improves detection rates by selecting the most relevant traffic features and combining the predictions of multiple machine learning classifiers to reduce false positives.',
    publication: 'Intl. Conference on Industrial IoT, Big Data and Supply Chain',
    sourceType: 'Proceedings',
    date: 'March 2022',
    link: 'https://www.researchgate.net/publication/359288766_An_Effective_Intrusion_Detection_System_for_IoT_Environment_Based_on_Feature_Engineering_and_Ensemble_Learning_Methods',
  },
    {
    title: 'Blockchain for IoT Security: A Comprehensive Survey',
    authors: 'Ibrahim Ouahbi, Khalid EL MAKKAOUI, et al.',
    summary: 'A comprehensive survey on the integration of blockchain technology for enhancing IoT security. It covers various consensus mechanisms, smart contract applications for access control, and data integrity solutions. It also discusses the challenges and future directions for research in this domain.',
    publication: 'Journal of Network and Computer Applications',
    sourceType: 'ScienceDirect',
    date: 'September 2023',
    link: 'https://www.researchgate.net/profile/Ibrahim-Ouahbi',
  },
  {
    title: 'Federated Learning for Privacy-Preserving Intrusion Detection in Smart Grids',
    authors: 'Jalal Laassiri, Ibrahim Ouahbi',
    summary: 'This research explores the application of Federated Learning (FL) to train intrusion detection models for smart grids without compromising consumer privacy. The proposed model allows multiple organizations to collaboratively build a robust detection model without sharing their raw data, addressing critical privacy concerns.',
    publication: 'IEEE Transactions on Smart Grid',
    sourceType: 'IEEE Xplore',
    date: 'June 2023',
    link: 'https://www.researchgate.net/profile/Jalal-Laassiri',
  }
];
