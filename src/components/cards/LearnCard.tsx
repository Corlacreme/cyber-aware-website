// app/components/cards/LearnCard.tsx
import React, { memo } from 'react';
import Link from 'next/link';
import BaseCard from './BaseCard';

interface LearnCardProps {
    icon: string;
    title: string;
    description: string;
    link: string;
}

const LearnCard: React.FC<LearnCardProps> = ({ icon, title, description, link }) => {
    return (
        <BaseCard
            title={title}
            description={description}
            icon={icon}
            className="text-center flex flex-col"
            data-oid="--81gak"
        >
            <Link
                href={link}
                className="mt-4 bg-purple-600 text-white px-4 py-2 rounded-full hover:bg-purple-700 inline-block"
                data-oid="-55l4zg"
            >
                Learn More
            </Link>
        </BaseCard>
    );
};

export default memo(LearnCard);
