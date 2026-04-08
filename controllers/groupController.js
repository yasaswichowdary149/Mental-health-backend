import SupportGroup from '../models/SupportGroup.js';

// Get all support groups
export const getGroups = async (req, res) => {
  try {
    const groups = await SupportGroup.find({ isActive: true })
      .populate('moderator', 'name email')
      .populate('members', 'name email')
      .populate('posts.author', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: groups.length,
      data: groups,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single group
export const getGroup = async (req, res) => {
  try {
    const group = await SupportGroup.findById(req.params.id)
      .populate('moderator', 'name email')
      .populate('members', 'name email')
      .populate('posts.author', 'name email');

    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    res.status(200).json({
      success: true,
      data: group,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create support group (Admin only)
export const createGroup = async (req, res) => {
  try {
    const { name, description, topic, meetingSchedule, maxMembers, phone, socialLinks } = req.body;

    if (!name || !description || !topic) {
      return res.status(400).json({ message: 'Please provide name, description, and topic' });
    }

    const group = await SupportGroup.create({
      name,
      description,
      topic,
      meetingSchedule,
      maxMembers: maxMembers || 50,
      phone,
      socialLinks,
      moderator: req.user.id,
    });

    res.status(201).json({
      success: true,
      data: group,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Join support group
export const joinGroup = async (req, res) => {
  try {
    const group = await SupportGroup.findById(req.params.id);

    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    // Check if already a member
    if (group.members.includes(req.user.id)) {
      return res.status(400).json({ message: 'Already a member of this group' });
    }

    // Check if group is full
    if (group.members.length >= group.maxMembers) {
      return res.status(400).json({ message: 'Group is full' });
    }

    group.members.push(req.user.id);
    await group.save();

    await group.populate('moderator', 'name email');
    await group.populate('members', 'name email');

    res.status(200).json({
      success: true,
      message: 'Successfully joined group',
      data: group,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Leave support group
export const leaveGroup = async (req, res) => {
  try {
    const group = await SupportGroup.findById(req.params.id);

    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    group.members = group.members.filter((member) => member.toString() !== req.user.id);
    await group.save();

    res.status(200).json({
      success: true,
      message: 'Successfully left group',
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add post to group
export const addPost = async (req, res) => {
  try {
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({ message: 'Please provide content' });
    }

    const group = await SupportGroup.findById(req.params.id);

    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    const post = {
      author: req.user.id,
      content,
    };

    group.posts.push(post);
    await group.save();

    await group.populate('posts.author', 'name email');

    res.status(201).json({
      success: true,
      data: group,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Like post
export const likePost = async (req, res) => {
  try {
    const { postId } = req.body;
    const group = await SupportGroup.findById(req.params.id);

    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    const post = group.posts.id(postId);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    // Toggle like
    const likeIndex = post.likes.indexOf(req.user.id);
    if (likeIndex > -1) {
      post.likes.splice(likeIndex, 1);
    } else {
      post.likes.push(req.user.id);
    }

    await group.save();

    res.status(200).json({
      success: true,
      data: group,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update group (Admin only)
export const updateGroup = async (req, res) => {
  try {
    const group = await SupportGroup.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
      .populate('moderator', 'name email')
      .populate('members', 'name email');

    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    res.status(200).json({
      success: true,
      data: group,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete group (Admin only)
export const deleteGroup = async (req, res) => {
  try {
    const group = await SupportGroup.findByIdAndDelete(req.params.id);

    if (!group) {
      return res.status(404).json({ message: 'Group not found' });
    }

    res.status(200).json({
      success: true,
      data: {},
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
