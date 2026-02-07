import React from 'react';

const LoadingSkeleton = ({ className = '', ...props }) => {
    return (
        <div
            className={`animate-pulse rounded-md bg-muted ${className}`}
            {...props}
        />
    );
};

export default LoadingSkeleton;
