import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Star, GitFork, Lock, Globe } from 'lucide-react';
import { Repository } from '@/types';

interface RepoCardProps {
  repo: Repository;
  index: number;
}

export default function RepoCard({ repo, index }: RepoCardProps) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="cursor-pointer"
      onClick={() => navigate(`/repo/${repo.id}`)}
    >
      <Card className="h-full border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-200 hover:shadow-lg">
        <CardHeader>
          <div className="flex items-start justify-between mb-2">
            <CardTitle className="text-xl font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
              {repo.name}
              {repo.isPrivate ? (
                <Lock className="w-4 h-4 text-slate-500" />
              ) : (
                <Globe className="w-4 h-4 text-slate-500" />
              )}
            </CardTitle>
          </div>
          <CardDescription className="text-slate-600 dark:text-slate-400 line-clamp-2">
            {repo.description}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Badge variant="secondary" className="font-mono text-xs">
                {repo.language}
              </Badge>
              <div className="flex items-center gap-4 text-sm text-slate-600 dark:text-slate-400">
                <span className="flex items-center gap-1">
                  <Star className="w-4 h-4" />
                  {repo.stars}
                </span>
                <span className="flex items-center gap-1">
                  <GitFork className="w-4 h-4" />
                  {repo.forks}
                </span>
              </div>
            </div>
            <span className="text-xs text-slate-500 dark:text-slate-500">
              Updated {repo.updatedAt}
            </span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
