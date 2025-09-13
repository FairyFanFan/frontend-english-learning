import { FrontendTerm } from '@/types';

export const frontendTerms: FrontendTerm[] = [
  // HTML 相关术语
  {
    id: 'html-1',
    english: 'Semantic HTML',
    chinese: '语义化HTML',
    category: 'html',
    difficulty: 'intermediate',
    description: 'HTML elements that clearly describe their meaning in a human- and machine-readable way',
    examples: [
      '<header> defines the header of a page or section',
      '<nav> represents a section with navigation links',
      '<main> specifies the main content of a document',
      '<article> represents a self-contained composition'
    ],
    pronunciation: '/sɪˈmæntɪk/',
    relatedTerms: ['accessibility', 'seo', 'markup'],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: 'html-2',
    english: 'Document Object Model (DOM)',
    chinese: '文档对象模型',
    category: 'html',
    difficulty: 'intermediate',
    description: 'A programming interface for web documents that represents the page so programs can change the document structure, style, and content',
    examples: [
      'document.getElementById() accesses an element by its ID',
      'element.addEventListener() adds event listeners',
      'DOM manipulation changes page content dynamically'
    ],
    pronunciation: '/ˈdɒkjʊmənt ˈɒbdʒɪkt ˈmɒdəl/',
    relatedTerms: ['javascript', 'api', 'tree-structure'],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },

  // CSS 相关术语
  {
    id: 'css-1',
    english: 'Cascade',
    chinese: '层叠',
    category: 'css',
    difficulty: 'beginner',
    description: 'The mechanism that determines which CSS rules apply when multiple rules target the same element',
    examples: [
      'Inline styles have higher specificity than external stylesheets',
      'More specific selectors override less specific ones',
      'Later rules override earlier rules with equal specificity'
    ],
    pronunciation: '/kæˈskeɪd/',
    relatedTerms: ['specificity', 'inheritance', 'precedence'],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: 'css-2',
    english: 'Flexbox',
    chinese: '弹性盒子布局',
    category: 'css',
    difficulty: 'intermediate',
    description: 'A one-dimensional layout method for arranging items in rows or columns',
    examples: [
      'display: flex creates a flex container',
      'justify-content controls horizontal alignment',
      'align-items controls vertical alignment'
    ],
    pronunciation: '/ˈfleksbɒks/',
    relatedTerms: ['grid', 'layout', 'responsive'],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },

  // JavaScript 相关术语
  {
    id: 'js-1',
    english: 'Closure',
    chinese: '闭包',
    category: 'javascript',
    difficulty: 'advanced',
    description: 'A function that has access to variables in its outer scope even after the outer function returns',
    examples: [
      'function outer() { const x = 1; return function inner() { console.log(x); }; }',
      'Used for data privacy and creating modules',
      'Common in event handlers and callbacks'
    ],
    pronunciation: '/ˈkləʊʒə/',
    relatedTerms: ['scope', 'lexical-scoping', 'higher-order-functions'],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: 'js-2',
    english: 'Promise',
    chinese: 'Promise对象',
    category: 'javascript',
    difficulty: 'intermediate',
    description: 'An object representing the eventual completion or failure of an asynchronous operation',
    examples: [
      'fetch(url).then(response => response.json())',
      'async/await syntax makes promises easier to use',
      'Promise.all() waits for multiple promises'
    ],
    pronunciation: '/ˈprɒmɪs/',
    relatedTerms: ['async', 'await', 'callback'],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },

  // React 相关术语
  {
    id: 'react-1',
    english: 'JSX',
    chinese: 'JSX语法',
    category: 'react',
    difficulty: 'beginner',
    description: 'A syntax extension for JavaScript that lets you write HTML-like code in JavaScript',
    examples: [
      'const element = <h1>Hello, world!</h1>;',
      'JSX gets compiled to React.createElement() calls',
      'You can embed JavaScript expressions in JSX with {}'
    ],
    pronunciation: '/dʒeɪ es eks/',
    relatedTerms: ['react', 'babel', 'transpilation'],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: 'react-2',
    english: 'Hooks',
    chinese: 'Hooks钩子',
    category: 'react',
    difficulty: 'intermediate',
    description: 'Functions that let you use state and other React features in functional components',
    examples: [
      'useState() manages component state',
      'useEffect() handles side effects',
      'Custom hooks allow code reuse between components'
    ],
    pronunciation: '/hʊks/',
    relatedTerms: ['functional-components', 'state', 'lifecycle'],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },

  // 工具相关术语
  {
    id: 'tools-1',
    english: 'Bundler',
    chinese: '打包工具',
    category: 'tools',
    difficulty: 'intermediate',
    description: 'A tool that combines multiple files and dependencies into a single file or a few files',
    examples: [
      'Webpack is a popular JavaScript bundler',
      'Vite provides fast development builds',
      'Rollup is optimized for libraries'
    ],
    pronunciation: '/ˈbʌndlə/',
    relatedTerms: ['webpack', 'vite', 'rollup'],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  },
  {
    id: 'tools-2',
    english: 'Linting',
    chinese: '代码检查',
    category: 'tools',
    difficulty: 'beginner',
    description: 'The process of running a program that analyzes code for potential errors and style issues',
    examples: [
      'ESLint checks JavaScript code quality',
      'Stylelint validates CSS code',
      'Prettier formats code automatically'
    ],
    pronunciation: '/ˈlɪntɪŋ/',
    relatedTerms: ['eslint', 'prettier', 'code-quality'],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01')
  }
];
