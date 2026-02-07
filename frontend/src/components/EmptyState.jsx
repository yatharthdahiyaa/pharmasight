import React from 'react';
import { FileQuestion } from 'lucide-react';

const EmptyState = ({ title = "No data available", description = "There are no items to display at this time.", icon: Icon = FileQuestion }) => {
    return (
        <div className="flex flex-col items-center justify-center p-12 text-center border-2 border-dashed rounded-2xl border-muted-foreground/20 bg-muted/30">
            <div className="flex items-center justify-center w-14 h-14 mb-4 rounded-2xl bg-primary/10">
                <Icon className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-1">{title}</h3>
            <p className="text-sm text-muted-foreground max-w-sm">{description}</p>
        </div>
    );
};

export default EmptyState;
