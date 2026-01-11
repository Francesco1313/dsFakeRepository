import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { TagManagerMultiSelector } from './TagManagerMultiSelector';
import type { TagManagerMultiSelectorProps, Tag } from './TagManagerMultiSelector.types';

// Sample data
const sampleTags: Tag[] = [
  { id: '1', label: 'this-is-a-tag' },
  { id: '2', label: 'this-is-another-tag' },
  { id: '3', label: 'this-is-a-third-tag' },
  { id: '4', label: 'this-is-also-a-tag' },
  { id: '5', label: 'this-is-a-tag' },
  { id: '6', label: 'this-is-another-tag' },
];

const sampleTagsWithImages: Tag[] = [
  {
    id: '1',
    label: 'this-is-a-tag',
    avatar: 'https://i.pravatar.cc/150?img=1',
    image: 'https://picsum.photos/seed/1/80/48',
  },
  {
    id: '2',
    label: 'this-is-another-tag',
    avatar: 'https://i.pravatar.cc/150?img=2',
    image: 'https://picsum.photos/seed/2/80/48',
  },
  {
    id: '3',
    label: 'this-is-a-third-tag',
    avatar: 'https://i.pravatar.cc/150?img=3',
    image: 'https://picsum.photos/seed/3/80/48',
  },
  {
    id: '4',
    label: 'this-is-also-a-tag',
    avatar: 'https://i.pravatar.cc/150?img=4',
    image: 'https://picsum.photos/seed/4/80/48',
  },
  {
    id: '5',
    label: 'this-is-a-tag',
    avatar: 'https://i.pravatar.cc/150?img=5',
    image: 'https://picsum.photos/seed/5/80/48',
  },
  {
    id: '6',
    label: 'this-is-another-tag',
    avatar: 'https://i.pravatar.cc/150?img=6',
    image: 'https://picsum.photos/seed/6/80/48',
  },
];

const meta: Meta<typeof TagManagerMultiSelector> = {
  title: 'Components/TagManagerMultiSelector',
  component: TagManagerMultiSelector,
  tags: ['autodocs'],
  argTypes: {
    tags: {
      description: 'Array of tags to display',
      control: 'object',
    },
    selectedTags: {
      description: 'Array of selected tag IDs',
      control: 'object',
    },
    searchValue: {
      description: 'Current search/input value for creating new tags',
      control: 'text',
    },
    showNewTag: {
      description: 'Show the "new tag" creation option',
      control: 'boolean',
    },
    maxHeight: {
      description: 'Maximum height of the options list',
      control: 'number',
    },
    onSelectTag: { action: 'tag selected' },
    onDeselectTag: { action: 'tag deselected' },
    onCreateTag: { action: 'tag created' },
    onManageTags: { action: 'manage tags clicked' },
    onSearchChange: { action: 'search changed' },
  },
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A dropdown component for selecting and managing tags with multi-selection support, new tag creation, and full keyboard accessibility.',
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof TagManagerMultiSelector>;

// Interactive wrapper for stories
const InteractiveWrapper = (props: Partial<TagManagerMultiSelectorProps>) => {
  const [selectedTags, setSelectedTags] = useState<string[]>(props.selectedTags || []);
  const [searchValue, setSearchValue] = useState(props.searchValue || '');
  const [tags, setTags] = useState<Tag[]>(props.tags || sampleTags);

  return (
    <TagManagerMultiSelector
      {...props}
      tags={tags}
      selectedTags={selectedTags}
      searchValue={searchValue}
      onSelectTag={(id) => {
        setSelectedTags([...selectedTags, id]);
      }}
      onDeselectTag={(id) => {
        setSelectedTags(selectedTags.filter((tagId) => tagId !== id));
      }}
      onCreateTag={(label) => {
        const newTag: Tag = {
          id: `new-${Date.now()}`,
          label,
        };
        setTags([newTag, ...tags]);
        setSelectedTags([...selectedTags, newTag.id]);
        setSearchValue('');
      }}
      onSearchChange={setSearchValue}
      onManageTags={() => alert('Manage tags clicked')}
    />
  );
};

/**
 * Default state - Simple tag list without any selections
 */
export const Default: Story = {
  args: {
    tags: sampleTags,
    selectedTags: [],
    showNewTag: false,
  },
};

/**
 * With new tag input - Shows the new tag creation option
 * Type in the search field and press Enter to add
 */
export const WithNewTag: Story = {
  args: {
    tags: sampleTags,
    selectedTags: [],
    searchValue: 'this-is-a-tag',
    showNewTag: true,
  },
};

/**
 * With new tag and selected items - Shows both new tag option and selected items
 */
export const WithNewTagAndSelected: Story = {
  args: {
    tags: sampleTags,
    selectedTags: ['2', '5'],
    searchValue: 'this-is-a-tag',
    showNewTag: true,
  },
};

/**
 * Interactive example - Fully functional with state management
 * Click tags to select/deselect, type to create new tags
 */
export const Interactive: Story = {
  render: () => <InteractiveWrapper tags={sampleTags} />,
};

/**
 * With avatars - Tags with avatar images
 */
export const WithAvatars: Story = {
  render: () => <InteractiveWrapper tags={sampleTagsWithImages} />,
};

/**
 * With selected tags - Shows multiple selected items
 */
export const WithSelected: Story = {
  args: {
    tags: sampleTags,
    selectedTags: ['1', '3', '5'],
  },
};

/**
 * Empty state - No tags available
 */
export const Empty: Story = {
  args: {
    tags: [],
    selectedTags: [],
  },
};

/**
 * Single tag - List with only one tag
 */
export const SingleTag: Story = {
  args: {
    tags: [{ id: '1', label: 'only-tag' }],
    selectedTags: [],
  },
};

/**
 * Long tag labels - Tests text overflow handling
 */
export const LongLabels: Story = {
  args: {
    tags: [
      { id: '1', label: 'this-is-a-very-long-tag-name-that-should-be-truncated' },
      { id: '2', label: 'another-extremely-long-tag-label-for-testing' },
      { id: '3', label: 'short' },
    ],
    selectedTags: [],
  },
};

/**
 * All selected - Every tag is selected
 */
export const AllSelected: Story = {
  args: {
    tags: sampleTags,
    selectedTags: sampleTags.map((tag) => tag.id),
  },
};

/**
 * Scrollable list - More tags than can fit in viewport
 */
export const ScrollableList: Story = {
  args: {
    tags: [
      ...sampleTags,
      { id: '7', label: 'seventh-tag' },
      { id: '8', label: 'eighth-tag' },
      { id: '9', label: 'ninth-tag' },
      { id: '10', label: 'tenth-tag' },
    ],
    selectedTags: [],
  },
};

/**
 * Keyboard navigation - Focus the list and use arrow keys, Enter to select
 */
export const KeyboardNavigation: Story = {
  render: () => (
    <div>
      <p style={{ marginBottom: '16px', fontFamily: 'sans-serif', fontSize: '14px' }}>
        Focus the list and use:
        <br />• Arrow Up/Down to navigate
        <br />• Enter to select/deselect
        <br />• Esc to clear hover
      </p>
      <InteractiveWrapper tags={sampleTags} />
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story:
          'The component supports full keyboard navigation for accessibility. Use arrow keys to move through options and Enter to select.',
      },
    },
  },
};
