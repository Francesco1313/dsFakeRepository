import React, { useState, useRef, useEffect } from 'react';
import { TagOption } from './TagOption';
import type { TagManagerMultiSelectorProps, Tag } from './TagManagerMultiSelector.types';
import './TagManagerMultiSelector.css';

/**
 * TagManagerMultiSelector - A dropdown component for selecting and managing tags
 *
 * Features:
 * - Multi-selection support
 * - New tag creation
 * - Keyboard navigation (Arrow keys, Enter, Escape)
 * - ARIA compliant
 * - Scrollable list with custom scrollbar
 */
export const TagManagerMultiSelector: React.FC<TagManagerMultiSelectorProps> = ({
  tags,
  selectedTags = [],
  searchValue = '',
  showNewTag = false,
  maxHeight = 168,
  onSelectTag,
  onDeselectTag,
  onCreateTag,
  onManageTags,
  onSearchChange,
  className = '',
  ariaLabel = 'Tag selector',
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number>(-1);
  const listRef = useRef<HTMLDivElement>(null);

  // Determine if a tag is selected
  const isTagSelected = (tagId: string) => selectedTags.includes(tagId);

  // Handle tag click
  const handleTagClick = (tag: Tag) => {
    if (isTagSelected(tag.id)) {
      onDeselectTag?.(tag.id);
    } else {
      onSelectTag?.(tag.id);
    }
  };

  // Handle new tag creation
  const handleCreateNewTag = () => {
    if (searchValue.trim()) {
      onCreateTag?.(searchValue.trim());
      onSearchChange?.('');
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const itemCount = showNewTag ? tags.length + 1 : tags.length;

      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          setHoveredIndex((prev) => (prev + 1) % itemCount);
          break;
        case 'ArrowUp':
          e.preventDefault();
          setHoveredIndex((prev) => (prev - 1 + itemCount) % itemCount);
          break;
        case 'Enter':
          e.preventDefault();
          if (hoveredIndex === 0 && showNewTag) {
            handleCreateNewTag();
          } else {
            const tagIndex = showNewTag ? hoveredIndex - 1 : hoveredIndex;
            if (tagIndex >= 0 && tagIndex < tags.length) {
              handleTagClick(tags[tagIndex]);
            }
          }
          break;
        case 'Escape':
          setHoveredIndex(-1);
          break;
      }
    };

    const listElement = listRef.current;
    if (listElement) {
      listElement.addEventListener('keydown', handleKeyDown);
      return () => listElement.removeEventListener('keydown', handleKeyDown);
    }
  }, [hoveredIndex, tags, showNewTag, searchValue]);

  // Calculate if scrollbar is needed
  const needsScrollbar = tags.length > 5;

  return (
    <div
      className={`tag-manager-multi-selector ${className}`}
      role="combobox"
      aria-label={ariaLabel}
      aria-expanded="true"
    >
      {/* Options list */}
      <div className="tag-manager__list-container" style={{ height: `${maxHeight}px` }}>
        {/* Scrollbar */}
        {needsScrollbar && (
          <div className="tag-manager__scrollbar">
            <div className="tag-manager__scrollbar-track" />
            <div className="tag-manager__scrollbar-thumb" />
          </div>
        )}

        <div
          ref={listRef}
          className="tag-manager__list"
          role="listbox"
          aria-multiselectable="true"
          tabIndex={0}
        >
          {/* New tag option */}
          {showNewTag && searchValue && (
            <TagOption
              tag={{ id: 'new', label: searchValue }}
              state="new"
              showAction={true}
              showAvatar={false}
              showImage={false}
              onClick={handleCreateNewTag}
              onMouseEnter={() => setHoveredIndex(0)}
            />
          )}

          {/* Tag options */}
          {tags.map((tag, index) => {
            const actualIndex = showNewTag ? index + 1 : index;
            const isSelected = isTagSelected(tag.id);
            const isHovered = hoveredIndex === actualIndex;

            let state: 'default' | 'selected' | 'hover' = 'default';
            if (isSelected) state = 'selected';
            else if (isHovered) state = 'hover';

            return (
              <TagOption
                key={tag.id}
                tag={tag}
                state={state}
                showAction={false}
                showAvatar={!!tag.avatar}
                showImage={!!tag.image}
                onClick={() => handleTagClick(tag)}
                onMouseEnter={() => setHoveredIndex(actualIndex)}
                onMouseLeave={() => setHoveredIndex(-1)}
              />
            );
          })}
        </div>
      </div>

      {/* Manage tags action */}
      <div className="tag-manager__action">
        <button
          className="tag-manager__manage-button"
          onClick={onManageTags}
          type="button"
          aria-label="Manage tags"
        >
          <svg className="tag-manager__icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M8.75 3.75H3.75V8.75H8.75V3.75Z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M16.25 10L13.75 7.5L11.25 10"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="tag-manager__manage-text">Manage tags</span>
        </button>
      </div>
    </div>
  );
};

export default TagManagerMultiSelector;
