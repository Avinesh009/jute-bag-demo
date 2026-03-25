import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';

function Blog() {
  const { data } = useAdmin();

  return (
    <>
      <Helmet>
        <title>Blog | {data.siteName}</title>
      </Helmet>

      <div className="pt-32 pb-20 bg-gradient-to-b from-jute-light to-white">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl font-bold text-jute-olive text-center mb-4">📝 Our Blog</h1>
          <p className="text-xl text-gray-600 text-center max-w-2xl mx-auto mb-12">
            Stories, tips, and insights about sustainable living
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {data.blogPosts.map(post => (
              <Link to={`/blog/${post.slug}`} key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition">
                <img src={post.image} alt={post.title} className="w-full h-56 object-cover" />
                <div className="p-6">
                  <div className="text-sm text-gray-500 mb-2">{post.category} | {post.date}</div>
                  <h2 className="text-xl font-bold text-jute-olive mb-2">{post.title}</h2>
                  <p className="text-gray-600 mb-4">{post.excerpt.substring(0, 100)}...</p>
                  <div className="text-jute-primary font-semibold">Read More →</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Blog;