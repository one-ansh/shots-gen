import { UploadIcon, VideoIcon, ZapIcon } from 'lucide-react';

export const featuresData = [
    {
        icon: <UploadIcon className="w-6 h-6" />,
        title: 'Smart Upload',
        desc: 'Upload product images and a model - AI instantly produces professional lifestyle imagery and short videos.'
    },
    {
        icon: <ZapIcon className="w-6 h-6" />,
        title: 'Instant Generation',
        desc: 'Generate 10+ variations in seconds. Download high-res images and 9:16/16:9 videos ready for TikTok, Reels and ads.'
    },
    {
        icon: <VideoIcon className="w-6 h-6" />,
        title: 'Video Synthesis',
        desc: 'Bring product shots to life with short, engaging videos.'
    }
];

export const plansData = [
    {
        id: 'starter',
        name: 'Starter',
        price: '10',
        desc: 'individual use',
        credits: '25',
        features: [
            '25 credits',
            'standard quality',
            'No watermark',
            'Slower speed',
            'Email support'
        ]
    },
    {
        id: 'pro',
        name: 'Growth',
        price: '$29',
        desc: 'Creator and small teams',
        credits: '80',
        features: [
            '80 credits',
            'high quality',
            'No Watermark',
            'Video Generation',
            'Priority support'
        ],
        popular: true
    },
    {
        id: 'ultra',
        name: 'Scale',
        price: '$99',
        desc: 'For brands ready to scale fast.',
        credits: '300',
        features: [
            '300 credits',
            'FHD quality',
            'No Watermark',
            'Fast Generation',
            'Chat + Email support'
        ]
    }
];

export const faqData = [
    {
        question: 'What services does your agency provide?',
        answer: 'We offer end-to-end digital services including brand strategy, UI/UX design, web and app development and growth-focused marketing solutions.'
    },
    {
        question: 'Do you work with startups or only large companies?',
        answer: 'We work with startups, growing businesses and established brands. Our process is flexible and tailored to match your goals and scale.'
    },
    {
        question: 'How long does a typical project take?',
        answer: 'Project timelines vary by scope, but most projects take between 2–6 weeks. We provide a clear timeline after the discovery phase.'
    },
    {
        question: 'Do you offer ongoing support after launch?',
        answer: 'Yes. We offer maintenance, optimization and growth support packages to ensure your product continues to perform and evolve.'
    }
];

export const footerLinks = [
    {
        title: "Quick Links",
        links: [
            { name: "Home", url: "#" },
            { name: "Features", url: "#" },
            { name: "Pricing", url: "#" },
            { name: "FAQ", url: "#" }
        ]
    },
    {
        title: "Legal",
        links: [
            { name: "Privacy Policy", url: "#" },
            { name: "Terms of Service", url: "#" }
        ]
    },
    {
        title: "Connect",
        links: [
            { name: "Twitter", url: "#" },
            { name: "LinkedIn", url: "#" },
            { name: "GitHub", url: "#" }
        ]
    }
];