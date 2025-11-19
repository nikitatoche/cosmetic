import React from 'react';
import { Star } from 'lucide-react';

// Simple, safe category badge. Original file referenced icons/components
// that didn't exist which caused runtime errors (undefined components).
function CategoryBatch({ category, className = '' }) {
    if (!category) return null;
    const label = String(category).charAt(0).toUpperCase() + String(category).slice(1);
    return (
        <span className={`inline-flex items-center gap-2 bg-white/20 px-2 py-1 rounded-full text-sm ${className}`}>
            <Star className="w-4 h-4 text-yellow-400" />
            <span>{label}</span>
        </span>
    );
}

export default CategoryBatch;
