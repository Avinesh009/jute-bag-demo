import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useParams, Link } from 'react-router-dom';
import { useAdmin } from '../context/AdminContext';

function BlogDetail() {
  const { slug } = useParams();
  const { data } = useAdmin();
  const post = data.blogPosts.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="pt-32 pb-20 text-center">
        <h1 className="text-3xl font-bold">Post Not Found</h1>
        <Link to="/blog" className="btn-primary inline-block mt-4">Back to Blog</Link>
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>{post.title} | {data.siteName}</title>
        <meta name="description" content={post.excerpt} />
      </Helmet>

      <div className="pt-32 pb-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <Link to="/blog" className="text-jute-primary hover:underline mb-4 inline-block">← Back to Blog</Link>
          
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <img src={post.image} alt={post.title} className="w-full h-96 object-cover" />
            <div className="p-8">
              <div className="text-sm text-gray-500 mb-2">{post.category} | {post.date} | By {post.author}</div>
              <h1 className="text-4xl font-bold text-jute-olive mb-4">{post.title}</h1>
              <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: post.content }} />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default BlogDetail;