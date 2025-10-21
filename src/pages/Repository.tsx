import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Button } from '@/components/ui/button';
import {
  Star,
  GitFork,
  GitBranch,
  GitCommit,
  FolderTree,
  Code2,
  Lock,
  Globe,
  ChevronRight,
  File,
  Folder,
} from 'lucide-react';
import { repositories, branches, commits, files, diffExample } from '@/data/dummyData';
import { useState } from 'react';

export default function Repository() {
  const { id } = useParams<{ id: string }>();
  const repo = repositories.find((r) => r.id === id);
  const repoBranches = branches[id || '1'] || branches['1'];
  const repoCommits = commits[id || '1'] || commits['1'];
  const repoFiles = files[id || '1'] || files['1'];
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set());

  if (!repo) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <p className="text-slate-500">Repository not found</p>
      </div>
    );
  }

  const toggleFolder = (folderId: string) => {
    setExpandedFolders((prev) => {
      const next = new Set(prev);
      if (next.has(folderId)) {
        next.delete(folderId);
      } else {
        next.add(folderId);
      }
      return next;
    });
  };

  const renderFileTree = (nodes: typeof repoFiles, depth = 0) => {
    return nodes.map((node) => (
      <div key={node.id}>
        <div
          className={`flex items-center gap-2 py-2 px-3 hover:bg-slate-100 dark:hover:bg-slate-800 rounded cursor-pointer transition-colors`}
          style={{ paddingLeft: `${depth * 1.5 + 0.75}rem` }}
          onClick={() => node.type === 'folder' && toggleFolder(node.id)}
        >
          {node.type === 'folder' && (
            <ChevronRight
              className={`w-4 h-4 text-slate-500 transition-transform ${
                expandedFolders.has(node.id) ? 'rotate-90' : ''
              }`}
            />
          )}
          {node.type === 'folder' ? (
            <Folder className="w-4 h-4 text-blue-500" />
          ) : (
            <File className="w-4 h-4 text-slate-500" />
          )}
          <span className="text-sm text-slate-700 dark:text-slate-300">{node.name}</span>
          {node.size && (
            <span className="text-xs text-slate-500 ml-auto">{node.size}</span>
          )}
        </div>
        {node.type === 'folder' &&
          node.children &&
          expandedFolders.has(node.id) &&
          renderFileTree(node.children, depth + 1)}
      </div>
    ));
  };

  return (
    <div className="flex-1 overflow-auto">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="p-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-4">
              {repo.isPrivate ? (
                <Lock className="w-5 h-5 text-slate-500" />
              ) : (
                <Globe className="w-5 h-5 text-slate-500" />
              )}
              <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
                {repo.name}
              </h1>
              <Badge variant="outline">{repo.isPrivate ? 'Private' : 'Public'}</Badge>
            </div>
            <p className="text-slate-600 dark:text-slate-400 mb-4">{repo.description}</p>
            <div className="flex items-center gap-6">
              <Button variant="outline" size="sm" className="gap-2">
                <Star className="w-4 h-4" />
                {repo.stars}
              </Button>
              <Button variant="outline" size="sm" className="gap-2">
                <GitFork className="w-4 h-4" />
                {repo.forks}
              </Button>
              <Badge variant="secondary" className="font-mono">
                {repo.language}
              </Badge>
            </div>
          </div>

          <Tabs defaultValue="commits" className="w-full">
            <TabsList className="grid w-full max-w-2xl grid-cols-4">
              <TabsTrigger value="commits" className="gap-2">
                <GitCommit className="w-4 h-4" />
                Commits
              </TabsTrigger>
              <TabsTrigger value="branches" className="gap-2">
                <GitBranch className="w-4 h-4" />
                Branches
              </TabsTrigger>
              <TabsTrigger value="files" className="gap-2">
                <FolderTree className="w-4 h-4" />
                Files
              </TabsTrigger>
              <TabsTrigger value="diff" className="gap-2">
                <Code2 className="w-4 h-4" />
                Diff Viewer
              </TabsTrigger>
            </TabsList>

            <TabsContent value="commits" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Commit History</CardTitle>
                  <CardDescription>Recent commits to {repo.defaultBranch}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-0">
                    {repoCommits.map((commit, index) => (
                      <div key={commit.id}>
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 px-4 -mx-4 rounded-lg transition-colors"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <p className="font-medium text-slate-900 dark:text-slate-100 mb-1">
                                {commit.message}
                              </p>
                              <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                                <span>{commit.author}</span>
                                <span>•</span>
                                <span>{commit.date}</span>
                              </div>
                            </div>
                            <Badge variant="outline" className="font-mono">
                              {commit.hash}
                            </Badge>
                          </div>
                        </motion.div>
                        {index < repoCommits.length - 1 && <Separator />}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="branches" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Branches</CardTitle>
                  <CardDescription>Active branches in this repository</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-0">
                    {repoBranches.map((branch, index) => (
                      <div key={branch.id}>
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.05 }}
                          className="py-4 hover:bg-slate-50 dark:hover:bg-slate-800/50 px-4 -mx-4 rounded-lg transition-colors"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <GitBranch className="w-4 h-4 text-slate-500" />
                                <span className="font-medium text-slate-900 dark:text-slate-100">
                                  {branch.name}
                                </span>
                                {branch.isDefault && (
                                  <Badge variant="secondary" className="text-xs">
                                    Default
                                  </Badge>
                                )}
                              </div>
                              <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
                                {branch.lastCommit}
                              </p>
                              <div className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-500">
                                <span>{branch.author}</span>
                                <span>•</span>
                                <span>{branch.commitDate}</span>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                        {index < repoBranches.length - 1 && <Separator />}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="files" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>File Tree</CardTitle>
                  <CardDescription>Browse repository files and folders</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden">
                    {renderFileTree(repoFiles)}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="diff" className="mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Diff Viewer</CardTitle>
                  <CardDescription>View changes in the latest commit</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="bg-slate-900 rounded-lg p-6 font-mono text-sm overflow-x-auto">
                    <pre className="text-slate-300 whitespace-pre-wrap">{diffExample}</pre>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </motion.div>
    </div>
  );
}
