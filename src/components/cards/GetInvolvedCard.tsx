// app/components/cards/GetInvolvedCard.tsx
import React from 'react';
import Link from 'next/link';
import BaseCard from './BaseCard';

interface GetInvolvedCardProps {
    title: string;
    description: string;
    icon: string;
    buttonText: string;
    buttonLink: string;
}

const GetInvolvedCard: React.FC<GetInvolvedCardProps> = ({
    title,
    description,
    icon,
    buttonText,
    buttonLink,
}) => {
    return (
        <BaseCard
            title={title}
            description={description}
            icon={icon}
            className="text-center flex flex-col"
            data-oid="88xzalj"
        >
            <Link
                href={buttonLink}
                className="mt-4 bg-purple-600 text-white px-4 py-2 rounded-full hover:bg-purple-700 inline-block"
                data-oid="o3hu49l"
            >
                {buttonText}
            </Link>
        </BaseCard>
    );
};

export default GetInvolvedCard;
