export interface PortfolioData {
  hero: {
    name: string;
    bio: {
      text: string;
      highlightedWords: string[];
    };
    profileImage: string;
  };
  navigation: {
    items: Array<{
      label: string;
      href?: string;
    }>;
    switchVibeButton: {
      label: string;
    };
  };
  social: {
    email: {
      url: string;
    };
    linkedin: {
      url: string;
    };
  };
  projects: Array<{
    id: string;
    title: string;
    description: string;
    badge: 'Case study' | 'Showcase';
    image: string;
    imageFocused?: string; // Optional focused theme image
    imageBackgroundColor: string;
    hasDetailPage?: boolean; // Shown in the previous / next links on the project pages
  }>;
}

export const portfolioData: PortfolioData = {
  hero: {
    name: "Jenny",
    bio: {
      text: "I love design, exploring new ideas, and being challenged by complex products.",
      highlightedWords: ["love", "people", "usability"]
    },
    profileImage: '/images/profile_image .png'
  },
  navigation: {
    items: [
      { label: 'Home' },
      { label: 'About' },
      { label: 'Work' }
    ],
    switchVibeButton: {
      label: 'Switch vibe'
    }
  },
  social: {
    email: {
      url: 'mailto:jenny8880@gmail.com'
    },
    linkedin: {
      url: 'https://www.linkedin.com/in/jenny-vainshtein-a30b0362/'
    }
  },
  projects: [
    {
      id: 'kemtai',
      title: 'Kemtai',
      description: 'AI-powered physical therapy platform',
      badge: 'Showcase',
      image: '/images/kemtai_project_calm.png',
      imageFocused: '/images/web/kemtai_focused.webp',
      imageBackgroundColor: '#e9f2f9',
      hasDetailPage: true
    },
    {
      id: 'philips',
      title: 'EPD - Philips',
      description: 'Heart imaging and navigation system',
      badge: 'Case study',
      image: '/images/philips_project_calm.png',
      imageFocused: '/images/web/philips_project_focused.webp',
      imageBackgroundColor: '#eef3f9',
      hasDetailPage: true
    },
    {
      id: 'adaptive-portfolio',
      title: 'My portfolio',
      description: 'My portfolio',
      badge: 'Case study',
      image: '/images/adaptive_portfolio_calm.png',
      imageFocused: '/images/web/portfolio_project_focused.webp',
      imageBackgroundColor: '#eaf1fb',
      hasDetailPage: true
    },
    {
      id: 'selected-work',
      title: 'Selected work',
      description: 'Some of my work through the years',
      badge: 'Showcase',
      image: '/images/selected_work_calm.png',
      imageFocused: '/images/web/selected_work_focused.webp',
      imageBackgroundColor: '#edf1fa',
      hasDetailPage: true
    }
  ]
};

