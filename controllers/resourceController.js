import Resource from '../models/Resource.js';

// Get all resources
export const getAllResources = async (req, res) => {
  try {
    const resources = await Resource.find({ isPublished: true })
      .populate('author', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: resources.length,
      data: resources,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single resource
export const getResource = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id).populate('author', 'name email');

    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    // Increment views
    resource.views += 1;
    await resource.save();

    res.status(200).json({
      success: true,
      data: resource,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create resource (Admin only)
export const createResource = async (req, res) => {
  try {
    const { title, description, topic, category, causes, solutions, tips, imageUrl, url, tags } = req.body;

    if (!title || !description || !topic || !category) {
      return res.status(400).json({ message: 'Please provide title, description, topic, and category' });
    }

    const resource = await Resource.create({
      title,
      description,
      topic,
      category,
      causes,
      solutions,
      tips,
      imageUrl,
      url,
      tags: tags || [],
      author: req.user.id,
    });

    res.status(201).json({
      success: true,
      data: resource,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update resource (Admin only)
export const updateResource = async (req, res) => {
  try {
    let resource = await Resource.findById(req.params.id);

    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    // Check authorization
    if (resource.author.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this resource' });
    }

    resource = await Resource.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: resource,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete resource (Admin only)
export const deleteResource = async (req, res) => {
  try {
    const resource = await Resource.findById(req.params.id);

    if (!resource) {
      return res.status(404).json({ message: 'Resource not found' });
    }

    // Check authorization
    if (resource.author.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to delete this resource' });
    }

    await Resource.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      data: {},
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
