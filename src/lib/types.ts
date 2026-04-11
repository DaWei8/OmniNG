export interface OfficialManifesto {
    title: string;
    summary: string;
    points: string[];
}

export interface OfficialContact {
    email: string;
    phone: string;
    twitter?: string;
    facebook?: string;
    instagram?: string;
    officeAddress: string;
}

export interface OfficialFinancials {
    estimatedNetWorth: string;
    allowances: string;
}

export interface OfficialPromises {
    kept: number;
    broken: number;
    pending: number;
}

export interface Official {
    id: number;
    name: string;
    role: "Governor" | "Minister" | "Senator" | "Director" | "President" | "Vice President" | "LG Chairman";
    position: string;
    state: string;
    party: "APC" | "PDP" | "LP" | "NNPP" | "APGA" | "SDP" | "YPP" | "ADP" | "Non-Partisan";
    rating: number;
    promises: OfficialPromises;
    image: string;
    description: string;
    residence: string;
    contact: OfficialContact;
    achievements: string[];
    manifesto?: OfficialManifesto;
    financials?: OfficialFinancials;
}

// News/Blog Types
export interface NewsAuthor {
    name: string;
    role: string;
}

export interface NewsBlockItem {
    id: string;
    title: string;
    body: string;
}

export interface NewsBlock {
    id: string;
    type: 'text' | 'cards' | 'feature-list' | 'grid';
    content?: string; // for text blocks
    title?: string; // for cards, feature-list, grid blocks
    icon?: string; // for cards, feature-list blocks
    items?: NewsBlockItem[]; // for cards, feature-list, grid blocks
}

export interface NewsItem {
    id: string;
    title: string;
    summary: string;
    content?: string; // legacy HTML content
    category: string;
    source?: string;
    published_at: string;
    image_url?: string;
    read_time: string;
    author: string | NewsAuthor;
    created_at?: string;
    blocks?: NewsBlock[]; // structured content blocks
    tags?: string[];
    heroText?: string;
    footerText?: string;
}