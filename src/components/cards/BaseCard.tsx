// app/components/cards/BaseCard.tsx
import React, { ReactNode, memo } from 'react';

interface BaseCardProps {
    icon?: ReactNode;
    title: string;
    description: string;
    children?: ReactNode;
    className?: string;
}

const BaseCard: React.FC<BaseCardProps> = ({ icon, title, description, children, className }) => {
    return (
        <div className={`bg-white p-8 rounded-xl shadow-md ${className}`} data-oid="paxiul9">
            {icon && (
                <div className="flex items-center mb-4" data-oid="9xet:h7">
                    <span className="text-purple-600 text-3xl mr-4" data-oid="q1uq4j0">
                        {icon}
                    </span>
                    <h3 className="text-2xl font-semibold" data-oid="--qao8z">
                        {title}
                    </h3>
                </div>
            )}
            {!icon && (
                <h3 className="text-2xl font-semibold mb-4" data-oid="v5pl6cx">
                    {title}
                </h3>
            )}
            <p className="text-gray-700" data-oid="ba8q7s0">
                {description}
            </p>
            {children}
        </div>
    );
};

export default memo(BaseCard);
