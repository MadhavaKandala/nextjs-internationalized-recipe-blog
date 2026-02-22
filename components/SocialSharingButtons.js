import { useRouter } from 'next/router';

const SocialSharingButtons = ({ title }) => {
    const router = useRouter();
    const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
    const twitterShareUrl = `https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(title)}`;

    return (
        <div className="flex gap-4 mt-8 pt-8 border-t">
            <a
                href={twitterShareUrl}
                data-testid="social-share-twitter"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-sky-500 text-white px-4 py-2 rounded hover:bg-sky-600 transition"
            >
                Share on Twitter
            </a>
        </div>
    );
};

export default SocialSharingButtons;
