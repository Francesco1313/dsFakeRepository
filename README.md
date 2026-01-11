# Design System Components

Production-ready React components for Design Systems with interactive documentation, comprehensive testing, and full accessibility support.

## 🚀 Quick Start

### Installation

```bash
npm install
```

### Running the Component Explorer

Start the interactive Storybook documentation:

```bash
npm run storybook
```

Open [http://localhost:6006](http://localhost:6006) to view the component explorer.

### Running Tests

```bash
# Run all tests
npm test

# Run tests with UI
npm test:ui

# Run tests with coverage
npm test:coverage
```

## 📦 Components

### TagManagerMultiSelector

A dropdown component for selecting and managing tags with multi-selection support.

**Features:**
- ✅ Multi-selection support
- ✅ New tag creation on the fly
- ✅ Full keyboard navigation (Arrow keys, Enter, Escape)
- ✅ ARIA compliant and accessible
- ✅ Scrollable list with custom scrollbar
- ✅ TypeScript typed
- ✅ Fully tested

**States:**
- Default - Basic list view
- With New Tag - Shows tag creation option
- With Selected Items - Highlighted selections
- Interactive - All interactions enabled

[View in Storybook →](http://localhost:6006/?path=/docs/components-tagmanagermultiselector--docs)

## 🎨 Design Tokens

The component library uses CSS custom properties (variables) for theming:

### Colors
- Grays: `--color-gray-1` to `--color-gray-6`
- Primary: `--color-primary-teal-600`, `--color-primary-teal-50`
- Semantic: `--color-text-primary`, `--color-action-primary`, etc.

### Typography
- Font family: Helvetica Neue
- Font sizes: 14px
- Weights: Regular (400), Medium (500)

### Spacing
- Standard spacing: 4px, 6px, 8px, 12px
- Border radius: 2px, 4px, 10px, 15px

## 🧪 Testing

All components include comprehensive test coverage:

- **Unit tests** with Vitest and Testing Library
- **Integration tests** for user interactions
- **Accessibility tests** with Storybook a11y addon
- **Visual tests** with Storybook stories

Coverage includes:
- Rendering tests
- User interaction tests
- Keyboard navigation tests
- ARIA compliance tests
- Edge cases and error handling

## 🎯 Accessibility

All components follow WCAG 2.1 AA guidelines:

- ✅ Proper ARIA attributes
- ✅ Keyboard navigation support
- ✅ Focus management
- ✅ Screen reader friendly
- ✅ Color contrast compliant

## 🛠️ Development

### Available Scripts

```bash
npm run dev           # Start Vite dev server
npm run build         # Build for production
npm run preview       # Preview production build
npm test              # Run tests
npm test:ui           # Run tests with UI
npm test:coverage     # Run tests with coverage
npm run storybook     # Start Storybook
npm run build-storybook  # Build Storybook for production
npm run lint          # Lint code
npm run lint:fix      # Fix linting issues
npm run format        # Format code with Prettier
npm run format:check  # Check code formatting
```

### Project Structure

```
src/
├── components/          # React components
│   ├── TagManagerMultiSelector/
│   │   ├── TagManagerMultiSelector.tsx
│   │   ├── TagManagerMultiSelector.types.ts
│   │   ├── TagManagerMultiSelector.css
│   │   ├── TagManagerMultiSelector.stories.tsx
│   │   ├── TagManagerMultiSelector.mdx
│   │   ├── TagOption.tsx
│   │   └── index.ts
│   └── index.ts
├── tokens/             # Design tokens (CSS variables)
│   ├── colors.css
│   ├── typography.css
│   ├── spacing.css
│   └── index.css
└── __tests__/          # Test files
    ├── setup.ts
    └── TagManagerMultiSelector.test.tsx
```

### Tech Stack

- **React** 19.2 + TypeScript 5.9
- **Vite** 7.3 - Build tool
- **Storybook** 10.1 - Component explorer & documentation
- **Vitest** 4.0 - Unit testing
- **Testing Library** - Component testing
- **ESLint** + **Prettier** - Code quality

### Adding New Components

1. Create component folder in `src/components/`
2. Implement component with TypeScript
3. Add CSS using design tokens
4. Create Storybook stories for all variants
5. Write MDX documentation
6. Add comprehensive tests
7. Export from `src/components/index.ts`

## 📝 Guidelines

### Component Requirements

Every component must include:

1. **TypeScript types** - Fully typed props and exports
2. **CSS with tokens** - Use design tokens for theming
3. **Accessibility** - ARIA attributes and keyboard support
4. **Storybook stories** - All variants and states
5. **MDX documentation** - Usage, props, examples, guidelines
6. **Tests** - Unit, integration, accessibility tests

### Do's and Don'ts

✅ **Do:**
- Use semantic HTML
- Follow existing patterns
- Write accessible code
- Test all interactions
- Document all props
- Use design tokens

❌ **Don't:**
- Skip accessibility features
- Hard-code colors or spacing
- Ignore keyboard navigation
- Skip tests
- Create components without docs

## 📄 License

ISC

## 🤝 Contributing

This is a component library for Design System implementation. Follow the guidelines in [instructions.md](./instructions.md) when contributing new components.

---

Built with ❤️ using React, TypeScript, and Storybook
