import React from 'react';
import type { TagOptionProps } from './TagManagerMultiSelector.types';
import './TagManagerMultiSelector.css';

/**
 * TagOption - Individual tag item in the multi-selector
 */
export const TagOption: React.FC<TagOptionProps> = ({
  tag,
  state = 'default',
  showAction = false,
  showAvatar = false,
  showImage = false,
  onClick,
  onMouseEnter,
  onMouseLeave,
}) => {
  const isNew = state === 'new';
  const isSelected = state === 'selected';
  const isHover = state === 'hover';

  const className = `tag-option ${state}`;

  return (
    <div
      className={className}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      role="option"
      aria-selected={isSelected}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick?.();
        }
      }}
    >
      {showAvatar && tag.avatar && (
        <div className="tag-option__avatar">
          <img src={tag.avatar} alt="" />
        </div>
      )}

      {showImage && tag.image && (
        <div className="tag-option__image">
          <img src={tag.image} alt="" />
        </div>
      )}

      <p className="tag-option__label">{tag.label}</p>

      {showAction && (
        <p className="tag-option__action">⏎ to add</p>
      )}
    </div>
  );
};
