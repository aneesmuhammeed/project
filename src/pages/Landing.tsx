import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { GitBranch, Code2, Folder, Zap, Shield, Users } from 'lucide-react';

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="container mx-auto px-4 py-16"
      >
        <motion.header
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-between mb-20"
        >
          <div className="flex items-center gap-2">
            <GitBranch className="w-8 h-8 text-slate-900 dark:text-slate-100" />
            <span className="text-2xl font-bold text-slate-900 dark:text-slate-100">GitLite</span>
          </div>
          <Button variant="outline" onClick={() => navigate('/dashboard')}>
            Sign In
          </Button>
        </motion.header>

        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="max-w-4xl mx-auto text-center mb-16"
        >
          <h1 className="text-6xl md:text-7xl font-bold mb-6 text-slate-900 dark:text-slate-100 leading-tight">
            Simplifying version control
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 mb-4">
            Fast, lightweight, and intuitive
          </p>
          <p className="text-lg text-slate-500 dark:text-slate-500 mb-12 max-w-2xl mx-auto">
            A modern Git interface designed for developers who value simplicity and speed.
            Manage your repositories, track changes, and collaborate seamlessly.
          </p>
          <Button
            size="lg"
            onClick={() => navigate('/dashboard')}
            className="text-lg px-8 py-6 h-auto"
          >
            Go to Dashboard
          </Button>
        </motion.div>

        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-20"
        >
          {[
            {
              icon: Zap,
              title: 'Lightning Fast',
              description: 'Optimized performance for instant repository operations'
            },
            {
              icon: Shield,
              title: 'Secure & Private',
              description: 'Enterprise-grade security for your code and data'
            },
            {
              icon: Users,
              title: 'Team Friendly',
              description: 'Built for collaboration with intuitive workflows'
            }
          ].map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 + index * 0.1 }}
              className="bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-lg border border-slate-200 dark:border-slate-700"
            >
              <feature.icon className="w-12 h-12 text-slate-900 dark:text-slate-100 mb-4" />
              <h3 className="text-xl font-semibold mb-3 text-slate-900 dark:text-slate-100">
                {feature.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1 }}
          className="max-w-5xl mx-auto bg-white dark:bg-slate-800 rounded-3xl p-12 shadow-2xl border border-slate-200 dark:border-slate-700"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-4 text-slate-900 dark:text-slate-100">
                Everything you need to manage your code
              </h2>
              <ul className="space-y-4">
                {[
                  { icon: Code2, text: 'Intuitive commit history and diff viewer' },
                  { icon: GitBranch, text: 'Seamless branch management' },
                  { icon: Folder, text: 'File tree navigation and preview' }
                ].map((item) => (
                  <li key={item.text} className="flex items-start gap-3">
                    <item.icon className="w-6 h-6 text-slate-900 dark:text-slate-100 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700 dark:text-slate-300">{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-slate-900 dark:bg-slate-950 rounded-xl p-6 font-mono text-sm shadow-inner">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div className="text-green-400">
                <div className="mb-2">$ git status</div>
                <div className="text-slate-400 mb-3">On branch main</div>
                <div className="mb-2">$ git commit -m "Add new feature"</div>
                <div className="text-slate-400">[main a3f4b2c] Add new feature</div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="text-center mt-20 text-slate-500 dark:text-slate-600"
        >
          <p>Built with React, TypeScript, and Tailwind CSS</p>
        </motion.footer>
      </motion.div>
    </div>
  );
}
