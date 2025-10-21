export interface Repository {
  id: string;
  name: string;
  description: string;
  isPrivate: boolean;
  language: string;
  stars: number;
  forks: number;
  updatedAt: string;
  defaultBranch: string;
}

export interface Branch {
  id: string;
  name: string;
  isDefault: boolean;
  lastCommit: string;
  author: string;
  commitDate: string;
}

export interface Commit {
  id: string;
  message: string;
  author: string;
  date: string;
  hash: string;
  branch: string;
}

export interface FileNode {
  id: string;
  name: string;
  type: 'file' | 'folder';
  path: string;
  size?: string;
  children?: FileNode[];
}

export interface DiffLine {
  type: 'added' | 'removed' | 'unchanged';
  lineNumber: number;
  content: string;
}

export interface UserProfile {
  name: string;
  email: string;
  username: string;
  avatar: string;
  bio: string;
}
