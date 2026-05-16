const BlogPost = require("../models/BlogPost");

// Create Blog Post
const createBlogPost = async (req, res) => {
  try {
    const { title, body, author, tags } = req.body;

    if (!title || !body || !author) {
      return res.status(400).json({
        success: false,
        message: "Title, body, and author are required",
      });
    }

    const blogPost = await BlogPost.create({
      title,
      body,
      author,
      tags,
    });

    res.status(201).json({
      success: true,
      message: "Blog post created successfully",
      data: blogPost,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error creating blog post",
      error: error.message,
    });
  }
};

// Get All Blog Posts with Pagination, Filtering, Sorting
// Get All Blog Posts with Pagination, Filtering, Sorting
const getAllBlogPosts = async (req, res) => {
  try {
    const {
      page = 1,
      tag,
      author,
      startDate,
      endDate,
      sort = "newest",
    } = req.query;

    // Fixed limit per page
    const limit = 5;

    // Calculate skip value
    const skip = (Number(page) - 1) * limit;

    const filter = {};

    // Filter by tag
    if (tag) {
      filter.tags = tag;
    }

    // Filter by author
    if (author) {
      filter.author = author;
    }

    // Filter by date range
    if (startDate || endDate) {
      filter.createdAt = {};

      if (startDate) {
        filter.createdAt.$gte = new Date(startDate);
      }

      if (endDate) {
        filter.createdAt.$lte = new Date(endDate);
      }
    }

    // Sorting
    let sortOption = {};

    if (sort === "oldest") {
      sortOption.createdAt = 1;
    } else {
      sortOption.createdAt = -1;
    }

    const posts = await BlogPost.find(filter)
      .sort(sortOption)
      .limit(limit)
      .skip(skip);

    const totalPosts = await BlogPost.countDocuments(filter);

    const totalPages = Math.ceil(totalPosts / limit);

    res.status(200).json({
      success: true,
      message: "Blog posts fetched successfully",
      currentPage: Number(page),
      totalPages,
      totalPosts,
      postsPerPage: limit,
      data: posts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching blog posts",
      error: error.message,
    });
  }
};

// Get Single Blog Post by ID
const getBlogPostById = async (req, res) => {
  try {
    const blogPost = await BlogPost.findById(req.params.id);

    if (!blogPost) {
      return res.status(404).json({
        success: false,
        message: "Blog post not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Blog post fetched successfully",
      data: blogPost,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error fetching blog post",
      error: error.message,
    });
  }
};

// Update Blog Post
const updateBlogPost = async (req, res) => {
  try {
    const blogPost = await BlogPost.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!blogPost) {
      return res.status(404).json({
        success: false,
        message: "Blog post not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Blog post updated successfully",
      data: blogPost,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error updating blog post",
      error: error.message,
    });
  }
};

// Delete Blog Post
const deleteBlogPost = async (req, res) => {
  try {
    const blogPost = await BlogPost.findByIdAndDelete(req.params.id);

    if (!blogPost) {
      return res.status(404).json({
        success: false,
        message: "Blog post not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Blog post deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error deleting blog post",
      error: error.message,
    });
  }
};

module.exports = {
  createBlogPost,
  getAllBlogPosts,
  getBlogPostById,
  updateBlogPost,
  deleteBlogPost,
};