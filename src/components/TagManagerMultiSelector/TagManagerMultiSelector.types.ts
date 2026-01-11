/**
 * Tag Manager Multi-Selector Component Types
 */

export interface Tag {
  id: string;
  label: string;
  avatar?: string;
  image?: string;
}

export type TagState = 'default' | 'new' | 'selected' | 'hover' | 'remove';

export interface TagManagerMultiSelectorProps {
  /**
   * Available tags to display in the list
   */
  tags: Tag[];

  /**
   * Currently selected tag IDs
   */
  selectedTags?: string[];

  /**
   * Current search/input value for creating new tags
   */
  searchValue?: string;

  /**
   * Show the "new tag" creation option
   * @default false
   */
  showNewTag?: boolean;

  /**
   * Maximum height of the options list (scrollable)
   * @default 168
   */
  maxHeight?: number;

  /**
   * Callback when a tag is selected
   */
  onSelectTag?: (tagId: string) => void;

  /**
   * Callback when a tag is deselected
   */
  onDeselectTag?: (tagId: string) => void;

  /**
   * Callback when a new tag is created
   */
  onCreateTag?: (tagLabel: string) => void;

  /**
   * Callback when "Manage tags" action is clicked
   */
  onManageTags?: () => void;

  /**
   * Callback when search value changes
   */
  onSearchChange?: (value: string) => void;

  /**
   * Additional CSS class name
   */
  className?: string;

  /**
   * ARIA label for the component
   */
  ariaLabel?: string;
}

export interface TagOptionProps {
  tag: Tag;
  state: TagState;
  showAction?: boolean;
  showAvatar?: boolean;
  showImage?: boolean;
  onClick?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}
