
export type Reply = {
  id: number;
  author: string;
  authorImage: string;
  date: string;
  content: string;
};

export type ForumPost = {
  slug: string;
  title: string;
  author: string;
  authorImage: string;
  category: string;
  date: string;
  sortDate: string;
  views: number;
  content: string;
  replies: Reply[];
};

export const forumPosts: ForumPost[] = [
  {
    slug: 'the-future-of-ai-in-cybersecurity-predictions-for-2025',
    title: 'The Future of AI in Cybersecurity: Predictions for 2025',
    author: 'Prof. Khalid EL MAKKAOUI',
    authorImage: 'https://scholar.googleusercontent.com/citations?view_op=view_photo&user=GDSG5OgAAAAJ&citpid=10',
    category: 'Cybersecurity',
    date: '3 days ago',
    sortDate: '2024-07-20T10:00:00Z',
    views: 1.2,
    content: "As we look towards 2025, the integration of Artificial Intelligence into cybersecurity is set to revolutionize how we protect digital assets. We'll see more advanced threat detection systems powered by machine learning, capable of identifying and neutralizing threats in real-time. However, this also means that attackers will leverage AI to create more sophisticated attacks. This post explores the upcoming trends, the dual-edged nature of AI in security, and how organizations can prepare.",
    replies: [
      {
        id: 1,
        author: 'Alex Johnson',
        authorImage: 'https://picsum.photos/seed/alex/40/40',
        date: '2 days ago',
        content: "This is a great overview. I'm particularly interested in the role of AI in detecting insider threats. Do you think the same models can be adapted for that?"
      },
       {
        id: 2,
        author: 'Prof. Khalid EL MAKKAOUI',
        authorImage: 'https://scholar.googleusercontent.com/citations?view_op=view_photo&user=GDSG5OgAAAAJ&citpid=10',
        date: '2 days ago',
        content: "Excellent question, Alex. Yes, the underlying principles of anomaly detection can be applied. It requires a different dataset focusing on user behavior analytics (UBA), but the core AI technology is very similar."
      }
    ],
  },
  {
    slug: 'getting-started-with-machine-learning-a-beginners-guide',
    title: "Getting Started with Machine Learning: A Beginner's Guide",
    author: 'Prof. Ibrahim OUAHBI',
    authorImage: 'https://i1.rgstatic.net/ii/profile.image/278473298989057-1443404616076_Q512/Ibrahim-Ouahbi.jpg',
    category: 'Machine Learning',
    date: '5 days ago',
    sortDate: '2024-07-18T14:30:00Z',
    views: 2.5,
    content: "Machine Learning can seem intimidating, but getting started is easier than you think. This guide breaks down the fundamental concepts: supervised vs. unsupervised learning, common algorithms like linear regression and k-means, and the tools you'll need (like Python, scikit-learn, and TensorFlow). We'll walk through a simple project to get you started on your ML journey.",
    replies: [],
  },
  {
    slug: 'blockchain-beyond-cryptocurrency-real-world-applications',
    title: 'Blockchain Beyond Cryptocurrency: Real-World Applications',
    author: 'Jane Doe',
    authorImage: 'https://picsum.photos/seed/janedoe/40/40',
    category: 'Blockchain',
    date: '1 week ago',
    sortDate: '2024-07-16T09:00:00Z',
    views: 4.8,
    content: "Everyone knows blockchain as the technology behind Bitcoin, but its potential is far greater. This post delves into innovative, real-world applications of blockchain technology that are transforming industries. From securing supply chains and verifying academic credentials to enabling decentralized finance (DeFi) and managing digital identities, we explore how distributed ledger technology is creating a more transparent and efficient world.",
    replies: [
        {
            id: 1,
            author: 'John Smith',
            authorImage: 'https://picsum.photos/seed/johnsmith/40/40',
            date: '6 days ago',
            content: "The supply chain use case is fascinating. The transparency it offers could solve so many issues with counterfeit goods."
        }
    ],
  },
];
