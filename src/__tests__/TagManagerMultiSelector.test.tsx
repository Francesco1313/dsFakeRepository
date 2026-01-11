import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import { TagManagerMultiSelector } from '../components/TagManagerMultiSelector';
import type { Tag } from '../components/TagManagerMultiSelector';

const mockTags: Tag[] = [
  { id: '1', label: 'tag-one' },
  { id: '2', label: 'tag-two' },
  { id: '3', label: 'tag-three' },
];

describe('TagManagerMultiSelector', () => {
  describe('Rendering', () => {
    it('renders without crashing', () => {
      render(<TagManagerMultiSelector tags={mockTags} />);
      expect(screen.getByRole('combobox')).toBeInTheDocument();
    });

    it('renders all tags', () => {
      render(<TagManagerMultiSelector tags={mockTags} />);
      expect(screen.getByText('tag-one')).toBeInTheDocument();
      expect(screen.getByText('tag-two')).toBeInTheDocument();
      expect(screen.getByText('tag-three')).toBeInTheDocument();
    });

    it('renders manage tags button', () => {
      render(<TagManagerMultiSelector tags={mockTags} />);
      expect(screen.getByLabelText('Manage tags')).toBeInTheDocument();
      expect(screen.getByText('Manage tags')).toBeInTheDocument();
    });

    it('renders empty state', () => {
      render(<TagManagerMultiSelector tags={[]} />);
      expect(screen.getByRole('listbox')).toBeInTheDocument();
      expect(screen.queryByRole('option')).not.toBeInTheDocument();
    });

    it('applies custom className', () => {
      const { container } = render(
        <TagManagerMultiSelector tags={mockTags} className="custom-class" />
      );
      expect(container.querySelector('.custom-class')).toBeInTheDocument();
    });
  });

  describe('Selection behavior', () => {
    it('calls onSelectTag when unselected tag is clicked', async () => {
      const onSelectTag = vi.fn();
      render(<TagManagerMultiSelector tags={mockTags} onSelectTag={onSelectTag} />);

      const tagOption = screen.getByText('tag-one').closest('[role="option"]');
      await userEvent.click(tagOption!);

      expect(onSelectTag).toHaveBeenCalledWith('1');
    });

    it('calls onDeselectTag when selected tag is clicked', async () => {
      const onDeselectTag = vi.fn();
      render(
        <TagManagerMultiSelector
          tags={mockTags}
          selectedTags={['1']}
          onDeselectTag={onDeselectTag}
        />
      );

      const tagOption = screen.getByText('tag-one').closest('[role="option"]');
      await userEvent.click(tagOption!);

      expect(onDeselectTag).toHaveBeenCalledWith('1');
    });

    it('displays selected tags with aria-selected="true"', () => {
      render(<TagManagerMultiSelector tags={mockTags} selectedTags={['1', '3']} />);

      const tag1 = screen.getByText('tag-one').closest('[role="option"]');
      const tag2 = screen.getByText('tag-two').closest('[role="option"]');
      const tag3 = screen.getByText('tag-three').closest('[role="option"]');

      expect(tag1).toHaveAttribute('aria-selected', 'true');
      expect(tag2).toHaveAttribute('aria-selected', 'false');
      expect(tag3).toHaveAttribute('aria-selected', 'true');
    });

    it('supports multi-selection', async () => {
      const onSelectTag = vi.fn();
      render(<TagManagerMultiSelector tags={mockTags} onSelectTag={onSelectTag} />);

      const tag1 = screen.getByText('tag-one').closest('[role="option"]');
      const tag2 = screen.getByText('tag-two').closest('[role="option"]');

      await userEvent.click(tag1!);
      await userEvent.click(tag2!);

      expect(onSelectTag).toHaveBeenCalledTimes(2);
      expect(onSelectTag).toHaveBeenNthCalledWith(1, '1');
      expect(onSelectTag).toHaveBeenNthCalledWith(2, '2');
    });
  });

  describe('New tag creation', () => {
    it('renders new tag option when showNewTag is true', () => {
      render(
        <TagManagerMultiSelector
          tags={mockTags}
          searchValue="new-tag"
          showNewTag={true}
        />
      );

      expect(screen.getByText('new-tag')).toBeInTheDocument();
      expect(screen.getByText('⏎ to add')).toBeInTheDocument();
    });

    it('does not render new tag option when showNewTag is false', () => {
      render(
        <TagManagerMultiSelector
          tags={mockTags}
          searchValue="new-tag"
          showNewTag={false}
        />
      );

      expect(screen.queryByText('⏎ to add')).not.toBeInTheDocument();
    });

    it('calls onCreateTag when new tag is clicked', async () => {
      const onCreateTag = vi.fn();
      render(
        <TagManagerMultiSelector
          tags={mockTags}
          searchValue="new-tag"
          showNewTag={true}
          onCreateTag={onCreateTag}
        />
      );

      const newTagOption = screen.getByText('⏎ to add').closest('[role="option"]');
      await userEvent.click(newTagOption!);

      expect(onCreateTag).toHaveBeenCalledWith('new-tag');
    });

    it('does not call onCreateTag when searchValue is empty', async () => {
      const onCreateTag = vi.fn();
      render(
        <TagManagerMultiSelector
          tags={mockTags}
          searchValue="   "
          showNewTag={true}
          onCreateTag={onCreateTag}
        />
      );

      const newTagOption = screen.getByText('⏎ to add').closest('[role="option"]');
      await userEvent.click(newTagOption!);

      expect(onCreateTag).not.toHaveBeenCalled();
    });
  });

  describe('Manage tags action', () => {
    it('calls onManageTags when manage button is clicked', async () => {
      const onManageTags = vi.fn();
      render(<TagManagerMultiSelector tags={mockTags} onManageTags={onManageTags} />);

      const manageButton = screen.getByLabelText('Manage tags');
      await userEvent.click(manageButton);

      expect(onManageTags).toHaveBeenCalled();
    });
  });

  describe('Keyboard navigation', () => {
    it('allows keyboard selection with Enter key', async () => {
      const onSelectTag = vi.fn();
      render(<TagManagerMultiSelector tags={mockTags} onSelectTag={onSelectTag} />);

      const tag1 = screen.getByText('tag-one').closest('[role="option"]');
      tag1?.focus();
      fireEvent.keyDown(tag1!, { key: 'Enter' });

      expect(onSelectTag).toHaveBeenCalledWith('1');
    });

    it('allows keyboard selection with Space key', async () => {
      const onSelectTag = vi.fn();
      render(<TagManagerMultiSelector tags={mockTags} onSelectTag={onSelectTag} />);

      const tag1 = screen.getByText('tag-one').closest('[role="option"]');
      tag1?.focus();
      fireEvent.keyDown(tag1!, { key: ' ' });

      expect(onSelectTag).toHaveBeenCalledWith('1');
    });

    it('has proper tabindex for keyboard navigation', () => {
      render(<TagManagerMultiSelector tags={mockTags} />);

      const listbox = screen.getByRole('listbox');
      expect(listbox).toHaveAttribute('tabindex', '0');

      const options = screen.getAllByRole('option');
      options.forEach((option) => {
        expect(option).toHaveAttribute('tabindex', '0');
      });
    });
  });

  describe('Accessibility', () => {
    it('has proper ARIA roles', () => {
      render(<TagManagerMultiSelector tags={mockTags} />);

      expect(screen.getByRole('combobox')).toBeInTheDocument();
      expect(screen.getByRole('listbox')).toBeInTheDocument();
      expect(screen.getAllByRole('option')).toHaveLength(3);
    });

    it('has aria-multiselectable attribute', () => {
      render(<TagManagerMultiSelector tags={mockTags} />);

      const listbox = screen.getByRole('listbox');
      expect(listbox).toHaveAttribute('aria-multiselectable', 'true');
    });

    it('has aria-expanded attribute', () => {
      render(<TagManagerMultiSelector tags={mockTags} />);

      const combobox = screen.getByRole('combobox');
      expect(combobox).toHaveAttribute('aria-expanded', 'true');
    });

    it('uses custom aria-label when provided', () => {
      render(
        <TagManagerMultiSelector tags={mockTags} ariaLabel="Custom tag selector" />
      );

      expect(screen.getByLabelText('Custom tag selector')).toBeInTheDocument();
    });

    it('has default aria-label', () => {
      render(<TagManagerMultiSelector tags={mockTags} />);

      expect(screen.getByLabelText('Tag selector')).toBeInTheDocument();
    });
  });

  describe('Tag with images and avatars', () => {
    it('renders tags with avatars when provided', () => {
      const tagsWithAvatars: Tag[] = [
        { id: '1', label: 'tag-one', avatar: 'https://example.com/avatar.jpg' },
      ];

      const { container } = render(<TagManagerMultiSelector tags={tagsWithAvatars} />);
      const avatarImg = container.querySelector('.tag-option__avatar img');

      expect(avatarImg).toBeInTheDocument();
      expect(avatarImg).toHaveAttribute('src', 'https://example.com/avatar.jpg');
    });

    it('renders tags with images when provided', () => {
      const tagsWithImages: Tag[] = [
        { id: '1', label: 'tag-one', image: 'https://example.com/image.jpg' },
      ];

      const { container } = render(<TagManagerMultiSelector tags={tagsWithImages} />);
      const img = container.querySelector('.tag-option__image img');

      expect(img).toBeInTheDocument();
      expect(img).toHaveAttribute('src', 'https://example.com/image.jpg');
    });

    it('does not render avatars for tags without avatar property', () => {
      const { container } = render(<TagManagerMultiSelector tags={mockTags} />);
      const avatars = container.querySelectorAll('.tag-option__avatar');

      expect(avatars).toHaveLength(0);
    });
  });

  describe('Max height', () => {
    it('applies custom max height', () => {
      const { container } = render(
        <TagManagerMultiSelector tags={mockTags} maxHeight={200} />
      );

      const listContainer = container.querySelector('.tag-manager__list-container');
      expect(listContainer).toHaveStyle({ height: '200px' });
    });

    it('uses default max height when not specified', () => {
      const { container } = render(<TagManagerMultiSelector tags={mockTags} />);

      const listContainer = container.querySelector('.tag-manager__list-container');
      expect(listContainer).toHaveStyle({ height: '168px' });
    });
  });
});
