import React, { useEffect, useRef } from 'react';

const icons = [
    'Request', 'Javascript', 'React', 'HTML5', 'CSS3', 'Node.js',
    'Express', 'Git', 'GitHub', 'Visual Studio Code', 'Android Studio',
    'Figma'
];

export default function IconCloud() {
    const containerRef = useRef(null);

    useEffect(() => {
        // Basic placeholder for 3D cloud logic
        // We will implement the actual tag canvas or similar here
        // For now, it displays the list in a circle
    }, []);

    return (
        <div className='relative flex items-center justify-center w-full h-[300px]'>
            <div className="glass rounded-full p-8 animate-pulse-slow">
                <span className="text-3xl font-bold text-gradient">Tech Stack</span>
                {/* Placeholder for 3D Globe */}
            </div>
        </div>
    );
}
