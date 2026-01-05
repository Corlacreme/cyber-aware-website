// app/components/cards/MissionVisionCard.tsx
import React, { memo } from 'react';
import BaseCard from './BaseCard';

interface MissionVisionCardProps {
    title: string;
    description: string;
    icon: string;
}

const MissionVisionCard: React.FC<MissionVisionCardProps> = ({ title, description, icon }) => {
    return <BaseCard title={title} description={description} icon={icon} data-oid="lhlb0sg" />;
};

export default memo(MissionVisionCard);
