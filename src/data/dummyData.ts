import { Repository, Branch, Commit, FileNode, UserProfile } from '../types';

export const repositories: Repository[] = [
  {
    id: '1',
    name: 'awesome-react-app',
    description: 'A modern React application with TypeScript and Tailwind CSS',
    isPrivate: false,
    language: 'TypeScript',
    stars: 342,
    forks: 89,
    updatedAt: '2 hours ago',
    defaultBranch: 'main'
  },
  {
    id: '2',
    name: 'node-api-server',
    description: 'RESTful API server built with Node.js and Express',
    isPrivate: true,
    language: 'JavaScript',
    stars: 127,
    forks: 34,
    updatedAt: '1 day ago',
    defaultBranch: 'main'
  },
  {
    id: '3',
    name: 'python-ml-toolkit',
    description: 'Machine learning utilities and helper functions',
    isPrivate: false,
    language: 'Python',
    stars: 891,
    forks: 203,
    updatedAt: '3 days ago',
    defaultBranch: 'develop'
  },
  {
    id: '4',
    name: 'go-microservices',
    description: 'Microservices architecture example using Go',
    isPrivate: true,
    language: 'Go',
    stars: 456,
    forks: 112,
    updatedAt: '5 days ago',
    defaultBranch: 'main'
  },
  {
    id: '5',
    name: 'rust-cli-tool',
    description: 'Command-line tool written in Rust for file processing',
    isPrivate: false,
    language: 'Rust',
    stars: 234,
    forks: 45,
    updatedAt: '1 week ago',
    defaultBranch: 'main'
  },
  {
    id: '6',
    name: 'vue-dashboard',
    description: 'Admin dashboard template with Vue 3 and Vite',
    isPrivate: false,
    language: 'Vue',
    stars: 678,
    forks: 156,
    updatedAt: '2 weeks ago',
    defaultBranch: 'main'
  }
];

export const branches: Record<string, Branch[]> = {
  '1': [
    {
      id: 'b1',
      name: 'main',
      isDefault: true,
      lastCommit: 'Fix responsive layout issues',
      author: 'John Doe',
      commitDate: '2 hours ago'
    },
    {
      id: 'b2',
      name: 'feature/authentication',
      isDefault: false,
      lastCommit: 'Add JWT authentication',
      author: 'Jane Smith',
      commitDate: '1 day ago'
    },
    {
      id: 'b3',
      name: 'feature/dark-mode',
      isDefault: false,
      lastCommit: 'Implement dark mode toggle',
      author: 'Mike Johnson',
      commitDate: '3 days ago'
    },
    {
      id: 'b4',
      name: 'bugfix/navbar',
      isDefault: false,
      lastCommit: 'Fix navbar alignment on mobile',
      author: 'Sarah Wilson',
      commitDate: '5 days ago'
    }
  ]
};

export const commits: Record<string, Commit[]> = {
  '1': [
    {
      id: 'c1',
      message: 'Fix responsive layout issues',
      author: 'John Doe',
      date: '2 hours ago',
      hash: 'a3f4b2c',
      branch: 'main'
    },
    {
      id: 'c2',
      message: 'Update dependencies to latest versions',
      author: 'John Doe',
      date: '5 hours ago',
      hash: 'b7e9d1a',
      branch: 'main'
    },
    {
      id: 'c3',
      message: 'Add unit tests for components',
      author: 'Jane Smith',
      date: '1 day ago',
      hash: 'c2a8f5e',
      branch: 'main'
    },
    {
      id: 'c4',
      message: 'Refactor authentication logic',
      author: 'Mike Johnson',
      date: '2 days ago',
      hash: 'd9b3e7f',
      branch: 'main'
    },
    {
      id: 'c5',
      message: 'Implement lazy loading for routes',
      author: 'Sarah Wilson',
      date: '3 days ago',
      hash: 'e4c1a9d',
      branch: 'main'
    },
    {
      id: 'c6',
      message: 'Add error boundary component',
      author: 'John Doe',
      date: '4 days ago',
      hash: 'f7d2b5c',
      branch: 'main'
    },
    {
      id: 'c7',
      message: 'Update README with new features',
      author: 'Jane Smith',
      date: '5 days ago',
      hash: 'g3e8a1f',
      branch: 'main'
    },
    {
      id: 'c8',
      message: 'Initial commit',
      author: 'John Doe',
      date: '2 weeks ago',
      hash: 'h5f9c3b',
      branch: 'main'
    }
  ]
};

export const files: Record<string, FileNode[]> = {
  '1': [
    {
      id: 'f1',
      name: 'src',
      type: 'folder',
      path: '/src',
      children: [
        { id: 'f2', name: 'components', type: 'folder', path: '/src/components' },
        { id: 'f3', name: 'pages', type: 'folder', path: '/src/pages' },
        { id: 'f4', name: 'utils', type: 'folder', path: '/src/utils' },
        { id: 'f5', name: 'App.tsx', type: 'file', path: '/src/App.tsx', size: '2.4 KB' },
        { id: 'f6', name: 'main.tsx', type: 'file', path: '/src/main.tsx', size: '356 B' },
        { id: 'f7', name: 'index.css', type: 'file', path: '/src/index.css', size: '1.2 KB' }
      ]
    },
    {
      id: 'f8',
      name: 'public',
      type: 'folder',
      path: '/public',
      children: [
        { id: 'f9', name: 'favicon.ico', type: 'file', path: '/public/favicon.ico', size: '15.4 KB' }
      ]
    },
    { id: 'f10', name: 'package.json', type: 'file', path: '/package.json', size: '1.8 KB' },
    { id: 'f11', name: 'tsconfig.json', type: 'file', path: '/tsconfig.json', size: '645 B' },
    { id: 'f12', name: 'vite.config.ts', type: 'file', path: '/vite.config.ts', size: '432 B' },
    { id: 'f13', name: 'README.md', type: 'file', path: '/README.md', size: '3.5 KB' },
    { id: 'f14', name: '.gitignore', type: 'file', path: '/.gitignore', size: '289 B' }
  ]
};

export const userProfile: UserProfile = {
  name: 'Alex Developer',
  email: 'alex@gitlite.dev',
  username: 'alexdev',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
  bio: 'Full-stack developer passionate about open source and clean code'
};

export const diffExample = `diff --git a/src/App.tsx b/src/App.tsx
index 7d4b3e2..8f9c1a4 100644
--- a/src/App.tsx
+++ b/src/App.tsx
@@ -1,10 +1,12 @@
 import React from 'react';
+import { BrowserRouter } from 'react-router-dom';
 import './App.css';

 function App() {
   return (
-    <div className="App">
-      <h1>Hello World</h1>
+    <BrowserRouter>
+      <div className="App">
+        <h1>Welcome to GitLite</h1>
+      </div>
+    </BrowserRouter>
   );
 }`;
