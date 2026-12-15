import React, { useEffect } from "react";
import Header from "../component/Header";
import Footer from "../component/Footer";
import "../assets/css/blog.css";
// ========== SHIVM NEW CHANGES START ==========
import { Link, useParams } from "react-router-dom";
// ========== SHIVM NEW CHANGES END ==========
import { useDispatch, useSelector } from "react-redux";

// ========== SHIVM NEW CHANGES START ==========
// Removed unused hero/related image imports.
// ========== SHIVM NEW CHANGES END ==========
import { getBlogDetails } from "../redux/slices/secondSlice";
import SEO from "../component/SEO";
import BlogHorizontalScroll from "../component/BlogHorizontalScroll";

import DOMPurify from "dompurify";

const IMAGE_URL = import.meta.env.VITE_IMAGE_URL;

const BlogScreen = () => {
  // const location = useLocation();
  // const id = location.state?.id;
  const { slug } = useParams();

  // console.log("BLOG SLUG:", slug);

  const dispatch = useDispatch();
  const { blogDetails, loading } = useSelector((state) => state.second);


  useEffect(() => {
    if (slug) {
      dispatch(getBlogDetails(slug));
    }
  }, [dispatch, slug]);

  return (
    <>
      <SEO
        title={blogDetails?.currentArticle?.blog_details_seo_title || "Spartan Cyber Security Blogs"}
        description={
          blogDetails?.currentArticle?.blog_details_seo_desc || "Cybersecurity and compliance insights from Spartan Cyber Security."
        }
        url={`https://spartan-cs.com/blog/${slug}`}
      />
      <Header />
      <main className="blog-main">
        {/* Hero Section */}

        {/* NEW FULL-WIDTH HERO WRAPPER */}
        <div className="blog-hero-fullwidth">
          <div className="custom-container">
            <div className="blog-hero-content">
              {/* Breadcrumb */}
              <div className="blog-breadcrumb">
                <Link to="/" style={{ textDecoration: "none" }}><span style={{ color: "white" }}>Home</span> </Link> <span className="separator">|</span>{" "}
                <Link to="/policies" style={{ textDecoration: "none", color: "red" }}> <span>Policies</span></Link> <span className="separator">|</span>{" "}
                <span>Blogs</span>
              </div>

              <h1 className="blog-hero-title blog-hero-title3">
                {blogDetails?.currentArticle?.title}
              </h1>
              <p className="blog-hero-subtitle">
                {/* {blogDetails?.sub_title} */}
                {/* {blogDetails?.["sub-title"]} */}
              </p>
            </div>
          </div>
        </div>

        <div className="custom-container">
          {/* Article Content */}
          <article className="blog-article">
            <div className="article-meta">
              <div className="blog-hero-image">
                <img
                  src={`${IMAGE_URL}/${blogDetails?.currentArticle?.image}`}
                  alt={blogDetails?.currentArticle?.title}
                />
              </div>
              <span className="article-date">
                {blogDetails?.currentArticle?.date}
              </span>
            </div>
            {/* <h5 style={{ marginTop: "1.5rem" }}>
              {blogDetails?.currentArticle?.title}
            </h5> */}
            <div className="article-content">

              {blogDetails?.currentArticle?.paragraphs?.map((item, index) => (
                <div
                  key={index}
                  dangerouslySetInnerHTML={{
                    __html: DOMPurify.sanitize(item, {
                      USE_PROFILES: { html: true },
                    }),
                  }}
                />
              ))}

            </div>
          </article>

          {/* "You also might like" Section with images */}
          <section className="blog-related">
            <h2 className="related-title">You also might like</h2>

            <BlogHorizontalScroll items={blogDetails?.relatedArticles || []} />
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default BlogScreen;
