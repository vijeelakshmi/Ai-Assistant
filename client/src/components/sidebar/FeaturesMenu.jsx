import React from 'react';

const FeaturesMenu = ({ activeFeature, setActiveFeature }) => {
  const features = [
    { id: 'chat', icon: 'fa-comments', label: 'AI Chat' },
    { id: 'document', icon: 'fa-file-alt', label: 'Document Analysis' },
    { id: 'code', icon: 'fa-code', label: 'Code Assistant' },
    { id: 'translate', icon: 'fa-language', label: 'Translation' },
    { id: 'summarize', icon: 'fa-clipboard-list', label: 'Text Summarizer' },
    { id: 'calculator', icon: 'fa-calculator', label: 'Smart Calculator' },
  ];

  return (
    <div className="features-menu">
      <div className="feature-category">
        <div className="category-title">AI Features</div>
        {features.map((feat) => (
          <div
            key={feat.id}
            className={`feature-item ${activeFeature === feat.id ? 'active' : ''}`}
            onClick={() => setActiveFeature(feat.id)}
          >
            <i className={`fas ${feat.icon}`}></i>
            <span>{feat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturesMenu;