'use client';

import { MessageCircle, Heart, Users, Zap, Shield, Clock, Sparkles } from 'lucide-react';

export function Features() {
  const features = [
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: 'Real-time Chat',
      description: 'Connect instantly with friends and communities through our powerful real-time messaging system.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: 'Social Engagement',
      description: 'Like, comment, and share posts. Express yourself with reactions and join the conversation.',
      color: 'from-red-500 to-pink-600'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Community Building',
      description: 'Create and join communities, follow creators, and build your social network.',
      color: 'from-green-500 to-emerald-600'
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: '24-Hour Stories',
      description: 'Share moments that disappear after 24 hours. Perfect for daily updates and memories.',
      color: 'from-yellow-500 to-orange-600'
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Privacy Control',
      description: 'Full control over your privacy. Choose who sees your content with granular settings.',
      color: 'from-purple-500 to-indigo-600'
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: 'Real-time Updates',
      description: 'Stay in the loop with instant notifications and real-time feed updates.',
      color: 'from-pink-500 to-rose-600'
    }
  ];

  return (
    <section id="features" className="py-20 bg-secondary transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 mb-4">
            <Sparkles className="w-4 h-4 text-purple-500" />
            <span className="text-sm font-medium text-purple-600 dark:text-purple-400">Features</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-primary">
            Everything You Need to{' '}
            <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-lg text-secondary">
            Powerful features designed to bring people together in meaningful ways.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-6 bg-card rounded-2xl border border-color hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-4 text-white`}>
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold mb-2 text-primary">{feature.title}</h3>
              <p className="text-secondary text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
