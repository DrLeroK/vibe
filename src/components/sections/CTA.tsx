'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function CTA() {
  return (
    <section className="py-20 bg-primary transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="bg-gradient-to-r from-purple-500/10 via-purple-600/5 to-purple-700/10 rounded-3xl p-12 border border-purple-500/20">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-primary">
            Ready to Start Your{' '}
            <span className="gradient-text">Journey?</span>
          </h2>
          <p className="text-lg text-secondary max-w-2xl mx-auto mb-8">
            Join thousands of users already connecting, sharing, and vibing together.
          </p>
          <Link href="/register">
            <button className="px-8 py-3 bg-gradient-to-r from-purple-500 to-purple-700 text-white font-medium rounded-xl hover:shadow-lg hover:shadow-purple-500/25 transition-all flex items-center gap-2 mx-auto group">
              Get Started Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}
